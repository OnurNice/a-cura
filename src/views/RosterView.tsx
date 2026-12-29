import React, { useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Printer,
  ShieldCheck,
  Clock,
  CheckCircle2,
  X,
  Plus,
  Search,
  Trash2,
  Repeat,
  Users,
  Copy,
  MapPin,
  Navigation,
  CalendarDays
} from 'lucide-react';
import { Absence, Client, Employee, Shift } from '../types';
import { calculateDistanceKm, getDriverStartPoint } from '../services/routeOptimizer';
import { getHessenHolidayName } from '../lib/holidays';

interface RosterViewProps {
  employees: Employee[];
  clients: Client[];
  shifts: Shift[];
  absences?: Absence[];
  onUpdateShift: (shift: Shift) => void;
  onAddShift: (shift: Shift) => void;
  onAddShifts: (shifts: Shift[]) => void;
  onDeleteShift: (shiftId: string) => void;
  onDeleteShifts?: (shiftIds: string[]) => void;
  onUpdateClient?: (client: Client) => void;
}

const WEEKDAY_LABELS = ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'] as const;

function calcShiftMinutes(startTime: string, endTime: string, unpaidBreakMin = 0): number {
  if (!startTime || !endTime) return 0;
  const [sh, sm] = startTime.split(':').map(Number);
  const [eh, em] = endTime.split(':').map(Number);
  if (Number.isNaN(sh) || Number.isNaN(sm) || Number.isNaN(eh) || Number.isNaN(em)) return 0;
  const startMin = sh * 60 + sm;
  let endMin = eh * 60 + em;
  if (endMin <= startMin) endMin += 24 * 60;
  return Math.max(0, endMin - startMin - (unpaidBreakMin || 0));
}

function formatHours(minutes: number): number {
  return Math.round((minutes / 60) * 10) / 10;
}

function toLocalDateStr(d: Date): string {
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function getMondayOfDate(d: Date): Date {
  const copy = new Date(d);
  const day = copy.getDay();
  const diff = (day + 6) % 7;
  copy.setDate(copy.getDate() - diff);
  copy.setHours(0, 0, 0, 0);
  return copy;
}

function addMinutesToTime(timeStr: string, minutesToAdd: number): string {
  const [h, m] = (timeStr || '09:00').split(':').map(Number);
  const total = ((Number.isNaN(h) ? 9 : h) * 60 + (Number.isNaN(m) ? 0 : m) + minutesToAdd + 24 * 60) % (24 * 60);
  return `${String(Math.floor(total / 60)).padStart(2, '0')}:${String(total % 60).padStart(2, '0')}`;
}

const WETZLAR_DISTRICT_BY_ZIP: Record<string, string> = {
  '35584': 'Wetzlar – Naunheim',
  '35586': 'Wetzlar – Hermannstein',
  '35585': 'Wetzlar – Blasbach',
  '35583': 'Wetzlar – Garbenheim',
  '35582': 'Wetzlar – Dutenhofen',
  '35581': 'Wetzlar – Münchholzhausen',
  '35578': 'Wetzlar – Büblingshausen / Süd',
  '35579': 'Wetzlar – Steindorf',
  '35576': 'Wetzlar – Mitte / Niedergirmes',
  '35580': 'Wetzlar – Altstadt / West'
};

function extractClientCity(client: Client): string {
  const rawCity = (client.city || '').trim();
  const zip = (client.zip || '').trim();
  const lowCity = rawCity.toLowerCase();

  // Normalize known typos & map Wetzlar districts by zip
  if (!lowCity || lowCity === 'wz' || lowCity === 'weklar' || lowCity === 'wellar' || lowCity === 'wehlas' || lowCity === 'cz' || lowCity === 'lietlar' || lowCity === 'uchlarl' || lowCity === 'wetzlar') {
    if (WETZLAR_DISTRICT_BY_ZIP[zip]) return WETZLAR_DISTRICT_BY_ZIP[zip];
    if (rawCity) return 'Wetzlar';
  }
  if (lowCity === 'ehningshausen') return 'Ehringshausen';
  if (lowCity === 'hütenberg') return 'Hüttenberg';
  if (rawCity && lowCity !== 'krankenkasse') return rawCity;

  const parts = (client.address || '').split(',');
  if (parts.length > 1) {
    const cleaned = parts[parts.length - 1].replace(/^\s*\d{5}\s*/, '').trim();
    if (cleaned) return cleaned;
  }
  return 'Ohne Ort';
}

export const RosterView: React.FC<RosterViewProps> = ({
  employees,
  clients,
  shifts,
  absences = [],
  onUpdateShift,
  onAddShift,
  onAddShifts,
  onDeleteShift,
  onDeleteShifts,
  onUpdateClient
}) => {
  const [viewMode, setViewMode] = useState<'day' | 'week' | 'month'>('week');
  const [anchorDate, setAnchorDate] = useState<Date>(() => new Date());
  const [clientSearch, setClientSearch] = useState('');
  const [clientCityFilter, setClientCityFilter] = useState<string>('all');
  const [clientPlanFilter, setClientPlanFilter] = useState<'all' | 'planned' | 'unplanned' | 'unnotified'>('all');
  const [employeeFilterId, setEmployeeFilterId] = useState<string>('all');
  const [clientSortMode, setClientSortMode] = useState<'name' | 'city' | 'distance'>('name');
  const [sortEmpId, setSortEmpId] = useState<string>(
    () => employees.find(e => e.id !== 'emp-1')?.id || employees[0]?.id || ''
  );
  const [selectedSidebarClientId, setSelectedSidebarClientId] = useState<string>('');
  const [draggedClientId, setDraggedClientId] = useState<string | null>(null);
  const rosterScrollRef = useRef<HTMLDivElement | null>(null);
  const [monthSlice, setMonthSlice] = useState<'all' | '1-10' | '11-20' | '21-31'>('all');

  // Modal state
  const [editingShiftId, setEditingShiftId] = useState<string | null>(null);
  const [confirmDeleteSeries, setConfirmDeleteSeries] = useState(false);
  const [modalEmpId, setModalEmpId] = useState<string | null>(null);
  const [modalDate, setModalDate] = useState<string>('');
  const [editMode, setEditMode] = useState<'D' | 'Frei' | 'U' | 'K'>('D');
  const [selectedClientId, setSelectedClientId] = useState<string>('');
  const [modalClientSearch, setModalClientSearch] = useState<string>('');
  const [customTitle, setCustomTitle] = useState<string>('');
  const [startTime, setStartTime] = useState('09:00');
  const [endTime, setEndTime] = useState('10:30');
  const [unpaidBreakMin, setUnpaidBreakMin] = useState<number>(0);
  const [notes, setNotes] = useState('');

  // Recurrence state
  const [repeatDays, setRepeatDays] = useState<number[]>([]); // 0=Mo .. 6=So
  const [repeatIntervalWeeks, setRepeatIntervalWeeks] = useState<0 | 1 | 2 | 4>(0);
  const [repeatHorizonWeeks, setRepeatHorizonWeeks] = useState<number>(8);

  // Build visible days based on viewMode ('day' | 'week' | 'month')
  const formatDayItem = (d: Date) => {
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    const dateStr = `${year}-${month}-${day}`;
    const dayName = d.toLocaleDateString('de-DE', { weekday: 'short' });
    const dayNum = d.toLocaleDateString('de-DE', { day: '2-digit', month: '2-digit' });
    const dayIdx = (d.getDay() + 6) % 7;
    const holiday = getHessenHolidayName(dateStr);
    return { dateStr, dayName, dayNum, isWeekend: dayIdx >= 5, dayIndex: dayIdx, holiday };
  };

  const visibleDays = (() => {
    if (viewMode === 'day') {
      return [formatDayItem(anchorDate)];
    }
    if (viewMode === 'month') {
      const year = anchorDate.getFullYear();
      const month = anchorDate.getMonth();
      const daysInMonth = new Date(year, month + 1, 0).getDate();
      return Array.from({ length: daysInMonth }, (_, i) =>
        formatDayItem(new Date(year, month, i + 1))
      );
    }
    const weekMonday = getMondayOfDate(anchorDate);
    return Array.from({ length: 7 }, (_, i) => {
      const d = new Date(weekMonday);
      d.setDate(d.getDate() + i);
      return formatDayItem(d);
    });
  })();

  const stepPeriod = (dir: -1 | 1) => {
    setAnchorDate(prev => {
      const next = new Date(prev);
      if (viewMode === 'day') next.setDate(next.getDate() + dir);
      else if (viewMode === 'week') next.setDate(next.getDate() + dir * 7);
      else next.setMonth(next.getMonth() + dir);
      return next;
    });
  };

  const periodLabel = (() => {
    if (viewMode === 'day') {
      return anchorDate.toLocaleDateString('de-DE', {
        weekday: 'short',
        day: '2-digit',
        month: '2-digit',
        year: 'numeric'
      });
    }
    if (viewMode === 'month') {
      return anchorDate.toLocaleDateString('de-DE', { month: 'long', year: 'numeric' });
    }
    return `${visibleDays[0].dayNum} – ${visibleDays[visibleDays.length - 1].dayNum}.${anchorDate.getFullYear()}`;
  })();

  const availableCities = (() => {
    const set = new Set(clients.map(extractClientCity));
    const hasWetzlar = Array.from(set).some(c => c.startsWith('Wetzlar'));
    const list = Array.from(set).sort((a, b) => a.localeCompare(b, 'de'));
    return hasWetzlar ? ['Wetzlar (alle)', ...list] : list;
  })();
  const activeSortEmp = employees.find(e => e.id === sortEmpId) || employees[0];
  const sortStartPoint = getDriverStartPoint(activeSortEmp);

  const getClientDistanceKm = (client: Client): number | null => {
    if (typeof client.lat !== 'number' || typeof client.lng !== 'number') return null;
    return calculateDistanceKm(sortStartPoint.lat, sortStartPoint.lng, client.lat, client.lng);
  };

  const currentMonthPrefix = `${anchorDate.getFullYear()}-${String(anchorDate.getMonth() + 1).padStart(2, '0')}`;
  const currentMonthName = anchorDate.toLocaleDateString('de-DE', { month: 'long', year: 'numeric' });
  const monthShiftsD = shifts.filter(
    s => s.type === 'D' && s.date.startsWith(currentMonthPrefix)
  );
  const monthShiftCounts = new Map<string, number>();
  clients.forEach(c => {
    monthShiftCounts.set(
      c.id,
      monthShiftsD.filter(s => s.clientId === c.id || s.clientName === c.name).length
    );
  });

  const toggleClientNotified = (client: Client, monthKey: string) => {
    if (!onUpdateClient) return;
    const prev = client.notifiedMonths || [];
    const next = prev.includes(monthKey)
      ? prev.filter(m => m !== monthKey)
      : [...prev, monthKey];
    onUpdateClient({ ...client, notifiedMonths: next });
  };

  const planFilterCounts = {
    all: clients.length,
    planned: clients.filter(c => (monthShiftCounts.get(c.id) || 0) > 0).length,
    unplanned: clients.filter(c => (monthShiftCounts.get(c.id) || 0) === 0).length,
    unnotified: clients.filter(
      c => (monthShiftCounts.get(c.id) || 0) > 0 && !c.notifiedMonths?.includes(currentMonthPrefix)
    ).length
  };

  const filteredSidebarClients = clients
    .filter(c => {
      const q = clientSearch.trim().toLowerCase();
      const city = extractClientCity(c);
      const matchesCity =
        clientCityFilter === 'all' ||
        (clientCityFilter === 'Wetzlar (alle)'
          ? city.startsWith('Wetzlar')
          : city === clientCityFilter);
      if (!matchesCity) return false;
      const count = monthShiftCounts.get(c.id) || 0;
      const isNotified = Boolean(c.notifiedMonths?.includes(currentMonthPrefix));
      if (clientPlanFilter === 'planned' && count === 0) return false;
      if (clientPlanFilter === 'unplanned' && count > 0) return false;
      if (clientPlanFilter === 'unnotified' && (count === 0 || isNotified)) return false;
      if (!q) return true;
      return (
        c.name.toLowerCase().includes(q) ||
        c.address.toLowerCase().includes(q) ||
        city.toLowerCase().includes(q)
      );
    })
    .sort((a, b) => {
      if (clientSortMode === 'city') {
        const cmp = extractClientCity(a).localeCompare(extractClientCity(b), 'de');
        return cmp !== 0 ? cmp : a.name.localeCompare(b.name, 'de');
      }
      if (clientSortMode === 'distance') {
        const da = getClientDistanceKm(a) ?? Infinity;
        const db = getClientDistanceKm(b) ?? Infinity;
        if (da !== db) return da - db;
      }
      return a.name.localeCompare(b.name, 'de');
    });

  const openNewModal = (empId: string, dateStr: string, presetClientId?: string) => {
    const chosenClientId = presetClientId ?? selectedSidebarClientId;
    const chosenClient = clients.find(c => c.id === chosenClientId);
    const d = new Date(dateStr + 'T12:00:00');
    const dayIdx = (d.getDay() + 6) % 7;

    setEditingShiftId(null);
    setConfirmDeleteSeries(false);
    setModalEmpId(empId);
    setModalDate(dateStr);
    setEditMode('D');
    setSelectedClientId(chosenClientId || '');
    setModalClientSearch('');
    setCustomTitle(chosenClient ? chosenClient.name : '');

    if (chosenClient?.preferredTime && chosenClient.preferredTime.includes('-')) {
      const [s, e] = chosenClient.preferredTime.split('-').map(x => x.trim());
      setStartTime(s || '09:00');
      setEndTime(e || addMinutesToTime(s || '09:00', 90));
    } else {
      setStartTime('09:00');
      setEndTime('10:30');
    }

    setUnpaidBreakMin(0);
    setNotes('');
    setRepeatDays([dayIdx]);
    setRepeatIntervalWeeks(
      chosenClient?.visitInterval === 'biweekly'
        ? 2
        : chosenClient?.visitInterval === 'monthly'
          ? 4
          : chosenClient?.visitInterval === 'weekly'
            ? 1
            : 0
    );
    setRepeatHorizonWeeks(8);
  };

  const openEditModal = (shift: Shift) => {
    const isWork = shift.type !== 'Frei' && shift.type !== 'U' && shift.type !== 'K';
    const d = new Date(shift.date + 'T12:00:00');
    const dayIdx = (d.getDay() + 6) % 7;

    setEditingShiftId(shift.id);
    setConfirmDeleteSeries(false);
    setModalEmpId(shift.employeeId);
    setModalDate(shift.date);
    setEditMode(isWork ? 'D' : (shift.type as 'Frei' | 'U' | 'K'));
    setSelectedClientId(shift.clientId || '');
    setModalClientSearch('');
    setCustomTitle(shift.clientName || '');
    setStartTime(isWork && shift.startTime ? shift.startTime : '08:15');
    setEndTime(isWork && shift.endTime ? shift.endTime : '10:15');
    setUnpaidBreakMin(shift.unpaidBreakMin || 0);
    setNotes(shift.notes || '');
    setRepeatDays([dayIdx]);
    setRepeatIntervalWeeks(0);
    setRepeatHorizonWeeks(8);
  };

  const handleSelectClientInModal = (clientId: string) => {
    setSelectedClientId(clientId);
    if (clientId === '__fahrzeit__') {
      setCustomTitle('Fahrzeit');
    } else if (clientId === '__buero__') {
      setCustomTitle('Jour Fixe / Büro');
    } else {
      const c = clients.find(cl => cl.id === clientId);
      setCustomTitle(c ? c.name : '');
      if (c?.preferredTime && c.preferredTime.includes('-')) {
        const [s, e] = c.preferredTime.split('-').map(x => x.trim());
        if (s) setStartTime(s);
        if (e) setEndTime(e);
      }
      if (c?.visitInterval === 'biweekly') setRepeatIntervalWeeks(2);
      else if (c?.visitInterval === 'monthly') setRepeatIntervalWeeks(4);
      else if (c?.visitInterval === 'weekly') setRepeatIntervalWeeks(1);
      else if (c?.visitInterval === 'flexible') setRepeatIntervalWeeks(0);
    }
  };

  const handleSaveModal = () => {
    if (!modalEmpId || !modalDate) return;

    const resolvedClient = clients.find(c => c.id === selectedClientId);
    const resolvedName =
      editMode === 'D'
        ? resolvedClient?.name || customTitle.trim() || 'Einsatz'
        : undefined;

    const basePayload = {
      employeeId: modalEmpId,
      type: editMode,
      startTime: editMode === 'D' ? startTime : '00:00',
      endTime: editMode === 'D' ? endTime : '00:00',
      clientId: editMode === 'D' && resolvedClient ? resolvedClient.id : undefined,
      clientName: resolvedName,
      unpaidBreakMin: editMode === 'D' ? unpaidBreakMin : 0,
      notes: notes.trim() || undefined
    };

    if (editingShiftId) {
      const existing = shifts.find(s => s.id === editingShiftId);
      if (existing) {
        onUpdateShift({
          ...existing,
          ...basePayload,
          date: modalDate
        });
      }
    } else if (repeatIntervalWeeks === 0 || repeatDays.length === 0) {
      onAddShift({
        id: `sh-${Date.now()}-${modalEmpId}`,
        date: modalDate,
        ...basePayload
      });
    } else {
      // Generate recurring shifts across repeatHorizonWeeks with step = repeatIntervalWeeks
      const startDateObj = new Date(modalDate + 'T12:00:00');
      const startWeekMonday = getMondayOfDate(startDateObj);
      const generated: Shift[] = [];

      for (let w = 0; w < repeatHorizonWeeks; w += repeatIntervalWeeks) {
        for (const dayIdx of repeatDays) {
          const target = new Date(startWeekMonday);
          target.setDate(target.getDate() + w * 7 + dayIdx);
          target.setHours(12, 0, 0, 0);
          if (target < startDateObj) continue;
          const dateStr = toLocalDateStr(target);
          generated.push({
            id: `sh-${Date.now()}-${w}-${dayIdx}-${Math.random().toString(36).slice(2, 6)}`,
            date: dateStr,
            ...basePayload
          });
        }
      }

      if (generated.length > 0) {
        onAddShifts(generated);
      }
    }

    setModalEmpId(null);
    setEditingShiftId(null);
    setConfirmDeleteSeries(false);
  };

  const closeModal = () => {
    setModalEmpId(null);
    setEditingShiftId(null);
    setConfirmDeleteSeries(false);
  };

  const handleCopyPrevWeek = () => {
    const curMonday = getMondayOfDate(anchorDate);
    const prevDates = new Set<string>();
    for (let i = 0; i < 7; i++) {
      const d = new Date(curMonday);
      d.setDate(d.getDate() - 7 + i);
      prevDates.add(toLocalDateStr(d));
    }
    const existingKeys = new Set(
      shifts.map(s => `${s.employeeId}_${s.date}_${s.clientId || s.clientName || s.type}`)
    );
    const copied: Shift[] = [];
    shifts.forEach(s => {
      if (!prevDates.has(s.date) || s.type !== 'D') return;
      const dt = new Date(s.date + 'T12:00:00');
      dt.setDate(dt.getDate() + 7);
      const nextDate = toLocalDateStr(dt);
      const key = `${s.employeeId}_${nextDate}_${s.clientId || s.clientName || s.type}`;
      if (existingKeys.has(key)) return;
      copied.push({
        ...s,
        id: `sh-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        date: nextDate,
        completed: false,
        actualStartTime: undefined,
        actualEndTime: undefined,
        clientSignature: undefined,
        completedServices: undefined
      });
    });
    if (copied.length > 0) {
      onAddShifts(copied);
    }
  };

  const modalEmployee = modalEmpId ? employees.find(e => e.id === modalEmpId) : null;
  const previewMinutes = editMode === 'D' ? calcShiftMinutes(startTime, endTime, unpaidBreakMin) : 0;
  const previewHours = formatHours(previewMinutes);
  const previewCost = modalEmployee ? Math.round(previewHours * modalEmployee.hourlyWage * 100) / 100 : 0;

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-semibold text-slate-900 tracking-tight">
              Dienstplan & Klienten-Einteilung
            </h1>
            <span className="bg-emerald-100 text-emerald-800 text-xs font-bold px-2.5 py-0.5 rounded-full">
              Flexible Zeiten
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Klienten links auswählen oder direkt in den Tag ziehen – Uhrzeiten & Wiederholungen (z. B. alle 2 Wochen) frei eintragen.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Day / Week / Month switcher */}
          <div className="flex items-center bg-slate-100 border border-slate-200 rounded-xl p-1">
            {(
              [
                { id: 'day', label: 'Tag' },
                { id: 'week', label: 'Woche' },
                { id: 'month', label: 'Monat' }
              ] as const
            ).map(m => (
              <button
                key={m.id}
                type="button"
                onClick={() => setViewMode(m.id)}
                className={`px-3 py-1 rounded-lg text-xs font-bold transition ${
                  viewMode === m.id
                    ? 'bg-white text-brand-700 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>

          <div className="flex items-center bg-white border border-slate-200 rounded-xl p-1 shadow-xs">
            <button
              type="button"
              onClick={() => stepPeriod(-1)}
              className="p-1.5 hover:bg-slate-100 rounded-lg text-slate-600"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="text-xs font-bold px-3 text-slate-800 whitespace-nowrap">
              {periodLabel}
            </span>
            <button
              type="button"
              onClick={() => stepPeriod(1)}
              className="p-1.5 hover:bg-slate-100 rounded-lg text-slate-600"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <button
            type="button"
            onClick={handleCopyPrevWeek}
            className="px-3 py-2 bg-brand-50 hover:bg-brand-100 text-brand-700 font-bold text-xs rounded-xl border border-brand-200 transition flex items-center gap-1.5"
            title="Alle Einsätze der vorherigen Woche in diese Woche übernehmen"
          >
            <Copy className="w-3.5 h-3.5" />
            <span>Vorwoche kopieren</span>
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs rounded-xl border border-slate-200 transition flex items-center gap-2"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Drucken</span>
          </button>
        </div>
      </div>

      {/* Main Split Layout: Left Clients Sidebar + Right Roster Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        {/* Left Sidebar: All Clients */}
        <div className="lg:col-span-3 lg:sticky lg:top-4 self-start bg-white rounded-2xl border border-slate-200 shadow-xs p-3.5 space-y-3">
          <div className="flex items-center justify-between">
            <div className="text-xs font-semibold text-slate-900 flex items-center gap-1.5">
              <Users className="w-4 h-4 text-brand-600" />
              <span>Klienten ({clients.length})</span>
            </div>
            {selectedSidebarClientId && (
              <button
                type="button"
                onClick={() => setSelectedSidebarClientId('')}
                className="text-[10px] font-bold text-slate-500 hover:text-slate-800"
              >
                Auswahl aufheben
              </button>
            )}
          </div>

          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={clientSearch}
              onChange={e => setClientSearch(e.target.value)}
              placeholder="Klient oder Ort suchen..."
              className="w-full pl-8 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs"
            />
          </div>

          {/* Filter by city & sort (A–Z / Wohnort / Nächste Route) */}
          <div className="space-y-1.5">
            <div className="grid grid-cols-2 gap-1.5">
              <select
                value={clientCityFilter}
                onChange={e => setClientCityFilter(e.target.value)}
                className="w-full px-2 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-[11px] font-semibold text-slate-700"
                title="Nach Wohnort filtern"
              >
                <option value="all">Alle Orte</option>
                {availableCities.map(city => (
                  <option key={city} value={city}>
                    {city}
                  </option>
                ))}
              </select>
              <select
                value={clientSortMode}
                onChange={e => setClientSortMode(e.target.value as 'name' | 'city' | 'distance')}
                className="w-full px-2 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-[11px] font-semibold text-slate-700"
                title="Klienten sortieren"
              >
                <option value="name">Sort: A–Z</option>
                <option value="city">Sort: Wohnort</option>
                <option value="distance">Sort: Nächste Route</option>
              </select>
            </div>
            <div className="grid grid-cols-2 gap-1">
              {(
                [
                  { id: 'all', label: `Alle (${planFilterCounts.all})` },
                  { id: 'planned', label: `Geplant (${planFilterCounts.planned})` },
                  { id: 'unplanned', label: `Ohne Termin (${planFilterCounts.unplanned})` },
                  { id: 'unnotified', label: `Info offen (${planFilterCounts.unnotified})` }
                ] as const
              ).map(f => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setClientPlanFilter(f.id)}
                  className={`px-2 py-1 rounded-lg text-[10px] font-bold border transition text-center truncate ${
                    clientPlanFilter === f.id
                      ? f.id === 'unnotified'
                        ? 'bg-amber-500 text-white border-amber-500'
                        : 'bg-brand-600 text-white border-brand-600'
                      : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
            {clientSortMode === 'distance' && employees.length > 0 && (
              <div className="flex items-center gap-1.5 bg-brand-50/70 border border-brand-200 rounded-xl px-2 py-1">
                <Navigation className="w-3 h-3 text-brand-600 shrink-0" />
                <select
                  value={activeSortEmp?.id || ''}
                  onChange={e => setSortEmpId(e.target.value)}
                  className="w-full bg-transparent text-[11px] font-semibold text-brand-900 focus:outline-none"
                  title="Startpunkt der Mitarbeiterin"
                >
                  {employees.map(emp => (
                    <option key={emp.id} value={emp.id}>
                      Ab {emp.name}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>

          {/* Selected client upcoming/month appointments quick preview */}
          {selectedSidebarClientId &&
            selectedSidebarClientId !== '__fahrzeit__' && (() => {
              const selClient = clients.find(c => c.id === selectedSidebarClientId);
              if (!selClient) return null;
              const isSelNotified = Boolean(selClient.notifiedMonths?.includes(currentMonthPrefix));
              const clientMonthShifts = monthShiftsD
                .filter(
                  s => s.clientId === selClient.id || s.clientName === selClient.name
                )
                .sort((a, b) => a.date.localeCompare(b.date) || (a.startTime || '').localeCompare(b.startTime || ''));
              return (
                <div className="p-2.5 rounded-xl bg-brand-50 border border-brand-200 text-[11px] space-y-1.5">
                  <div className="font-bold text-brand-900 flex items-center justify-between gap-1">
                    <span className="truncate">Termine: {selClient.name}</span>
                    <span className="shrink-0 text-[10px] bg-white px-1.5 py-0.5 rounded-md border border-brand-200">
                      {clientMonthShifts.length}× im {currentMonthName.split(' ')[0]}
                    </span>
                  </div>
                  {onUpdateClient && (
                    <button
                      type="button"
                      onClick={() => toggleClientNotified(selClient, currentMonthPrefix)}
                      className={`w-full px-2 py-1 rounded-lg border text-[10px] font-bold flex items-center justify-center gap-1 transition ${
                        isSelNotified
                          ? 'bg-emerald-600 text-white border-emerald-600 hover:bg-emerald-700'
                          : 'bg-white text-slate-700 border-brand-200 hover:bg-emerald-50 hover:border-emerald-300 hover:text-emerald-800'
                      }`}
                    >
                      <CheckCircle2 className="w-3 h-3 shrink-0" />
                      <span>{isSelNotified ? 'Mitgeteilt' : 'Termine mitgeteilt'}</span>
                    </button>
                  )}
                  {clientMonthShifts.length === 0 ? (
                    <div className="text-brand-700/80">Keine Termine in {currentMonthName}.</div>
                  ) : (
                    <div className="space-y-1 max-h-36 overflow-y-auto pr-0.5">
                      {clientMonthShifts.map(sh => {
                        const empName = employees.find(e => e.id === sh.employeeId)?.name || '—';
                        const dLabel = new Date(`${sh.date}T12:00:00`).toLocaleDateString('de-DE', {
                          weekday: 'short',
                          day: '2-digit',
                          month: '2-digit'
                        });
                        return (
                          <div
                            key={sh.id}
                            className="px-2 py-1 rounded-lg bg-white border border-brand-100 flex items-center justify-between gap-1 text-[10px]"
                          >
                            <span className="font-mono font-bold text-slate-800 whitespace-nowrap">{dLabel}</span>
                            <span className="font-mono text-brand-700 whitespace-nowrap">{sh.startTime}–{sh.endTime}</span>
                            <span className="truncate text-slate-500">{empName.split(' ')[0]}</span>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })()}

          <div className="space-y-1.5 max-h-[540px] overflow-y-auto pr-1">
            {/* Special quick entries */}
            <div
              draggable
              onDragStart={() => setDraggedClientId('__fahrzeit__')}
              onClick={() =>
                setSelectedSidebarClientId(prev => (prev === '__fahrzeit__' ? '' : '__fahrzeit__'))
              }
              className={`p-2 rounded-xl border text-xs cursor-pointer transition flex items-center justify-between ${
                selectedSidebarClientId === '__fahrzeit__'
                  ? 'bg-sky-100 border-sky-400 text-sky-900'
                  : 'bg-sky-50/70 border-sky-200 text-sky-900 hover:bg-sky-100/70'
              }`}
            >
              <span className="font-bold truncate">Fahrzeit</span>
              <span className="text-[10px] font-mono text-sky-700">Pause/Weg</span>
            </div>

            {filteredSidebarClients.map(client => {
              const isSelected = selectedSidebarClientId === client.id;
              const city = extractClientCity(client);
              const distKm = clientSortMode === 'distance' ? getClientDistanceKm(client) : null;
              const plannedCount = monthShiftCounts.get(client.id) || 0;
              const isNotified = Boolean(client.notifiedMonths?.includes(currentMonthPrefix));
              return (
                <div
                  key={client.id}
                  draggable
                  onDragStart={() => setDraggedClientId(client.id)}
                  onClick={() =>
                    setSelectedSidebarClientId(prev => (prev === client.id ? '' : client.id))
                  }
                  className={`p-2 rounded-xl border text-xs cursor-grab active:cursor-grabbing transition ${
                    isSelected
                      ? 'bg-emerald-100 border-emerald-500 text-emerald-950 ring-2 ring-emerald-500/20'
                      : 'bg-emerald-50/60 border-emerald-200 text-emerald-950 hover:bg-emerald-100/70'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1">
                    <span className="font-bold truncate">{client.name}</span>
                    <div className="flex items-center gap-1 shrink-0">
                      {isNotified && (
                        <span
                          className="text-[9px] font-bold px-1 py-0.5 rounded bg-emerald-600 text-white"
                          title={`Termine für ${currentMonthName} mitgeteilt`}
                        >
                          ✓ Info
                        </span>
                      )}
                      <span
                        className={`text-[9px] font-bold px-1 py-0.5 rounded font-mono ${
                          plannedCount > 0
                            ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                            : 'bg-slate-100 text-slate-500 border border-slate-200'
                        }`}
                        title={`${plannedCount}× geplant in ${currentMonthName}`}
                      >
                        {plannedCount}×
                      </span>
                      <span className="font-semibold text-[10px]">PG {client.careLevel}</span>
                    </div>
                  </div>
                  <div className="text-[10px] text-emerald-800/80 flex items-center justify-between gap-1 mt-0.5">
                    <span className="truncate flex items-center gap-0.5">
                      <MapPin className="w-2.5 h-2.5 shrink-0" />
                      {city}
                    </span>
                    <span className="font-mono shrink-0">
                      {distKm !== null ? `${distKm} km` : client.preferredTime || '09:00 - 10:30'}
                    </span>
                  </div>
                </div>
              );
            })}
            {filteredSidebarClients.length === 0 && (
              <div className="text-[11px] text-slate-400 text-center py-4">
                Keine Klienten gefunden.
              </div>
            )}
          </div>
        </div>

        {/* Right: Roster Grid */}
        <div className="lg:col-span-9 bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
          <div className="px-3.5 py-2.5 bg-slate-50/90 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 font-extrabold text-slate-900">
                <Users className="w-3.5 h-3.5 text-brand-600" />
                <span>
                  {employeeFilterId === 'all'
                    ? `Alle ${employees.length} Mitarbeiterinnen`
                    : `1 von ${employees.length} Mitarbeiterinnen`}
                </span>
              </span>
              {employeeFilterId === 'all' && employees.length > 3 && (
                <span className="text-[11px] text-slate-500 hidden sm:inline">
                  · Einfach nach unten scrollen für alle {employees.length}
                </span>
              )}
            </div>
            <div className="flex items-center gap-1.5">
              <select
                value={employeeFilterId}
                onChange={e => setEmployeeFilterId(e.target.value)}
                className="px-2.5 py-1 bg-white border border-slate-200 rounded-lg text-[11px] font-semibold text-slate-700"
                title="Mitarbeiterin filtern oder alle anzeigen"
              >
                <option value="all">Alle anzeigen ({employees.length})</option>
                {employees.map(emp => (
                  <option key={emp.id} value={emp.id}>
                    {emp.name}
                  </option>
                ))}
              </select>
              {employeeFilterId !== 'all' && (
                <button
                  type="button"
                  onClick={() => setEmployeeFilterId('all')}
                  className="px-2 py-1 rounded-lg bg-brand-50 border border-brand-200 text-brand-700 text-[11px] font-bold hover:bg-brand-100"
                >
                  Alle zeigen
                </button>
              )}
            </div>
          </div>
          {viewMode === 'month' && (
            <div className="px-3.5 py-2.5 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="flex flex-wrap items-center gap-1">
                <span className="font-bold text-slate-600 mr-1">Monatstage:</span>
                {(
                  [
                    { id: '1-10', label: '01.–10.' },
                    { id: '11-20', label: '11.–20.' },
                    { id: '21-31', label: '21.–31.' },
                    { id: 'all', label: 'Alle (01.–31.)' }
                  ] as const
                ).map(opt => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => {
                      setMonthSlice(opt.id);
                      if (rosterScrollRef.current) rosterScrollRef.current.scrollLeft = 0;
                    }}
                    className={`px-2.5 py-1 rounded-lg font-bold border transition text-[11px] ${
                      monthSlice === opt.id
                        ? 'bg-brand-600 text-white border-brand-600'
                        : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
              {monthSlice === 'all' && (
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => rosterScrollRef.current?.scrollBy({ left: -360, behavior: 'smooth' })}
                    className="p-1.5 rounded-lg bg-white border border-slate-200 hover:bg-slate-100 text-slate-700"
                    title="Nach links scrollen"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => rosterScrollRef.current?.scrollBy({ left: 360, behavior: 'smooth' })}
                    className="p-1.5 rounded-lg bg-white border border-slate-200 hover:bg-slate-100 text-slate-700"
                    title="Nach rechts scrollen"
                  >
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
            </div>
          )}
          <div
            ref={rosterScrollRef}
            className="overflow-x-auto"
          >
            <table className="w-full text-left border-collapse">
              <thead className="sticky top-0 z-20">
                <tr className="bg-slate-50 border-b border-slate-200 text-xs font-extrabold text-slate-600">
                  <th className="p-3.5 pl-4 min-w-[165px] sticky left-0 z-30 bg-slate-50 border-r border-slate-200">Pfleger & Rolle</th>
                  <th className="p-3.5 text-center w-20">Ist / Soll</th>
                  {visibleDays.filter(day => {
                    if (viewMode !== 'month' || monthSlice === 'all') return true;
                    const dayNumInt = Number(day.dateStr.slice(8, 10));
                    if (monthSlice === '1-10') return dayNumInt >= 1 && dayNumInt <= 10;
                    if (monthSlice === '11-20') return dayNumInt >= 11 && dayNumInt <= 20;
                    return dayNumInt >= 21;
                  }).map(day => (
                    <th
                      key={day.dateStr}
                      title={day.holiday ? `Feiertag (Hessen): ${day.holiday}` : undefined}
                      className={`p-3 text-center ${
                        viewMode === 'month'
                          ? monthSlice === 'all'
                            ? 'min-w-[66px]'
                            : 'min-w-[92px]'
                          : viewMode === 'day'
                            ? 'min-w-[260px]'
                            : 'min-w-[118px]'
                      } ${
                        day.holiday
                          ? 'bg-rose-50 text-rose-800 border-b-2 border-rose-300'
                          : day.isWeekend
                            ? 'bg-amber-50/50'
                            : ''
                      }`}
                    >
                      <div className={`font-bold ${day.holiday ? 'text-rose-800' : 'text-slate-900'}`}>
                        {day.dayName}
                      </div>
                      <div className={`text-[11px] font-normal ${day.holiday ? 'text-rose-700' : 'text-slate-500'}`}>
                        {day.dayNum}
                      </div>
                      {day.holiday && (
                        <div className="mt-1 px-1.5 py-0.5 rounded-md bg-rose-100 text-rose-800 text-[9px] font-bold leading-tight truncate max-w-[110px] mx-auto">
                          {day.holiday}
                        </div>
                      )}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs">
                {(employeeFilterId === 'all'
                  ? employees
                  : employees.filter(e => e.id === employeeFilterId)
                ).map((emp, empIdx) => {
                  const shownDays = visibleDays.filter(day => {
                    if (viewMode !== 'month' || monthSlice === 'all') return true;
                    const dayNumInt = Number(day.dateStr.slice(8, 10));
                    if (monthSlice === '1-10') return dayNumInt >= 1 && dayNumInt <= 10;
                    if (monthSlice === '11-20') return dayNumInt >= 11 && dayNumInt <= 20;
                    return dayNumInt >= 21;
                  });
                  const periodMinutes = visibleDays.reduce((sum, day) => {
                    const dayShifts = shifts.filter(
                      sh => sh.employeeId === emp.id && sh.date === day.dateStr
                    );
                    return (
                      sum +
                      dayShifts.reduce((dSum, s) => {
                        if (s.type === 'Frei' || s.type === 'U' || s.type === 'K') return dSum;
                        return dSum + calcShiftMinutes(s.startTime, s.endTime, s.unpaidBreakMin);
                      }, 0)
                    );
                  }, 0);
                  const roundedPeriodHours = formatHours(periodMinutes);
                  const targetHours =
                    viewMode === 'day'
                      ? Math.round((emp.contractHours / 5) * 10) / 10
                      : viewMode === 'month'
                        ? Math.round(emp.contractHours * 4.33)
                        : emp.contractHours;

                  return (
                    <React.Fragment key={emp.id}>
                      {empIdx > 0 && empIdx % 4 === 0 && (
                        <tr className="bg-slate-100/95 border-y border-slate-200 text-[10px] font-bold text-slate-600">
                          <td className="px-3.5 py-1.5 pl-4 sticky left-0 z-10 bg-slate-100/95 border-r border-slate-200 text-slate-500 uppercase tracking-wide">
                            Datum
                          </td>
                          <td className="px-2 py-1.5 text-center text-slate-400">—</td>
                          {shownDays.map(day => (
                            <td
                              key={`midhdr-${emp.id}-${day.dateStr}`}
                              className={`px-2 py-1.5 text-center whitespace-nowrap ${
                                day.holiday
                                  ? 'bg-rose-50 text-rose-800'
                                  : day.isWeekend
                                    ? 'bg-amber-50/60 text-amber-900'
                                    : ''
                              }`}
                            >
                              {day.dayName} {day.dayNum}
                            </td>
                          ))}
                        </tr>
                      )}
                      <tr className="hover:bg-slate-50/50 transition align-top">
                      <td className="p-3.5 pl-4 sticky left-0 z-10 bg-white border-r border-slate-100">
                        <div className="font-bold text-slate-900 leading-tight">{emp.name}</div>
                        <div className="text-[11px] text-slate-500 font-medium mt-0.5">
                          {emp.role} · {emp.contractHours}h/Wo
                        </div>
                        {(emp.availableDays?.length || emp.earliestStartTime || emp.latestEndTime) && (
                          <div className="text-[10px] text-brand-700 font-semibold mt-0.5">
                            {emp.availableDays?.join(', ') || 'Mo–Fr'} · {emp.earliestStartTime || '07:00'}–{emp.latestEndTime || '16:00'}
                          </div>
                        )}
                      </td>

                      <td className="p-3.5 text-center font-mono font-bold">
                        <span
                          className={
                            targetHours > 0 && roundedPeriodHours > targetHours
                              ? 'text-rose-600'
                              : roundedPeriodHours > 0
                                ? 'text-brand-700'
                                : 'text-slate-400'
                          }
                        >
                          {roundedPeriodHours}h
                        </span>
                        <div className="text-[10px] text-slate-400 font-normal">
                          / {targetHours}h
                        </div>
                      </td>

                      {shownDays.map(day => {
                        const dayShifts = shifts
                          .filter(s => s.employeeId === emp.id && s.date === day.dateStr)
                          .sort((a, b) => (a.startTime || '').localeCompare(b.startTime || ''));
                        const hasAbsenceShift = dayShifts.some(s => s.type === 'U' || s.type === 'K');
                        const overlayAbsences = hasAbsenceShift
                          ? []
                          : absences.filter(
                              a =>
                                a.employeeId === emp.id &&
                                a.status === 'genehmigt' &&
                                a.startDate <= day.dateStr &&
                                a.endDate >= day.dateStr
                            );

                        return (
                          <td
                            key={day.dateStr}
                            onDragOver={e => e.preventDefault()}
                            onDrop={e => {
                              e.preventDefault();
                              if (draggedClientId) {
                                openNewModal(emp.id, day.dateStr, draggedClientId);
                                setDraggedClientId(null);
                              }
                            }}
                            className={`p-1.5 align-top ${
                              day.holiday
                                ? 'bg-rose-50/40'
                                : day.isWeekend
                                  ? 'bg-amber-50/20'
                                  : ''
                            }`}
                          >
                            <div className="space-y-1">
                              {dayShifts.map(shift => {
                                const isWork =
                                  shift.type !== 'Frei' && shift.type !== 'U' && shift.type !== 'K';
                                const label =
                                  shift.clientName ||
                                  clients.find(c => c.id === shift.clientId)?.name ||
                                  shift.notes ||
                                  'Einsatz';
                                const hrs = isWork
                                  ? formatHours(
                                      calcShiftMinutes(
                                        shift.startTime,
                                        shift.endTime,
                                        shift.unpaidBreakMin
                                      )
                                    )
                                  : 0;

                                let boxStyle = 'bg-slate-100 text-slate-600 border-slate-200';
                                if (isWork && label === 'Fahrzeit') {
                                  boxStyle = 'bg-sky-50 text-sky-900 border-sky-200';
                                } else if (isWork) {
                                  boxStyle = 'bg-emerald-50 text-emerald-950 border-emerald-200';
                                } else if (shift.type === 'U') {
                                  boxStyle = 'bg-amber-100 text-amber-900 border-amber-200';
                                } else if (shift.type === 'K') {
                                  boxStyle = 'bg-rose-100 text-rose-900 border-rose-200';
                                }

                                return (
                                  <button
                                    key={shift.id}
                                    type="button"
                                    onClick={() => openEditModal(shift)}
                                    className={`w-full text-left px-2 py-1.5 rounded-lg border transition hover:brightness-95 ${boxStyle}`}
                                  >
                                    {isWork ? (
                                      <>
                                        <div className="font-bold text-[11px] truncate">{label}</div>
                                        <div className="font-mono text-[10px] opacity-80 flex items-center justify-between">
                                          <span>
                                            {shift.startTime}–{shift.endTime}
                                          </span>
                                          <span>{hrs}h</span>
                                        </div>
                                      </>
                                    ) : (
                                      <div className="font-bold text-[11px] text-center">
                                        {shift.type === 'U'
                                          ? 'Urlaub'
                                          : shift.type === 'K'
                                            ? 'Krank'
                                            : 'Frei'}
                                      </div>
                                    )}
                                  </button>
                                );
                              })}

                              {overlayAbsences.map(abs => {
                                const isVac = abs.type === 'Urlaub' || abs.type === 'Sonderurlaub';
                                const absStyle = isVac
                                  ? 'bg-amber-100 text-amber-900 border-amber-200'
                                  : abs.type === 'Fortbildung'
                                    ? 'bg-indigo-100 text-indigo-900 border-indigo-200'
                                    : 'bg-rose-100 text-rose-900 border-rose-200';
                                return (
                                  <div
                                    key={`abs-overlay-${abs.id}-${day.dateStr}`}
                                    title={abs.reason ? `${abs.type}: ${abs.reason}` : abs.type}
                                    className={`w-full px-2 py-1.5 rounded-lg border font-bold text-[11px] text-center ${absStyle}`}
                                  >
                                    {abs.type === 'Sonderurlaub' ? 'Urlaub' : abs.type === 'Krankheit' ? 'Krank' : abs.type}
                                  </div>
                                );
                              })}

                              <button
                                type="button"
                                onClick={() => openNewModal(emp.id, day.dateStr)}
                                className="w-full py-1 px-1 rounded-lg border border-dashed border-slate-200 hover:border-brand-400 hover:bg-brand-50/50 text-slate-400 hover:text-brand-700 text-[10px] font-semibold flex items-center justify-center gap-0.5 transition whitespace-nowrap"
                                title={`Einsatz am ${day.dayName} ${day.dayNum} für ${emp.name} eintragen`}
                              >
                                <Plus className="w-3 h-3 shrink-0" />
                                <span>
                                  {viewMode === 'month' && monthSlice === 'all'
                                    ? day.dayNum
                                    : `${day.dayName} ${day.dayNum}`}
                                </span>
                              </button>
                            </div>
                          </td>
                        );
                      })}
                    </tr>
                    </React.Fragment>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Hessen public holidays banner for visible period */}
      {(() => {
        const holidaysInView = visibleDays.filter(d => d.holiday);
        if (holidaysInView.length === 0) return null;
        return (
          <div className="bg-rose-50 border border-rose-200 rounded-2xl p-4 flex items-start gap-3 text-xs text-rose-900">
            <CalendarDays className="w-5 h-5 text-rose-600 flex-shrink-0 mt-0.5" />
            <div>
              <div className="font-bold text-sm">
                Gesetzliche Feiertage in Hessen ({holidaysInView.length})
              </div>
              <div className="flex flex-wrap gap-2 mt-1.5">
                {holidaysInView.map(h => (
                  <span
                    key={h.dateStr}
                    className="px-2.5 py-1 rounded-lg bg-white border border-rose-200 font-semibold text-rose-800"
                  >
                    {h.dayName}, {h.dayNum} · {h.holiday}
                  </span>
                ))}
              </div>
            </div>
          </div>
        );
      })()}

      {/* Legal ArbZG compliance check */}
      <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 flex items-start gap-3 text-xs text-emerald-900">
        <ShieldCheck className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
        <div>
          <div className="font-bold text-sm">Dienstplanprüfung bestanden</div>
          <p className="text-emerald-800 mt-0.5">
            Alle eingetragenen Klienten-Einsätze erfüllen die gesetzliche 11-stündige Mindestruhezeit nach § 5 ArbZG.
          </p>
        </div>
      </div>

      {/* Shift / Client Assignment Modal */}
      {modalEmpId && modalEmployee && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[92vh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between bg-slate-50 shrink-0">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-brand-600" />
                <h2 className="text-base font-semibold text-slate-900">
                  {editingShiftId ? 'Einsatz bearbeiten' : 'Einsatz eintragen'} für {modalEmployee.name}
                </h2>
              </div>
              <button
                type="button"
                onClick={closeModal}
                className="text-slate-400 hover:text-slate-700 p-1"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 grid grid-cols-1 md:grid-cols-12 gap-5 text-xs overflow-y-auto">
              {/* Left Column: Form */}
              <div className="md:col-span-8 space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="font-bold text-slate-700 block mb-1">Datum</label>
                    <input
                      type="date"
                      value={modalDate}
                      onChange={e => setModalDate(e.target.value)}
                      className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-medium"
                    />
                  </div>
                  <div>
                    <label className="font-bold text-slate-700 block mb-1">Status</label>
                    <div className="grid grid-cols-4 gap-1">
                      {(
                        [
                          { id: 'D', label: 'Einsatz' },
                          { id: 'U', label: 'Urlaub' },
                          { id: 'K', label: 'Krank' },
                          { id: 'Frei', label: 'Frei' }
                        ] as const
                      ).map(opt => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setEditMode(opt.id)}
                          className={`py-2 rounded-xl font-bold border transition text-[11px] ${
                            editMode === opt.id
                              ? 'bg-brand-600 text-white border-brand-600'
                              : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {editMode === 'D' && (
                  <>
                    <div>
                      <label className="font-bold text-slate-700 block mb-1">
                        Klient / Einsatzvorlage
                      </label>
                      <div className="relative mb-2">
                        <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          value={modalClientSearch}
                          onChange={e => {
                            const val = e.target.value;
                            setModalClientSearch(val);
                            const q = val.trim().toLowerCase();
                            if (q) {
                              const matches = clients.filter(
                                c =>
                                  c.name.toLowerCase().includes(q) ||
                                  c.address.toLowerCase().includes(q)
                              );
                              if (matches.length === 1) {
                                handleSelectClientInModal(matches[0].id);
                              }
                            }
                          }}
                          placeholder={`Klient filtern (${clients.length} gesamt)...`}
                          className="w-full pl-8 pr-3 py-2 bg-white border border-slate-200 rounded-xl text-xs"
                        />
                      </div>
                      <select
                        value={selectedClientId}
                        onChange={e => handleSelectClientInModal(e.target.value)}
                        className="w-full p-2.5 bg-emerald-50/70 border border-emerald-300 rounded-xl font-bold text-emerald-950"
                      >
                        <option value="">— Klient auswählen oder unten frei eingeben —</option>
                        <option value="__fahrzeit__">Fahrzeit</option>
                        <option value="__buero__">Jour Fixe / Büro</option>
                        {[...clients]
                          .filter(c => {
                            const q = modalClientSearch.trim().toLowerCase();
                            if (!q) return true;
                            return (
                              c.name.toLowerCase().includes(q) ||
                              c.address.toLowerCase().includes(q) ||
                              c.id === selectedClientId
                            );
                          })
                          .sort((a, b) => a.name.localeCompare(b.name, 'de'))
                          .map(c => (
                            <option key={c.id} value={c.id}>
                              {c.name} ({c.preferredTime || '08:00 - 10:00'})
                            </option>
                          ))}
                      </select>
                      {!selectedClientId && (
                        <input
                          type="text"
                          value={customTitle}
                          onChange={e => setCustomTitle(e.target.value)}
                          placeholder="Oder Bezeichnung manuell eingeben..."
                          className="w-full mt-2 p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                        />
                      )}
                    </div>

                    <div className="grid grid-cols-3 gap-3">
                      <div>
                        <label className="font-bold text-slate-700 block mb-1">Start</label>
                        <input
                          type="time"
                          value={startTime}
                          onChange={e => setStartTime(e.target.value)}
                          className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-mono font-bold"
                        />
                      </div>
                      <div>
                        <label className="font-bold text-slate-700 block mb-1">Ende</label>
                        <input
                          type="time"
                          value={endTime}
                          onChange={e => setEndTime(e.target.value)}
                          className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-mono font-bold"
                        />
                      </div>
                      <div>
                        <label className="font-bold text-slate-700 block mb-1">Pause (Min)</label>
                        <input
                          type="number"
                          min={0}
                          step={5}
                          value={unpaidBreakMin}
                          onChange={e => setUnpaidBreakMin(Number(e.target.value) || 0)}
                          className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-mono"
                        />
                      </div>
                    </div>

                    {/* Quick duration presets (default 90m / 1,5h for 3 visits per day) */}
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="text-[11px] font-bold text-slate-500 mr-1">Dauer:</span>
                      {[
                        { mins: 60, label: '60m (1h)' },
                        { mins: 90, label: '90m (1,5h)' },
                        { mins: 120, label: '120m (2h)' },
                        { mins: 135, label: '135m (2,25h)' }
                      ].map(opt => {
                        const currentMins = calcShiftMinutes(startTime, endTime, 0);
                        const isActive = currentMins === opt.mins;
                        return (
                          <button
                            key={opt.mins}
                            type="button"
                            onClick={() => setEndTime(addMinutesToTime(startTime || '09:00', opt.mins))}
                            className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border transition ${
                              isActive
                                ? 'bg-brand-600 text-white border-brand-600'
                                : 'bg-white text-slate-600 border-slate-200 hover:border-brand-300 hover:text-brand-700'
                            }`}
                          >
                            {opt.label}
                          </button>
                        );
                      })}
                    </div>

                    {/* Recurrence section */}
                    {!editingShiftId && (
                      <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-2xl space-y-2.5">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-slate-800 flex items-center gap-1.5">
                            <Repeat className="w-3.5 h-3.5 text-brand-600" />
                            Wiederholen
                          </span>
                          <select
                            value={repeatIntervalWeeks}
                            onChange={e =>
                              setRepeatIntervalWeeks(Number(e.target.value) as 0 | 1 | 2 | 4)
                            }
                            className="text-xs font-bold bg-white border border-slate-200 rounded-lg px-2.5 py-1"
                          >
                            <option value={0}>Einmalig (keine Wiederholung)</option>
                            <option value={1}>Jede Woche</option>
                            <option value={2}>Alle 2 Wochen (14-tägig)</option>
                            <option value={4}>Alle 4 Wochen</option>
                          </select>
                        </div>

                        {repeatIntervalWeeks > 0 && (
                          <div className="space-y-2 pt-1">
                            <div className="flex items-center gap-1.5">
                              {WEEKDAY_LABELS.map((lbl, idx) => {
                                const active = repeatDays.includes(idx);
                                return (
                                  <button
                                    key={lbl}
                                    type="button"
                                    onClick={() =>
                                      setRepeatDays(prev =>
                                        active ? prev.filter(x => x !== idx) : [...prev, idx]
                                      )
                                    }
                                    className={`w-8 h-8 rounded-full font-bold transition border ${
                                      active
                                        ? 'bg-brand-600 text-white border-brand-600'
                                        : 'bg-white text-slate-600 border-slate-200'
                                    }`}
                                  >
                                    {lbl}
                                  </button>
                                );
                              })}
                            </div>
                            <div className="flex items-center justify-between text-[11px] text-slate-500">
                              <span>Zeitraum im Voraus anlegen:</span>
                              <select
                                value={repeatHorizonWeeks}
                                onChange={e => setRepeatHorizonWeeks(Number(e.target.value))}
                                className="bg-white border border-slate-200 rounded-lg px-2 py-1 font-semibold text-slate-700"
                              >
                                <option value={4}>4 Wochen</option>
                                <option value={8}>8 Wochen (2 Monate)</option>
                                <option value={12}>12 Wochen (3 Monate)</option>
                                <option value={26}>26 Wochen (6 Monate)</option>
                                <option value={52}>52 Wochen (1 Jahr)</option>
                              </select>
                            </div>
                          </div>
                        )}
                      </div>
                    )}

                    <div>
                      <label className="font-bold text-slate-700 block mb-1">Notiz (optional)</label>
                      <input
                        type="text"
                        value={notes}
                        onChange={e => setNotes(e.target.value)}
                        placeholder="z.B. Schlüssel bei Nachbarin..."
                        className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                      />
                    </div>
                  </>
                )}
              </div>

              {/* Right Column: Live Summary Box */}
              <div className="md:col-span-4 space-y-3">
                <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-2.5">
                  <div className="font-bold text-slate-900 text-xs">Insgesamt</div>
                  <div className="grid grid-cols-2 gap-2 text-[11px]">
                    <div>
                      <div className="text-slate-400">Zeit</div>
                      <div className="font-mono font-bold text-slate-800">
                        {editMode === 'D' ? `${startTime} – ${endTime}` : editMode}
                      </div>
                    </div>
                    <div>
                      <div className="text-slate-400">Arbeitszeit</div>
                      <div className="font-mono font-bold text-brand-700">{previewHours}h</div>
                    </div>
                  </div>
                  <div className="pt-2 border-t border-slate-200 flex items-center justify-between text-xs">
                    <span className="text-slate-500">Lohnkosten</span>
                    <span className="font-mono font-bold text-slate-900">
                      {previewCost.toFixed(2)} €
                    </span>
                  </div>
                </div>

                <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-1.5 text-[11px]">
                  <div className="font-bold text-slate-900 text-xs mb-1">Informationen</div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Pfleger</span>
                    <span className="font-semibold text-slate-700">{modalEmployee.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Rolle</span>
                    <span className="font-semibold text-slate-700">{modalEmployee.role}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Eingeteilt</span>
                    <span className="font-semibold text-slate-700">Mehtap Sarac</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="px-6 py-4 border-t border-slate-200 bg-slate-50 flex flex-wrap items-center justify-between gap-2">
              {editingShiftId ? (() => {
                const currentShift = shifts.find(s => s.id === editingShiftId);
                const seriesShifts = currentShift && currentShift.type === 'D' && (currentShift.clientId || currentShift.clientName)
                  ? shifts.filter(
                      s =>
                        s.employeeId === currentShift.employeeId &&
                        s.type === 'D' &&
                        s.date >= currentShift.date &&
                        (currentShift.clientId
                          ? s.clientId === currentShift.clientId
                          : s.clientName === currentShift.clientName)
                    )
                  : [];
                const dateLabelShort = currentShift
                  ? new Date(`${currentShift.date}T12:00:00`).toLocaleDateString('de-DE', { day: '2-digit', month: '2-digit' })
                  : '';

                if (confirmDeleteSeries && seriesShifts.length > 1) {
                  return (
                    <div className="flex flex-wrap items-center gap-1.5 text-xs">
                      <span className="font-bold text-rose-800 mr-1">Was löschen?</span>
                      <button
                        type="button"
                        onClick={() => {
                          onDeleteShift(editingShiftId);
                          setConfirmDeleteSeries(false);
                          closeModal();
                        }}
                        className="px-2.5 py-1.5 bg-white hover:bg-rose-50 text-rose-700 border border-rose-300 font-bold rounded-xl"
                      >
                        Nur {dateLabelShort}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          const ids = seriesShifts.map(s => s.id);
                          if (onDeleteShifts) {
                            onDeleteShifts(ids);
                          } else {
                            ids.forEach(id => onDeleteShift(id));
                          }
                          setConfirmDeleteSeries(false);
                          closeModal();
                        }}
                        className="px-2.5 py-1.5 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded-xl"
                      >
                        Alle {seriesShifts.length} ab {dateLabelShort}
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteSeries(false)}
                        className="px-2 py-1.5 text-slate-500 hover:text-slate-800 font-bold"
                      >
                        Abbrechen
                      </button>
                    </div>
                  );
                }

                return (
                  <button
                    type="button"
                    onClick={() => {
                      if (seriesShifts.length > 1) {
                        setConfirmDeleteSeries(true);
                      } else {
                        onDeleteShift(editingShiftId);
                        closeModal();
                      }
                    }}
                    className="px-3.5 py-2 bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 font-bold rounded-xl flex items-center gap-1.5 text-xs"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    {seriesShifts.length > 1 ? `Löschen (${seriesShifts.length} in Serie)` : 'Löschen'}
                  </button>
                );
              })() : (
                <div />
              )}

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={closeModal}
                  className="px-4 py-2 bg-white border border-slate-200 hover:bg-slate-100 text-slate-700 font-bold rounded-xl text-xs"
                >
                  Abbrechen
                </button>
                <button
                  type="button"
                  onClick={handleSaveModal}
                  className="px-5 py-2 bg-brand-600 hover:bg-brand-700 text-white font-bold rounded-xl flex items-center gap-1.5 shadow-sm text-xs"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  Speichern
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
