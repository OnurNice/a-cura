import React, { useState } from 'react';
import {
  Download,
  CheckCircle2,
  Printer,
  Clock,
  Route,
  Send,
  Upload,
  FileText,
  Mail,
  AlertTriangle,
  Trash2
} from 'lucide-react';
import { AppSettings, Client, Employee, PayrollRecord, Shift } from '../types';
import { calculateEmployeeMonthlyTimeAccount } from '../services/routeOptimizer';
import { readAndCompressFile } from '../lib/imageUtils';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import {
  Table,
  TableHeader,
  TableHead,
  TableBody,
  TableRow,
  TableCell
} from '../components/ui/table';

interface PayrollViewProps {
  payrollRecords: PayrollRecord[];
  employees: Employee[];
  clients?: Client[];
  shifts?: Shift[];
  settings?: AppSettings;
  onUpdatePayroll: (record: PayrollRecord) => void;
  onPublishPayrollBatch?: (records: PayrollRecord[]) => void;
}

const MONTH_OPTIONS = [
  { value: '2026-12', label: 'Dezember 2026' },
  { value: '2026-11', label: 'November 2026' },
  { value: '2026-10', label: 'Oktober 2026' }
];

export const PayrollView: React.FC<PayrollViewProps> = ({
  payrollRecords,
  employees,
  clients = [],
  shifts = [],
  settings,
  onUpdatePayroll,
  onPublishPayrollBatch
}) => {
  const [selectedMonth, setSelectedMonth] = useState('2026-12');
  const [selectedRecordId, setSelectedRecordId] = useState<string>('');
  const [exportSuccess, setExportSuccess] = useState<string | null>(null);

  // Build complete month list for all staff (auto-creating drafts for new employees/months)
  const staffEmployees = employees.filter(e => e.id !== 'emp-1');
  const monthRecords: PayrollRecord[] = staffEmployees.map(emp => {
    const existing = payrollRecords.find(
      r => r.employeeId === emp.id && r.month === selectedMonth
    );
    if (existing) return existing;

    const baseHours = Math.round(emp.contractHours * 4.33 * 10) / 10;
    const acc = calculateEmployeeMonthlyTimeAccount(emp, clients, shifts, selectedMonth, baseHours);
    const actualHours = acc.workingDaysCount > 0 ? acc.totalWorkedHours : baseHours;
    const baseGross = Math.round(actualHours * (emp.hourlyWage || 14.5) * 100) / 100;
    const isMinijob = emp.employmentType === 'Minijob' || (!emp.employmentType && emp.contractHours <= 10);
    const estimatedNet = isMinijob ? baseGross : Math.round(baseGross * 0.72 * 100) / 100;
    return {
      id: `pay-${emp.id}-${selectedMonth}`,
      employeeId: emp.id,
      month: selectedMonth,
      baseHours,
      actualHours,
      overtimeHours: Math.max(0, Math.round((actualHours - baseHours) * 10) / 10),
      nightHours: 0,
      sundayHours: 0,
      holidayHours: 0,
      hourlyWage: emp.hourlyWage || 14.5,
      baseGross,
      sfnBonuses: 0,
      carDeduction: 0,
      totalGross: baseGross,
      estimatedNet,
      employerTotal: Math.round(baseGross * 1.21 * 100) / 100,
      payoutDate: `${selectedMonth}-28`,
      status: 'entwurf'
    };
  });

  const totalGrossSum = monthRecords.reduce((acc, r) => acc + r.totalGross, 0);
  const totalActualHours = Math.round(monthRecords.reduce((acc, r) => acc + r.actualHours, 0) * 10) / 10;
  const totalNetSum = monthRecords.reduce((acc, r) => acc + r.estimatedNet, 0);
  const totalEmployerSum = monthRecords.reduce((acc, r) => acc + r.employerTotal, 0);

  const selectedRecord =
    monthRecords.find(r => r.id === selectedRecordId) || monthRecords[0];
  const selectedEmployee = employees.find(
    e => e.id === selectedRecord?.employeeId
  );

  const missingTaxFields = staffEmployees.map(emp => {
    const missing: string[] = [];
    if (!emp.birthDate) missing.push('Geburtsdatum');
    if (!emp.taxId) missing.push('Steuer-ID');
    if (!emp.socialSecurityNumber) missing.push('SV-Nummer');
    if (!emp.healthInsurance) missing.push('Krankenkasse');
    if (!emp.iban) missing.push('IBAN');
    return { emp, missing };
  }).filter(x => x.missing.length > 0);

  const handleExportDatevCSV = () => {
    let csvContent = 'data:text/csv;charset=utf-8,';
    csvContent +=
      'Personalnummer;Mitarbeiter;Geburtsdatum;Eintrittsdatum;Monat;Beschaeftigungsart;SteuerID;SVNummer;Steuerklasse;Krankenkasse;IBAN;Sollstunden;Iststunden;Grundbrutto;Gesamtbrutto;Netto_Schaetzung;Status\r\n';

    monthRecords.forEach((r, idx) => {
      const emp = employees.find(e => e.id === r.employeeId);
      csvContent += `${1001 + idx};${emp?.name || 'Mitarbeiter'};${emp?.birthDate || ''};${emp?.entryDate || ''};${r.month};${emp?.employmentType || 'Teilzeit'};${emp?.taxId || ''};${emp?.socialSecurityNumber || ''};${emp?.taxClass || 'I'};${emp?.healthInsurance || 'AOK Hessen'};${emp?.iban || ''};${r.baseHours};${r.actualHours};${r.baseGross.toFixed(2)};${r.totalGross.toFixed(2)};${r.estimatedNet.toFixed(2)};${r.status}\r\n`;
    });

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `DATEV_LODAS_Acura_${selectedMonth}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setExportSuccess(`DATEV LODAS CSV (${selectedMonth}) für Songül / Steuerbüro heruntergeladen!`);
    setTimeout(() => setExportSuccess(null), 4000);
  };

  const approveAndSendSingle = () => {
    if (!selectedRecord) return;
    if (onPublishPayrollBatch) {
      onPublishPayrollBatch([selectedRecord]);
    } else {
      onUpdatePayroll({
        ...selectedRecord,
        status: 'freigegeben',
        publishedToApp: true,
        publishedAt: new Date().toISOString()
      });
    }
    setExportSuccess(
      `Lohnabrechnung für ${selectedEmployee?.name || 'Mitarbeiterin'} freigegeben & direkt an die Mitarbeiter-App gesendet!`
    );
    setTimeout(() => setExportSuccess(null), 4500);
  };

  const approveAndSendAll = () => {
    if (monthRecords.length === 0) return;
    if (onPublishPayrollBatch) {
      onPublishPayrollBatch(monthRecords);
    } else {
      const now = new Date().toISOString();
      monthRecords.forEach(r =>
        onUpdatePayroll({ ...r, status: 'freigegeben', publishedToApp: true, publishedAt: now })
      );
    }
    setExportSuccess(
      `Alle ${monthRecords.length} Lohnabrechnungen für ${selectedMonth} freigegeben & automatisch an die Mitarbeiter-Apps verteilt!`
    );
    setTimeout(() => setExportSuccess(null), 5000);
  };

  const handleOpenMailToSteuerbuero = () => {
    const lines = monthRecords.map((r, idx) => {
      const emp = employees.find(e => e.id === r.employeeId);
      return `- #${1001 + idx} ${emp?.name || ''}: ${r.actualHours}h Ist / ${r.baseHours}h Soll | Brutto ${r.totalGross.toFixed(2)} € | StKl ${emp?.taxClass || 'I'} | KK: ${emp?.healthInsurance || 'offen'} | Steuer-ID: ${emp?.taxId || 'offen'} | SV-Nr: ${emp?.socialSecurityNumber || 'offen'}`;
    });
    const subject = encodeURIComponent(
      `A-CURA Lohnbuchhaltung ${selectedMonth} – Stunden & Stammdaten für DATEV`
    );
    const body = encodeURIComponent(
      `Hallo Songül,\n\nanbei die Monatsübersicht ${selectedMonth} für ${settings?.companyName || 'A-CURA Betreuungsdienst'}:\n\n${lines.join('\n')}\n\n(Die DATEV-CSV-Datei habe ich zusätzlich aus der Software exportiert und füge sie dieser E-Mail bei.)\n\nViele Grüße\n${settings?.ownerName || 'Mehtap Sarac'}`
    );
    window.location.href = `mailto:?subject=${subject}&body=${body}`;
  };

  const handlePrintSinglePayslip = () => {
    document.body.classList.add('print-payslip-only');
    window.print();
    setTimeout(() => {
      document.body.classList.remove('print-payslip-only');
    }, 500);
  };

  return (
    <div className="space-y-6">
      {/* Header bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Lohnbuchhaltung & Zeiterfassung
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Monatliche Stundenabrechnung, DATEV-Export für Songül & automatische Verteilung in die Mitarbeiter-App.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            value={selectedMonth}
            onChange={e => setSelectedMonth(e.target.value)}
            className="text-xs bg-white border border-slate-200 rounded-lg px-3 py-2 text-slate-800"
          >
            {MONTH_OPTIONS.map(m => (
              <option key={m.value} value={m.value}>
                {m.label}
              </option>
            ))}
          </select>

          <Button variant="outline" onClick={handleExportDatevCSV}>
            <Download className="w-3.5 h-3.5" />
            <span>DATEV CSV Export</span>
          </Button>

          <Button onClick={approveAndSendAll}>
            <Send className="w-3.5 h-3.5" />
            <span>Alle freigeben & an App senden</span>
          </Button>
        </div>
      </div>

      {exportSuccess && (
        <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-lg flex items-center gap-2 text-xs font-medium text-emerald-900">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{exportSuccess}</span>
        </div>
      )}

      {/* 4 Standardized Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-xs font-medium text-slate-500">Gesamtbrutto (Monat)</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold tracking-tight text-slate-900">
              {totalGrossSum.toLocaleString('de-DE', { style: 'currency', currency: 'EUR' })}
            </div>
            <p className="text-xs text-slate-400 mt-1">Inkl. Grundgehalt & Zulagen</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-xs font-medium text-slate-500">Geleistete Stunden (Gesamt)</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold tracking-tight text-emerald-700">
              {totalActualHours}h
            </div>
            <p className="text-xs text-slate-400 mt-1">Summe aller Mitarbeiter</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-xs font-medium text-slate-500">Netto-Auszahlung (ca.)</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold tracking-tight text-brand-700">
              {totalNetSum.toLocaleString('de-DE', { style: 'currency', currency: 'EUR' })}
            </div>
            <p className="text-xs text-slate-400 mt-1">Überweisung zum 28. des Monats</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-xs font-medium text-slate-500">Arbeitgeber-Gesamtaufwand</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold tracking-tight text-slate-900">
              {totalEmployerSum.toLocaleString('de-DE', { style: 'currency', currency: 'EUR' })}
            </div>
            <p className="text-xs text-slate-400 mt-1">Inkl. AG-Sozialversicherungsanteile</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Grid: Table & Payslip Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Table on Left (7 cols) */}
        <div className="lg:col-span-7">
          <Card className="overflow-hidden">
            <CardHeader className="pb-3 border-b border-slate-100 flex flex-row items-center justify-between">
              <CardTitle className="text-xs font-semibold text-slate-900">
                Mitarbeiter Abrechnungen
              </CardTitle>
              <span className="text-xs text-slate-400">Zeile wählen für Details</span>
            </CardHeader>

            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Mitarbeiter</TableHead>
                  <TableHead className="text-center">Ist / Soll</TableHead>
                  <TableHead className="text-right">Zeitkonto</TableHead>
                  <TableHead className="text-right">Gesamtbrutto</TableHead>
                  <TableHead className="text-center">Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {monthRecords.map(record => {
                  const emp = employees.find(e => e.id === record.employeeId);
                  const isSelected = record.id === selectedRecord?.id;
                  const timeAcc = emp
                    ? calculateEmployeeMonthlyTimeAccount(
                        emp,
                        clients,
                        shifts,
                        selectedMonth,
                        record.baseHours
                      )
                    : null;
                  const displayHours =
                    timeAcc && timeAcc.workingDaysCount > 0
                      ? timeAcc.totalWorkedHours
                      : record.actualHours;
                  const saldo =
                    timeAcc && timeAcc.workingDaysCount > 0
                      ? timeAcc.saldoHours
                      : Math.round((record.actualHours - record.baseHours) * 10) / 10;

                  return (
                    <TableRow
                      key={record.id}
                      onClick={() => setSelectedRecordId(record.id)}
                      className={isSelected ? 'bg-slate-100/80 font-semibold' : 'cursor-pointer'}
                    >
                      <TableCell>
                        <div className="font-semibold text-slate-900">{emp?.name}</div>
                        <div className="text-[11px] text-slate-400">{emp?.role}</div>
                      </TableCell>
                      <TableCell className="text-center font-mono">
                        {displayHours}h <span className="text-slate-400">/ {record.baseHours}h</span>
                      </TableCell>
                      <TableCell className="text-right font-mono font-bold">
                        <span
                          className={
                            saldo > 0
                              ? 'text-emerald-700'
                              : saldo < 0
                                ? 'text-rose-600'
                                : 'text-slate-500'
                          }
                        >
                          {saldo > 0 ? `+${saldo}h` : `${saldo}h`}
                        </span>
                      </TableCell>
                      <TableCell className="text-right font-mono font-bold text-slate-900">
                        {record.totalGross.toFixed(2)} €
                      </TableCell>
                      <TableCell className="text-center">
                        <div className="flex flex-col items-center gap-0.5">
                          <Badge
                            variant={
                              record.status === 'freigegeben'
                                ? 'success'
                                : record.status === 'geprüft'
                                ? 'default'
                                : 'secondary'
                            }
                          >
                            {record.status}
                          </Badge>
                          {record.publishedToApp && (
                            <span className="text-[9px] font-bold text-emerald-700">
                              ✓ In App
                            </span>
                          )}
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </Card>

          {/* Steuerberater / Songül Checkliste */}
          <Card className="mt-4">
            <CardHeader className="pb-2 border-b border-slate-100 flex flex-row items-center justify-between gap-2">
              <div>
                <CardTitle className="text-xs font-semibold text-slate-900">
                  Steuerbüro / Songül Übergabe ({selectedMonth})
                </CardTitle>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  DATEV-Stammdaten prüfen &amp; direkt ans Steuerbüro senden.
                </p>
              </div>
              <Button variant="outline" size="sm" onClick={handleOpenMailToSteuerbuero}>
                <Mail className="w-3.5 h-3.5" />
                <span>E-Mail an Songül</span>
              </Button>
            </CardHeader>
            <CardContent className="pt-3 space-y-2 text-xs">
              {missingTaxFields.length === 0 ? (
                <div className="p-2.5 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-900 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Alle Lohn-Stammdaten (Geburtsdatum, Steuer-ID, SV-Nr., Krankenkasse, IBAN) sind vollständig!</span>
                </div>
              ) : (
                <div className="p-2.5 rounded-lg bg-amber-50 border border-amber-200 text-amber-950 space-y-1.5">
                  <div className="font-bold flex items-center gap-1.5 text-[11px]">
                    <AlertTriangle className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                    <span>Für Songül fehlen unter „Team & Personalakten“ noch Angaben:</span>
                  </div>
                  <ul className="space-y-0.5 text-[11px] pl-5 list-disc">
                    {missingTaxFields.map(({ emp, missing }) => (
                      <li key={emp.id}>
                        <strong>{emp.name}:</strong> {missing.join(', ')}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Payslip on Right (5 cols) */}
        {selectedRecord && selectedEmployee && (
          <div className="lg:col-span-5" id="payslip-printable">
            <Card>
              <CardHeader className="pb-3 border-b border-slate-100 flex flex-row items-center justify-between">
                <div>
                  <div className="text-[10px] font-bold tracking-wider text-brand-700 uppercase">
                    {settings?.companyName || 'A-Cura Betreuungsdienst Wetzlar'}
                  </div>
                  <CardTitle className="text-sm font-bold text-slate-900 mt-0.5">
                    Lohnschein {selectedRecord.month}
                  </CardTitle>
                  <p className="text-xs text-slate-400">
                    {selectedEmployee.name} • Personal-Nr. #{1001 + monthRecords.findIndex(r => r.id === selectedRecord.id)}
                  </p>
                </div>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={handlePrintSinglePayslip}
                  className="no-print"
                  title="Nur diesen Lohnschein drucken"
                >
                  <Printer className="w-3.5 h-3.5" />
                </Button>
              </CardHeader>

              {(() => {
                const acc = calculateEmployeeMonthlyTimeAccount(
                  selectedEmployee,
                  clients,
                  shifts,
                  selectedMonth,
                  selectedRecord.baseHours
                );
                const hasShifts = acc.workingDaysCount > 0;
                const istHours = hasShifts ? acc.totalWorkedHours : selectedRecord.actualHours;
                const saldo = hasShifts
                  ? acc.saldoHours
                  : Math.round((selectedRecord.actualHours - selectedRecord.baseHours) * 10) / 10;
                const liveBaseGross = Math.round(istHours * selectedRecord.hourlyWage * 100) / 100;
                const usesOwnCar = selectedEmployee.assignedVehicle.toLowerCase().includes('eigen');
                const travelAllowance =
                  usesOwnCar && acc.totalDistanceKm > 0
                    ? Math.round(acc.totalDistanceKm * 0.3 * 100) / 100
                    : 0;
                const liveTotalGross =
                  Math.round((liveBaseGross - selectedRecord.carDeduction + travelAllowance) * 100) / 100;
                const isMinijob =
                  selectedEmployee.employmentType === 'Minijob' ||
                  (!selectedEmployee.employmentType && selectedEmployee.contractHours <= 10);
                const liveEstimatedNet = isMinijob
                  ? liveTotalGross
                  : Math.round((liveBaseGross * 0.72 + travelAllowance) * 100) / 100;

                return (
                  <CardContent className="space-y-3 pt-4 text-xs">
                    <div className="flex justify-between py-1 border-b border-slate-100">
                      <span className="text-slate-500">
                        Grundgehalt ({istHours}h à {selectedRecord.hourlyWage.toFixed(2)} €)
                      </span>
                      <span className="font-mono font-medium text-slate-900">
                        {liveBaseGross.toFixed(2)} €
                      </span>
                    </div>

                    {travelAllowance > 0 && (
                      <div className="flex justify-between py-1 border-b border-slate-100 text-emerald-700 font-medium">
                        <span>Fahrtkostenerstattung ({acc.totalDistanceKm} km à 0,30 €)</span>
                        <span className="font-mono">+{travelAllowance.toFixed(2)} €</span>
                      </div>
                    )}

                    {selectedRecord.carDeduction > 0 && (
                      <div className="flex justify-between py-1 border-b border-slate-100 text-slate-500">
                        <span>1%-Regelung Dienstwagen</span>
                        <span className="font-mono text-rose-600">
                          -{selectedRecord.carDeduction.toFixed(2)} €
                        </span>
                      </div>
                    )}

                    <div className="flex justify-between py-2 border-t-2 border-slate-900 text-sm font-bold text-slate-900">
                      <span>Gesamt-Brutto</span>
                      <span className="font-mono">{liveTotalGross.toFixed(2)} €</span>
                    </div>

                    {/* Arbeitszeitkonto (Zuhause -> 1. Kunde -> ... -> Zuhause) */}
                    <div className="bg-blue-50/70 border border-blue-200 rounded-xl p-3 space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-blue-950 flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5 text-brand-600" />
                          Arbeitszeitkonto ({selectedMonth})
                        </span>
                        <span
                          className={`font-mono tabular-nums font-semibold text-xs px-2 py-0.5 rounded-md ${
                            saldo > 0
                              ? 'bg-emerald-100 text-emerald-800'
                              : saldo < 0
                                ? 'bg-rose-100 text-rose-700'
                                : 'bg-white text-slate-700'
                          }`}
                        >
                          Saldo: {saldo > 0 ? `+${saldo}h` : `${saldo}h`}
                        </span>
                      </div>

                      {hasShifts ? (
                        <div className="space-y-1 text-[11px] text-slate-700">
                          <div className="flex justify-between">
                            <span>Kundenzeit ({acc.workingDaysCount} Einsatztage)</span>
                            <span className="font-mono font-bold">{acc.careHours}h</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="flex items-center gap-1">
                              <Route className="w-3 h-3 text-brand-600" />
                              Fahrzeit (Zuhause ↔ Kunden, kürzester Weg)
                            </span>
                            <span className="font-mono font-bold">
                              +{acc.travelHours}h ({acc.totalDistanceKm} km)
                            </span>
                          </div>
                          <div className="text-[10px] text-slate-500 pl-4">
                            davon Anfahrt (Zuhause → 1. Kunde): {acc.anfahrtHours}h · Rückfahrt (letzter Kunde → Zuhause): {acc.rueckfahrtHours}h
                          </div>
                        </div>
                      ) : (
                        <div className="text-[11px] text-slate-500">
                          Noch keine Einzeleinsätze in {selectedMonth} im Dienstplan – Berechnung erfolgt auf Soll-Basis ({istHours}h / {acc.sollHours}h).
                        </div>
                      )}

                      <div className="pt-1.5 border-t border-blue-200/80 flex justify-between text-xs font-bold text-blue-950">
                        <span>Gesamt-Arbeitszeit / Soll</span>
                        <span className="font-mono">
                          {istHours}h / {acc.sollHours}h
                        </span>
                      </div>
                    </div>

                    <div className="bg-slate-50 p-3 rounded-lg border border-slate-200 flex justify-between items-center">
                      <div>
                        <div className="font-semibold text-slate-900 text-xs">
                          Netto-Auszahlung ({isMinijob ? 'Minijob' : 'Schätzung'})
                        </div>
                        <div className="text-[10px] text-slate-500">
                          {isMinijob
                            ? 'Steuerfrei (Minijob)'
                            : `StKl. ${selectedEmployee.taxClass || 'I'} · ${selectedEmployee.healthInsurance || 'AOK Hessen'}`}
                          {selectedEmployee.iban ? ` · ${selectedEmployee.iban}` : ''}
                        </div>
                      </div>
                      <span className="font-mono font-bold text-brand-800 text-base">
                        {liveEstimatedNet.toFixed(2)} €
                      </span>
                    </div>

                    {/* Optional: Steuerberater PDF/Bild direkt für Mitarbeiter-App anhängen */}
                    <div className="p-3 rounded-lg bg-slate-50 border border-slate-200 space-y-2 no-print">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-semibold text-slate-700 flex items-center gap-1.5 text-[11px]">
                          <FileText className="w-3.5 h-3.5 text-brand-600" />
                          <span>Lohnabrechnung-Beleg (z. B. von Songül)</span>
                        </span>
                        <label className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 hover:bg-slate-100 text-[11px] font-bold text-slate-700 inline-flex items-center gap-1 cursor-pointer">
                          <Upload className="w-3 h-3 text-brand-600" />
                          <span>{selectedRecord.payslipDocument ? 'Ersetzen' : 'PDF / Foto'}</span>
                          <input
                            type="file"
                            accept="image/*,application/pdf"
                            className="hidden"
                            onChange={e => {
                              const file = e.target.files?.[0];
                              if (!file) return;
                              readAndCompressFile(file, (dataUrl, fileName) => {
                                onUpdatePayroll({
                                  ...selectedRecord,
                                  payslipDocument: {
                                    dataUrl,
                                    fileName,
                                    uploadedAt: new Date().toISOString()
                                  }
                                });
                              });
                              e.target.value = '';
                            }}
                          />
                        </label>
                      </div>
                      {selectedRecord.payslipDocument && (
                        <div className="flex items-center justify-between bg-white px-2.5 py-1.5 rounded-lg border border-emerald-200 text-[11px]">
                          <span className="text-emerald-800 font-semibold truncate">
                            ✓ {selectedRecord.payslipDocument.fileName}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              onUpdatePayroll({
                                ...selectedRecord,
                                payslipDocument: undefined
                              })
                            }
                            className="text-slate-400 hover:text-rose-600 p-0.5"
                            title="Beleg entfernen"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      )}
                    </div>

                    <Button
                      onClick={approveAndSendSingle}
                      className="w-full mt-2 no-print"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>
                        {selectedRecord.publishedToApp
                          ? 'Erneut in Mitarbeiter-App senden ✓'
                          : 'Freigeben & an Mitarbeiter-App senden'}
                      </span>
                    </Button>
                  </CardContent>
                );
              })()}
            </Card>
          </div>
        )}
      </div>
    </div>
  );
};
