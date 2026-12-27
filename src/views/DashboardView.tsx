import React from 'react';
import {
  Users,
  CalendarCheck,
  Fuel,
  Car,
  TrendingUp,
  MapPin,
  Clock,
  ArrowRight
} from 'lucide-react';
import { Tour, Client, Employee, Absence } from '../types';
import { WetzlarMap } from '../components/WetzlarMap';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';

interface DashboardViewProps {
  tours: Tour[];
  clients: Client[];
  employees: Employee[];
  absences: Absence[];
  onNavigateTab: (tab: any) => void;
  onOpenMobileCaregiver: (tourId: string) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  tours,
  clients,
  employees,
  absences,
  onNavigateTab
}) => {
  const totalStops = tours.reduce((acc, t) => acc + t.stops.length, 0);
  const completedStops = tours.reduce(
    (acc, t) => acc + t.stops.filter(s => s.status === 'completed').length,
    0
  );
  const activeEmployees = employees.filter(e => e.status === 'active');
  const sickEmployees = employees.filter(e => e.status === 'sick');

  // Echte Personalakten-Auswertung aus Mehtaps Mitarbeiter-Ordnern
  const staffOnly = employees.filter(e => e.id !== 'emp-1');
  const missingFuehrungszeugnis = staffOnly.filter(e => e.documents && !e.documents.fuehrungszeugnis).length;
  const missingBasisquali = staffOnly.filter(e => e.documents && !e.documents.basisqualifikation).length;
  const missingErsteHilfe = staffOnly.filter(e => e.documents && !e.documents.ersteHilfe).length;
  const completeDossiers = staffOnly.filter(
    e =>
      e.documents &&
      e.documents.personalfragebogen &&
      e.documents.arbeitsvertrag &&
      e.documents.fuehrungszeugnis &&
      e.documents.basisqualifikation &&
      e.documents.ersteHilfe
  ).length;

  return (
    <div className="space-y-6">
      {/* Page Title & Breadcrumb */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-200/80">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
            Leitstand & Cockpit
          </h1>
          <p className="text-xs text-slate-500 mt-0.5 tabular-nums">
            A-Cura Betreuungsdienst · Lahnstraße 45, 35606 Solms · IK 460616286
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="font-mono tabular-nums text-slate-600 bg-white">
            {activeEmployees.length} Mitarbeiter aktiv
          </Badge>
          <Badge variant="default" className="tabular-nums">
            {tours.length} Touren geplant
          </Badge>
        </div>
      </div>

      {/* 4 Echte Betriebs-Kennzahlen */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card
          onClick={() => onNavigateTab('clients')}
          className="cursor-pointer hover:border-brand-300 transition"
        >
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-xs font-medium text-slate-500">Klienten im Bestand</CardTitle>
            <Users className="h-4 w-4 text-slate-400" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-medium tracking-tight tabular-nums text-slate-900">{clients.length}</div>
            <p className="text-xs text-slate-500 mt-1 tabular-nums">
              {clients.filter(c => c.address).length} mit hinterlegter Adresse
            </p>
          </CardContent>
        </Card>

        <Card
          onClick={() => onNavigateTab('tours')}
          className="cursor-pointer hover:border-brand-300 transition-colors duration-150"
        >
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-xs font-medium text-slate-500">Einsätze / Touren</CardTitle>
            <CalendarCheck className="h-4 w-4 text-slate-400" strokeWidth={1.6} />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-medium tracking-tight tabular-nums text-slate-900">
              {completedStops} <span className="text-xs font-normal text-slate-400">/ {totalStops}</span>
            </div>
            <p className="text-xs text-brand-700 font-medium mt-1 tabular-nums">
              {tours.length} Touren in Wetzlar & Umgebung
            </p>
          </CardContent>
        </Card>

        <Card
          onClick={() => onNavigateTab('employees')}
          className="cursor-pointer hover:border-brand-300 transition-colors duration-150"
        >
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-xs font-medium text-slate-500">Personalakten komplett</CardTitle>
            <TrendingUp className="h-4 w-4 text-slate-400" strokeWidth={1.6} />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-medium tracking-tight tabular-nums text-brand-700">
              {completeDossiers} <span className="text-xs font-normal text-slate-400">/ {staffOnly.length}</span>
            </div>
            <p className="text-xs text-slate-500 mt-1">
              Vertrag, Fragebogen, FZ, § 45a, 1. Hilfe
            </p>
          </CardContent>
        </Card>

        <Card
          onClick={() => onNavigateTab('absence')}
          className="cursor-pointer hover:border-brand-300 transition-colors duration-150"
        >
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-xs font-medium text-slate-500">Krankmeldungen (AU)</CardTitle>
            <Car className="h-4 w-4 text-slate-400" strokeWidth={1.6} />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-medium tracking-tight tabular-nums text-slate-900">
              {sickEmployees.length} <span className="text-xs font-normal text-slate-400">/ {employees.length}</span>
            </div>
            <p className="text-xs text-slate-500 mt-1 tabular-nums">
              {absences.length} eingetragene Abwesenheiten
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Echte Personalakten- & Nachweis-Kontrolle */}
      <Card
        onClick={() => onNavigateTab('employees')}
        className="bg-slate-50/70 border-slate-200 cursor-pointer hover:border-brand-300 transition"
      >
        <CardContent className="p-4 flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs">
          <div className="space-y-1">
            <div className="font-semibold text-slate-900 flex items-center gap-2">
              <span>Personalakten-Check (A-Cura Pflichtnachweise)</span>
              <Badge variant="outline" className="font-mono text-[10px] bg-white">
                {staffOnly.length} Mitarbeiterakten
              </Badge>
            </div>
            <p className="text-slate-500 text-[11px]">
              Übersicht der in den Akten fehlenden Nachweise für Abrechnung & Pflegekassen-Prüfung (§ 45a/b SGB XI).
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 text-[11px] font-medium">
            <span className="px-2.5 py-1 rounded-md bg-white border border-slate-200 text-slate-700">
              Führungszeugnis fehlt: <strong>{missingFuehrungszeugnis}</strong>
            </span>
            <span className="px-2.5 py-1 rounded-md bg-white border border-slate-200 text-slate-700">
              § 45a-Zertifikat fehlt: <strong>{missingBasisquali}</strong>
            </span>
            <span className="px-2.5 py-1 rounded-md bg-white border border-slate-200 text-slate-700">
              Erste Hilfe fehlt: <strong>{missingErsteHilfe}</strong>
            </span>
          </div>
        </CardContent>
      </Card>

      {/* Main Grid: Active Tours & Map */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Active Tours List (5 cols) */}
        <div className="lg:col-span-5 space-y-3">
          <h2 className="text-sm font-semibold text-slate-900">
            Aktive Touren
          </h2>

          <div className="space-y-3">
            {tours.map(tour => {
              const driver = employees.find(e => e.id === tour.driverId);
              const completedCount = tour.stops.filter(s => s.status === 'completed').length;
              const currentStop = tour.stops.find(s => s.status === 'in_progress');
              const currentClient = clients.find(c => c.id === currentStop?.clientId);

              return (
                <Card
                  key={tour.id}
                  onClick={() => onNavigateTab('tours')}
                  className="cursor-pointer hover:border-brand-400 transition-colors duration-150 p-4 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-full bg-brand-700 text-white font-bold text-xs flex items-center justify-center ring-1 ring-slate-200">
                        {driver?.avatar || 'AC'}
                      </div>
                      <div>
                        <div className="text-xs font-semibold text-slate-900">{driver?.name}</div>
                        <div className="text-[11px] text-slate-500">{tour.name.split(':')[0]}</div>
                      </div>
                    </div>
                    <Badge variant="outline" className="text-[10px]">
                      {tour.stops.length} Stopps
                    </Badge>
                  </div>

                  <div className="flex items-center justify-between text-[11px] text-slate-500 pt-1 border-t border-slate-100">
                    <span>{tour.vehicle.split('(')[0]}</span>
                    <span className="font-medium text-slate-700">
                      {completedCount} von {tour.stops.length} erledigt
                    </span>
                  </div>

                  {currentClient && (
                    <div className="bg-slate-50 px-2.5 py-2 rounded-lg text-[11px] text-slate-600 flex items-center justify-between border border-slate-200/60">
                      <span className="font-medium flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 shrink-0" />
                        <span>Gerade bei: {currentClient.name}</span>
                      </span>
                      <span className="font-mono tabular-nums text-slate-400">{currentStop?.plannedArrival} Uhr</span>
                    </div>
                  )}
                </Card>
              );
            })}
          </div>
        </div>

        {/* Right: Map (7 cols) */}
        <div className="lg:col-span-7 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-slate-900">
              Kartenverlauf Wetzlar
            </h2>
            <span className="text-xs text-slate-400">
              Start: Lahnstraße 45, Solms
            </span>
          </div>
          <Card className="overflow-hidden h-[380px] p-0">
            <WetzlarMap tours={tours} clients={clients} employees={employees} />
          </Card>
        </div>
      </div>
    </div>
  );
};
