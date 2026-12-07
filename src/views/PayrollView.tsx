import React, { useState } from 'react';
import {
  Download,
  CheckCircle2,
  Printer,
  Clock,
  Route
} from 'lucide-react';
import { Client, Employee, PayrollRecord, Shift } from '../types';
import { calculateEmployeeMonthlyTimeAccount } from '../services/routeOptimizer';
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
  onUpdatePayroll: (record: PayrollRecord) => void;
}

export const PayrollView: React.FC<PayrollViewProps> = ({
  payrollRecords,
  employees,
  clients = [],
  shifts = [],
  onUpdatePayroll
}) => {
  const [selectedMonth, setSelectedMonth] = useState('2026-11');
  const [selectedRecordId, setSelectedRecordId] = useState<string>(
    payrollRecords[0]?.id || ''
  );
  const [exportSuccess, setExportSuccess] = useState(false);

  const totalGrossSum = payrollRecords.reduce((acc, r) => acc + r.totalGross, 0);
  const totalActualHours = Math.round(payrollRecords.reduce((acc, r) => acc + r.actualHours, 0) * 10) / 10;
  const totalNetSum = payrollRecords.reduce((acc, r) => acc + r.estimatedNet, 0);
  const totalEmployerSum = payrollRecords.reduce((acc, r) => acc + r.employerTotal, 0);

  const selectedRecord =
    payrollRecords.find(r => r.id === selectedRecordId) || payrollRecords[0];
  const selectedEmployee = employees.find(
    e => e.id === selectedRecord?.employeeId
  );

  const handleExportDatevCSV = () => {
    let csvContent = 'data:text/csv;charset=utf-8,';
    csvContent +=
      'Personalnummer;Mitarbeiter;Monat;Beschaeftigungsart;Steuerklasse;Krankenkasse;IBAN;Sollstunden;Iststunden;Grundbrutto;Gesamtbrutto;Netto_Schaetzung;Status\r\n';

    payrollRecords.forEach((r, idx) => {
      const emp = employees.find(e => e.id === r.employeeId);
      csvContent += `${1001 + idx};${emp?.name || 'Mitarbeiter'};${r.month};${emp?.employmentType || 'Teilzeit'};${emp?.taxClass || 'I'};${emp?.healthInsurance || 'AOK Hessen'};${emp?.iban || ''};${r.baseHours};${r.actualHours};${r.baseGross.toFixed(2)};${r.totalGross.toFixed(2)};${r.estimatedNet.toFixed(2)};${r.status}\r\n`;
    });

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `DATEV_LODAS_Acura_${selectedMonth}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setExportSuccess(true);
    setTimeout(() => setExportSuccess(false), 4000);
  };

  const approveMonth = () => {
    if (selectedRecord) {
      onUpdatePayroll({
        ...selectedRecord,
        status: 'freigegeben'
      });
    }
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
            Monatliche Stundenabrechnung, Brutto-/Netto-Übersicht und DATEV-Schnittstelle.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <select
            value={selectedMonth}
            onChange={e => setSelectedMonth(e.target.value)}
            className="text-xs bg-white border border-slate-200 rounded-lg px-3 py-2 text-slate-800"
          >
            <option value="2026-11">November 2026</option>
            <option value="2026-10">Oktober 2026</option>
          </select>

          <Button onClick={handleExportDatevCSV}>
            <Download className="w-3.5 h-3.5" />
            <span>DATEV CSV Export</span>
          </Button>
        </div>
      </div>

      {exportSuccess && (
        <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-lg flex items-center gap-2 text-xs font-medium text-emerald-900">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          <span>DATEV LODAS Exportdatei erfolgreich heruntergeladen!</span>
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
                {payrollRecords.map(record => {
                  const emp = employees.find(e => e.id === record.employeeId);
                  const isSelected = record.id === selectedRecordId;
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
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </Card>
        </div>

        {/* Payslip on Right (5 cols) */}
        {selectedRecord && selectedEmployee && (
          <div className="lg:col-span-5" id="payslip-printable">
            <Card>
              <CardHeader className="pb-3 border-b border-slate-100 flex flex-row items-center justify-between">
                <div>
                  <div className="text-[10px] font-bold tracking-wider text-brand-700 uppercase">
                    A-Cura Betreuungsdienst Wetzlar
                  </div>
                  <CardTitle className="text-sm font-bold text-slate-900 mt-0.5">
                    Lohnschein {selectedRecord.month}
                  </CardTitle>
                  <p className="text-xs text-slate-400">
                    {selectedEmployee.name} • Personal-Nr. #{1001 + payrollRecords.findIndex(r => r.id === selectedRecord.id)}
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

                    <Button
                      onClick={approveMonth}
                      disabled={selectedRecord.status === 'freigegeben'}
                      className="w-full mt-2 no-print"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>
                        {selectedRecord.status === 'freigegeben'
                          ? 'Bereits freigegeben ✓'
                          : 'Abrechnung freigeben'}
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
