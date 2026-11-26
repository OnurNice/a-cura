import React, { useState, useEffect } from 'react';
import { StorageService } from './services/storage';
import { Employee, Client, Tour, Shift, Absence, PayrollRecord } from './types';
import { Navbar } from './components/Navbar';
import { Sidebar, NavTab } from './components/Sidebar';
import { DashboardView } from './views/DashboardView';
import { TourPlanningView } from './views/TourPlanningView';
import { CaregiverMobileView } from './views/CaregiverMobileView';
import { ClientsView } from './views/ClientsView';
import { RosterView } from './views/RosterView';
import { AbsenceView } from './views/AbsenceView';
import { EmployeesView } from './views/EmployeesView';
import { PayrollView } from './views/PayrollView';
import { BillingView } from './views/BillingView';
import { PublicWebsiteView } from './views/PublicWebsiteView';
import { LoginView, AuthSession } from './views/LoginView';
import { optimizeTourRoute } from './services/routeOptimizer';
import confetti from 'canvas-confetti';

export function App() {
  const [mode, setMode] = useState<'app' | 'website'>('app');
  const [currentTab, setCurrentTab] = useState<NavTab>('dashboard');
  const [authSession, setAuthSession] = useState<AuthSession | null>(() => {
    try {
      const saved = sessionStorage.getItem('a_cura_session');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const handleLogin = (session: AuthSession) => {
    setAuthSession(session);
    sessionStorage.setItem('a_cura_session', JSON.stringify(session));
    if (session.role === 'driver') {
      setCurrentTab('caregiver');
    } else {
      setCurrentTab('dashboard');
    }
  };

  const handleLogout = () => {
    setAuthSession(null);
    sessionStorage.removeItem('a_cura_session');
  };

  // Persistent States
  const [employees, setEmployees] = useState<Employee[]>(() => StorageService.getEmployees());
  const [clients, setClients] = useState<Client[]>(() => StorageService.getClients());
  const [tours, setTours] = useState<Tour[]>(() => StorageService.getTours());
  const [shifts, setShifts] = useState<Shift[]>(() => StorageService.getShifts());
  const [absences, setAbsences] = useState<Absence[]>(() => StorageService.getAbsences());
  const [payroll, setPayroll] = useState<PayrollRecord[]>(() => StorageService.getPayroll());

  const [activeCaregiverTourId, setActiveCaregiverTourId] = useState<string>(tours[0]?.id || '');

  // Sync to storage
  useEffect(() => {
    StorageService.saveEmployees(employees);
  }, [employees]);

  useEffect(() => {
    StorageService.saveClients(clients);
  }, [clients]);

  useEffect(() => {
    StorageService.saveTours(tours);
  }, [tours]);

  useEffect(() => {
    StorageService.saveShifts(shifts);
  }, [shifts]);

  useEffect(() => {
    StorageService.saveAbsences(absences);
  }, [absences]);

  useEffect(() => {
    StorageService.savePayroll(payroll);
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
    const sortedClients = [...clients].sort((a, b) => a.lat - b.lat || a.lng - b.lng);
    const tourCount = Math.min(4, Math.max(2, Math.ceil(sortedClients.length / 8)));
    const perTour = Math.min(8, Math.ceil(sortedClients.length / tourCount));

    const tourNames = [
      'Tour 1: Wetzlar Süd & Nauborn',
      'Tour 2: Naunheim, Garbenheim & Lahnau',
      'Tour 3: Niedergirmes, Hermannstein & Aßlar',
      'Tour 4: Nachmittags- & Verhinderungspflege'
    ];

    const newTours: Tour[] = [];
    for (let i = 0; i < tourCount; i++) {
      const chunk = sortedClients.slice(i * perTour, (i + 1) * perTour);
      if (chunk.length === 0) continue;
      const driver = driversPool[i % driversPool.length];
      const shiftType: 'Früh' | 'Spät' = i === 3 ? 'Spät' : 'Früh';
      const startHour = shiftType === 'Früh' ? 8 : 14;

      const rawTour: Tour = {
        id: `tour-${i + 1}`,
        name: tourNames[i] || `Tour ${i + 1}: Wetzlar`,
        shift: shiftType,
        date: new Date().toISOString().slice(0, 10),
        driverId: driver.id,
        vehicle: driver.assignedVehicle,
        totalDistanceKm: 0,
        totalDurationMin: 0,
        status: shiftType === 'Früh' ? 'unterwegs' : 'geplant',
        stops: chunk.map((c, idx) => ({
          id: `stop-${i + 1}-${c.id}`,
          clientId: c.id,
          order: idx + 1,
          plannedArrival: `${String(startHour).padStart(2, '0')}:00`,
          plannedDeparture: `${String(startHour).padStart(2, '0')}:45`,
          status: i === 0 && idx === 0 ? 'completed' : i === 0 && idx === 1 ? 'in_progress' : 'pending',
          completedServices: i === 0 && idx === 0 ? c.sgbXI_Services : []
        }))
      };

      newTours.push(optimizeTourRoute(rawTour, clients, employees, startHour, 0).optimizedTour);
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

  const handleAddClient = (client: Client) => setClients(prev => [...prev, client]);
  const handleUpdateClient = (client: Client) =>
    setClients(prev => prev.map(c => (c.id === client.id ? client : c)));

  const handleAddShift = (shift: Shift) => setShifts(prev => [...prev, shift]);
  const handleUpdateShift = (shift: Shift) =>
    setShifts(prev => prev.map(s => (s.id === shift.id ? shift : s)));

  const handleAddAbsence = (abs: Absence) => {
    setAbsences(prev => [...prev, abs]);
    // Also update employee status if sick
    if (abs.type === 'Krankheit') {
      setEmployees(prev =>
        prev.map(e => (e.id === abs.employeeId ? { ...e, status: 'sick' } : e))
      );
    }
  };
  const handleUpdateAbsence = (abs: Absence) =>
    setAbsences(prev => prev.map(a => (a.id === abs.id ? abs : a)));

  const handleUpdatePayroll = (rec: PayrollRecord) =>
    setPayroll(prev => prev.map(p => (p.id === rec.id ? rec : p)));

  // Counts for badges
  const activeToursCount = tours.filter(t => t.status === 'unterwegs').length;
  const pendingSickCount = absences.filter(a => a.type === 'Krankheit').length;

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
      />

      {/* Mode 1: Public Website (a-cura.de) */}
      {mode === 'website' ? (
        <main className="flex-1 p-6 sm:p-8">
          <PublicWebsiteView onSwitchToApp={() => setMode('app')} />
        </main>
      ) : !authSession ? (
        /* Mode 2a: Auth Gate (Protects real client & employee data) */
        <LoginView
          employees={employees}
          onLogin={handleLogin}
          onOpenWebsite={() => setMode('website')}
        />
      ) : authSession.role === 'driver' ? (
        /* Mode 2b: Driver-Only Mobile View (No Admin / Payroll access) */
        <main className="flex-1 p-4 sm:p-8 max-w-2xl mx-auto w-full">
          <CaregiverMobileView
            tours={tours}
            clients={clients}
            employees={employees}
            initialTourId={
              tours.find(t => t.driverId === authSession.employeeId)?.id || activeCaregiverTourId
            }
            onUpdateTour={handleUpdateTour}
          />
        </main>
      ) : (
        /* Mode 2c: Admin Back-Office OS */
        <div className="flex-1 flex">
          <Sidebar
            currentTab={currentTab}
            onSelectTab={setCurrentTab}
            pendingSickCount={pendingSickCount}
            activeToursCount={activeToursCount}
            totalClientsCount={clients.length}
          />

          <main className="flex-1 p-6 sm:p-8 max-w-7xl mx-auto w-full overflow-x-hidden">
            {currentTab === 'dashboard' && (
              <DashboardView
                tours={tours}
                clients={clients}
                employees={employees}
                absences={absences}
                onNavigateTab={setCurrentTab}
                onOpenMobileCaregiver={handleOpenMobileCaregiver}
              />
            )}

            {currentTab === 'tours' && (
              <TourPlanningView
                tours={tours}
                clients={clients}
                employees={employees}
                onUpdateTour={handleUpdateTour}
                onOpenMobileCaregiver={handleOpenMobileCaregiver}
                onAutoAssignAllTours={handleAutoAssignAllTours}
              />
            )}

            {currentTab === 'caregiver' && (
              <CaregiverMobileView
                tours={tours}
                clients={clients}
                employees={employees}
                initialTourId={activeCaregiverTourId}
                onUpdateTour={handleUpdateTour}
              />
            )}

            {currentTab === 'clients' && (
              <ClientsView
                clients={clients}
                onAddClient={handleAddClient}
                onUpdateClient={handleUpdateClient}
              />
            )}

            {currentTab === 'roster' && (
              <RosterView
                employees={employees}
                shifts={shifts}
                onUpdateShift={handleUpdateShift}
                onAddShift={handleAddShift}
              />
            )}

            {currentTab === 'absence' && (
              <AbsenceView
                absences={absences}
                employees={employees}
                onAddAbsence={handleAddAbsence}
                onUpdateAbsence={handleUpdateAbsence}
              />
            )}

            {currentTab === 'employees' && (
              <EmployeesView
                employees={employees}
                onAddEmployee={handleAddEmployee}
                onUpdateEmployee={handleUpdateEmployee}
              />
            )}

            {currentTab === 'payroll' && (
              <PayrollView
                payrollRecords={payroll}
                employees={employees}
                onUpdatePayroll={handleUpdatePayroll}
              />
            )}

            {currentTab === 'billing' && (
              <BillingView clients={clients} />
            )}
          </main>
        </div>
      )}
    </div>
  );
}

export default App;
