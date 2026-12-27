import React, { useMemo, useState } from 'react';
import {
  Route,
  RotateCw,
  CheckCircle2,
  Key,
  ChevronLeft,
  ChevronRight,
  Plus,
  X,
  Clock
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { Tour, Client, Employee, Shift, TourStop } from '../types';
import { WetzlarMap } from '../components/WetzlarMap';
import {
  calculateDistanceKm,
  getDriverStartPoint,
  optimizeTourRoute
} from '../services/routeOptimizer';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { getHessenHolidayName } from '../lib/holidays';

interface TourPlanningViewProps {
  tours: Tour[];
  clients: Client[];
  employees: Employee[];
  shifts: Shift[];
  onUpdateTour: (updatedTour: Tour) => void;
  onUpdateShift: (shift: Shift) => void;
  onAddShift: (shift: Shift) => void;
  onDeleteShift: (shiftId: string) => void;
  onOpenMobileCaregiver: (tourId: string) => void;
  onAutoAssignAllTours: () => void;
}

function toLocalDateStr(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function addMinutesToTime(timeStr: string, minutesToAdd: number): string {
  const [h, m] = timeStr.split(':').map(Number);
  if (Number.isNaN(h) || Number.isNaN(m)) return timeStr;
  const total = h * 60 + m + minutesToAdd;
  const nh = String(Math.floor(total / 60) % 24).padStart(2, '0');
  const nm = String(total % 60).padStart(2, '0');
  return `${nh}:${nm}`;
}

function shiftDurationMin(s: Shift, fallback = 60): number {
  const [sh, sm] = (s.startTime || '').split(':').map(Number);
  const [eh, em] = (s.endTime || '').split(':').map(Number);
  if ([sh, sm, eh, em].some(Number.isNaN)) return fallback;
  const diff = eh * 60 + em - (sh * 60 + sm);
  return diff > 0 ? diff : fallback;
}

export const TourPlanningView: React.FC<TourPlanningViewProps> = ({
  clients,
  employees,
  shifts,
  onUpdateShift,
  onAddShift,
  onDeleteShift
}) => {
  const todayStr = toLocalDateStr(new Date());
  const tomorrowStr = (() => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return toLocalDateStr(d);
  })();

  // Default to today if it has scheduled client shifts, otherwise next scheduled day >= today
  const [selectedDate, setSelectedDate] = useState<string>(() => {
    const hasToday = shifts.some(s => s.date === todayStr && s.type === 'D' && s.clientId);
    if (hasToday) return todayStr;
    const nextDate = shifts
      .filter(s => s.date >= todayStr && s.type === 'D' && s.clientId)
      .map(s => s.date)
      .sort()[0];
    return nextDate || todayStr;
  });

  // Order active caregivers first (Liudmyla, Viktoriia, then Mehtap / others)
  const routeDrivers = useMemo(() => {
    const active = employees.filter(e => e.status === 'active');
    return [...active].sort((a, b) => {
      if (a.id === 'emp-1' && b.id !== 'emp-1') return 1;
      if (b.id === 'emp-1' && a.id !== 'emp-1') return -1;
      return a.name.localeCompare(b.name, 'de');
    });
  }, [employees]);

  const [selectedEmpId, setSelectedEmpId] = useState<string>(
    () => routeDrivers[0]?.id || employees[0]?.id || ''
  );
  const [isOptimizing, setIsOptimizing] = useState(false);
  const [optimizationSuccessMsg, setOptimizationSuccessMsg] = useState<string | null>(null);

  const stepDate = (delta: number) => {
    const d = new Date(`${selectedDate}T12:00:00`);
    d.setDate(d.getDate() + delta);
    setSelectedDate(toLocalDateStr(d));
    setOptimizationSuccessMsg(null);
  };

  // Build live daily tours directly from the Dienstplan (shifts) for selectedDate
  const dailyTours: Tour[] = useMemo(() => {
    return routeDrivers.map(emp => {
      const dayShifts = shifts
        .filter(s => s.employeeId === emp.id && s.date === selectedDate && s.type === 'D' && s.clientId)
        .sort((a, b) => (a.startTime || '').localeCompare(b.startTime || ''));

      const stops: TourStop[] = dayShifts.map((sh, idx) => ({
        id: sh.id,
        clientId: sh.clientId!,
        order: idx + 1,
        plannedArrival: sh.startTime || '09:00',
        plannedDeparture: sh.endTime || '10:00',
        status: 'pending',
        completedServices: []
      }));

      // Calculate route distance from employee start point across ordered stops and back
      let totalKm = 0;
      const startPt = getDriverStartPoint(emp);
      let prevLat = startPt.lat;
      let prevLng = startPt.lng;
      let validStops = 0;
      for (const st of stops) {
        const cl = clients.find(c => c.id === st.clientId);
        if (cl && cl.lat && cl.lng) {
          totalKm += calculateDistanceKm(prevLat, prevLng, cl.lat, cl.lng);
          prevLat = cl.lat;
          prevLng = cl.lng;
          validStops += 1;
        }
      }
      if (validStops > 0) {
        totalKm += calculateDistanceKm(prevLat, prevLng, startPt.lat, startPt.lng);
      }

      return {
        id: `daily-${selectedDate}-${emp.id}`,
        name: `${emp.name}`,
        driverId: emp.id,
        date: selectedDate,
        vehicle: emp.assignedVehicle || 'PKW',
        stops,
        totalDistanceKm: Math.round(totalKm * 10) / 10,
        totalDurationMin: stops.reduce(
          (acc, st, i) => acc + shiftDurationMin(dayShifts[i], 60),
          Math.round(totalKm * 2.2)
        ),
        optimized: false
      };
    });
  }, [routeDrivers, shifts, selectedDate, clients]);

  const currentTour =
    dailyTours.find(t => t.driverId === selectedEmpId) || dailyTours[0];
  const currentEmp = employees.find(e => e.id === currentTour?.driverId);
  const currentDayStatusShift = shifts.find(
    s =>
      s.employeeId === currentTour?.driverId &&
      s.date === selectedDate &&
      (s.type === 'U' || s.type === 'K' || s.type === 'Frei')
  );

  const formattedDateLabel = new Date(`${selectedDate}T12:00:00`).toLocaleDateString('de-DE', {
    weekday: 'short',
    day: '2-digit',
    month: '2-digit',
    year: 'numeric'
  });

  const handleStopTimeChange = (shiftId: string, newArrival: string) => {
    if (!newArrival) return;
    const sh = shifts.find(s => s.id === shiftId);
    if (!sh) return;
    const cl = clients.find(c => c.id === sh.clientId);
    const dur = shiftDurationMin(sh, cl?.durationMinutes || 60);
    onUpdateShift({
      ...sh,
      startTime: newArrival,
      endTime: addMinutesToTime(newArrival, dur)
    });
  };

  const handleAddClientForDay = (clientId: string) => {
    if (!clientId || !currentTour) return;
    const cl = clients.find(c => c.id === clientId);
    if (!cl) return;
    const dayShifts = shifts
      .filter(s => s.employeeId === currentTour.driverId && s.date === selectedDate && s.type === 'D')
      .sort((a, b) => (a.endTime || '').localeCompare(b.endTime || ''));
    const lastEnd = dayShifts[dayShifts.length - 1]?.endTime;
    const startTime = lastEnd ? addMinutesToTime(lastEnd, 15) : (cl.preferredTime?.split('-')[0]?.trim() || '09:00');
    const dur = cl.durationMinutes || 60;
    onAddShift({
      id: `sh-${Date.now()}-${currentTour.driverId}`,
      employeeId: currentTour.driverId,
      date: selectedDate,
      type: 'D',
      startTime,
      endTime: addMinutesToTime(startTime, dur),
      clientId: cl.id,
      clientName: cl.name
    });
  };

  const handleRunOptimizer = () => {
    if (!currentTour || currentTour.stops.length < 2) return;
    setIsOptimizing(true);
    setOptimizationSuccessMsg(null);

    setTimeout(() => {
      const startHour =
        Number((currentTour.stops[0]?.plannedArrival || '09:00').split(':')[0]) || 9;
      const startMin =
        Number((currentTour.stops[0]?.plannedArrival || '09:00').split(':')[1]) || 0;
      const { optimizedTour, distanceSavedKm, timeSavedMinutes } = optimizeTourRoute(
        currentTour,
        clients,
        employees,
        startHour,
        startMin
      );

      // Persist optimized times/order back into the Dienstplan shifts
      optimizedTour.stops.forEach(st => {
        const sh = shifts.find(s => s.id === st.id);
        if (sh) {
          onUpdateShift({
            ...sh,
            startTime: st.plannedArrival,
            endTime: st.plannedDeparture
          });
        }
      });

      setIsOptimizing(false);
      setOptimizationSuccessMsg(
        distanceSavedKm > 0
          ? `Optimiert: ${distanceSavedKm} km weniger Fahrstrecke & ca. ${timeSavedMinutes} Min. gespart (im Dienstplan gespeichert).`
          : 'Reihenfolge ist bereits optimal für diesen Tag.'
      );

      if (distanceSavedKm > 0) {
        confetti({
          particleCount: 60,
          spread: 60,
          origin: { y: 0.6 }
        });
      }
    }, 450);
  };

  return (
    <div className="space-y-5">
      {/* Header + Date Switcher */}
      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-3 pb-4 border-b border-slate-200">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Tagesrouten aus dem Dienstplan
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Zeigt automatisch alle eingetragenen Einsätze für den gewählten Tag – Änderungen werden direkt mit dem Dienstplan synchronisiert.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <div className="flex items-center bg-white border border-slate-200 rounded-xl p-1 shadow-xs">
            <button
              type="button"
              onClick={() => stepDate(-1)}
              className="p-1.5 hover:bg-slate-100 rounded-lg text-slate-600"
              title="Vorheriger Tag"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <input
              type="date"
              value={selectedDate}
              onChange={e => {
                if (e.target.value) {
                  setSelectedDate(e.target.value);
                  setOptimizationSuccessMsg(null);
                }
              }}
              className="px-2 text-xs font-bold text-slate-800 bg-transparent outline-none cursor-pointer"
            />
            <button
              type="button"
              onClick={() => stepDate(1)}
              className="p-1.5 hover:bg-slate-100 rounded-lg text-slate-600"
              title="Nächster Tag"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => {
              setSelectedDate(todayStr);
              setOptimizationSuccessMsg(null);
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition ${
              selectedDate === todayStr
                ? 'bg-brand-700 text-white border-brand-700'
                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
            }`}
          >
            Heute
          </button>
          <button
            type="button"
            onClick={() => {
              setSelectedDate(tomorrowStr);
              setOptimizationSuccessMsg(null);
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition ${
              selectedDate === tomorrowStr
                ? 'bg-brand-700 text-white border-brand-700'
                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
            }`}
          >
            Morgen
          </button>

          <Button
            onClick={handleRunOptimizer}
            disabled={isOptimizing || (currentTour?.stops.length || 0) < 2}
          >
            {isOptimizing ? (
              <RotateCw className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <Route className="w-3.5 h-3.5" />
            )}
            <span>{isOptimizing ? 'Optimiere...' : 'Route optimieren'}</span>
          </Button>
        </div>
      </div>

      {/* Success Banner */}
      {optimizationSuccessMsg && (
        <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-lg flex items-center justify-between text-xs text-emerald-900">
          <div className="flex items-center gap-2 font-medium">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
            <span>{optimizationSuccessMsg}</span>
          </div>
          <button
            onClick={() => setOptimizationSuccessMsg(null)}
            className="text-emerald-700 hover:text-emerald-900 text-sm font-bold"
          >
            ✕
          </button>
        </div>
      )}

      {/* Driver Tabs for the Selected Date */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1 bg-slate-100 p-1 rounded-xl">
          {dailyTours.map(tour => {
            const isSelected = tour.driverId === currentTour?.driverId;
            const statusShift = shifts.find(
              s =>
                s.employeeId === tour.driverId &&
                s.date === selectedDate &&
                (s.type === 'U' || s.type === 'K' || s.type === 'Frei')
            );
            const badgeText = statusShift
              ? statusShift.type === 'U'
                ? 'Urlaub'
                : statusShift.type === 'K'
                  ? 'Krank'
                  : statusShift.notes || 'Frei'
              : `${tour.stops.length} ${tour.stops.length === 1 ? 'Stopp' : 'Stopps'}`;

            return (
              <button
                key={tour.driverId}
                type="button"
                onClick={() => {
                  setSelectedEmpId(tour.driverId);
                  setOptimizationSuccessMsg(null);
                }}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition flex items-center gap-1.5 ${
                  isSelected
                    ? 'bg-white text-slate-900 shadow-xs font-bold'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <span>{tour.name}</span>
                <span
                  className={`px-1.5 py-0.5 rounded-md text-[10px] font-bold ${
                    statusShift
                      ? 'bg-amber-100 text-amber-800'
                      : tour.stops.length > 0
                        ? 'bg-brand-50 text-brand-700'
                        : 'bg-slate-200 text-slate-600'
                  }`}
                >
                  {badgeText}
                </span>
              </button>
            );
          })}
        </div>

        <div className="text-xs text-slate-500 font-medium flex flex-wrap items-center gap-1.5">
          <Clock className="w-3.5 h-3.5 text-brand-600" />
          <span>
            Route für <strong className="text-slate-800">{formattedDateLabel}</strong>
            {currentEmp?.address ? ` · Start: ${currentEmp.address}` : ''}
          </span>
          {(() => {
            const holiday = getHessenHolidayName(selectedDate);
            if (!holiday) return null;
            return (
              <span className="px-2 py-0.5 rounded-full bg-rose-100 text-rose-800 border border-rose-200 text-[10px] font-bold">
                Feiertag (Hessen): {holiday}
              </span>
            );
          })()}
        </div>
      </div>

      {/* Main Grid: Stops List & Map */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Stops List (5 cols) */}
        <div className="lg:col-span-5 space-y-3">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-3 border-b border-slate-100">
              <CardTitle className="text-xs font-semibold text-slate-900">
                {currentTour?.name} · {formattedDateLabel}
              </CardTitle>
              <span className="text-xs text-slate-600 font-mono font-bold">
                {currentTour?.totalDistanceKm || 0} km gesamt
              </span>
            </CardHeader>

            <CardContent className="p-3 space-y-2">
              {currentDayStatusShift && (
                <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs font-semibold text-amber-900 text-center">
                  Laut Dienstplan:{' '}
                  {currentDayStatusShift.type === 'U'
                    ? 'Urlaub'
                    : currentDayStatusShift.type === 'K'
                      ? 'Krank gemeldet'
                      : currentDayStatusShift.notes || 'Frei / Feiertag'}
                </div>
              )}

              {(currentTour?.stops.length || 0) === 0 && !currentDayStatusShift && (
                <div className="p-4 text-center text-xs text-slate-500 bg-slate-50 rounded-xl border border-dashed border-slate-200">
                  Für {formattedDateLabel} sind bei {currentTour?.name} noch keine Klienten im Dienstplan eingetragen.
                </div>
              )}

              {currentTour?.stops.map(stop => {
                const client = clients.find(c => c.id === stop.clientId);
                if (!client) return null;

                return (
                  <div
                    key={stop.id}
                    className="p-3 rounded-lg border bg-slate-50/60 border-slate-200 text-slate-800 text-xs transition"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className="w-5 h-5 rounded-full shrink-0 flex items-center justify-center font-bold text-[11px] text-white bg-brand-700">
                          {stop.order}
                        </span>
                        <div className="min-w-0">
                          <div className="font-semibold text-slate-900 truncate">{client.name}</div>
                          <div className="text-[11px] text-slate-500 truncate">
                            {client.address ? `${client.address}, ${client.city}` : client.city}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <div className="text-right text-[11px] flex flex-col items-end gap-0.5">
                          <div className="flex items-center gap-1">
                            <input
                              type="time"
                              value={stop.plannedArrival}
                              onChange={e => handleStopTimeChange(stop.id, e.target.value)}
                              aria-label={`Startzeit für ${client.name}`}
                              className="px-1.5 py-0.5 bg-white border border-slate-200 hover:border-brand-400 focus:border-brand-600 focus:outline-none rounded-md font-mono font-semibold text-slate-800 text-[11px]"
                            />
                            <span className="text-slate-400 font-mono text-[10px]">
                              –{stop.plannedDeparture}
                            </span>
                          </div>
                          <span className="text-slate-400">PG {client.careLevel}</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => onDeleteShift(stop.id)}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition"
                          title="Einsatz für diesen Tag aus Dienstplan entfernen"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    {client.keyBox.hasKey && (
                      <div className="mt-2 pt-1.5 border-t border-slate-100 text-[10px] text-slate-500 flex items-center gap-1 font-mono">
                        <Key className="w-3 h-3 text-slate-400" />
                        <span>Tresor PIN: {client.keyBox.pinCode}</span>
                      </div>
                    )}
                  </div>
                );
              })}

              {/* Add Client directly to this day's Dienstplan & route */}
              {currentTour && (
                <div className="pt-2 border-t border-slate-100 flex items-center gap-2">
                  <Plus className="w-3.5 h-3.5 text-brand-600 shrink-0" />
                  <select
                    value=""
                    onChange={e => handleAddClientForDay(e.target.value)}
                    className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-medium text-slate-700"
                  >
                    <option value="">+ Klient für {formattedDateLabel} hinzufügen...</option>
                    {[...clients]
                      .filter(c => !currentTour.stops.some(s => s.clientId === c.id))
                      .sort((a, b) => a.name.localeCompare(b.name, 'de'))
                      .map(c => (
                        <option key={c.id} value={c.id}>
                          {c.name} ({c.address || c.city || 'Wetzlar'})
                        </option>
                      ))}
                  </select>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Right: Map (7 cols) */}
        <div className="lg:col-span-7">
          <Card className="overflow-hidden h-[460px] p-0">
            <WetzlarMap
              tours={dailyTours}
              clients={clients}
              employees={employees}
              activeTourId={currentTour?.id}
            />
          </Card>
        </div>
      </div>
    </div>
  );
};
