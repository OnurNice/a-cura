import React, { useEffect, useState } from 'react';
import {
  Navigation,
  Phone,
  Key,
  Clock,
  ChevronLeft,
  ChevronRight,
  Bell,
  CalendarDays,
  Calendar,
  Palmtree,
  HeartCrack,
  CheckCircle2,
  Users,
  MessageSquare,
  Send,
  MapPin,
  AlertTriangle,
  PenLine,
  RefreshCw
} from 'lucide-react';
import confetti from 'canvas-confetti';
import {
  Absence,
  AppNotification,
  ChatMessage,
  Client,
  Employee,
  Shift,
  Tour,
  TourStop
} from '../types';
import { calculateEmployeeMonthlyTimeAccount } from '../services/routeOptimizer';

interface CaregiverMobileViewProps {
  tours: Tour[];
  clients: Client[];
  employees: Employee[];
  shifts?: Shift[];
  absences?: Absence[];
  notifications?: AppNotification[];
  messages?: ChatMessage[];
  loggedInEmployeeId?: string;
  initialTourId?: string;
  onUpdateTour: (tour: Tour) => void;
  onAddAbsence?: (absence: Absence) => void;
  onSendMessageToAdmin?: (employeeId: string, text: string) => void;
  onMarkThreadRead?: (employeeId: string) => void;
  onMarkNotificationRead?: (id: string) => void;
  onMarkAllNotificationsRead?: () => void;
}

type MobileTab = 'day' | 'week' | 'month' | 'clients' | 'hours_leave';

function getMondayOfDate(d: Date): Date {
  const copy = new Date(d);
  const day = copy.getDay();
  const diff = (day + 6) % 7;
  copy.setDate(copy.getDate() - diff);
  copy.setHours(0, 0, 0, 0);
  return copy;
}

function toIsoDate(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export const CaregiverMobileView: React.FC<CaregiverMobileViewProps> = ({
  tours,
  clients,
  employees,
  shifts = [],
  absences = [],
  notifications = [],
  messages = [],
  loggedInEmployeeId,
  initialTourId,
  onUpdateTour,
  onAddAbsence,
  onSendMessageToAdmin,
  onMarkThreadRead,
  onMarkNotificationRead,
  onMarkAllNotificationsRead
}) => {
  const [mobileTab, setMobileTab] = useState<MobileTab>('day');
  const [showNotifs, setShowNotifs] = useState(false);

  const [selectedTourId, setSelectedTourId] = useState<string>(
    initialTourId || tours[0]?.id || ''
  );
  const activeTour = tours.find(t => t.id === selectedTourId) || tours[0];
  const currentEmployeeId = loggedInEmployeeId || activeTour?.driverId || employees[1]?.id || employees[0]?.id;
  const driver = employees.find(e => e.id === currentEmployeeId);

  const inProgressIndex = activeTour?.stops.findIndex(s => s.status === 'in_progress');
  const activeIndex = inProgressIndex !== -1 ? inProgressIndex : 0;
  const [currentStopIndex, setCurrentStopIndex] = useState<number>(
    activeIndex >= 0 ? activeIndex : 0
  );

  const currentStop = activeTour?.stops[currentStopIndex];
  const currentClient = clients.find(c => c.id === currentStop?.clientId);

  const [checkedServices, setCheckedServices] = useState<string[]>(
    currentStop?.completedServices || []
  );
  const [actualStart, setActualStart] = useState<string>(
    currentStop?.actualArrival || currentStop?.plannedArrival || '09:00'
  );
  const [actualEnd, setActualEnd] = useState<string>(
    currentStop?.actualDeparture || currentStop?.plannedDeparture || '11:00'
  );
  const [hasSigned, setHasSigned] = useState<boolean>(Boolean(currentStop?.clientSignature));

  // Week & Month navigation (default: today!)
  const [weekAnchor, setWeekAnchor] = useState<Date>(() => new Date());
  const [monthAnchor, setMonthAnchor] = useState<Date>(() => new Date());

  // Vacation / Sick form state
  const [requestFormType, setRequestFormType] = useState<'none' | 'Urlaub' | 'Krankheit'>('none');
  const [reqStartDate, setReqStartDate] = useState(() => toIsoDate(new Date()));
  const [reqEndDate, setReqEndDate] = useState(() => toIsoDate(new Date()));
  const [reqNote, setReqNote] = useState('');
  const [reqEau, setReqEau] = useState(true);
  const [reqSentMsg, setReqSentMsg] = useState<string | null>(null);
  const [msgText, setMsgText] = useState('');

  useEffect(() => {
    setCheckedServices(currentStop?.completedServices || []);
    const prefParts = (currentClient?.preferredTime || '').split('-').map(s => s.trim());
    setActualStart(
      currentStop?.actualArrival || currentStop?.plannedArrival || prefParts[0] || '09:00'
    );
    setActualEnd(
      currentStop?.actualDeparture || currentStop?.plannedDeparture || prefParts[1] || '11:00'
    );
    setHasSigned(Boolean(currentStop?.clientSignature));
  }, [currentStop?.id, currentClient?.id]);

  const calcMinutesBetween = (start: string, end: string) => {
    const [sh, sm] = start.split(':').map(Number);
    const [eh, em] = end.split(':').map(Number);
    if (Number.isNaN(sh) || Number.isNaN(sm) || Number.isNaN(eh) || Number.isNaN(em)) return 0;
    let diff = eh * 60 + em - (sh * 60 + sm);
    if (diff < 0) diff += 24 * 60;
    return diff;
  };
  const actualDurationMin = calcMinutesBetween(actualStart, actualEnd);
  const plannedDurationMin = currentClient?.durationMinutes || 60;

  const myNotifications = notifications.filter(
    n => n.recipientRole === 'driver' && (!n.employeeId || n.employeeId === currentEmployeeId)
  );
  const unreadCount = myNotifications.filter(n => !n.read).length;

  const toggleService = (service: string) => {
    setCheckedServices(prev =>
      prev.includes(service) ? prev.filter(s => s !== service) : [...prev, service]
    );
  };

  const handleCompleteStop = () => {
    if (!activeTour || !currentStop) return;

    const updatedStops: TourStop[] = activeTour.stops.map((s, idx) => {
      if (idx === currentStopIndex) {
        return {
          ...s,
          status: 'completed',
          actualArrival: actualStart,
          actualDeparture: actualEnd,
          completedServices: checkedServices,
          clientSignature: hasSigned ? 'signed_digital' : undefined
        };
      }
      if (idx === currentStopIndex + 1 && s.status === 'pending') {
        return {
          ...s,
          status: 'in_progress'
        };
      }
      return s;
    });

    const isAllCompleted = updatedStops.every(s => s.status === 'completed');

    onUpdateTour({
      ...activeTour,
      stops: updatedStops,
      status: isAllCompleted ? 'abgeschlossen' : 'unterwegs'
    });

    confetti({ particleCount: 40, spread: 50, origin: { y: 0.6 } });

    if (currentStopIndex < activeTour.stops.length - 1) {
      setCurrentStopIndex(prev => prev + 1);
    }
  };

  const handleSubmitAbsenceRequest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!onAddAbsence || !currentEmployeeId || requestFormType === 'none') return;

    onAddAbsence({
      id: `abs-${Date.now()}`,
      employeeId: currentEmployeeId,
      type: requestFormType,
      startDate: reqStartDate,
      endDate: reqEndDate,
      status: 'beantragt',
      doctorCertificate: requestFormType === 'Krankheit' ? reqEau : false,
      reason:
        reqNote.trim() ||
        (requestFormType === 'Urlaub' ? 'Urlaubsantrag über Pfleger-App' : 'Krankmeldung über Pfleger-App')
    });

    setReqSentMsg(
      requestFormType === 'Urlaub'
        ? 'Urlaubsantrag an Mehtap Sarac gesendet!'
        : 'Krankmeldung an Mehtap Sarac gesendet!'
    );
    setRequestFormType('none');
    setReqNote('');
    setTimeout(() => setReqSentMsg(null), 4000);
  };

  // Week & month computed schedules
  const weekMonday = getMondayOfDate(weekAnchor);
  const weekDays = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(weekMonday);
    d.setDate(d.getDate() + i);
    return {
      dateStr: toIsoDate(d),
      label: d.toLocaleDateString('de-DE', { weekday: 'short', day: '2-digit', month: '2-digit' })
    };
  });

  const monthPrefix = `${monthAnchor.getFullYear()}-${String(monthAnchor.getMonth() + 1).padStart(2, '0')}`;
  const monthLabel = monthAnchor.toLocaleDateString('de-DE', { month: 'long', year: 'numeric' });
  const myMonthShifts = shifts
    .filter(s => s.employeeId === currentEmployeeId && s.date.startsWith(monthPrefix))
    .sort((a, b) => a.date.localeCompare(b.date) || a.startTime.localeCompare(b.startTime));

  const myTimeAccount = driver
    ? calculateEmployeeMonthlyTimeAccount(driver, clients, shifts, monthPrefix)
    : null;

  const myChatMessages = messages
    .filter(m => m.employeeId === currentEmployeeId)
    .sort((a, b) => a.createdAt.localeCompare(b.createdAt));

  useEffect(() => {
    if (mobileTab === 'hours_leave' && currentEmployeeId) {
      onMarkThreadRead?.(currentEmployeeId);
    }
  }, [mobileTab, currentEmployeeId, myChatMessages.length]);

  const myAbsences = absences.filter(a => a.employeeId === currentEmployeeId);
  const myClients = clients.filter(c => c.assignedDriverId === currentEmployeeId);

  const handleForceAppUpdate = async () => {
    if ('caches' in window) {
      const keys = await caches.keys();
      await Promise.all(keys.map(k => caches.delete(k)));
    }
    window.location.reload();
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-200/80">
        <div>
          <h1 className="text-xl font-bold text-slate-900 tracking-tight">
            Mitarbeiter-App (Mobil)
          </h1>
          <p className="text-xs text-slate-500">
            Tages-, Wochen- & Monatsplan, Stundenkonto, Urlaub & Krankmeldung.
          </p>
        </div>

        <select
          value={selectedTourId}
          onChange={e => {
            setSelectedTourId(e.target.value);
            setCurrentStopIndex(0);
          }}
          className="text-xs font-medium bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-slate-700"
        >
          {tours.map(t => (
            <option key={t.id} value={t.id}>
              {t.name.split(':')[0]}
            </option>
          ))}
        </select>
      </div>

      {/* Mobile App Container (Nativ randlos auf Handys, Mockup-Rahmen nur auf Desktop) */}
      <div className="flex justify-center">
        <div className="w-full sm:max-w-sm sm:bg-slate-900 sm:rounded-[2.5rem] sm:p-3 sm:shadow-xl">
          <div className="hidden sm:flex w-24 h-3.5 bg-slate-800 rounded-full mx-auto mb-2.5 items-center justify-center">
            <div className="w-8 h-1 bg-slate-700 rounded-full"></div>
          </div>

          <div className="bg-slate-50 sm:rounded-[2rem] overflow-hidden text-slate-900 flex flex-col min-h-[calc(100vh-8rem)] sm:min-h-[600px]">
            {/* App Top Bar */}
            <div className="bg-brand-700 text-white p-3.5 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-full bg-white/20 text-white font-bold text-[10px] flex items-center justify-center ring-1 ring-white/40">
                  {driver?.avatar || 'AC'}
                </div>
                <div>
                  <div className="text-xs font-bold leading-tight">{driver?.name}</div>
                  <div className="text-[10px] text-brand-200">
                    {driver?.role} · {driver?.contractHours}h/Wo
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleForceAppUpdate}
                  className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 transition"
                  title="App aktualisieren (Update)"
                >
                  <RefreshCw className="w-4 h-4 text-white" />
                </button>
                <button
                  type="button"
                  onClick={() => setMobileTab('hours_leave')}
                  className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 transition"
                  title="Nachricht an Mehtap"
                >
                  <MessageSquare className="w-4 h-4 text-white" />
                </button>
                <button
                  type="button"
                  onClick={() => setShowNotifs(prev => !prev)}
                  className="relative p-1.5 rounded-lg bg-white/10 hover:bg-white/20 transition"
                  title="Benachrichtigungen"
                >
                  <Bell className="w-4 h-4 text-white" />
                  {unreadCount > 0 && (
                    <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-rose-500 text-white text-[9px] font-semibold tabular-nums flex items-center justify-center">
                      {unreadCount}
                    </span>
                  )}
                </button>
              </div>
            </div>

            {/* Unread Notification Banner / Drawer */}
            {(showNotifs || unreadCount > 0) && (
              <div className="bg-amber-50 border-b border-amber-200 p-2.5 space-y-1.5 text-[11px]">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-amber-900 flex items-center gap-1">
                    <Bell className="w-3 h-3 text-amber-600" />
                    Benachrichtigungen ({unreadCount} neu)
                  </span>
                  {unreadCount > 0 && (
                    <button
                      type="button"
                      onClick={() => onMarkAllNotificationsRead?.()}
                      className="text-[10px] font-bold text-brand-700 hover:underline"
                    >
                      Alle gelesen
                    </button>
                  )}
                </div>
                {myNotifications.length === 0 ? (
                  <div className="text-slate-500 text-[10px]">Keine neuen Meldungen.</div>
                ) : (
                  <div className="space-y-1 max-h-28 overflow-y-auto">
                    {myNotifications.slice(0, 4).map(n => (
                      <div
                        key={n.id}
                        onClick={() => onMarkNotificationRead?.(n.id)}
                        className={`p-1.5 rounded-lg border cursor-pointer ${
                          n.read
                            ? 'bg-white/60 border-amber-200/50 text-slate-600'
                            : 'bg-white border-amber-300 text-slate-900 font-semibold'
                        }`}
                      >
                        <div className="text-[10px] font-bold">{n.title}</div>
                        <div className="text-[10px] opacity-85">{n.message}</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Mobile Tab Navigation */}
            <div className="bg-white border-b border-slate-200 grid grid-cols-5 text-[10px] font-bold">
              {(
                [
                  { id: 'day', label: 'Tag' },
                  { id: 'week', label: 'Woche' },
                  { id: 'month', label: 'Monat' },
                  { id: 'clients', label: `Klienten (${myClients.length})` },
                  { id: 'hours_leave', label: 'Stunden' }
                ] as const
              ).map(t => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setMobileTab(t.id)}
                  className={`py-2.5 text-center border-b-2 transition ${
                    mobileTab === t.id
                      ? 'border-brand-600 text-brand-700 bg-brand-50/40'
                      : 'border-transparent text-slate-500 hover:text-slate-800'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            {/* TAB 1: TAGESPLAN */}
            {mobileTab === 'day' && (
              <>
                {!activeTour || activeTour.stops.length === 0 || !currentClient ? (
                  (() => {
                    const todayStr = toIsoDate(new Date());
                    const todayShifts = shifts
                      .filter(
                        s =>
                          s.employeeId === currentEmployeeId &&
                          s.date === todayStr &&
                          s.type !== 'Frei' &&
                          s.type !== 'U' &&
                          s.type !== 'K'
                      )
                      .sort((a, b) => a.startTime.localeCompare(b.startTime));

                    if (todayShifts.length === 0) {
                      return (
                        <div className="p-6 flex-1 flex flex-col items-center justify-center text-center space-y-2 text-xs">
                          <CalendarDays className="w-8 h-8 text-slate-300" />
                          <div className="font-bold text-slate-800">
                            Noch keine Einsätze für heute ({new Date().toLocaleDateString('de-DE')})
                          </div>
                          <div className="text-slate-500">
                            Sobald Mehtap dir Klienten im Dienstplan oder in der Tour einträgt, erscheinen sie hier automatisch.
                          </div>
                        </div>
                      );
                    }

                    return (
                      <div className="p-3.5 space-y-2.5 flex-1 overflow-y-auto text-xs">
                        <div className="font-bold text-slate-800 text-[11px] flex items-center justify-between">
                          <span>Heutiger Dienstplan ({new Date().toLocaleDateString('de-DE')})</span>
                          <span className="text-brand-700">{todayShifts.length} Einsätze</span>
                        </div>
                        {todayShifts.map(s => {
                          const c = clients.find(cl => cl.id === s.clientId);
                          return (
                            <div
                              key={s.id}
                              className="bg-white p-3 rounded-xl border border-slate-200 space-y-2"
                            >
                              <div className="flex items-start justify-between gap-2">
                                <div>
                                  <div className="font-bold text-slate-900 text-sm">
                                    {c?.name || s.clientName || 'Einsatz'}
                                  </div>
                                  {c && (
                                    <div className="text-[11px] text-slate-500">
                                      📍 {c.address}, {c.city}
                                    </div>
                                  )}
                                </div>
                                <span className="font-mono font-bold text-[11px] bg-brand-50 text-brand-700 px-2 py-0.5 rounded shrink-0">
                                  {s.startTime}–{s.endTime}
                                </span>
                              </div>
                              {c?.keyBox?.hasKey && (
                                <div className="bg-amber-50/70 border border-amber-200 px-2.5 py-1 rounded-lg text-[10px] flex justify-between text-amber-900">
                                  <span className="font-semibold">🔑 Schlüsseltresor</span>
                                  <span className="font-mono font-bold">PIN {c.keyBox.pinCode}</span>
                                </div>
                              )}
                              {c?.pets?.hasPet && (
                                <div className="bg-amber-50 border border-amber-200 px-2.5 py-1 rounded-lg text-[10px] font-semibold text-amber-900">
                                  🐾 Haustier: {c.pets.details || 'Ja'}
                                </div>
                              )}
                              {c && (
                                <div className="grid grid-cols-2 gap-2">
                                  <a
                                    href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
                                      `${c.address}, ${c.zip} ${c.city}`
                                    )}`}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="py-1.5 px-2 bg-brand-50 hover:bg-brand-100 text-brand-800 rounded-lg text-center font-semibold text-[11px] flex items-center justify-center gap-1 border border-brand-200/60"
                                  >
                                    <Navigation className="w-3 h-3 text-brand-600" />
                                    <span>Route</span>
                                  </a>
                                  <a
                                    href={c.phone ? `tel:${c.phone}` : undefined}
                                    className="py-1.5 px-2 bg-slate-50 hover:bg-slate-100 text-slate-700 rounded-lg text-center font-semibold text-[11px] flex items-center justify-center gap-1 border border-slate-200/80"
                                  >
                                    <Phone className="w-3 h-3 text-slate-500" />
                                    <span>{c.phone || 'Kein Tel.'}</span>
                                  </a>
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    );
                  })()
                ) : (
                  <>
                <div className="bg-white border-b border-slate-200/80 px-3 py-2 flex items-center justify-between text-xs">
                  <button
                    disabled={currentStopIndex === 0}
                    onClick={() => setCurrentStopIndex(prev => prev - 1)}
                    className="p-1 text-slate-500 disabled:opacity-20"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <span className="font-bold text-slate-800 truncate px-2">
                    Halt #{currentStop?.order}: {currentClient?.name}
                  </span>
                  <button
                    disabled={currentStopIndex === (activeTour?.stops.length || 0) - 1}
                    onClick={() => setCurrentStopIndex(prev => prev + 1)}
                    className="p-1 text-slate-500 disabled:opacity-20"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                {currentClient && (
                  <div className="p-3.5 space-y-3 flex-1 overflow-y-auto text-xs">
                    {/* Client Card */}
                    <div className="bg-white p-3 rounded-xl border border-slate-200/80 space-y-2">
                      <div className="flex justify-between items-start">
                        <div>
                          <div className="font-bold text-slate-900 text-sm">
                            {currentClient.name}
                          </div>
                          <div className="text-[11px] text-slate-500 flex items-center gap-1 mt-0.5">
                            <MapPin className="w-3 h-3 text-slate-400 shrink-0" strokeWidth={1.6} />
                            <span>{currentClient.address}, Wetzlar</span>
                          </div>
                        </div>
                        <span className="text-[10px] font-bold text-brand-700 bg-brand-50 px-2 py-0.5 rounded">
                          PG {currentClient.careLevel}
                        </span>
                      </div>

                      <div className="grid grid-cols-2 gap-2 pt-1">
                        <a
                          href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
                            currentClient.address + ', Wetzlar'
                          )}`}
                          target="_blank"
                          rel="noreferrer"
                          className="py-1.5 px-2 bg-brand-50 hover:bg-brand-100 text-brand-800 rounded-lg text-center font-medium text-[11px] flex items-center justify-center gap-1 border border-brand-200/60"
                        >
                          <Navigation className="w-3 h-3 text-brand-600" />
                          <span>Navigation</span>
                        </a>
                        <a
                          href={`tel:${currentClient.phone}`}
                          className="py-1.5 px-2 bg-slate-50 hover:bg-slate-100 text-slate-700 rounded-lg text-center font-medium text-[11px] flex items-center justify-center gap-1 border border-slate-200/80"
                        >
                          <Phone className="w-3 h-3 text-slate-500" />
                          <span>Anrufen</span>
                        </a>
                      </div>

                      {currentClient.keyBox.hasKey && (
                        <div className="bg-slate-50 p-2 rounded-lg text-[11px] flex items-center justify-between text-slate-600">
                          <span className="flex items-center gap-1">
                            <Key className="w-3 h-3 text-slate-400" />
                            <span>Schlüsseltresor</span>
                          </span>
                          <span className="font-mono font-bold text-slate-800">
                            PIN {currentClient.keyBox.pinCode}
                          </span>
                        </div>
                      )}

                      {currentClient.pets?.hasPet && (
                        <div className="bg-amber-50 border border-amber-200 p-2 rounded-lg text-[11px] font-medium text-amber-900">
                          Haustier: {currentClient.pets.details || 'Ja'}
                        </div>
                      )}
                    </div>

                    {/* Services Check */}
                    <div className="bg-white p-3 rounded-xl border border-slate-200/80 space-y-1.5">
                      <div className="text-xs font-medium text-slate-500">
                        Leistungen
                      </div>
                      {currentClient.sgbXI_Services.concat(currentClient.sgbV_Services).map(srv => {
                        const isChecked = checkedServices.includes(srv);
                        return (
                          <label
                            key={srv}
                            onClick={() => toggleService(srv)}
                            className={`flex items-start gap-2 p-2 rounded-lg border cursor-pointer text-[11px] ${
                              isChecked
                                ? 'bg-brand-50 border-brand-200 text-brand-900 font-medium'
                                : 'bg-slate-50 border-slate-200/60 text-slate-600'
                            }`}
                          >
                            <input
                              type="checkbox"
                              checked={isChecked}
                              onChange={() => {}}
                              className="mt-0.5 rounded text-brand-600"
                            />
                            <span className="leading-tight">{srv}</span>
                          </label>
                        );
                      })}
                    </div>

                    {/* Einsatzzeit */}
                    <div className="bg-white p-3 rounded-xl border border-slate-200/80 space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="text-xs font-medium text-slate-500 flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5 text-brand-600" strokeWidth={1.6} />
                          <span>Einsatzzeit (Standard: {plannedDurationMin} Min.)</span>
                        </div>
                        <span className="text-[11px] font-mono tabular-nums font-semibold text-brand-700">
                          {actualDurationMin} Min.
                        </span>
                      </div>

                      <div className="grid grid-cols-2 gap-2 text-xs">
                        <div>
                          <span className="text-[10px] text-slate-400 block mb-0.5">Von (Ankunft)</span>
                          <input
                            type="time"
                            value={actualStart}
                            onChange={e => setActualStart(e.target.value)}
                            className="w-full p-1.5 bg-slate-50 border border-slate-200 rounded-lg text-center text-xs font-mono font-bold"
                          />
                        </div>
                        <div>
                          <span className="text-[10px] text-slate-400 block mb-0.5">Bis (Abfahrt)</span>
                          <input
                            type="time"
                            value={actualEnd}
                            onChange={e => setActualEnd(e.target.value)}
                            className="w-full p-1.5 bg-slate-50 border border-slate-200 rounded-lg text-center text-xs font-mono font-bold"
                          />
                        </div>
                      </div>

                      {actualDurationMin < plannedDurationMin && (
                        <div className="text-[11px] font-medium text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-2.5 py-1.5 flex items-center gap-1.5">
                          <AlertTriangle className="w-3.5 h-3.5 shrink-0 text-amber-700" strokeWidth={1.6} />
                          <span>Geplant sind {plannedDurationMin} Min. – Pfleger bleibt die volle geplante Zeit.</span>
                        </div>
                      )}
                    </div>

                    {/* Signature Pad */}
                    <div
                      onClick={() => setHasSigned(!hasSigned)}
                      className="bg-white p-2.5 rounded-xl border border-slate-200/80 text-center cursor-pointer hover:bg-slate-50 transition-colors"
                    >
                      <div className="text-[11px] font-medium text-slate-500 mb-1 tabular-nums">
                        {hasSigned
                          ? `Quittiert (${actualStart}–${actualEnd} Uhr · ${actualDurationMin} Min.)`
                          : `Klient unterschreibt Einsatzzeit (${actualStart}–${actualEnd} Uhr)`}
                      </div>
                      {hasSigned ? (
                        <div className="text-sm font-medium text-slate-900 inline-flex items-center gap-1.5">
                          <PenLine className="w-3.5 h-3.5 text-brand-700" strokeWidth={1.6} />
                          <span>{currentClient.name}</span>
                        </div>
                      ) : (
                        <div className="text-slate-400 text-xs">Tippen für Unterschrift</div>
                      )}
                    </div>

                    <button
                      onClick={handleCompleteStop}
                      className="w-full py-2.5 bg-brand-700 hover:bg-brand-800 text-white font-bold text-xs rounded-xl shadow-xs transition"
                    >
                      Halt #{currentStop?.order} abschließen
                    </button>
                  </div>
                )}
                  </>
                )}
              </>
            )}

            {/* TAB 2: WOCHENPLAN */}
            {mobileTab === 'week' && (
              <div className="p-3.5 space-y-2.5 flex-1 overflow-y-auto text-xs">
                <div className="flex items-center justify-between bg-white p-2 rounded-xl border border-slate-200">
                  <button
                    type="button"
                    onClick={() =>
                      setWeekAnchor(prev => {
                        const n = new Date(prev);
                        n.setDate(n.getDate() - 7);
                        return n;
                      })
                    }
                    className="p-1 hover:bg-slate-100 rounded-lg"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <span className="font-bold text-slate-800 flex items-center gap-1.5">
                    <CalendarDays className="w-3.5 h-3.5 text-brand-600" />
                    Wochenplan
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setWeekAnchor(prev => {
                        const n = new Date(prev);
                        n.setDate(n.getDate() + 7);
                        return n;
                      })
                    }
                    className="p-1 hover:bg-slate-100 rounded-lg"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                {weekDays.map(day => {
                  const dayShifts = shifts.filter(
                    s => s.employeeId === currentEmployeeId && s.date === day.dateStr
                  );
                  return (
                    <div
                      key={day.dateStr}
                      className="bg-white p-2.5 rounded-xl border border-slate-200 space-y-1.5"
                    >
                      <div className="font-bold text-slate-800 text-[11px]">{day.label}</div>
                      {dayShifts.length === 0 ? (
                        <div className="text-[10px] text-slate-400">Frei / Kein Einsatz</div>
                      ) : (
                        dayShifts.map(s => (
                          <div
                            key={s.id}
                            className="p-2 rounded-lg bg-emerald-50 border border-emerald-200 flex items-center justify-between text-[11px]"
                          >
                            <span className="font-bold text-emerald-950 truncate">
                              {s.clientName ||
                                clients.find(c => c.id === s.clientId)?.name ||
                                (s.type === 'U' ? 'Urlaub' : s.type === 'K' ? 'Krank' : 'Einsatz')}
                            </span>
                            <span className="font-mono text-emerald-800 shrink-0 ml-2">
                              {s.type === 'U' || s.type === 'K' || s.type === 'Frei'
                                ? s.type
                                : `${s.startTime}–${s.endTime}`}
                            </span>
                          </div>
                        ))
                      )}
                    </div>
                  );
                })}
              </div>
            )}

            {/* TAB 3: MONATSPLAN */}
            {mobileTab === 'month' && (
              <div className="p-3.5 space-y-2.5 flex-1 overflow-y-auto text-xs">
                <div className="flex items-center justify-between bg-white p-2 rounded-xl border border-slate-200">
                  <button
                    type="button"
                    onClick={() =>
                      setMonthAnchor(prev => new Date(prev.getFullYear(), prev.getMonth() - 1, 1))
                    }
                    className="p-1 hover:bg-slate-100 rounded-lg"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <span className="font-bold text-slate-800 flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-brand-600" />
                    {monthLabel}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setMonthAnchor(prev => new Date(prev.getFullYear(), prev.getMonth() + 1, 1))
                    }
                    className="p-1 hover:bg-slate-100 rounded-lg"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                {myMonthShifts.length === 0 ? (
                  <div className="bg-white p-4 rounded-xl border border-slate-200 text-center text-slate-500">
                    Keine Einsätze in {monthLabel} eingetragen.
                  </div>
                ) : (
                  <div className="space-y-1.5">
                    {myMonthShifts.map(s => (
                      <div
                        key={s.id}
                        className="bg-white p-2.5 rounded-xl border border-slate-200 flex items-center justify-between text-[11px]"
                      >
                        <div className="min-w-0">
                          <div className="font-bold text-slate-900 truncate">
                            {s.clientName ||
                              clients.find(c => c.id === s.clientId)?.name ||
                              (s.type === 'U' ? 'Urlaub' : s.type === 'K' ? 'Krank' : 'Einsatz')}
                          </div>
                          <div className="text-[10px] text-slate-400">
                            {new Date(s.date + 'T12:00:00').toLocaleDateString('de-DE', {
                              weekday: 'short',
                              day: '2-digit',
                              month: '2-digit'
                            })}
                          </div>
                        </div>
                        <span className="font-mono font-bold text-brand-700 shrink-0 ml-2">
                          {s.type === 'U' || s.type === 'K' || s.type === 'Frei'
                            ? s.type
                            : `${s.startTime}–${s.endTime}`}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* TAB 4: MEINE KLIENTEN */}
            {mobileTab === 'clients' && (
              <div className="p-3.5 space-y-2.5 flex-1 overflow-y-auto text-xs">
                <div className="flex items-center justify-between bg-white p-2.5 rounded-xl border border-slate-200">
                  <span className="font-bold text-slate-900 flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5 text-brand-600" />
                    Meine Klienten ({myClients.length})
                  </span>
                  <span className="text-[10px] text-slate-500">Wetzlar & Umgebung</span>
                </div>

                {myClients.length === 0 ? (
                  <div className="bg-white p-4 rounded-xl border border-slate-200 text-center text-slate-500">
                    Noch keine Klienten fest zugeteilt.
                  </div>
                ) : (
                  myClients.map(c => (
                    <div
                      key={c.id}
                      className="bg-white p-3 rounded-xl border border-slate-200 space-y-2"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="font-bold text-slate-900 text-sm">{c.name}</div>
                          <div className="text-[11px] text-slate-500 flex items-center gap-1 mt-0.5">
                            <MapPin className="w-3 h-3 text-slate-400 shrink-0" strokeWidth={1.6} />
                            <span>{c.address || 'Adresse offen'}, {c.city}</span>
                          </div>
                        </div>
                        <span className="text-[10px] font-bold text-brand-700 bg-brand-50 px-2 py-0.5 rounded shrink-0">
                          PG {c.careLevel}
                        </span>
                      </div>

                      <div className="flex items-center justify-between text-[10px] text-slate-600 bg-slate-50 px-2.5 py-1.5 rounded-lg">
                        <span className="font-bold">{c.visitDays.join(', ')}</span>
                        <span className="font-mono font-bold text-brand-700">{c.preferredTime}</span>
                      </div>

                      {c.keyBox?.hasKey && (
                        <div className="bg-amber-50/70 border border-amber-200/70 px-2.5 py-1.5 rounded-lg text-[10px] flex items-center justify-between text-amber-900">
                          <span className="flex items-center gap-1 font-semibold">
                            <Key className="w-3 h-3 text-amber-600" />
                            Schlüsseltresor
                          </span>
                          <span className="font-mono font-bold">PIN {c.keyBox.pinCode}</span>
                        </div>
                      )}

                      {c.pets?.hasPet && (
                        <div className="bg-amber-50 border border-amber-200 px-2.5 py-1.5 rounded-lg text-[10px] font-medium text-amber-900">
                          Haustier: {c.pets.details || 'Ja'}
                        </div>
                      )}

                      <div className="grid grid-cols-2 gap-2">
                        <a
                          href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
                            `${c.address}, ${c.zip} ${c.city}`
                          )}`}
                          target="_blank"
                          rel="noreferrer"
                          className="py-1.5 px-2 bg-brand-50 hover:bg-brand-100 text-brand-800 rounded-lg text-center font-semibold text-[11px] flex items-center justify-center gap-1 border border-brand-200/60"
                        >
                          <Navigation className="w-3 h-3 text-brand-600" />
                          <span>Route</span>
                        </a>
                        <a
                          href={c.phone ? `tel:${c.phone}` : undefined}
                          className="py-1.5 px-2 bg-slate-50 hover:bg-slate-100 text-slate-700 rounded-lg text-center font-semibold text-[11px] flex items-center justify-center gap-1 border border-slate-200/80"
                        >
                          <Phone className="w-3 h-3 text-slate-500" />
                          <span>{c.phone || 'Kein Tel.'}</span>
                        </a>
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}

            {/* TAB 5: STUNDEN & URLAUB / KRANKMELDUNG */}
            {mobileTab === 'hours_leave' && (
              <div className="p-3.5 space-y-3 flex-1 overflow-y-auto text-xs">
                {reqSentMsg && (
                  <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 font-bold flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>{reqSentMsg}</span>
                  </div>
                )}

                {/* Arbeitszeitkonto */}
                {myTimeAccount && (
                  <div className="bg-white p-3 rounded-xl border border-slate-200 space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-slate-900 flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-brand-600" />
                        Stundenkonto ({monthPrefix})
                      </span>
                      <span
                        className={`font-mono tabular-nums font-semibold text-[11px] px-2 py-0.5 rounded ${
                          myTimeAccount.saldoHours >= 0
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-rose-100 text-rose-700'
                        }`}
                      >
                        {myTimeAccount.saldoHours > 0
                          ? `+${myTimeAccount.saldoHours}h`
                          : `${myTimeAccount.saldoHours}h`}
                      </span>
                    </div>
                    <div className="flex justify-between text-[11px] text-slate-600">
                      <span>Kundenzeit</span>
                      <span className="font-mono font-bold">{myTimeAccount.careHours}h</span>
                    </div>
                    <div className="flex justify-between text-[11px] text-slate-600">
                      <span>Fahrzeit (Zuhause ↔ Kunden)</span>
                      <span className="font-mono font-bold">+{myTimeAccount.travelHours}h</span>
                    </div>
                    <div className="pt-1 border-t border-slate-100 flex justify-between font-bold text-slate-900">
                      <span>Gesamt / Soll</span>
                      <span className="font-mono">
                        {myTimeAccount.totalWorkedHours}h / {myTimeAccount.sollHours}h
                      </span>
                    </div>
                  </div>
                )}

                {/* Resturlaub & Buttons */}
                <div className="bg-white p-3 rounded-xl border border-slate-200 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-900 flex items-center gap-1.5">
                      <Palmtree className="w-3.5 h-3.5 text-amber-600" />
                      Resturlaub
                    </span>
                    <span className="font-mono tabular-nums font-semibold text-brand-700">
                      {driver?.remainingVacationDays ?? 24} / {driver?.vacationDaysPerYear ?? 24} Tage
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setRequestFormType(prev => (prev === 'Urlaub' ? 'none' : 'Urlaub'))
                      }
                      className="py-2 px-2 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200 font-bold flex items-center justify-center gap-1"
                    >
                      <Palmtree className="w-3.5 h-3.5" />
                      <span>Urlaubsantrag</span>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setRequestFormType(prev => (prev === 'Krankheit' ? 'none' : 'Krankheit'))
                      }
                      className="py-2 px-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-800 border border-rose-200 font-bold flex items-center justify-center gap-1"
                    >
                      <HeartCrack className="w-3.5 h-3.5" />
                      <span>Krank melden</span>
                    </button>
                  </div>
                </div>

                {/* Request Form */}
                {requestFormType !== 'none' && (
                  <form
                    onSubmit={handleSubmitAbsenceRequest}
                    className="bg-white p-3 rounded-xl border border-brand-200 space-y-2.5"
                  >
                    <div className="font-bold text-slate-900">
                      {requestFormType === 'Urlaub' ? 'Urlaubsantrag stellen' : 'Krankmeldung senden'}
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="text-[10px] text-slate-500 block mb-0.5">Von</label>
                        <input
                          type="date"
                          required
                          value={reqStartDate}
                          onChange={e => setReqStartDate(e.target.value)}
                          className="w-full p-1.5 bg-slate-50 border border-slate-200 rounded-lg font-mono text-[11px]"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] text-slate-500 block mb-0.5">Bis</label>
                        <input
                          type="date"
                          required
                          value={reqEndDate}
                          onChange={e => setReqEndDate(e.target.value)}
                          className="w-full p-1.5 bg-slate-50 border border-slate-200 rounded-lg font-mono text-[11px]"
                        />
                      </div>
                    </div>
                    {requestFormType === 'Krankheit' && (
                      <label className="flex items-center gap-2 text-[11px] text-slate-700">
                        <input
                          type="checkbox"
                          checked={reqEau}
                          onChange={e => setReqEau(e.target.checked)}
                          className="rounded text-brand-600"
                        />
                        <span>eAU liegt vor / wird nachgereicht</span>
                      </label>
                    )}
                    <input
                      type="text"
                      value={reqNote}
                      onChange={e => setReqNote(e.target.value)}
                      placeholder="Bemerkung (optional)..."
                      className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg text-[11px]"
                    />
                    <button
                      type="submit"
                      className="w-full py-2 bg-brand-700 hover:bg-brand-800 text-white font-bold rounded-xl"
                    >
                      An Mehtap Sarac senden
                    </button>
                  </form>
                )}

                {/* Chat mit Mehtap Sarac (gespeichert) */}
                <form
                  onSubmit={e => {
                    e.preventDefault();
                    if (!msgText.trim() || !currentEmployeeId || !onSendMessageToAdmin) return;
                    onSendMessageToAdmin(currentEmployeeId, msgText.trim());
                    setMsgText('');
                  }}
                  className="bg-white p-3 rounded-xl border border-slate-200 space-y-2"
                >
                  <div className="font-bold text-slate-900 flex items-center justify-between">
                    <span className="flex items-center gap-1.5">
                      <MessageSquare className="w-3.5 h-3.5 text-brand-600" />
                      <span>Chat mit Mehtap Sarac</span>
                    </span>
                    <span className="text-[10px] text-slate-400 font-normal">
                      {myChatMessages.length} Nachrichten
                    </span>
                  </div>

                  <div className="max-h-36 overflow-y-auto space-y-1.5 bg-slate-50 p-2 rounded-lg border border-slate-100">
                    {myChatMessages.length === 0 ? (
                      <div className="text-[10px] text-slate-400 text-center py-2">
                        Noch keine Nachrichten. Verlauf wird gespeichert.
                      </div>
                    ) : (
                      myChatMessages.map(m => {
                        const isMine = m.senderRole === 'driver';
                        return (
                          <div
                            key={m.id}
                            className={`flex ${isMine ? 'justify-end' : 'justify-start'}`}
                          >
                            <div
                              className={`max-w-[85%] px-2.5 py-1.5 rounded-xl text-[11px] ${
                                isMine
                                  ? 'bg-brand-700 text-white'
                                  : 'bg-white border border-slate-200 text-slate-800'
                              }`}
                            >
                              <div className="text-[9px] opacity-75 font-bold">
                                {m.senderName} ·{' '}
                                {new Date(m.createdAt).toLocaleTimeString('de-DE', {
                                  hour: '2-digit',
                                  minute: '2-digit'
                                })}
                              </div>
                              <div>{m.text}</div>
                            </div>
                          </div>
                        );
                      })
                    )}
                  </div>

                  <div className="flex items-center gap-1.5">
                    <input
                      type="text"
                      value={msgText}
                      onChange={e => setMsgText(e.target.value)}
                      placeholder="Nachricht schreiben..."
                      className="flex-1 p-2 bg-slate-50 border border-slate-200 rounded-lg text-[11px]"
                    />
                    <button
                      type="submit"
                      disabled={!msgText.trim()}
                      className="p-2 bg-brand-700 hover:bg-brand-800 disabled:opacity-40 text-white font-bold rounded-lg"
                    >
                      <Send className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </form>

                {/* My Requests History */}
                <div className="bg-white p-3 rounded-xl border border-slate-200 space-y-2">
                  <div className="font-bold text-slate-800 text-[11px]">
                    Meine Anträge & Meldungen
                  </div>
                  {myAbsences.length === 0 ? (
                    <div className="text-[11px] text-slate-400">Noch keine Einträge.</div>
                  ) : (
                    myAbsences.map(a => (
                      <div
                        key={a.id}
                        className="p-2 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-between text-[11px]"
                      >
                        <div>
                          <div className="font-bold text-slate-800">{a.type}</div>
                          <div className="text-[10px] text-slate-500">
                            {a.startDate} – {a.endDate}
                          </div>
                        </div>
                        <span
                          className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                            a.status === 'genehmigt'
                              ? 'bg-emerald-100 text-emerald-800'
                              : a.status === 'abgelehnt'
                                ? 'bg-rose-100 text-rose-700'
                                : 'bg-amber-100 text-amber-800'
                          }`}
                        >
                          {a.status}
                        </span>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
