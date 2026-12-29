import React, { useState, useEffect, useRef } from 'react';
import { StorageService } from './services/storage';
import { Employee, Client, Tour, Shift, Absence, PayrollRecord, AppNotification, ChatMessage, AppSettings } from './types';
import { Navbar } from './components/Navbar';
import { Sidebar, NavTab } from './components/Sidebar';
import { DashboardView } from './views/DashboardView';
import { TourPlanningView } from './views/TourPlanningView';
import { CaregiverMobileView } from './views/CaregiverMobileView';
import { MessagesView } from './views/MessagesView';
import { ClientsView } from './views/ClientsView';
import { RosterView } from './views/RosterView';
import { AbsenceView } from './views/AbsenceView';
import { EmployeesView } from './views/EmployeesView';
import { PayrollView } from './views/PayrollView';
import { BillingView } from './views/BillingView';
import { SettingsView } from './views/SettingsView';
import { PublicWebsiteView } from './views/PublicWebsiteView';
import { LoginView, AuthSession } from './views/LoginView';
import { optimizeTourRoute } from './services/routeOptimizer';
import { deleteIdsFromSupabase, getPendingSyncCount, subscribeSyncStatus, SyncStatus } from './services/supabase';
import confetti from 'canvas-confetti';

declare const __APP_VERSION__: string;

export function App() {
  const [mode, setMode] = useState<'app' | 'website'>('app');
  const [currentTab, setCurrentTab] = useState<NavTab>('dashboard');
  const [authSession, setAuthSession] = useState<AuthSession | null>(() => {
    try {
      const saved =
        localStorage.getItem('a_cura_session') || sessionStorage.getItem('a_cura_session');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const handleLogin = (session: AuthSession) => {
    setAuthSession(session);
    localStorage.setItem('a_cura_session', JSON.stringify(session));
    if (session.role === 'driver') {
      setCurrentTab('caregiver');
    } else {
      setCurrentTab('dashboard');
    }
  };

  const handleLogout = () => {
    setAuthSession(null);
    localStorage.removeItem('a_cura_session');
    sessionStorage.removeItem('a_cura_session');
  };

  // Persistent States
  const [employees, setEmployees] = useState<Employee[]>(() => StorageService.getEmployees());
  const [clients, setClients] = useState<Client[]>(() => StorageService.getClients());
  const [tours, setTours] = useState<Tour[]>(() => StorageService.getTours());
  const [shifts, setShifts] = useState<Shift[]>(() => StorageService.getShifts());
  const [absences, setAbsences] = useState<Absence[]>(() => StorageService.getAbsences());
  const [payroll, setPayroll] = useState<PayrollRecord[]>(() => StorageService.getPayroll());
  const [notifications, setNotifications] = useState<AppNotification[]>(() =>
    StorageService.getNotifications()
  );
  const [messages, setMessages] = useState<ChatMessage[]>(() => StorageService.getMessages());
  const [settings, setSettings] = useState<AppSettings>(() => StorageService.getSettings());
  const lastRemoteJsonRef = useRef<Record<string, string>>({});
  const lastLocalMutationRef = useRef<number>(0);
  const hasMountedRef = useRef(false);
  const [syncStatus, setSyncStatus] = useState<SyncStatus>('idle');

  const saveIfLocal = <T,>(key: string, value: T, saveFn: (val: T) => void) => {
    if (!hasMountedRef.current) return;
    const serialized = JSON.stringify(value);
    if (lastRemoteJsonRef.current[key] === serialized) return;
    lastRemoteJsonRef.current[key] = serialized;
    lastLocalMutationRef.current = Date.now();
    saveFn(value);
  };

  useEffect(() => {
    return subscribeSyncStatus(status => setSyncStatus(status));
  }, []);

  useEffect(() => {
    saveIfLocal('notifications', notifications, StorageService.saveNotifications);
  }, [notifications]);

  useEffect(() => {
    saveIfLocal('messages', messages, StorageService.saveMessages);
  }, [messages]);

  useEffect(() => {
    saveIfLocal('settings', settings, StorageService.saveSettings);
  }, [settings]);

  // Hydrate live data from Online DB (Cloudflare KV / Supabase) + 15s background sync
  useEffect(() => {
    const applyIfChanged = <T,>(
      key: string,
      setter: React.Dispatch<React.SetStateAction<T>>,
      nextVal?: T
    ) => {
      if (!nextVal) return;
      const nextJson = JSON.stringify(nextVal);
      lastRemoteJsonRef.current[key] = nextJson;
      setter(prev => (JSON.stringify(prev) === nextJson ? prev : nextVal));
    };

    const setterMap: Record<string, (val: any) => void> = {
      employees: v => applyIfChanged('employees', setEmployees, v),
      clients: v => applyIfChanged('clients', setClients, v),
      tours: v => applyIfChanged('tours', setTours, v),
      shifts: v => applyIfChanged('shifts', setShifts, v),
      absences: v => applyIfChanged('absences', setAbsences, v),
      payroll: v => applyIfChanged('payroll', setPayroll, v),
      notifications: v => applyIfChanged('notifications', setNotifications, v),
      messages: v => applyIfChanged('messages', setMessages, v),
      settings: v => applyIfChanged('settings', setSettings, v)
    };

    let retryTimer: number | undefined;
    let unmounted = false;

    const pullRemote = (force = false) => {
      if (getPendingSyncCount() > 0) return;
      if (!force && Date.now() - lastLocalMutationRef.current < 15000) return;
      const startedAtMutation = lastLocalMutationRef.current;
      StorageService.loadFromSupabase((key, value) => {
        if (unmounted) return;
        if (getPendingSyncCount() > 0) return;
        if (lastLocalMutationRef.current !== startedAtMutation) return;
        setterMap[key]?.(value);
      }).then(remote => {
        if (unmounted) return;
        if (!remote) {
          if (force) {
            retryTimer = window.setTimeout(() => pullRemote(true), 2500);
          }
          return;
        }
        if (getPendingSyncCount() > 0) return;
        if (lastLocalMutationRef.current !== startedAtMutation) return;
        applyIfChanged('employees', setEmployees, remote.employees);
        applyIfChanged('clients', setClients, remote.clients);
        applyIfChanged('tours', setTours, remote.tours);
        applyIfChanged('shifts', setShifts, remote.shifts);
        applyIfChanged('absences', setAbsences, remote.absences);
        applyIfChanged('payroll', setPayroll, remote.payroll);
        applyIfChanged('notifications', setNotifications, remote.notifications);
        applyIfChanged('messages', setMessages, remote.messages);
        applyIfChanged('settings', setSettings, remote.settings);
      });
    };
    pullRemote(true);
    hasMountedRef.current = true;
    const timer = window.setInterval(() => pullRemote(false), 15000);
    return () => {
      unmounted = true;
      window.clearInterval(timer);
      if (retryTimer) window.clearTimeout(retryTimer);
    };
  }, []);

  // Zero-Touch Auto-Update für Web, PWA & native Capacitor-App: bei jedem Start/Fokus/Deploy automatisch aktualisieren
  useEffect(() => {
    if (typeof window === 'undefined' || import.meta.env.DEV) return;
    let reloading = false;
    const isCapacitor = Boolean((window as any).Capacitor);
    const versionUrl = isCapacitor
      ? 'https://a-cura.onur-nice.workers.dev/api/version'
      : '/api/version';
    const checkVersion = async () => {
      if (reloading || document.visibilityState === 'hidden') return;
      try {
        const res = await fetch(`${versionUrl}?t=${Date.now()}`, { cache: 'no-store' });
        if (!res.ok) return;
        const data = (await res.json()) as { version?: string };
        const alreadyReloadedFor = sessionStorage.getItem('a_cura_reloaded_version');
        if (
          data.version &&
          data.version !== 'dev' &&
          data.version !== __APP_VERSION__ &&
          alreadyReloadedFor !== data.version
        ) {
          reloading = true;
          sessionStorage.setItem('a_cura_reloaded_version', data.version);
          if ('serviceWorker' in navigator) {
            const regs = await navigator.serviceWorker.getRegistrations();
            await Promise.all(regs.map(r => r.update().catch(() => undefined)));
          }
          if ('caches' in window) {
            const keys = await caches.keys();
            await Promise.all(keys.map(k => caches.delete(k)));
          }
          const targetBase = isCapacitor
            ? 'https://a-cura.onur-nice.workers.dev/'
            : window.location.pathname;
          window.location.replace(`${targetBase}?v=${encodeURIComponent(data.version)}`);
        }
      } catch {
        // Offline ignorieren
      }
    };
    const onVisible = () => {
      if (document.visibilityState === 'visible') checkVersion();
    };
    checkVersion();
    document.addEventListener('visibilitychange', onVisible);
    window.addEventListener('pageshow', onVisible);
    window.addEventListener('focus', onVisible);
    const interval = window.setInterval(checkVersion, 30000);
    return () => {
      document.removeEventListener('visibilitychange', onVisible);
      window.removeEventListener('pageshow', onVisible);
      window.removeEventListener('focus', onVisible);
      window.clearInterval(interval);
    };
  }, []);

  const pushNotification = (
    n: Omit<AppNotification, 'id' | 'createdAt' | 'read'>
  ) => {
    setNotifications(prev => [
      {
        ...n,
        id: `notif-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        createdAt: new Date().toISOString(),
        read: false
      },
      ...prev
    ]);
  };

  const handleMarkNotificationRead = (id: string) => {
    setNotifications(prev => prev.map(n => (n.id === id ? { ...n, read: true } : n)));
  };

  const handleMarkAllNotificationsRead = (role: 'admin' | 'driver', employeeId?: string) => {
    setNotifications(prev =>
      prev.map(n =>
        n.recipientRole === role && (!employeeId || n.employeeId === employeeId)
          ? { ...n, read: true }
          : n
      )
    );
  };

  const handleSendMessageToAdmin = (
    employeeId: string,
    text: string,
    imageDataUrl?: string,
    imageName?: string
  ) => {
    const empName = employees.find(e => e.id === employeeId)?.name || 'Mitarbeiter';
    const displayMsg = text || (imageDataUrl ? '📷 Foto gesendet' : '');
    const newMsg: ChatMessage = {
      id: `msg-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      employeeId,
      senderRole: 'driver',
      senderName: empName,
      text: displayMsg,
      imageDataUrl,
      imageName,
      createdAt: new Date().toISOString(),
      readByAdmin: false,
      readByEmployee: true
    };
    setMessages(prev => [...prev, newMsg]);
    pushNotification({
      recipientRole: 'admin',
      employeeId,
      type: 'employee_message',
      title: `Nachricht von ${empName}`,
      message: displayMsg
    });
  };

  const handleSendAdminReply = (
    employeeId: string,
    text: string,
    imageDataUrl?: string,
    imageName?: string
  ) => {
    const displayMsg = text || (imageDataUrl ? '📷 Foto gesendet' : '');
    const newMsg: ChatMessage = {
      id: `msg-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      employeeId,
      senderRole: 'admin',
      senderName: 'Mehtap Sarac',
      text: displayMsg,
      imageDataUrl,
      imageName,
      createdAt: new Date().toISOString(),
      readByAdmin: true,
      readByEmployee: false
    };
    setMessages(prev => [...prev, newMsg]);
    pushNotification({
      recipientRole: 'driver',
      employeeId,
      type: 'employee_message',
      title: 'Neue Nachricht von Mehtap Sarac',
      message: displayMsg
    });
  };

  const handleMarkThreadRead = (employeeId: string, readerRole: 'admin' | 'driver') => {
    setMessages(prev =>
      prev.map(m =>
        m.employeeId === employeeId
          ? readerRole === 'admin'
            ? { ...m, readByAdmin: true }
            : { ...m, readByEmployee: true }
          : m
      )
    );
  };

  const [activeCaregiverTourId, setActiveCaregiverTourId] = useState<string>(tours[0]?.id || '');

  // Sync to storage
  useEffect(() => {
    saveIfLocal('employees', employees, StorageService.saveEmployees);
  }, [employees]);

  useEffect(() => {
    saveIfLocal('clients', clients, StorageService.saveClients);
  }, [clients]);

  useEffect(() => {
    saveIfLocal('tours', tours, StorageService.saveTours);
  }, [tours]);

  useEffect(() => {
    saveIfLocal('shifts', shifts, StorageService.saveShifts);
  }, [shifts]);

  useEffect(() => {
    saveIfLocal('absences', absences, StorageService.saveAbsences);
  }, [absences]);

  useEffect(() => {
    saveIfLocal('payroll', payroll, StorageService.savePayroll);
  }, [payroll]);

  // Reset to initial Wetzlar demo data
  const handleResetData = () => {
    StorageService.resetAll();
    setEmployees(StorageService.getEmployees());
    setClients(StorageService.getClients());
    setTours(StorageService.getTours());
    setShifts(StorageService.getShifts());
    setAbsences(StorageService.getAbsences());
    setPayroll(StorageService.getPayroll());
    confetti({ particleCount: 60, spread: 60 });
  };

  // Open mobile view for specific tour
  const handleOpenMobileCaregiver = (tourId: string) => {
    setActiveCaregiverTourId(tourId);
    setCurrentTab('caregiver');
  };

  // Update a tour (e.g. after optimization or stop completion)
  const handleUpdateTour = (updatedTour: Tour) => {
    setTours(prev => prev.map(t => (t.id === updatedTour.id ? updatedTour : t)));
  };

  // Auto assign clients geographically to balanced tours and optimize routes
  const handleAutoAssignAllTours = () => {
    const activeDrivers = employees.filter(e => e.id !== 'emp-1' && e.status === 'active' && e.hasDriverLicense);
    const driversPool = activeDrivers.length >= 4 ? activeDrivers : employees;

    const tourNames = [
      'Tour 1: Wetzlar Süd & Nauborn',
      'Tour 2: Naunheim, Garbenheim & Lahnau',
      'Tour 3: Niedergirmes, Hermannstein & Aßlar',
      'Tour 4: Nachmittags- & Verhinderungspflege'
    ];

    const buildTour = (
      index: number,
      name: string,
      driverId: string,
      vehicle: string,
      chunk: Client[],
      shiftType: 'Früh' | 'Spät'
    ): Tour => {
      const startHour = shiftType === 'Früh' ? 8 : 14;
      const rawTour: Tour = {
        id: `tour-${index + 1}`,
        name,
        shift: shiftType,
        date: new Date().toISOString().slice(0, 10),
        driverId,
        vehicle,
        totalDistanceKm: 0,
        totalDurationMin: 0,
        status: shiftType === 'Früh' ? 'unterwegs' : 'geplant',
        stops: chunk.map((c, idx) => ({
          id: `stop-${index + 1}-${c.id}`,
          clientId: c.id,
          order: idx + 1,
          plannedArrival: `${String(startHour).padStart(2, '0')}:00`,
          plannedDeparture: `${String(startHour).padStart(2, '0')}:45`,
          status: index === 0 && idx === 0 ? 'completed' : index === 0 && idx === 1 ? 'in_progress' : 'pending',
          completedServices: index === 0 && idx === 0 ? c.sgbXI_Services : []
        }))
      };
      return optimizeTourRoute(rawTour, clients, employees, startHour, 0).optimizedTour;
    };

    const assignedByDriver = new Map<string, Client[]>();
    const unassignedClients: Client[] = [];

    for (const client of clients) {
      if (client.assignedDriverId && employees.some(e => e.id === client.assignedDriverId)) {
        const list = assignedByDriver.get(client.assignedDriverId) || [];
        list.push(client);
        assignedByDriver.set(client.assignedDriverId, list);
      } else {
        unassignedClients.push(client);
      }
    }

    const newTours: Tour[] = [];
    let tourIdx = 0;

    for (const [driverId, driverClients] of assignedByDriver.entries()) {
      const driver = employees.find(e => e.id === driverId);
      if (!driver) continue;
      const shiftType: 'Früh' | 'Spät' = tourIdx === 3 ? 'Spät' : 'Früh';
      newTours.push(
        buildTour(
          tourIdx,
          `Tour ${tourIdx + 1}: ${driver.name}`,
          driver.id,
          driver.assignedVehicle,
          driverClients,
          shiftType
        )
      );
      tourIdx++;
    }

    if (unassignedClients.length > 0) {
      const sortedClients = [...unassignedClients].sort((a, b) => a.lat - b.lat || a.lng - b.lng);
      const tourCount = Math.min(4, Math.max(1, Math.ceil(sortedClients.length / 8)));
      const perTour = Math.min(8, Math.ceil(sortedClients.length / tourCount));

      for (let i = 0; i < tourCount; i++) {
        const chunk = sortedClients.slice(i * perTour, (i + 1) * perTour);
        if (chunk.length === 0) continue;
        const driver = driversPool[tourIdx % driversPool.length];
        const shiftType: 'Früh' | 'Spät' = tourIdx === 3 ? 'Spät' : 'Früh';
        newTours.push(
          buildTour(
            tourIdx,
            tourNames[tourIdx] || `Tour ${tourIdx + 1}: Wetzlar`,
            driver.id,
            driver.assignedVehicle,
            chunk,
            shiftType
          )
        );
        tourIdx++;
      }
    }

    if (newTours.length > 0) {
      setTours(newTours);
      setActiveCaregiverTourId(newTours[0].id);
    }
    confetti({ particleCount: 100, spread: 70 });
  };

  // Add / Update Handlers
  const handleAddEmployee = (emp: Employee) => setEmployees(prev => [...prev, emp]);
  const handleUpdateEmployee = (emp: Employee) =>
    setEmployees(prev => prev.map(e => (e.id === emp.id ? emp : e)));
  const handleDeleteEmployee = (empId: string) => {
    setEmployees(prev => prev.filter(e => e.id !== empId));
    setClients(prev =>
      prev.map(c => (c.assignedDriverId === empId ? { ...c, assignedDriverId: undefined } : c))
    );
    void deleteIdsFromSupabase('acura_employees', [empId]);
  };

  const handleCreateTourForEmployee = (emp: Employee, selectedClientIds: string[]) => {
    if (selectedClientIds.length === 0) return;
    const assignedClients = clients.filter(c => selectedClientIds.includes(c.id));
    if (assignedClients.length === 0) return;

    const tomorrow = new Date(Date.now() + 86400000).toISOString().slice(0, 10);
    const rawTour: Tour = {
      id: `tour-${emp.id}-${Date.now()}`,
      name: `Tour ${emp.name.split(' ')[0]}: Wetzlar (${assignedClients.length} Klienten)`,
      shift: 'Früh',
      date: tomorrow,
      driverId: emp.id,
      vehicle: emp.assignedVehicle,
      totalDistanceKm: 0,
      totalDurationMin: 0,
      status: 'geplant',
      stops: assignedClients.map((c, idx) => ({
        id: `stop-${emp.id}-${c.id}`,
        clientId: c.id,
        order: idx + 1,
        plannedArrival: '08:00',
        plannedDeparture: '08:45',
        status: 'pending',
        completedServices: []
      }))
    };

    const opt = optimizeTourRoute(rawTour, clients, [...employees, emp], 8, 0).optimizedTour;
    setTours(prev => {
      const withoutOld = prev.filter(t => t.driverId !== emp.id);
      return [opt, ...withoutOld];
    });
    setActiveCaregiverTourId(opt.id);
    setCurrentTab('tours');
  };

  const handleAddClient = (client: Client) => setClients(prev => [...prev, client]);
  const handleUpdateClient = (client: Client) =>
    setClients(prev => prev.map(c => (c.id === client.id ? client : c)));
  const handleDeleteClient = (clientId: string) => {
    setClients(prev => prev.filter(c => c.id !== clientId));
    void deleteIdsFromSupabase('acura_clients', [clientId]);
  };

  const handleScheduleClientToRoster = (client: Client) => {
    const driverId =
      client.assignedDriverId ||
      employees.find(e => e.id !== 'emp-1' && e.status === 'active')?.id ||
      employees[0]?.id;
    if (!driverId) {
      setCurrentTab('roster');
      return;
    }

    const dayNames = ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'] as const;
    const targetDayIndices =
      client.visitDays && client.visitDays.length > 0
        ? client.visitDays.map(d => dayNames.indexOf(d)).filter(i => i >= 0)
        : [0];

    const stepWeeks =
      client.visitInterval === 'biweekly' ? 2 : client.visitInterval === 'monthly' ? 4 : 1;
    const horizonWeeks = client.visitInterval === 'flexible' ? 1 : 12;

    const prefParts = (client.preferredTime || '09:00 - 10:00').split('-').map(x => x.trim());
    const startTime = prefParts[0] || '09:00';
    const endTime = prefParts[1] || '10:00';

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const day = today.getDay();
    const monday = new Date(today);
    monday.setDate(today.getDate() - ((day + 6) % 7));

    const existingKeys = new Set(
      shifts.map(s => `${s.employeeId}_${s.date}_${s.clientId || ''}`)
    );
    const created: Shift[] = [];

    for (let w = 0; w < horizonWeeks; w += stepWeeks) {
      for (const dIdx of targetDayIndices) {
        const target = new Date(monday);
        target.setDate(monday.getDate() + w * 7 + dIdx);
        target.setHours(12, 0, 0, 0);
        if (target < today) continue;
        const y = target.getFullYear();
        const m = String(target.getMonth() + 1).padStart(2, '0');
        const dd = String(target.getDate()).padStart(2, '0');
        const dateStr = `${y}-${m}-${dd}`;
        const key = `${driverId}_${dateStr}_${client.id}`;
        if (existingKeys.has(key)) continue;
        existingKeys.add(key);
        created.push({
          id: `sh-${Date.now()}-${w}-${dIdx}-${Math.random().toString(36).slice(2, 6)}`,
          employeeId: driverId,
          date: dateStr,
          type: 'D',
          startTime,
          endTime,
          clientId: client.id,
          clientName: client.name
        });
      }
    }

    if (created.length > 0) {
      handleAddShifts(created);
    }
    setCurrentTab('roster');
  };

  const handleAddShift = (shift: Shift) => {
    setShifts(prev => [...prev, shift]);
    pushNotification({
      recipientRole: 'driver',
      employeeId: shift.employeeId,
      type: 'shift_change',
      title: 'Dienstplan aktualisiert',
      message: `Neuer Einsatz am ${shift.date} (${shift.startTime}–${shift.endTime}${shift.clientName ? ` · ${shift.clientName}` : ''}).`
    });
  };
  const handleAddShifts = (newShifts: Shift[]) => {
    setShifts(prev => [...prev, ...newShifts]);
    if (newShifts.length > 0) {
      const first = newShifts[0];
      pushNotification({
        recipientRole: 'driver',
        employeeId: first.employeeId,
        type: 'shift_change',
        title: 'Dienstplan aktualisiert',
        message: `${newShifts.length} wiederkehrende Einsätze ab ${first.date} eingetragen.`
      });
    }
  };
  const handleUpdateShift = (shift: Shift) => {
    setShifts(prev => prev.map(s => (s.id === shift.id ? shift : s)));
    pushNotification({
      recipientRole: 'driver',
      employeeId: shift.employeeId,
      type: 'shift_change',
      title: 'Einsatzzeit geändert',
      message: `Dein Einsatz am ${shift.date} wurde angepasst (${shift.startTime}–${shift.endTime}).`
    });
  };
  const handleDeleteShift = (shiftId: string) => {
    const existing = shifts.find(s => s.id === shiftId);
    setShifts(prev => prev.filter(s => s.id !== shiftId));
    void deleteIdsFromSupabase('acura_shifts', [shiftId]);
    if (existing) {
      pushNotification({
        recipientRole: 'driver',
        employeeId: existing.employeeId,
        type: 'shift_change',
        title: 'Einsatz entfernt',
        message: `Einsatz am ${existing.date} (${existing.clientName || existing.startTime}) wurde aus deinem Plan entfernt.`
      });
    }
  };
  const handleDeleteShifts = (shiftIds: string[]) => {
    if (shiftIds.length === 0) return;
    const idSet = new Set(shiftIds);
    const first = shifts.find(s => idSet.has(s.id));
    setShifts(prev => prev.filter(s => !idSet.has(s.id)));
    void deleteIdsFromSupabase('acura_shifts', shiftIds);
    if (first) {
      pushNotification({
        recipientRole: 'driver',
        employeeId: first.employeeId,
        type: 'shift_change',
        title: 'Terminserie entfernt',
        message: `${shiftIds.length} geplante Einsätze (${first.clientName || 'Einsatz'}) wurden entfernt.`
      });
    }
  };

  const handleAddAbsence = (abs: Absence) => {
    setAbsences(prev => [...prev, abs]);
    const empName = employees.find(e => e.id === abs.employeeId)?.name || 'Mitarbeiter';
    if (abs.status === 'beantragt') {
      pushNotification({
        recipientRole: 'admin',
        employeeId: abs.employeeId,
        type: abs.type === 'Krankheit' ? 'sick_report' : 'vacation_request',
        title: abs.type === 'Krankheit' ? `Krankmeldung: ${empName}` : `Urlaubsantrag: ${empName}`,
        message: `${empName} hat ${abs.type} vom ${abs.startDate} bis ${abs.endDate} gemeldet.`
      });
    }
    // Also update employee status if sick & approved, and sync approved absences straight into the roster
    if (abs.status === 'genehmigt') {
      if (abs.type === 'Krankheit') {
        setEmployees(prev =>
          prev.map(e => (e.id === abs.employeeId ? { ...e, status: 'sick' } : e))
        );
      }
      applyAbsenceSubstitutionsToRoster(abs);
      if (abs.type === 'Urlaub' || abs.type === 'Sonderurlaub') {
        const d1 = new Date(abs.startDate + 'T12:00:00');
        const d2 = new Date(abs.endDate + 'T12:00:00');
        const days = Math.max(1, Math.round((d2.getTime() - d1.getTime()) / 86400000) + 1);
        setEmployees(prev =>
          prev.map(e =>
            e.id === abs.employeeId
              ? { ...e, remainingVacationDays: Math.max(0, e.remainingVacationDays - days) }
              : e
          )
        );
      }
    }
  };
  const applyAbsenceSubstitutionsToRoster = (abs: Absence): number => {
    const subs = abs.clientSubstitutions || {};
    const affected = abs.affectedClientIds;
    let movedCount = 0;

    const shiftType: 'U' | 'K' = abs.type === 'Urlaub' || abs.type === 'Sonderurlaub' ? 'U' : 'K';

    setShifts(prev => {
      const updated = prev.map(s => {
        if (s.employeeId !== abs.employeeId) return s;
        if (s.date < abs.startDate || s.date > abs.endDate) return s;
        if (s.type === 'Frei' || s.type === 'U' || s.type === 'K') return s;

        const subId = (s.clientId && subs[s.clientId]) || abs.substituteId;
        if (subId === '__skip__' || (affected && s.clientId && !affected.includes(s.clientId))) {
          movedCount += 1;
          return {
            ...s,
            type: 'Frei' as const,
            notes: 'Entfällt (Klient wünscht keine Vertretung)'
          };
        }
        if (!subId) return s;

        movedCount += 1;
        return {
          ...s,
          employeeId: subId,
          notes: s.notes ? `${s.notes} (Vertretung)` : 'Vertretung'
        };
      });

      // Sicherstellen, dass jeder genehmigte Urlaubs-/Krankheitstag sichtbar als U/K im Dienstplan steht
      if (abs.type === 'Fortbildung') return updated;
      const existingAbsenceDays = new Set(
        updated
          .filter(s => s.employeeId === abs.employeeId && (s.type === 'U' || s.type === 'K'))
          .map(s => s.date)
      );
      const additions: Shift[] = [];
      const cur = new Date(`${abs.startDate}T12:00:00`);
      const end = new Date(`${abs.endDate}T12:00:00`);
      let safety = 0;
      while (cur <= end && safety < 90) {
        const y = cur.getFullYear();
        const m = String(cur.getMonth() + 1).padStart(2, '0');
        const d = String(cur.getDate()).padStart(2, '0');
        const dateStr = `${y}-${m}-${d}`;
        if (!existingAbsenceDays.has(dateStr)) {
          additions.push({
            id: `abs-${abs.id}-${dateStr}`,
            employeeId: abs.employeeId,
            date: dateStr,
            type: shiftType,
            startTime: '00:00',
            endTime: '00:00',
            unpaidBreakMin: 0,
            notes: abs.reason ? `${abs.type}: ${abs.reason}` : `${abs.type} (genehmigt)`
          });
        }
        cur.setDate(cur.getDate() + 1);
        safety += 1;
      }

      return additions.length > 0 ? [...updated, ...additions] : updated;
    });

    if (movedCount > 0) {
      const notifiedSubs = new Set<string>();
      Object.values(subs).forEach(subId => {
        if (subId && subId !== '__skip__' && !notifiedSubs.has(subId)) {
          notifiedSubs.add(subId);
          pushNotification({
            recipientRole: 'driver',
            employeeId: subId,
            type: 'shift_change',
            title: 'Vertretung im Dienstplan',
            message: `Du wurdest vom ${abs.startDate} bis ${abs.endDate} als Vertretung eingeteilt.`
          });
        }
      });
    }
    return movedCount;
  };

  const handleUpdateAbsence = (abs: Absence) => {
    const prevAbs = absences.find(a => a.id === abs.id);
    setAbsences(prev => prev.map(a => (a.id === abs.id ? abs : a)));
    if (prevAbs && prevAbs.status === 'beantragt' && abs.status !== 'beantragt') {
      pushNotification({
        recipientRole: 'driver',
        employeeId: abs.employeeId,
        type: 'vacation_status',
        title:
          abs.status === 'genehmigt'
            ? `${abs.type} genehmigt ✓`
            : `${abs.type} abgelehnt`,
        message: `Dein Antrag (${abs.startDate} bis ${abs.endDate}) wurde von Mehtap Sarac ${abs.status}.`
      });
      if (abs.status === 'genehmigt') {
        applyAbsenceSubstitutionsToRoster(abs);
      }
      if (abs.status === 'genehmigt' && abs.type === 'Urlaub') {
        const d1 = new Date(abs.startDate + 'T12:00:00');
        const d2 = new Date(abs.endDate + 'T12:00:00');
        const days = Math.max(1, Math.round((d2.getTime() - d1.getTime()) / 86400000) + 1);
        setEmployees(prev =>
          prev.map(e =>
            e.id === abs.employeeId
              ? { ...e, remainingVacationDays: Math.max(0, e.remainingVacationDays - days) }
              : e
          )
        );
      }
    }
  };

  const handleUpdatePayroll = (rec: PayrollRecord) =>
    setPayroll(prev =>
      prev.some(p => p.id === rec.id)
        ? prev.map(p => (p.id === rec.id ? rec : p))
        : [...prev, rec]
    );

  const handlePublishPayrollBatch = (records: PayrollRecord[]) => {
    if (records.length === 0) return;
    const nowIso = new Date().toISOString();
    const publishedMap = new Map(
      records.map(r => [
        r.id,
        { ...r, status: 'freigegeben' as const, publishedToApp: true, publishedAt: nowIso }
      ])
    );
    setPayroll(prev => {
      const updated = prev.map(p => publishedMap.get(p.id) || p);
      publishedMap.forEach((rec, id) => {
        if (!prev.some(p => p.id === id)) updated.push(rec);
      });
      return updated;
    });
    records.forEach(r => {
      pushNotification({
        recipientRole: 'driver',
        employeeId: r.employeeId,
        type: 'payslip_ready',
        title: `Lohnabrechnung ${r.month} verfügbar`,
        message: `Deine Lohnabrechnung für ${r.month} liegt jetzt in deiner Mitarbeiter-App unter „Stunden & Lohn“ bereit.`
      });
    });
  };

  // Counts for badges
  const activeToursCount = tours.filter(t => t.status === 'unterwegs').length;
  const pendingSickCount = absences.filter(
    a => a.status === 'beantragt' || a.type === 'Krankheit'
  ).length;
  const unreadMessagesCount = messages.filter(m => m.senderRole === 'driver' && !m.readByAdmin).length;

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      {/* Top Main Navigation */}
      <Navbar
        currentMode={mode}
        onChangeMode={setMode}
        onResetData={handleResetData}
        activeToursCount={activeToursCount}
        authSession={authSession}
        onLogout={handleLogout}
        notifications={notifications}
        onMarkNotificationRead={handleMarkNotificationRead}
        onOpenAbsenceTab={() => {
          setMode('app');
          setCurrentTab('absence');
        }}
      />

      {/* Mode 1: Public Website (a-cura.de) */}
      {mode === 'website' ? (
        <main className="flex-1 p-3.5 sm:p-8">
          <PublicWebsiteView onSwitchToApp={() => setMode('app')} />
        </main>
      ) : !authSession ? (
        /* Mode 2a: Auth Gate (Protects real client & employee data) */
        <LoginView
          employees={employees}
          adminPassword={settings.adminPassword}
          onLogin={handleLogin}
          onOpenWebsite={() => setMode('website')}
        />
      ) : authSession.role === 'driver' ? (
        /* Mode 2b: Driver-Only Mobile View (No Admin / Payroll access) */
        <main className="flex-1 p-0 sm:p-6 max-w-2xl mx-auto w-full">
          <CaregiverMobileView
            tours={tours}
            clients={clients}
            employees={employees}
            shifts={shifts}
            absences={absences}
            notifications={notifications}
            messages={messages}
            payrollRecords={payroll}
            settings={settings}
            loggedInEmployeeId={authSession.employeeId}
            checklistActivities={settings.checklistActivities}
            initialTourId={
              tours.find(t => t.driverId === authSession.employeeId)?.id || activeCaregiverTourId
            }
            onUpdateTour={handleUpdateTour}
            onUpdateShift={handleUpdateShift}
            onAddAbsence={handleAddAbsence}
            onSendMessageToAdmin={handleSendMessageToAdmin}
            onMarkThreadRead={empId => handleMarkThreadRead(empId, 'driver')}
            onMarkNotificationRead={handleMarkNotificationRead}
            onMarkAllNotificationsRead={() =>
              handleMarkAllNotificationsRead('driver', authSession.employeeId)
            }
          />
        </main>
      ) : (
        /* Mode 2c: Admin Back-Office OS */
        <div className="flex-1 flex">
          <Sidebar
            currentTab={currentTab}
            onSelectTab={setCurrentTab}
            pendingSickCount={pendingSickCount}
            unreadMessagesCount={unreadMessagesCount}
            activeToursCount={activeToursCount}
            totalClientsCount={clients.length}
          />

          <main className="flex-1 min-w-0 p-3.5 sm:p-6 lg:p-8 pb-24 lg:pb-8 max-w-7xl mx-auto w-full overflow-x-hidden">
            {currentTab === 'dashboard' && (
              <DashboardView
                tours={tours}
                clients={clients}
                employees={employees}
                absences={absences}
                shifts={shifts}
                onNavigateTab={setCurrentTab}
                onOpenMobileCaregiver={handleOpenMobileCaregiver}
              />
            )}

            {currentTab === 'tours' && (
              <TourPlanningView
                tours={tours}
                clients={clients}
                employees={employees}
                shifts={shifts}
                onUpdateTour={handleUpdateTour}
                onUpdateShift={handleUpdateShift}
                onAddShift={handleAddShift}
                onDeleteShift={handleDeleteShift}
                onOpenMobileCaregiver={handleOpenMobileCaregiver}
                onAutoAssignAllTours={handleAutoAssignAllTours}
              />
            )}

            {currentTab === 'caregiver' && (
              <CaregiverMobileView
                tours={tours}
                clients={clients}
                employees={employees}
                shifts={shifts}
                absences={absences}
                notifications={notifications}
                messages={messages}
                payrollRecords={payroll}
                settings={settings}
                initialTourId={activeCaregiverTourId}
                checklistActivities={settings.checklistActivities}
                onUpdateTour={handleUpdateTour}
                onUpdateShift={handleUpdateShift}
                onAddAbsence={handleAddAbsence}
                onSendMessageToAdmin={handleSendMessageToAdmin}
                onMarkThreadRead={empId => handleMarkThreadRead(empId, 'driver')}
                onMarkNotificationRead={handleMarkNotificationRead}
                onMarkAllNotificationsRead={() => handleMarkAllNotificationsRead('driver')}
              />
            )}

            {currentTab === 'messages' && (
              <MessagesView
                employees={employees}
                messages={messages}
                onSendMessage={handleSendAdminReply}
                onMarkThreadRead={empId => handleMarkThreadRead(empId, 'admin')}
              />
            )}

            {currentTab === 'clients' && (
              <ClientsView
                clients={clients}
                employees={employees}
                shifts={shifts}
                settings={settings}
                quickNotes={settings.clientQuickNotes}
                onAddClient={handleAddClient}
                onUpdateClient={handleUpdateClient}
                onDeleteClient={handleDeleteClient}
                onScheduleClientToRoster={handleScheduleClientToRoster}
              />
            )}

            {currentTab === 'roster' && (
              <RosterView
                employees={employees}
                clients={clients}
                shifts={shifts}
                absences={absences}
                onUpdateShift={handleUpdateShift}
                onAddShift={handleAddShift}
                onAddShifts={handleAddShifts}
                onDeleteShift={handleDeleteShift}
                onDeleteShifts={handleDeleteShifts}
                onUpdateClient={handleUpdateClient}
              />
            )}

            {currentTab === 'absence' && (
              <AbsenceView
                absences={absences}
                employees={employees}
                clients={clients}
                shifts={shifts}
                onAddAbsence={handleAddAbsence}
                onUpdateAbsence={handleUpdateAbsence}
                onSyncToRoster={applyAbsenceSubstitutionsToRoster}
              />
            )}

            {currentTab === 'employees' && (
              <EmployeesView
                employees={employees}
                clients={clients}
                settings={settings}
                onAddEmployee={handleAddEmployee}
                onUpdateEmployee={handleUpdateEmployee}
                onDeleteEmployee={handleDeleteEmployee}
                onCreateTourForEmployee={handleCreateTourForEmployee}
              />
            )}

            {currentTab === 'payroll' && (
              <PayrollView
                payrollRecords={payroll}
                employees={employees}
                clients={clients}
                shifts={shifts}
                settings={settings}
                onUpdatePayroll={handleUpdatePayroll}
                onPublishPayrollBatch={handlePublishPayrollBatch}
              />
            )}

            {currentTab === 'billing' && (
              <BillingView
                clients={clients}
                shifts={shifts}
                employees={employees}
                settings={settings}
                onSaveSettings={setSettings}
              />
            )}

            {currentTab === 'settings' && (
              <SettingsView
                settings={settings}
                employees={employees}
                onSaveSettings={setSettings}
                onUpdateEmployee={handleUpdateEmployee}
              />
            )}
          </main>
        </div>
      )}

      {/* Live Cloud-Sync Status Indicator */}
      {syncStatus !== 'idle' && (
        <div
          className={`no-print fixed bottom-4 right-4 z-50 px-3.5 py-2 rounded-full shadow-lg border text-xs font-bold flex items-center gap-2 transition ${
            syncStatus === 'error'
              ? 'bg-rose-600 text-white border-rose-700'
              : syncStatus === 'saving'
                ? 'bg-slate-900 text-white border-slate-700'
                : 'bg-emerald-600 text-white border-emerald-700'
          }`}
        >
          <span>
            {syncStatus === 'saving'
              ? 'Speichert in Cloud…'
              : syncStatus === 'error'
                ? 'Fehler beim Speichern – bitte Internet prüfen!'
                : '✓ In Cloud gespeichert'}
          </span>
        </div>
      )}
    </div>
  );
}

export default App;
