import { getHessenHolidayName } from '../lib/holidays';
import React, { useEffect, useRef, useState } from 'react';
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
  RefreshCw,
  Search,
  Wifi,
  WifiOff,
  ImagePlus,
  Maximize2,
  X,
  FileText,
  Printer,
  Download
} from 'lucide-react';
import confetti from 'canvas-confetti';
import {
  Absence,
  AppNotification,
  AppSettings,
  ChatMessage,
  Client,
  Employee,
  PayrollRecord,
  Shift,
  Tour,
  TourStop
} from '../types';
import { calculateEmployeeMonthlyTimeAccount } from '../services/routeOptimizer';
import { escapeHtml, openPrintableDocument, readAndCompressFile } from '../lib/imageUtils';

interface CaregiverMobileViewProps {
  tours: Tour[];
  clients: Client[];
  employees: Employee[];
  shifts?: Shift[];
  absences?: Absence[];
  notifications?: AppNotification[];
  messages?: ChatMessage[];
  payrollRecords?: PayrollRecord[];
  settings?: AppSettings;
  loggedInEmployeeId?: string;
  initialTourId?: string;
  checklistActivities?: string[];
  onUpdateTour: (tour: Tour) => void;
  onUpdateShift?: (shift: Shift) => void;
  onAddAbsence?: (absence: Absence) => void;
  onSendMessageToAdmin?: (employeeId: string, text: string, imageDataUrl?: string, imageName?: string) => void;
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

interface ShiftSignaturePadProps {
  label?: string;
  value?: string;
  onChange: (dataUrl?: string) => void;
}

const ShiftSignaturePad: React.FC<ShiftSignaturePadProps> = ({
  label = 'Unterschrift Klient (mit Finger unterschreiben)',
  value,
  onChange
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const fullCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const drawingRef = useRef(false);
  const fullDrawingRef = useRef(false);
  const hasExistingImage = Boolean(value && value.startsWith('data:image/'));
  const [redrawing, setRedrawing] = useState(!hasExistingImage);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [fullHasStroke, setFullHasStroke] = useState(false);

  const fillWhite = (canvas: HTMLCanvasElement | null) => {
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  };

  useEffect(() => {
    if (redrawing) {
      fillWhite(canvasRef.current);
    }
  }, [redrawing]);

  useEffect(() => {
    if (isFullscreen) {
      fillWhite(fullCanvasRef.current);
      setFullHasStroke(false);
    }
  }, [isFullscreen]);

  const getPos = (e: React.PointerEvent<HTMLCanvasElement>, canvas: HTMLCanvasElement | null) => {
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY
    };
  };

  const handlePointerDown = (
    e: React.PointerEvent<HTMLCanvasElement>,
    ref: React.RefObject<HTMLCanvasElement | null>,
    flagRef: React.MutableRefObject<boolean>,
    onStroke?: () => void
  ) => {
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    flagRef.current = true;
    const { x, y } = getPos(e, canvas);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineWidth = 3.5;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = '#0f172a';
    onStroke?.();
  };

  const handlePointerMove = (
    e: React.PointerEvent<HTMLCanvasElement>,
    ref: React.RefObject<HTMLCanvasElement | null>,
    flagRef: React.MutableRefObject<boolean>
  ) => {
    if (!flagRef.current) return;
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    const { x, y } = getPos(e, canvas);
    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const finishStroke = () => {
    if (!drawingRef.current) return;
    drawingRef.current = false;
    const canvas = canvasRef.current;
    if (canvas) {
      onChange(canvas.toDataURL('image/png'));
    }
  };

  const handleClear = () => {
    fillWhite(canvasRef.current);
    setRedrawing(true);
    onChange(undefined);
  };

  const handleAcceptFullscreen = () => {
    const canvas = fullCanvasRef.current;
    if (canvas && fullHasStroke) {
      onChange(canvas.toDataURL('image/png'));
      setRedrawing(false);
    }
    setIsFullscreen(false);
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-2">
        <span className="text-[11px] font-bold text-slate-700 flex items-center gap-1">
          <PenLine className="w-3.5 h-3.5 text-brand-600" />
          {label}
        </span>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setIsFullscreen(true)}
            className="text-[10px] font-bold text-brand-700 hover:bg-brand-50 px-2 py-1 rounded-lg bg-white border border-brand-200 inline-flex items-center gap-1"
          >
            <Maximize2 className="w-3 h-3" />
            <span>Großfeld</span>
          </button>
          <button
            type="button"
            onClick={handleClear}
            className="text-[10px] font-bold text-slate-500 hover:text-rose-600 px-2 py-1 rounded-lg bg-white border border-slate-200"
          >
            Löschen
          </button>
        </div>
      </div>

      {hasExistingImage && !redrawing ? (
        <div className="bg-white border border-emerald-200 rounded-xl p-2.5 flex flex-col items-center gap-1.5">
          <img src={value} alt="Unterschrift Klient" className="max-h-28 object-contain" />
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleClear}
              className="text-[11px] font-semibold text-brand-700 underline"
            >
              Neu unterschreiben
            </button>
            <button
              type="button"
              onClick={() => setIsFullscreen(true)}
              className="text-[11px] font-semibold text-slate-600 underline"
            >
              Im Großfeld neu
            </button>
          </div>
        </div>
      ) : (
        <div className="relative bg-white border-2 border-dashed border-slate-300 rounded-2xl overflow-hidden overscroll-contain">
          <canvas
            ref={canvasRef}
            width={640}
            height={260}
            onPointerDown={e => handlePointerDown(e, canvasRef, drawingRef)}
            onPointerMove={e => handlePointerMove(e, canvasRef, drawingRef)}
            onPointerUp={finishStroke}
            onPointerCancel={finishStroke}
            style={{ touchAction: 'none', backgroundColor: '#ffffff' }}
            className="w-full h-48 block cursor-crosshair bg-white"
          />
          {!value && (
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-xs text-slate-400">
              <span>Hier groß mit dem Finger unterschreiben</span>
              <span className="text-[10px] text-slate-300 mt-0.5">oder oben auf „Großfeld“ tippen</span>
            </div>
          )}
        </div>
      )}

      {isFullscreen && (
        <div className="fixed inset-0 z-50 bg-slate-900/85 backdrop-blur-xs flex flex-col p-3 sm:p-6">
          <div className="bg-white rounded-3xl flex-1 flex flex-col overflow-hidden shadow-2xl border border-slate-200">
            <div className="px-4 py-3 bg-brand-700 text-white flex items-center justify-between">
              <div>
                <div className="text-sm font-bold">Großes Unterschriftenfeld</div>
                <div className="text-[11px] text-blue-100">
                  Bequem mit dem Finger unterschreiben – danach auf „Übernehmen“ tippen
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsFullscreen(false)}
                className="p-1.5 rounded-lg bg-white/15 hover:bg-white/25 text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="flex-1 p-3 bg-slate-100 flex flex-col overscroll-contain">
              <canvas
                ref={fullCanvasRef}
                width={960}
                height={480}
                onPointerDown={e =>
                  handlePointerDown(e, fullCanvasRef, fullDrawingRef, () => setFullHasStroke(true))
                }
                onPointerMove={e => handlePointerMove(e, fullCanvasRef, fullDrawingRef)}
                onPointerUp={() => {
                  fullDrawingRef.current = false;
                }}
                onPointerCancel={() => {
                  fullDrawingRef.current = false;
                }}
                style={{ touchAction: 'none', backgroundColor: '#ffffff' }}
                className="w-full flex-1 rounded-2xl border-2 border-dashed border-slate-300 bg-white cursor-crosshair"
              />
            </div>
            <div className="px-4 py-3 bg-white border-t border-slate-200 flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => {
                  fillWhite(fullCanvasRef.current);
                  setFullHasStroke(false);
                }}
                className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs"
              >
                Löschen
              </button>
              <button
                type="button"
                disabled={!fullHasStroke}
                onClick={handleAcceptFullscreen}
                className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-40 text-white font-bold text-xs"
              >
                ✓ Unterschrift übernehmen
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export const CaregiverMobileView: React.FC<CaregiverMobileViewProps> = ({
  tours,
  clients,
  employees,
  shifts = [],
  absences = [],
  notifications = [],
  messages = [],
  payrollRecords = [],
  settings,
  loggedInEmployeeId,
  initialTourId,
  checklistActivities,
  onUpdateTour,
  onUpdateShift,
  onAddAbsence,
  onSendMessageToAdmin,
  onMarkThreadRead,
  onMarkNotificationRead,
  onMarkAllNotificationsRead
}) => {
  const [mobileTab, setMobileTab] = useState<MobileTab>('day');
  const [showNotifs, setShowNotifs] = useState(false);
  const [dayViewDate, setDayViewDate] = useState<string>(() => toIsoDate(new Date()));
  const [expandedShiftId, setExpandedShiftId] = useState<string | null>(null);
  const [shiftActualStart, setShiftActualStart] = useState<string>('');
  const [shiftActualEnd, setShiftActualEnd] = useState<string>('');
  const [shiftSigned, setShiftSigned] = useState<boolean>(false);
  const [shiftSignatureData, setShiftSignatureData] = useState<string | undefined>(undefined);
  const [shiftEmployeeSignatureData, setShiftEmployeeSignatureData] = useState<string | undefined>(
    undefined
  );
  const [shiftCheckedServices, setShiftCheckedServices] = useState<string[]>([]);
  const [clientFilter, setClientFilter] = useState<string>('');
  const [isOnline, setIsOnline] = useState<boolean>(
    () => (typeof navigator !== 'undefined' ? navigator.onLine : true)
  );

  useEffect(() => {
    const onOn = () => setIsOnline(true);
    const onOff = () => setIsOnline(false);
    window.addEventListener('online', onOn);
    window.addEventListener('offline', onOff);
    return () => {
      window.removeEventListener('online', onOn);
      window.removeEventListener('offline', onOff);
    };
  }, []);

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
  const [reqPhoto, setReqPhoto] = useState<{ dataUrl: string; name: string } | null>(null);
  const [reqSentMsg, setReqSentMsg] = useState<string | null>(null);
  const [msgText, setMsgText] = useState('');
  const [pendingChatPhoto, setPendingChatPhoto] = useState<{ dataUrl: string; name: string } | null>(null);
  const [chatLightboxSrc, setChatLightboxSrc] = useState<string | null>(null);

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

    if (reqPhoto && onSendMessageToAdmin) {
      const label = requestFormType === 'Krankheit' ? 'Krankmeldung / eAU-Beleg' : 'Urlaubsantrag';
      onSendMessageToAdmin(
        currentEmployeeId,
        `${label} (${reqStartDate} – ${reqEndDate})${reqNote.trim() ? `: ${reqNote.trim()}` : ''}`,
        reqPhoto.dataUrl,
        reqPhoto.name
      );
    }

    setReqSentMsg(
      requestFormType === 'Urlaub'
        ? 'Urlaubsantrag an Mehtap Sarac gesendet!'
        : 'Krankmeldung an Mehtap Sarac gesendet!'
    );
    setRequestFormType('none');
    setReqNote('');
    setReqPhoto(null);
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
            Tages-, Wochen- & Monatsplan, Urlaub & Krankmeldung.
          </p>
        </div>

        {!loggedInEmployeeId && (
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
        )}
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
                <span
                  className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md text-[10px] font-bold ${
                    isOnline ? 'bg-emerald-500/25 text-emerald-100' : 'bg-amber-500/30 text-amber-100'
                  }`}
                  title={isOnline ? 'Online · synchronisiert' : 'Offline · lokal gespeichert'}
                >
                  {isOnline ? <Wifi className="w-3 h-3" /> : <WifiOff className="w-3 h-3" />}
                  <span className="hidden xs:inline">{isOnline ? 'Online' : 'Offline'}</span>
                </span>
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
                      onClick={() => {
                        onMarkAllNotificationsRead?.();
                        setShowNotifs(false);
                      }}
                      className="text-[10px] font-bold text-brand-700 hover:underline"
                    >
                      Alle gelesen
                    </button>
                  )}
                </div>
                {myNotifications.length === 0 ? (
                  <div className="text-slate-500 text-[10px]">Keine neuen Meldungen.</div>
                ) : (
                  <div className="space-y-1 max-h-24 overflow-y-auto">
                    {myNotifications.slice(0, showNotifs ? 4 : 2).map(n => (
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
                  { id: 'hours_leave', label: 'Urlaub/Lohn' }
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
            {mobileTab === 'day' && (() => {
              const todayIso = toIsoDate(new Date());
              const tmrw = new Date();
              tmrw.setDate(tmrw.getDate() + 1);
              const tomorrowIso = toIsoDate(tmrw);

              const stepDay = (delta: number) => {
                const d = new Date(dayViewDate + 'T12:00:00');
                d.setDate(d.getDate() + delta);
                setDayViewDate(toIsoDate(d));
                setExpandedShiftId(null);
              };

              const dayWorkShifts = shifts
                .filter(
                  s =>
                    s.employeeId === currentEmployeeId &&
                    s.date === dayViewDate &&
                    s.type !== 'Frei' &&
                    s.type !== 'U' &&
                    s.type !== 'K'
                )
                .sort((a, b) => (a.startTime || '').localeCompare(b.startTime || ''));

              const dayStatusShift = shifts.find(
                s =>
                  s.employeeId === currentEmployeeId &&
                  s.date === dayViewDate &&
                  (s.type === 'U' || s.type === 'K' || s.type === 'Frei')
              );

              const tomorrowCount = shifts.filter(
                s =>
                  s.employeeId === currentEmployeeId &&
                  s.date === tomorrowIso &&
                  s.type !== 'Frei' &&
                  s.type !== 'U' &&
                  s.type !== 'K'
              ).length;

              const dateLabel = new Date(dayViewDate + 'T12:00:00').toLocaleDateString('de-DE', {
                weekday: 'short',
                day: '2-digit',
                month: '2-digit',
                year: 'numeric'
              });

              return (
                <div className="p-3.5 space-y-2.5 flex-1 overflow-y-auto text-xs">
                  {/* Date switcher */}
                  <div className="bg-white p-2 rounded-xl border border-slate-200 flex items-center justify-between gap-1">
                    <button
                      type="button"
                      onClick={() => stepDay(-1)}
                      className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-600"
                      title="Vorheriger Tag"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          setDayViewDate(todayIso);
                          setExpandedShiftId(null);
                        }}
                        className={`px-2 py-1 rounded-lg text-[10px] font-bold transition ${
                          dayViewDate === todayIso
                            ? 'bg-brand-700 text-white'
                            : 'bg-slate-100 text-slate-700'
                        }`}
                      >
                        Heute
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setDayViewDate(tomorrowIso);
                          setExpandedShiftId(null);
                        }}
                        className={`px-2 py-1 rounded-lg text-[10px] font-bold transition ${
                          dayViewDate === tomorrowIso
                            ? 'bg-brand-700 text-white'
                            : 'bg-slate-100 text-slate-700'
                        }`}
                      >
                        Morgen
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => stepDay(1)}
                      className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-600"
                      title="Nächster Tag"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="font-bold text-slate-800 text-[11px] flex items-center justify-between px-0.5">
                    <span>Dienstplan · {dateLabel}</span>
                    <span className="text-brand-700">{dayWorkShifts.length} Einsätze</span>
                  </div>

                  {(() => {
                    const holiday = getHessenHolidayName(dayViewDate);
                    if (!holiday) return null;
                    return (
                      <div className="px-3 py-2 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 font-bold text-[11px] flex items-center justify-between">
                        <span>Feiertag (Hessen)</span>
                        <span>{holiday}</span>
                      </div>
                    );
                  })()}

                  {dayStatusShift && (
                    <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-center font-bold text-amber-900">
                      {dayStatusShift.type === 'U'
                        ? '🌴 Urlaub eingetragen'
                        : dayStatusShift.type === 'K'
                          ? '🤒 Krank gemeldet'
                          : `✨ ${dayStatusShift.notes || 'Frei / Feiertag'}`}
                    </div>
                  )}

                  {dayWorkShifts.length === 0 && !dayStatusShift && (
                    <div className="p-5 bg-white rounded-xl border border-slate-200 flex flex-col items-center text-center space-y-2.5">
                      <CalendarDays className="w-8 h-8 text-slate-300" />
                      <div className="font-bold text-slate-800">
                        Keine Einsätze für {dateLabel}
                      </div>
                      <div className="text-slate-500 text-[11px]">
                        Sobald Mehtap dir Klienten im Dienstplan einträgt, erscheinen sie hier automatisch.
                      </div>
                      {dayViewDate === todayIso && tomorrowCount > 0 && (
                        <button
                          type="button"
                          onClick={() => {
                            setDayViewDate(tomorrowIso);
                            setExpandedShiftId(null);
                          }}
                          className="px-3.5 py-2 bg-brand-700 hover:bg-brand-800 text-white font-bold rounded-xl text-xs transition"
                        >
                          Morgen anzeigen ({tomorrowCount} Einsätze) →
                        </button>
                      )}
                    </div>
                  )}

                  {dayWorkShifts.map(s => {
                    const c = clients.find(cl => cl.id === s.clientId);
                    const isExpanded = expandedShiftId === s.id;
                    const displayStart = s.actualStartTime || s.startTime;
                    const displayEnd = s.actualEndTime || s.endTime;

                    return (
                      <div
                        key={s.id}
                        className={`p-3 rounded-xl border space-y-2 transition ${
                          s.completed
                            ? 'bg-emerald-50/70 border-emerald-200'
                            : 'bg-white border-slate-200'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <div className="font-bold text-slate-900 text-sm flex items-center gap-1.5">
                              <span className="truncate">{c?.name || s.clientName || 'Einsatz'}</span>
                              {s.completed && (
                                <span className="text-[10px] font-bold bg-emerald-600 text-white px-1.5 py-0.5 rounded shrink-0">
                                  ✓ Erledigt
                                </span>
                              )}
                            </div>
                            {c && (
                              <div className="text-[11px] text-slate-500 truncate">
                                📍 {c.address ? `${c.address}, ${c.city}` : c.city}
                              </div>
                            )}
                          </div>
                          <span className="font-mono font-bold text-[11px] bg-brand-50 text-brand-700 px-2 py-0.5 rounded shrink-0">
                            {displayStart}–{displayEnd}
                          </span>
                        </div>

                        {c?.visitNotes && (
                          <div className="bg-amber-50 border border-amber-200 px-2.5 py-1 rounded-lg text-[10px] font-semibold text-amber-900">
                            📝 {c.visitNotes}
                          </div>
                        )}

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

                        {onUpdateShift && (
                          <div className="pt-1 border-t border-slate-100">
                            <button
                              type="button"
                              onClick={() => {
                                if (isExpanded) {
                                  setExpandedShiftId(null);
                                } else {
                                  setExpandedShiftId(s.id);
                                  setShiftActualStart(s.actualStartTime || s.startTime || '09:00');
                                  setShiftActualEnd(s.actualEndTime || s.endTime || '10:00');
                                  setShiftSigned(Boolean(s.clientSignature));
                                  setShiftCheckedServices(
                                    (s.completedServices || []).filter(
                                      srv =>
                                        !srv.includes('45b') &&
                                        !srv.toLowerCase().includes('entlastungsleistung')
                                    )
                                  );
                                  setShiftSignatureData(
                                    s.clientSignature && s.clientSignature.startsWith('data:image/')
                                      ? s.clientSignature
                                      : undefined
                                  );
                                  setShiftEmployeeSignatureData(
                                    s.employeeSignature && s.employeeSignature.startsWith('data:image/')
                                      ? s.employeeSignature
                                      : undefined
                                  );
                                }
                              }}
                              className={`w-full py-1.5 rounded-lg text-[11px] font-bold flex items-center justify-center gap-1.5 transition ${
                                s.completed
                                  ? 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200'
                                  : 'bg-brand-700 text-white hover:bg-brand-800'
                              }`}
                            >
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              <span>
                                {isExpanded
                                  ? 'Schließen'
                                  : s.completed
                                    ? 'Besuch bearbeiten'
                                    : 'Besuch dokumentieren & abhaken'}
                              </span>
                            </button>

                            {isExpanded && (
                              <div className="mt-2.5 p-2.5 bg-slate-50 rounded-xl border border-slate-200 space-y-2.5">
                                <div className="grid grid-cols-2 gap-2">
                                  <div>
                                    <label className="text-[10px] font-bold text-slate-600 block mb-0.5">
                                      Start (tatsächlich)
                                    </label>
                                    <input
                                      type="time"
                                      value={shiftActualStart}
                                      onChange={e => setShiftActualStart(e.target.value)}
                                      className="w-full p-1.5 bg-white border border-slate-200 rounded-lg font-mono font-bold text-[11px]"
                                    />
                                  </div>
                                  <div>
                                    <label className="text-[10px] font-bold text-slate-600 block mb-0.5">
                                      Ende (tatsächlich)
                                    </label>
                                    <input
                                      type="time"
                                      value={shiftActualEnd}
                                      onChange={e => setShiftActualEnd(e.target.value)}
                                      className="w-full p-1.5 bg-white border border-slate-200 rounded-lg font-mono font-bold text-[11px]"
                                    />
                                  </div>
                                </div>

                                <div>
                                  <div className="text-[10px] font-bold text-slate-600 mb-1">
                                    Erbrachte Leistungen abhaken:
                                  </div>
                                  <div className="space-y-1">
                                    {Array.from(
                                      new Set([
                                        ...(c?.sgbXI_Services || []),
                                        ...(c?.sgbV_Services || []),
                                        ...(checklistActivities && checklistActivities.length > 0
                                          ? checklistActivities
                                          : [
                                              'Wohnung reinigen / Haushalt',
                                              'Einkaufen & Besorgungen',
                                              'Wäsche waschen & bügeln',
                                              'Spaziergang & Gesellschaft'
                                            ])
                                      ])
                                    )
                                      .filter(
                                        srv =>
                                          !srv.includes('45b') &&
                                          !srv.toLowerCase().includes('entlastungsleistung')
                                      )
                                      .slice(0, 8)
                                      .map(srv => {
                                        const isDone = shiftCheckedServices.includes(srv);
                                        return (
                                          <button
                                            key={srv}
                                            type="button"
                                            onClick={() =>
                                              setShiftCheckedServices(prev =>
                                                isDone
                                                  ? prev.filter(x => x !== srv)
                                                  : [...prev, srv]
                                              )
                                            }
                                            className={`w-full px-2.5 py-1.5 rounded-lg border text-left text-[11px] font-medium flex items-center justify-between transition ${
                                              isDone
                                                ? 'bg-emerald-50 border-emerald-300 text-emerald-950 font-semibold'
                                                : 'bg-white border-slate-200 text-slate-700'
                                            }`}
                                          >
                                            <span>{srv}</span>
                                            <span className="text-xs font-bold">
                                              {isDone ? '✓' : '○'}
                                            </span>
                                          </button>
                                        );
                                      })}
                                  </div>
                                </div>

                                {/* Übersicht für Klienten vor der Unterschrift */}
                                {(() => {
                                  const [sh, sm] = (shiftActualStart || '09:00').split(':').map(Number);
                                  const [eh, em] = (shiftActualEnd || '10:00').split(':').map(Number);
                                  const diffMin =
                                    !Number.isNaN(sh) && !Number.isNaN(sm) && !Number.isNaN(eh) && !Number.isNaN(em)
                                      ? Math.max(0, eh * 60 + em - (sh * 60 + sm))
                                      : 0;
                                  const hrs = Math.floor(diffMin / 60);
                                  const mins = diffMin % 60;
                                  const durLabel =
                                    diffMin > 0
                                      ? hrs > 0
                                        ? `${hrs} Std.${mins > 0 ? ` ${mins} Min.` : ''}`
                                        : `${mins} Min.`
                                      : '—';

                                  return (
                                    <div className="bg-white border border-brand-200 rounded-xl p-3 space-y-2 shadow-2xs">
                                      <div className="flex items-center justify-between border-b border-slate-100 pb-1.5">
                                        <span className="text-[11px] font-bold text-brand-800">
                                          Leistungsnachweis · Übersicht für Klient
                                        </span>
                                        <span className="text-[10px] font-mono text-slate-500">
                                          {dateLabel}
                                        </span>
                                      </div>

                                      <div className="grid grid-cols-2 gap-2 text-[11px]">
                                        <div>
                                          <div className="text-[10px] text-slate-400">Klient</div>
                                          <div className="font-bold text-slate-900 truncate">
                                            {c?.name || s.clientName || 'Klient'}
                                          </div>
                                        </div>
                                        <div>
                                          <div className="text-[10px] text-slate-400">Betreuungskraft</div>
                                          <div className="font-semibold text-slate-800 truncate">
                                            {driver?.name}
                                          </div>
                                        </div>
                                      </div>

                                      <div className="bg-brand-50/70 border border-brand-100 rounded-lg px-2.5 py-1.5 flex items-center justify-between text-[11px]">
                                        <span className="font-semibold text-brand-900">
                                          Geleistete Zeit:
                                        </span>
                                        <span className="font-mono font-bold text-brand-800">
                                          {shiftActualStart || s.startTime} – {shiftActualEnd || s.endTime} Uhr ({durLabel})
                                        </span>
                                      </div>

                                      <div className="text-[11px]">
                                        <div className="text-[10px] font-bold text-slate-500 mb-1">
                                          Erbrachte Leistungen ({shiftCheckedServices.length}):
                                        </div>
                                        {shiftCheckedServices.length === 0 ? (
                                          <div className="text-[10px] text-amber-700 bg-amber-50 px-2 py-1 rounded">
                                            Bitte oben mindestens eine Leistung abhaken.
                                          </div>
                                        ) : (
                                          <ul className="space-y-0.5">
                                            {shiftCheckedServices.map(srv => (
                                              <li
                                                key={srv}
                                                className="text-[11px] text-slate-800 flex items-center gap-1.5"
                                              >
                                                <span className="text-emerald-600 font-bold">✓</span>
                                                <span>{srv}</span>
                                              </li>
                                            ))}
                                          </ul>
                                        )}
                                      </div>

                                      <p className="text-[10px] text-slate-500 pt-1 border-t border-slate-100">
                                        Mit meiner Unterschrift bestätige ich die oben aufgeführte Zeit und die erbrachten Leistungen.
                                      </p>

                                      <ShiftSignaturePad
                                        label="Unterschrift Klient (mit Finger unterschreiben)"
                                        value={shiftSignatureData}
                                        onChange={dataUrl => {
                                          setShiftSignatureData(dataUrl);
                                          setShiftSigned(Boolean(dataUrl));
                                        }}
                                      />

                                      <div className="pt-2 border-t border-slate-100">
                                        <ShiftSignaturePad
                                          label={`Unterschrift Mitarbeiter (${driver?.name || 'Leistungserbringer'})`}
                                          value={shiftEmployeeSignatureData}
                                          onChange={dataUrl => setShiftEmployeeSignatureData(dataUrl)}
                                        />
                                      </div>
                                    </div>
                                  );
                                })()}

                                <label className="flex items-center gap-2 text-[11px] font-semibold text-slate-800 cursor-pointer">
                                  <input
                                    type="checkbox"
                                    checked={shiftSigned || Boolean(shiftSignatureData)}
                                    onChange={e => setShiftSigned(e.target.checked)}
                                    className="w-4 h-4 rounded accent-brand-700"
                                  />
                                  <span>Klient hat Besuch bestätigt / unterschrieben</span>
                                </label>

                                <button
                                  type="button"
                                  onClick={() => {
                                    onUpdateShift({
                                      ...s,
                                      startTime: shiftActualStart || s.startTime,
                                      endTime: shiftActualEnd || s.endTime,
                                      actualStartTime: shiftActualStart || s.startTime,
                                      actualEndTime: shiftActualEnd || s.endTime,
                                      completedServices: shiftCheckedServices,
                                      clientSignature:
                                        shiftSignatureData ||
                                        (shiftSigned ? 'signed_digital' : undefined),
                                      employeeSignature: shiftEmployeeSignatureData,
                                      completed: true
                                    });
                                    setExpandedShiftId(null);
                                    confetti({
                                      particleCount: 45,
                                      spread: 55,
                                      origin: { y: 0.7 }
                                    });
                                  }}
                                  className="w-full py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg text-xs transition"
                                >
                                  ✓ Einsatz abschließen & speichern
                                </button>
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              );
            })()}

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
                  const holiday = getHessenHolidayName(day.dateStr);
                  return (
                    <div
                      key={day.dateStr}
                      className={`p-2.5 rounded-xl border space-y-1.5 ${
                        holiday ? 'bg-rose-50/60 border-rose-200' : 'bg-white border-slate-200'
                      }`}
                    >
                      <div className="font-bold text-slate-800 text-[11px] flex items-center justify-between gap-2">
                        <span>{day.label}</span>
                        {holiday && (
                          <span className="px-1.5 py-0.5 rounded bg-rose-100 text-rose-800 text-[9px] font-bold">
                            {holiday}
                          </span>
                        )}
                      </div>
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

                {myClients.length > 0 && (
                  <div className="relative">
                    <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={clientFilter}
                      onChange={e => setClientFilter(e.target.value)}
                      placeholder="Klient oder Straße suchen..."
                      className="w-full pl-8 pr-3 py-2 bg-white border border-slate-200 rounded-xl text-xs"
                    />
                  </div>
                )}

                {myClients.length === 0 ? (
                  <div className="bg-white p-4 rounded-xl border border-slate-200 text-center text-slate-500">
                    Noch keine Klienten fest zugeteilt.
                  </div>
                ) : (
                  myClients
                    .filter(c => {
                      const q = clientFilter.trim().toLowerCase();
                      if (!q) return true;
                      return (
                        c.name.toLowerCase().includes(q) ||
                        c.address.toLowerCase().includes(q) ||
                        c.city.toLowerCase().includes(q)
                      );
                    })
                    .map(c => (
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

                      {c.visitNotes && (
                        <div className="bg-amber-50 border border-amber-200 px-2.5 py-1 rounded-lg text-[10px] font-semibold text-amber-900">
                          📝 {c.visitNotes}
                        </div>
                      )}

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

                {/* Arbeitszeitkonto vorerst ausgeblendet (Wunsch Mehtap 27.12.2026) */}
                {false && myTimeAccount && (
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

                {/* Meine Lohnabrechnungen (automatisch freigegeben) */}
                {(() => {
                  const myPayslips = payrollRecords
                    .filter(
                      r =>
                        r.employeeId === currentEmployeeId &&
                        (r.publishedToApp || r.status === 'freigegeben')
                    )
                    .sort((a, b) => b.month.localeCompare(a.month));

                  const openPayslipPrint = (rec: PayrollRecord) => {
                    const company = settings?.companyName || 'A-CURA Ambulanter Betreuungsdienst';
                    const addr = `${settings?.address || 'Lahnstraße 45'}, ${settings?.zip || '35606'} ${settings?.city || 'Solms'}`;
                    openPrintableDocument(
                      `Lohnabrechnung ${rec.month} - ${driver?.name || ''}`,
                      `<div class="header">
                        <div>
                          <div class="brand">${escapeHtml(company)}</div>
                          <div class="muted">${escapeHtml(addr)} · Tel: ${escapeHtml(settings?.phone || '0157 / 54150233')}</div>
                        </div>
                        <div style="text-align:right">
                          <strong>Lohnabrechnung ${escapeHtml(rec.month)}</strong><br/>
                          <span class="muted">Freigegeben am ${rec.publishedAt ? new Date(rec.publishedAt).toLocaleDateString('de-DE') : rec.payoutDate}</span>
                        </div>
                      </div>
                      <div class="box">
                        <h3>Mitarbeiterin</h3>
                        <div><strong>${escapeHtml(driver?.name || '')}</strong> · ${escapeHtml(driver?.role || '')}</div>
                        <div class="muted">${escapeHtml(driver?.address || '')} · StKl. ${escapeHtml(driver?.taxClass || 'I')} · ${escapeHtml(driver?.healthInsurance || 'AOK Hessen')}</div>
                      </div>
                      <div class="box">
                        <h3>Abrechnungsdetails</h3>
                        <table>
                          <tr><th>Sollstunden / Iststunden</th><td>${rec.baseHours} h / ${rec.actualHours} h</td></tr>
                          <tr><th>Stundenlohn</th><td>${rec.hourlyWage.toFixed(2)} €</td></tr>
                          <tr><th>Grundbrutto</th><td>${rec.baseGross.toFixed(2)} €</td></tr>
                          <tr><th>SFN-Zuschläge (§ 3b EStG)</th><td>${rec.sfnBonuses.toFixed(2)} €</td></tr>
                          <tr><th>Gesamtbrutto</th><td><strong>${rec.totalGross.toFixed(2)} €</strong></td></tr>
                          <tr><th>Netto-Auszahlung (ca.)</th><td><strong>${rec.estimatedNet.toFixed(2)} €</strong></td></tr>
                          <tr><th>Auszahlungsdatum</th><td>${escapeHtml(rec.payoutDate)}</td></tr>
                        </table>
                      </div>`
                    );
                  };

                  return (
                    <div className="bg-white p-3 rounded-xl border border-slate-200 space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-slate-900 flex items-center gap-1.5">
                          <FileText className="w-3.5 h-3.5 text-brand-600" />
                          <span>Meine Lohnabrechnungen</span>
                        </span>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-brand-50 text-brand-700">
                          {myPayslips.length} verfügbar
                        </span>
                      </div>

                      {myPayslips.length === 0 ? (
                        <div className="text-[11px] text-slate-500 bg-slate-50 border border-slate-100 rounded-lg p-2.5 leading-relaxed">
                          Noch keine Lohnabrechnung freigegeben. Sobald Mehtap Sarac deine monatliche Abrechnung freigibt, erscheint sie automatisch hier.
                        </div>
                      ) : (
                        <div className="space-y-2">
                          {myPayslips.map(rec => (
                            <div
                              key={rec.id}
                              className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2"
                            >
                              <div className="flex items-center justify-between">
                                <div>
                                  <div className="font-bold text-slate-900 text-xs">
                                    Monat {rec.month}
                                  </div>
                                  <div className="text-[10px] text-slate-500">
                                    {rec.actualHours}h / {rec.baseHours}h · Auszahlung: {rec.payoutDate}
                                  </div>
                                </div>
                                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-800">
                                  Freigegeben
                                </span>
                              </div>
                              <div className="grid grid-cols-2 gap-2 text-[11px] bg-white p-2 rounded-lg border border-slate-200">
                                <div>
                                  <div className="text-[9px] text-slate-400">Gesamtbrutto</div>
                                  <div className="font-mono font-bold text-slate-800">
                                    {rec.totalGross.toFixed(2)} €
                                  </div>
                                </div>
                                <div>
                                  <div className="text-[9px] text-slate-400">Netto (ca.)</div>
                                  <div className="font-mono font-bold text-brand-700">
                                    {rec.estimatedNet.toFixed(2)} €
                                  </div>
                                </div>
                              </div>
                              <div className="flex flex-wrap gap-1.5">
                                <button
                                  type="button"
                                  onClick={() => openPayslipPrint(rec)}
                                  className="flex-1 py-1.5 px-2.5 bg-brand-700 hover:bg-brand-800 text-white font-bold rounded-lg text-[10px] inline-flex items-center justify-center gap-1"
                                >
                                  <Printer className="w-3 h-3" />
                                  <span>Lohnschein PDF / Drucken</span>
                                </button>
                                {rec.payslipDocument && (
                                  <a
                                    href={rec.payslipDocument.dataUrl}
                                    download={rec.payslipDocument.fileName || `Lohnabrechnung_${rec.month}.pdf`}
                                    className="py-1.5 px-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg text-[10px] inline-flex items-center justify-center gap-1"
                                  >
                                    <Download className="w-3 h-3" />
                                    <span>Beleg</span>
                                  </a>
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })()}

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
                    <div className="flex items-center justify-between gap-2">
                      <label className="px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-[11px] font-bold inline-flex items-center gap-1.5 cursor-pointer">
                        <ImagePlus className="w-3.5 h-3.5 text-brand-600" />
                        <span>{reqPhoto ? 'Foto ersetzen' : 'Foto / Beleg anhängen'}</span>
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={e => {
                            const file = e.target.files?.[0];
                            if (!file) return;
                            readAndCompressFile(file, (dataUrl, fileName) =>
                              setReqPhoto({ dataUrl, name: fileName })
                            );
                            e.target.value = '';
                          }}
                        />
                      </label>
                      {reqPhoto && (
                        <div className="flex items-center gap-1.5">
                          <img
                            src={reqPhoto.dataUrl}
                            alt={reqPhoto.name}
                            className="h-8 w-8 rounded object-cover border border-slate-200"
                          />
                          <button
                            type="button"
                            onClick={() => setReqPhoto(null)}
                            className="text-rose-600 p-0.5"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      )}
                    </div>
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
                    if ((!msgText.trim() && !pendingChatPhoto) || !currentEmployeeId || !onSendMessageToAdmin)
                      return;
                    onSendMessageToAdmin(
                      currentEmployeeId,
                      msgText.trim(),
                      pendingChatPhoto?.dataUrl,
                      pendingChatPhoto?.name
                    );
                    setMsgText('');
                    setPendingChatPhoto(null);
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

                  <div className="max-h-44 overflow-y-auto space-y-1.5 bg-slate-50 p-2 rounded-lg border border-slate-100">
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
                              {m.imageDataUrl && (
                                <button
                                  type="button"
                                  onClick={() => setChatLightboxSrc(m.imageDataUrl || null)}
                                  className="block my-1 rounded-lg overflow-hidden border border-black/10"
                                >
                                  <img
                                    src={m.imageDataUrl}
                                    alt={m.imageName || 'Foto'}
                                    className="max-h-36 w-auto object-cover"
                                  />
                                </button>
                              )}
                              {m.text && <div>{m.text}</div>}
                            </div>
                          </div>
                        );
                      })
                    )}
                  </div>

                  {pendingChatPhoto && (
                    <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-lg p-1.5">
                      <img
                        src={pendingChatPhoto.dataUrl}
                        alt={pendingChatPhoto.name}
                        className="h-10 w-10 rounded object-cover"
                      />
                      <span className="text-[10px] text-slate-600 truncate flex-1">
                        {pendingChatPhoto.name}
                      </span>
                      <button
                        type="button"
                        onClick={() => setPendingChatPhoto(null)}
                        className="p-1 text-slate-400 hover:text-rose-600"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}

                  <div className="flex items-center gap-1.5">
                    <label
                      className="p-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg cursor-pointer shrink-0"
                      title="Foto aufnehmen oder anhängen"
                    >
                      <ImagePlus className="w-4 h-4 text-brand-600" />
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={e => {
                          const file = e.target.files?.[0];
                          if (!file) return;
                          readAndCompressFile(file, (dataUrl, fileName) =>
                            setPendingChatPhoto({ dataUrl, name: fileName })
                          );
                          e.target.value = '';
                        }}
                      />
                    </label>
                    <input
                      type="text"
                      value={msgText}
                      onChange={e => setMsgText(e.target.value)}
                      placeholder="Nachricht schreiben..."
                      className="flex-1 p-2 bg-slate-50 border border-slate-200 rounded-lg text-[11px]"
                    />
                    <button
                      type="submit"
                      disabled={!msgText.trim() && !pendingChatPhoto}
                      className="p-2 bg-brand-700 hover:bg-brand-800 disabled:opacity-40 text-white font-bold rounded-lg"
                    >
                      <Send className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </form>

                {chatLightboxSrc && (
                  <div
                    onClick={() => setChatLightboxSrc(null)}
                    className="fixed inset-0 z-50 bg-slate-900/80 flex items-center justify-center p-4"
                  >
                    <div className="relative max-w-lg max-h-[85vh]" onClick={e => e.stopPropagation()}>
                      <button
                        type="button"
                        onClick={() => setChatLightboxSrc(null)}
                        className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-white text-slate-900 shadow flex items-center justify-center"
                      >
                        <X className="w-4 h-4" />
                      </button>
                      <img
                        src={chatLightboxSrc}
                        alt="Foto Vorschau"
                        className="max-h-[80vh] rounded-2xl bg-white object-contain"
                      />
                    </div>
                  </div>
                )}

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
