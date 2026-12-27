import React, { useMemo, useState } from 'react';
import {
  Download,
  CheckCircle2,
  AlertTriangle,
  Filter,
  Phone,
  Mail,
  ChevronDown,
  ChevronUp,
  FileCheck2,
  Printer,
  Search,
  X,
  Link2,
  Send
} from 'lucide-react';
import { AppSettings, Client, Employee, Shift } from '../types';
import {
  loadPflegekassenContacts,
  savePflegekassenContacts,
  PflegekasseInfo
} from '../data/pflegekassen';

interface BillingViewProps {
  clients: Client[];
  shifts?: Shift[];
  employees?: Employee[];
  settings?: AppSettings;
  onSaveSettings?: (next: AppSettings) => void;
}

function calcMinutes(startTime?: string, endTime?: string): number {
  if (!startTime || !endTime) return 0;
  const [sh, sm] = startTime.split(':').map(Number);
  const [eh, em] = endTime.split(':').map(Number);
  if ([sh, sm, eh, em].some(Number.isNaN)) return 0;
  return Math.max(0, eh * 60 + em - (sh * 60 + sm));
}

export const BillingView: React.FC<BillingViewProps> = ({
  clients,
  shifts = [],
  employees = [],
  settings,
  onSaveSettings
}) => {
  const [activeSubTab, setActiveSubTab] = useState<'proofs' | 'overview' | 'lexware'>('proofs');
  const [lexwareKeyInput, setLexwareKeyInput] = useState<string>(settings?.lexwareApiKey || '');
  const [lexwareStatus, setLexwareStatus] = useState<{
    ok: boolean;
    message: string;
  } | null>(null);
  const [lexwareBusy, setLexwareBusy] = useState(false);
  const [proofMonth, setProofMonth] = useState<string>(() => new Date().toISOString().slice(0, 7));
  const [proofSearch, setProofSearch] = useState('');
  const [proofEmployeeId, setProofEmployeeId] = useState<string>('all');
  const [onlyCompletedProofs, setOnlyCompletedProofs] = useState(true);
  const [selectedProofClientId, setSelectedProofClientId] = useState<string | null>(null);
  const [batchPrintOpen, setBatchPrintOpen] = useState(false);
  const [printDocMode, setPrintDocMode] = useState<'proof' | 'invoice' | 'both'>('both');
  const [billedProofKeys, setBilledProofKeys] = useState<Record<string, boolean>>(() => {
    try {
      const raw = localStorage.getItem('a_cura_billed_proofs_v1');
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  });
  const [selectedKasse, setSelectedKasse] = useState('all');

  const toggleProofBilled = (clientId: string) => {
    const key = `${proofMonth}_${clientId}`;
    setBilledProofKeys(prev => {
      const next = { ...prev, [key]: !prev[key] };
      try {
        localStorage.setItem('a_cura_billed_proofs_v1', JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };
  const [kassenContacts, setKassenContacts] = useState<PflegekasseInfo[]>(() =>
    loadPflegekassenContacts()
  );
  const [showContactsEditor, setShowContactsEditor] = useState(false);

  const updateKasseContact = (
    name: string,
    field: 'contactPerson' | 'email' | 'phone',
    value: string
  ) => {
    setKassenContacts(prev => {
      const next = prev.map(k => (k.name === name ? { ...k, [field]: value } : k));
      savePflegekassenContacts(next);
      return next;
    });
  };

  const kassenList = Array.from(
    new Set(clients.map(c => c.healthInsurance || 'Nicht angegeben'))
  ).sort();

  const filteredClients =
    selectedKasse === 'all'
      ? clients
      : clients.filter(c => (c.healthInsurance || 'Nicht angegeben') === selectedKasse);

  // A-Cura Betreuungsdienst Abrechnung:
  // § 45b SGB XI Entlastungsbetrag: 131,00 € / Monat (PG 1-5 seit 2025)
  // § 39 Verhinderungspflege: bei Kunden mit hinterlegter Verhinderungspflege-Akte
  const clientBilling = filteredClients.map(c => {
    const hasAbtretung = c.documents?.abtretungserklaerung ?? false;
    const hasVerhinderung = c.sgbXI_Services.some(s => s.includes('§ 39'));
    const entlastungsbetrag = settings?.budget45bEuro || 131.0;
    const verhinderungspauschale = hasVerhinderung ? 240.0 : 0; // z. B. 12 Std. à 20 € gem. Excel-Übersicht
    const total = entlastungsbetrag + verhinderungspauschale;

    return {
      client: c,
      hasAbtretung,
      hasVerhinderung,
      entlastungsbetrag,
      verhinderungspauschale,
      total
    };
  });

  const total45b = clientBilling.reduce((acc, b) => acc + b.entlastungsbetrag, 0);
  const total39 = clientBilling.reduce((acc, b) => acc + b.verhinderungspauschale, 0);
  const grandTotal = total45b + total39;
  const readyForDirectBilling = clientBilling.filter(b => b.hasAbtretung).length;

  const handleLexwareCsvExport = () => {
    const header = [
      'Klient',
      'Pflegegrad',
      'Pflegekasse',
      'Versichertennummer',
      'Adresse',
      'Abtretungserklaerung',
      'Entlastungsbetrag_45b_EUR',
      'Verhinderungspflege_39_EUR',
      'Summe_EUR'
    ].join(';');

    const rows = clientBilling.map(b =>
      [
        `"${b.client.name}"`,
        `PG ${b.client.careLevel}`,
        `"${b.client.healthInsurance || ''}"`,
        `"${b.client.insuranceNumber || ''}"`,
        `"${b.client.address}, ${b.client.zip} ${b.client.city}"`,
        b.hasAbtretung ? 'Vorhanden' : 'Fehlt',
        b.entlastungsbetrag.toFixed(2).replace('.', ','),
        b.verhinderungspauschale.toFixed(2).replace('.', ','),
        b.total.toFixed(2).replace('.', ',')
      ].join(';')
    );

    const csvContent = '\uFEFF' + [header, ...rows].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `A-CURA_Kassenabrechnung_Lexware_${new Date().toISOString().slice(0, 7)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const monthProofShifts = useMemo(
    () =>
      shifts
        .filter(
          s =>
            s.type === 'D' &&
            Boolean(s.clientId) &&
            s.date.startsWith(proofMonth) &&
            (proofEmployeeId === 'all' || s.employeeId === proofEmployeeId) &&
            (!onlyCompletedProofs || s.completed || Boolean(s.clientSignature))
        )
        .sort((a, b) => a.date.localeCompare(b.date) || (a.startTime || '').localeCompare(b.startTime || '')),
    [shifts, proofMonth, proofEmployeeId, onlyCompletedProofs]
  );

  const proofsByClient = useMemo(() => {
    const map = new Map<string, Shift[]>();
    for (const s of monthProofShifts) {
      if (!s.clientId) continue;
      const list = map.get(s.clientId) || [];
      list.push(s);
      map.set(s.clientId, list);
    }
    const q = proofSearch.trim().toLowerCase();
    return Array.from(map.entries())
      .map(([clientId, clientShifts]) => {
        const client = clients.find(c => c.id === clientId);
        if (!client) return null;
        if (
          selectedKasse !== 'all' &&
          (client.healthInsurance || 'Nicht angegeben') !== selectedKasse
        ) {
          return null;
        }
        if (
          q &&
          !client.name.toLowerCase().includes(q) &&
          !(client.healthInsurance || '').toLowerCase().includes(q)
        ) {
          return null;
        }
        const totalMin = clientShifts.reduce(
          (acc, s) => acc + calcMinutes(s.actualStartTime || s.startTime, s.actualEndTime || s.endTime),
          0
        );
        const signedCount = clientShifts.filter(s => Boolean(s.clientSignature)).length;
        const completedCount = clientShifts.filter(s => Boolean(s.completed)).length;
        return {
          client,
          shifts: clientShifts,
          totalHours: Math.round((totalMin / 60) * 100) / 100,
          signedCount,
          completedCount
        };
      })
      .filter((x): x is NonNullable<typeof x> => Boolean(x))
      .sort((a, b) => b.signedCount - a.signedCount || a.client.name.localeCompare(b.client.name, 'de'));
  }, [monthProofShifts, clients, selectedKasse, proofSearch]);

  const totalSignedProofs = shifts.filter(
    s => s.type === 'D' && s.date.startsWith(proofMonth) && (s.completed || Boolean(s.clientSignature))
  ).length;

  const selectedProofEntry = selectedProofClientId
    ? proofsByClient.find(p => p.client.id === selectedProofClientId) || null
    : null;

  const handlePrintProof = () => {
    document.body.classList.add('print-leistungsnachweis-only');
    window.print();
    window.setTimeout(() => {
      document.body.classList.remove('print-leistungsnachweis-only');
    }, 300);
  };

  const handleSaveAndTestLexware = async () => {
    const key = lexwareKeyInput.trim();
    if (settings && onSaveSettings) {
      onSaveSettings({ ...settings, lexwareApiKey: key });
    }
    if (!key) {
      setLexwareStatus({ ok: false, message: 'Bitte zuerst einen Lexware Office API-Key eingeben.' });
      return;
    }
    setLexwareBusy(true);
    setLexwareStatus(null);
    try {
      const res = await fetch('/api/lexware/profile', {
        headers: { 'x-lexware-key': key }
      });
      const json = await res.json();
      if (res.ok) {
        setLexwareStatus({
          ok: true,
          message: `Verbunden mit Lexware Office: ${json.companyName || json.organizationId || 'Erfolgreich'}`
        });
      } else {
        setLexwareStatus({
          ok: false,
          message: json.message || json.error || `Fehler (${res.status}): API-Key bitte prüfen.`
        });
      }
    } catch {
      setLexwareStatus({ ok: false, message: 'Verbindung zu Lexware fehlgeschlagen.' });
    } finally {
      setLexwareBusy(false);
    }
  };

  const handleSendInvoiceToLexware = async (client: Client, totalHours: number) => {
    const key = (settings?.lexwareApiKey || lexwareKeyInput).trim();
    if (!key) {
      setActiveSubTab('lexware');
      setLexwareStatus({ ok: false, message: 'Bitte zuerst unter „Lexware Connect“ den API-Key eintragen.' });
      return;
    }
    setLexwareBusy(true);
    try {
      const budget = settings?.budget45bEuro || 131;
      const voucherDate = `${new Date().toISOString().slice(0, 10)}T00:00:00.000+01:00`;
      const payload = {
        voucherDate,
        address: {
          name: `${client.healthInsurance || 'Pflegekasse'} (f. ${client.name})`,
          street: client.address || settings?.address || 'Lahnstraße 45',
          city: client.city || settings?.city || 'Solms',
          zip: client.zip || settings?.zip || '35606',
          countryCode: 'DE'
        },
        lineItems: [
          {
            type: 'custom',
            name: `Entlastungsleistungen § 45b SGB XI (${proofMonth})`,
            description: `Klient: ${client.name} (PG ${client.careLevel}, Vers.-Nr. ${client.insuranceNumber || '—'}) · ${totalHours.toFixed(2)} Std.`,
            quantity: 1,
            unitName: 'Pauschale',
            unitPrice: {
              currency: 'EUR',
              netAmount: budget,
              taxRatePercentage: 0
            }
          }
        ],
        totalPrice: { currency: 'EUR' },
        taxConditions: { taxType: 'vatfree' },
        title: `Rechnung ${client.name} (${proofMonth})`,
        introduction: `Abrechnung gemäß Abtretungserklärung · IK ${settings?.ikNumber || '460616286'}`
      };

      const res = await fetch('/api/lexware/invoices', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-lexware-key': key
        },
        body: JSON.stringify(payload)
      });
      const json = await res.json();
      if (res.ok) {
        setLexwareStatus({
          ok: true,
          message: `Rechnungsentwurf für ${client.name} erfolgreich an Lexware Office übertragen (ID: ${json.id || 'ok'}).`
        });
      } else {
        setLexwareStatus({
          ok: false,
          message: `Lexware Fehler bei ${client.name}: ${json.message || json.error || res.status}`
        });
      }
    } catch {
      setLexwareStatus({ ok: false, message: 'Übertragung an Lexware Office fehlgeschlagen.' });
    } finally {
      setLexwareBusy(false);
    }
  };

  const handleLexwarePayrollCsvExport = () => {
    const monthShifts = shifts.filter(s => s.date.startsWith(proofMonth));
    const header = [
      'Mitarbeiter',
      'Rolle',
      'Beschaeftigungsart',
      'Steuerklasse',
      'Krankenkasse',
      'IBAN',
      'Eintrittsdatum',
      'Stundenlohn_EUR',
      'Vertragsstunden_Woche',
      'Geleistete_Stunden_Monat',
      'Urlaubstage_Monat',
      'Krankheitstage_Monat'
    ].join(';');

    const rows = employees
      .filter(e => e.id !== 'emp-1')
      .map(emp => {
        const empShifts = monthShifts.filter(s => s.employeeId === emp.id);
        const workMin = empShifts
          .filter(s => s.type === 'D' || s.type === 'F' || s.type === 'S' || s.type === 'T')
          .reduce(
            (acc, s) => acc + calcMinutes(s.actualStartTime || s.startTime, s.actualEndTime || s.endTime),
            0
          );
        const vacDays = empShifts.filter(s => s.type === 'U').length;
        const sickDays = empShifts.filter(s => s.type === 'K').length;
        return [
          `"${emp.name}"`,
          `"${emp.role}"`,
          `"${emp.employmentType || 'Teilzeit'}"`,
          `"${emp.taxClass || 'I'}"`,
          `"${emp.healthInsurance || ''}"`,
          `"${emp.iban || ''}"`,
          `"${emp.entryDate || ''}"`,
          emp.hourlyWage.toFixed(2).replace('.', ','),
          emp.contractHours.toFixed(1).replace('.', ','),
          (workMin / 60).toFixed(2).replace('.', ','),
          vacDays,
          sickDays
        ].join(';');
      });

    const csvContent = '\uFEFF' + [header, ...rows].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `A-CURA_Lexware_Lohn_Stunden_${proofMonth}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-semibold text-slate-900 tracking-tight">
              Kassenabrechnung (§ 45b & § 39 SGB XI)
            </h1>
            <span className="bg-brand-100 text-brand-800 text-xs font-bold px-2.5 py-0.5 rounded-full">
              IK 460616286
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Direktabrechnung über Abtretungserklärung (131 €/Monat Entlastungsbetrag) & Lexware-Export.
          </p>
        </div>

        <button
          onClick={handleLexwareCsvExport}
          className="px-4 py-2 bg-brand-700 hover:bg-brand-800 text-white font-bold text-xs rounded-xl shadow-sm transition flex items-center gap-2"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Lexware-CSV exportieren</span>
        </button>
      </div>

      {/* Sub-Tabs: Kunden-Leistungsnachweise vs. Kassenübersicht */}
      <div className="flex flex-wrap items-center gap-2 bg-slate-100 p-1 rounded-xl w-fit">
        <button
          type="button"
          onClick={() => setActiveSubTab('proofs')}
          className={`px-3.5 py-2 rounded-lg text-xs font-bold transition flex items-center gap-2 ${
            activeSubTab === 'proofs'
              ? 'bg-white text-brand-700 shadow-xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <FileCheck2 className="w-3.5 h-3.5" />
          <span>Kunden-Leistungsnachweise (mit Unterschrift)</span>
          <span className="px-1.5 py-0.5 rounded-md bg-emerald-100 text-emerald-800 text-[10px]">
            {totalSignedProofs}
          </span>
        </button>
        <button
          type="button"
          onClick={() => setActiveSubTab('overview')}
          className={`px-3.5 py-2 rounded-lg text-xs font-bold transition ${
            activeSubTab === 'overview'
              ? 'bg-white text-brand-700 shadow-xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          Kassenübersicht & Budgets ({filteredClients.length})
        </button>
        <button
          type="button"
          onClick={() => setActiveSubTab('lexware')}
          className={`px-3.5 py-2 rounded-lg text-xs font-bold transition flex items-center gap-1.5 ${
            activeSubTab === 'lexware'
              ? 'bg-white text-brand-700 shadow-xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <Link2 className="w-3.5 h-3.5" />
          <span>Lexware Connect</span>
          {(settings?.lexwareApiKey || lexwareKeyInput) && (
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
          )}
        </button>
      </div>

      {lexwareStatus && (
        <div
          className={`p-3 rounded-xl border text-xs font-bold flex items-center justify-between ${
            lexwareStatus.ok
              ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
              : 'bg-amber-50 border-amber-200 text-amber-900'
          }`}
        >
          <span>{lexwareStatus.message}</span>
          <button type="button" onClick={() => setLexwareStatus(null)} className="px-2">
            ✕
          </button>
        </div>
      )}

      {activeSubTab === 'proofs' && (
        <div className="space-y-4">
          <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex flex-wrap items-center gap-3">
              <div>
                <label className="text-[10px] font-bold text-slate-500 block mb-0.5">Monat</label>
                <input
                  type="month"
                  value={proofMonth}
                  onChange={e => e.target.value && setProofMonth(e.target.value)}
                  className="px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-800"
                />
              </div>
              <div>
                <label className="text-[10px] font-bold text-slate-500 block mb-0.5">Mitarbeiterin</label>
                <select
                  value={proofEmployeeId}
                  onChange={e => setProofEmployeeId(e.target.value)}
                  className="px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-800"
                >
                  <option value="all">Alle Mitarbeiterinnen</option>
                  {employees
                    .filter(e => e.id !== 'emp-1')
                    .map(e => (
                      <option key={e.id} value={e.id}>
                        {e.name}
                      </option>
                    ))}
                </select>
              </div>
              <div className="relative min-w-[200px]">
                <label className="text-[10px] font-bold text-slate-500 block mb-0.5">Klient / Kasse</label>
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 bottom-2.5" />
                <input
                  type="text"
                  value={proofSearch}
                  onChange={e => setProofSearch(e.target.value)}
                  placeholder="Klient oder Pflegekasse suchen..."
                  className="w-full pl-8 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl"
                />
              </div>
              <label className="flex items-center gap-2 pt-4 cursor-pointer font-semibold text-slate-700">
                <input
                  type="checkbox"
                  checked={onlyCompletedProofs}
                  onChange={e => setOnlyCompletedProofs(e.target.checked)}
                  className="w-4 h-4 rounded accent-brand-700"
                />
                <span>Nur erledigte / unterschriebene Besuche</span>
              </label>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-[11px] text-slate-500">
                {proofsByClient.length} Klienten im Monat {proofMonth}
              </span>
              {proofsByClient.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setSelectedProofClientId(null);
                    setBatchPrintOpen(true);
                  }}
                  className="px-3.5 py-2 bg-brand-700 hover:bg-brand-800 text-white font-bold rounded-xl text-xs inline-flex items-center gap-1.5 shadow-xs transition"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Sammel-PDF ({proofsByClient.length})</span>
                </button>
              )}
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 font-extrabold">
                  <tr>
                    <th className="p-3.5 pl-5">Klient</th>
                    <th className="p-3.5">Mitarbeiterin & Datum</th>
                    <th className="p-3.5">Pflegekasse</th>
                    <th className="p-3.5 text-center">Unterschrift</th>
                    <th className="p-3.5 text-right">Zeit</th>
                    <th className="p-3.5 text-right pr-5">Nachweis</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {proofsByClient.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="p-6 text-center text-slate-500">
                        Für {proofMonth} liegen noch keine passenden Einsätze vor.
                      </td>
                    </tr>
                  ) : (
                    proofsByClient.map(entry => {
                      const lastShift = entry.shifts[entry.shifts.length - 1];
                      const empNames = Array.from(
                        new Set(
                          entry.shifts
                            .map(s => employees.find(e => e.id === s.employeeId)?.name)
                            .filter(Boolean)
                        )
                      ).join(', ');
                      const sigImg = entry.shifts.find(
                        s => s.clientSignature && s.clientSignature.startsWith('data:image/')
                      )?.clientSignature;

                      return (
                      <tr key={entry.client.id} className="hover:bg-slate-50 transition">
                        <td className="p-3.5 pl-5 font-bold text-slate-900">
                          <div>{entry.client.name}</div>
                          <span className="inline-block mt-0.5 font-normal text-[10px] text-brand-700 bg-brand-50 px-2 py-0.5 rounded-full border border-brand-200">
                            PG {entry.client.careLevel} · {entry.completedCount}/{entry.shifts.length} Besuche
                          </span>
                        </td>
                        <td className="p-3.5 text-slate-700">
                          <div className="font-semibold text-slate-900">{empNames || '—'}</div>
                          {lastShift && (
                            <div className="text-[11px] font-mono text-slate-500">
                              {new Date(lastShift.date + 'T12:00:00').toLocaleDateString('de-DE')} ·{' '}
                              {lastShift.actualStartTime || lastShift.startTime}–
                              {lastShift.actualEndTime || lastShift.endTime}
                            </div>
                          )}
                        </td>
                        <td className="p-3.5 text-slate-600">
                          <div>{entry.client.healthInsurance || '—'}</div>
                          {entry.client.insuranceNumber && (
                            <div className="text-[10px] font-mono text-slate-400">
                              {entry.client.insuranceNumber}
                            </div>
                          )}
                        </td>
                        <td className="p-3.5 text-center">
                          {sigImg ? (
                            <img
                              src={sigImg}
                              alt="Unterschrift"
                              className="h-9 mx-auto object-contain border border-emerald-200 rounded bg-white p-0.5"
                            />
                          ) : entry.signedCount > 0 ? (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 text-[10px] font-bold">
                              <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                              Bestätigt
                            </span>
                          ) : (
                            <span className="text-[10px] text-slate-400">Offen</span>
                          )}
                        </td>
                        <td className="p-3.5 text-right font-mono font-bold text-slate-800">
                          {entry.totalHours.toFixed(2)} Std.
                        </td>
                        <td className="p-3.5 text-right pr-5">
                          <div className="inline-flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => toggleProofBilled(entry.client.id)}
                              className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold border transition ${
                                billedProofKeys[`${proofMonth}_${entry.client.id}`]
                                  ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                                  : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                              }`}
                              title="Als an Pflegekasse gesendet / abgerechnet markieren"
                            >
                              {billedProofKeys[`${proofMonth}_${entry.client.id}`]
                                ? '✓ Abgerechnet'
                                : 'Offen'}
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setBatchPrintOpen(false);
                                setPrintDocMode('both');
                                setSelectedProofClientId(entry.client.id);
                              }}
                              className="px-3 py-1.5 bg-brand-700 hover:bg-brand-800 text-white font-bold rounded-lg text-[11px] inline-flex items-center gap-1.5 transition"
                            >
                              <Printer className="w-3.5 h-3.5" />
                              <span>Rechnung &amp; Nachweis</span>
                            </button>
                            {(settings?.lexwareApiKey || lexwareKeyInput) && (
                              <button
                                type="button"
                                disabled={lexwareBusy}
                                onClick={() => handleSendInvoiceToLexware(entry.client, entry.totalHours)}
                                className="px-2.5 py-1.5 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white font-bold rounded-lg text-[11px] inline-flex items-center gap-1 transition"
                                title="Rechnungsentwurf direkt in Lexware Office anlegen"
                              >
                                <Send className="w-3 h-3" />
                                <span>Lexware</span>
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {activeSubTab === 'lexware' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Option 1: Lexware Office (Online API) */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Link2 className="w-4 h-4 text-brand-600" />
                <h2 className="text-sm font-bold text-slate-900">
                  1. Lexware Office (Online) direkt verbinden
                </h2>
              </div>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-brand-50 text-brand-700 border border-brand-200">
                API-Schnittstelle
              </span>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5 space-y-1.5 text-xs text-slate-700">
              <div className="font-bold text-slate-900">Was Ihre Buchhalterin dafür benötigt:</div>
              <ol className="list-decimal list-inside space-y-1">
                <li>In <strong>Lexware Office</strong> einloggen → <strong>Einstellungen → Erweiterungen → API</strong> öffnen.</li>
                <li>Dort auf <strong>„API-Schlüssel erstellen“</strong> klicken und den Schlüssel kopieren.</li>
                <li>Den API-Key hier einfügen und auf <strong>„Speichern &amp; testen“</strong> klicken.</li>
                <li>Danach erscheint bei jedem Klienten direkt der Button <strong>„Lexware“</strong> (erstellt sofort einen Rechnungsentwurf in Lexware Office).</li>
              </ol>
            </div>

            <div className="space-y-2 text-xs">
              <label className="font-bold text-slate-700 block">Lexware Office API-Key</label>
              <div className="flex gap-2">
                <input
                  type="password"
                  value={lexwareKeyInput}
                  onChange={e => setLexwareKeyInput(e.target.value)}
                  placeholder="API-Schlüssel aus Lexware Office einfügen..."
                  className="flex-1 px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-mono text-xs"
                />
                <button
                  type="button"
                  disabled={lexwareBusy}
                  onClick={handleSaveAndTestLexware}
                  className="px-4 py-2 bg-brand-700 hover:bg-brand-800 disabled:opacity-50 text-white font-bold rounded-xl text-xs whitespace-nowrap transition"
                >
                  {lexwareBusy ? 'Prüfe...' : 'Speichern & testen'}
                </button>
              </div>
            </div>
          </div>

          {/* Option 2: Lexware Desktop (lohn+gehalt & buchhaltung) */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Download className="w-4 h-4 text-emerald-600" />
                <h2 className="text-sm font-bold text-slate-900">
                  2. Lexware Desktop (lohn+gehalt &amp; buchhaltung)
                </h2>
              </div>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200">
                CSV-Schnittstelle
              </span>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5 space-y-1.5 text-xs text-slate-700">
              <div className="font-bold text-slate-900">Für klassische Lexware PC-Software ohne Cloud-API:</div>
              <ul className="list-disc list-inside space-y-1">
                <li><strong>Lohnabrechnung / Lohnsteuer:</strong> Unter <em>Mitarbeiter &amp; KFZ</em> Steuerklasse, Krankenkasse, IBAN &amp; Eintrittsdatum pflegen → unten <strong>Lohn-CSV</strong> exportieren und an die Buchhalterin senden.</li>
                <li><strong>Kassenrechnungen:</strong> Unten <strong>Rechnungen-CSV</strong> exportieren + im Tab <em>Kunden-Leistungsnachweise</em> per <strong>Sammel-PDF</strong> die unterschriebenen Nachweise anhängen.</li>
              </ul>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
              <button
                type="button"
                onClick={handleLexwarePayrollCsvExport}
                className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-xs flex items-center justify-center gap-2 transition"
              >
                <Download className="w-4 h-4" />
                <span>Lexware Lohn-CSV ({proofMonth})</span>
              </button>
              <button
                type="button"
                onClick={handleLexwareCsvExport}
                className="px-4 py-2.5 bg-brand-700 hover:bg-brand-800 text-white font-bold rounded-xl text-xs flex items-center justify-center gap-2 transition"
              >
                <Download className="w-4 h-4" />
                <span>Lexware Rechnungen-CSV</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {activeSubTab === 'overview' && (
        <>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
          <div className="text-xs font-semibold text-slate-500 mb-1">
            § 45b Entlastungsleistungen (131 €/Klient)
          </div>
          <div className="text-2xl font-semibold tabular-nums text-slate-900">
            {total45b.toLocaleString('de-DE', { style: 'currency', currency: 'EUR' })}
          </div>
          <div className="text-[11px] text-emerald-700 font-semibold mt-2">
            {readyForDirectBilling} von {clientBilling.length} mit Abtretungserklärung
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
          <div className="text-xs font-semibold text-slate-500 mb-1">
            § 39 Verhinderungspflege (aktuell aktiv)
          </div>
          <div className="text-2xl font-semibold tabular-nums text-blue-700">
            {total39.toLocaleString('de-DE', { style: 'currency', currency: 'EUR' })}
          </div>
          <div className="text-[11px] text-slate-500 font-medium mt-2">
            {clientBilling.filter(b => b.hasVerhinderung).length} Klienten mit § 39 Akte
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
          <div className="text-xs font-semibold text-slate-500 mb-1">
            Monatspotenzial (Auswahl)
          </div>
          <div className="text-2xl font-semibold tabular-nums text-emerald-600">
            {grandTotal.toLocaleString('de-DE', { style: 'currency', currency: 'EUR' })}
          </div>
          <div className="text-[11px] text-slate-400 mt-2">
            Filter: {selectedKasse === 'all' ? 'Alle Pflegekassen' : selectedKasse}
          </div>
        </div>
      </div>

      {/* Filter Bar + Kassen-Ansprechpartner Toggle */}
      <div className="bg-white p-3 rounded-2xl border border-slate-200 shadow-xs flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-700">
          <Filter className="w-4 h-4 text-slate-400" />
          <span>Pflegekasse:</span>
          <select
            value={selectedKasse}
            onChange={e => setSelectedKasse(e.target.value)}
            className="px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 text-xs font-medium text-slate-800 outline-none"
          >
            <option value="all">Alle Kassen ({clients.length})</option>
            {kassenList.map(k => (
              <option key={k} value={k}>
                {k}
              </option>
            ))}
          </select>
        </div>
        <button
          type="button"
          onClick={() => setShowContactsEditor(prev => !prev)}
          className="px-3 py-1.5 rounded-lg border border-brand-200 bg-brand-50 text-brand-800 text-xs font-bold inline-flex items-center gap-1.5 hover:bg-brand-100 transition"
        >
          <span>Ansprechpartner aller Kassen ({kassenContacts.length})</span>
          {showContactsEditor ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
        </button>
      </div>

      {/* Pflegekassen Ansprechpartner Editor */}
      {showContactsEditor && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-4 space-y-3">
          <div className="flex items-center justify-between border-b border-slate-100 pb-2">
            <div>
              <h3 className="text-sm font-bold text-slate-900">
                Pflegekassen & Ansprechpartner (automatisch gespeichert)
              </h3>
              <p className="text-[11px] text-slate-500">
                Sachbearbeiter, E-Mail & Durchwahl direkt eintragen – erscheint sofort beim Klienten & in der Abrechnung.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {kassenContacts.map(k => (
              <div key={k.name} className="p-3 rounded-xl border border-slate-200 bg-slate-50/70 space-y-2 text-xs">
                <div className="font-bold text-slate-900">{k.name}</div>
                <div className="text-[10px] text-slate-500">{k.department}</div>
                {k.note && (
                  <div className="text-[11px] bg-amber-50 border border-amber-200 text-amber-900 p-2 rounded-lg">
                    {k.note}
                  </div>
                )}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-1.5">
                  <input
                    type="text"
                    value={k.contactPerson}
                    onChange={e => updateKasseContact(k.name, 'contactPerson', e.target.value)}
                    placeholder="Ansprechpartner"
                    className="p-2 rounded-lg border border-slate-200 bg-white text-[11px]"
                  />
                  <input
                    type="email"
                    value={k.email}
                    onChange={e => updateKasseContact(k.name, 'email', e.target.value)}
                    placeholder="E-Mail"
                    className="p-2 rounded-lg border border-slate-200 bg-white text-[11px]"
                  />
                  <input
                    type="text"
                    value={k.phone}
                    onChange={e => updateKasseContact(k.name, 'phone', e.target.value)}
                    placeholder="Telefon / Durchwahl"
                    className="p-2 rounded-lg border border-slate-200 bg-white text-[11px]"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Breakdown Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 font-extrabold">
              <tr>
                <th className="p-3.5 pl-5">Klient & Pflegegrad</th>
                <th className="p-3.5">Pflegekasse / Vers.-Nr.</th>
                <th className="p-3.5 text-center">Abtretung</th>
                <th className="p-3.5 text-right">§ 45b Budget</th>
                <th className="p-3.5 text-right">§ 39 Verhind.</th>
                <th className="p-3.5 text-right font-semibold">Summe</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {clientBilling.map(({ client, hasAbtretung, entlastungsbetrag, verhinderungspauschale, total }) => {
                const kasseInfo = kassenContacts.find(
                  k => k.name.toLowerCase() === (client.healthInsurance || '').toLowerCase()
                );
                return (
                <tr key={client.id} className="hover:bg-slate-50 transition">
                  <td className="p-3.5 pl-5 font-bold text-slate-900">
                    {client.name}
                    <span className="ml-2 font-normal text-[11px] text-brand-700 bg-brand-50 px-2 py-0.5 rounded-full border border-brand-200">
                      PG {client.careLevel}
                    </span>
                  </td>
                  <td className="p-3.5 text-slate-600">
                    <div>{client.healthInsurance || '—'}</div>
                    {client.insuranceNumber && (
                      <div className="text-[10px] font-mono text-slate-400">{client.insuranceNumber}</div>
                    )}
                    {(kasseInfo?.contactPerson || kasseInfo?.email) && (
                      <div className="text-[10px] text-brand-700 mt-0.5 flex flex-wrap items-center gap-1.5">
                        {kasseInfo.contactPerson && <span>{kasseInfo.contactPerson}</span>}
                        {kasseInfo.email && <span className="inline-flex items-center gap-0.5"><Mail className="w-2.5 h-2.5" />{kasseInfo.email}</span>}
                        {kasseInfo.phone && <span className="inline-flex items-center gap-0.5"><Phone className="w-2.5 h-2.5" />{kasseInfo.phone}</span>}
                      </div>
                    )}
                  </td>
                  <td className="p-3.5 text-center">
                    {hasAbtretung ? (
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200">
                        <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                        Liegt vor
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200">
                        <AlertTriangle className="w-3 h-3 text-amber-500" />
                        Fehlt
                      </span>
                    )}
                  </td>
                  <td className="p-3.5 text-right font-mono font-bold text-slate-800">
                    {entlastungsbetrag.toFixed(2)} €
                  </td>
                  <td className="p-3.5 text-right font-mono font-bold text-blue-700">
                    {verhinderungspauschale > 0 ? `${verhinderungspauschale.toFixed(2)} €` : '—'}
                  </td>
                  <td className="p-3.5 text-right font-mono tabular-nums font-semibold text-emerald-700">
                    {total.toFixed(2)} €
                  </td>
                </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
        </>
      )}

      {/* Printable Client Service Proof Modal (Einzeln oder Sammel-PDF für Krankenkasse) */}
      {(selectedProofEntry || (batchPrintOpen && proofsByClient.length > 0)) && (() => {
        const modalEntries = batchPrintOpen
          ? proofsByClient
          : selectedProofEntry
            ? [selectedProofEntry]
            : [];
        const closeProofModal = () => {
          setSelectedProofClientId(null);
          setBatchPrintOpen(false);
        };
        return (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4">
          <div
            id="leistungsnachweis-printable"
            className="bg-white rounded-3xl max-w-3xl w-full max-h-[92vh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden"
          >
            <div className="no-print p-4 sm:px-6 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3 shrink-0 bg-slate-50">
              <div className="flex flex-wrap items-center gap-2">
                <div className="text-xs font-bold text-slate-800 mr-2">
                  {batchPrintOpen
                    ? `Sammel-PDF (${modalEntries.length} Klienten · ${proofMonth})`
                    : `${modalEntries[0]?.client.name} (${proofMonth})`}
                </div>
                <div className="inline-flex bg-slate-200/70 p-0.5 rounded-lg text-[11px] font-bold">
                  {(
                    [
                      { id: 'both', label: 'Rechnung + Nachweis' },
                      { id: 'invoice', label: 'Nur Rechnung' },
                      { id: 'proof', label: 'Nur Nachweis' }
                    ] as const
                  ).map(m => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setPrintDocMode(m.id)}
                      className={`px-2.5 py-1 rounded-md transition ${
                        printDocMode === m.id
                          ? 'bg-white text-brand-700 shadow-2xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {m.label}
                    </button>
                  ))}
                </div>
              </div>
              <button
                type="button"
                onClick={closeProofModal}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 sm:p-6 space-y-8 overflow-y-auto flex-1 text-xs">
              {modalEntries.map((entry, entryIdx) => {
                const is2027OrLater = proofMonth >= '2027-01';
                const hourlyRate = is2027OrLater ? 37.5 : 25.0;
                const travelFee = 8.5;
                const fmtEur = (n: number) => `${n.toFixed(2).replace('.', ',')} €`;
                const fmtHrs = (n: number) => n.toFixed(2).replace('.', ',');

                const sortedShifts = [...entry.shifts].sort((a, b) => a.date.localeCompare(b.date));
                const itemizedRows = sortedShifts.map(sh => {
                  const sTime = sh.actualStartTime || sh.startTime;
                  const eTime = sh.actualEndTime || sh.endTime;
                  const mins = calcMinutes(sTime, eTime);
                  const hrs = Math.round((mins / 60) * 100) / 100;
                  const lineAmount = Math.round(hrs * hourlyRate * 100) / 100;
                  return {
                    id: sh.id,
                    dateDe: new Date(sh.date + 'T12:00:00').toLocaleDateString('de-DE'),
                    timeRange: `${sTime}–${eTime}`,
                    mins,
                    hrs,
                    lineAmount,
                    travelFee
                  };
                });
                const itemizedTotal = itemizedRows.reduce((s, r) => s + r.lineAmount + r.travelFee, 0);

                const [py, pm] = proofMonth.split('-').map(Number);
                const lastDayOfMonth = new Date(py, pm, 0).getDate();
                const periodDe = `01.${String(pm).padStart(2, '0')}.–${String(lastDayOfMonth).padStart(2, '0')}.${String(pm).padStart(2, '0')}.${py}`;
                const todayDe = new Date().toLocaleDateString('de-DE');

                const nameParts = entry.client.name.trim().split(/\s+/);
                const lastName = nameParts.length > 1 ? nameParts[nameParts.length - 1] : entry.client.name;
                const firstName = nameParts.length > 1 ? nameParts.slice(0, -1).join(' ') : '';
                const clientCode = `${entry.client.id.replace(/\D+/g, '') || '01'}-${(firstName.slice(0, 2) + lastName.slice(0, 2)).toUpperCase()}-2026`;
                const invNumber = `${proofMonth.replace('-', '')}-${entry.client.id.replace(/\D+/g, '').padStart(3, '0')}`;
                const isAok = (entry.client.healthInsurance || '').toLowerCase().includes('aok');
                const birthDe = entry.client.birthDate
                  ? new Date(entry.client.birthDate + 'T12:00:00').toLocaleDateString('de-DE')
                  : '—';

                const companyHeader = (
                  <div className="border-b border-slate-200 pb-3 flex flex-wrap justify-between gap-2">
                    <div>
                      <div className="text-[11px] font-bold text-brand-700 uppercase tracking-wider">
                        {settings?.companyName || 'A-CURA Ambulanter Betreuungsdienst'} · IK {settings?.ikNumber || '460616286'}
                      </div>
                      <p className="text-[11px] text-slate-500 mt-0.5">
                        {settings?.address || 'Lahnstraße 45'}, {settings?.zip || '35606'} {settings?.city || 'Solms'} · Inhaberin: {settings?.ownerName || 'Mehtap Sarac'} · Tel. {settings?.phone || '01575 4150233'}
                      </p>
                    </div>
                    {settings?.taxNumber && (
                      <div className="text-[10px] text-slate-400 font-mono self-end">
                        St.-Nr.: {settings.taxNumber}
                      </div>
                    )}
                  </div>
                );

                return (
                <div key={entry.client.id} className="space-y-8">
                  {/* RECHNUNGSVORLAGE (AOK-Muster mit Einzeltagen) */}
                  {(printDocMode === 'invoice' || printDocMode === 'both') && (
                    <div
                      style={
                        printDocMode === 'both' || entryIdx < modalEntries.length - 1
                          ? { pageBreakAfter: 'always' }
                          : undefined
                      }
                      className="space-y-4 pb-6 border-b border-dashed border-slate-300"
                    >
                      {companyHeader}

                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                        <div className="space-y-0.5 text-slate-900">
                          {isAok ? (
                            <>
                              <div className="font-bold text-sm">AOK Hessen - Gesundheitskasse</div>
                              <div className="text-xs">AOK Rechnungsbelege</div>
                              <div className="text-xs">Postfach 10 05 71</div>
                              <div className="text-xs font-semibold">96057 Bamberg</div>
                            </>
                          ) : (
                            <>
                              <div className="font-bold text-sm">{entry.client.healthInsurance || 'Pflegekasse'}</div>
                              <div className="text-xs text-slate-600">Leistungsabrechnung / Rechnungsbelege</div>
                            </>
                          )}
                        </div>

                        <div className="border border-slate-800 rounded-md overflow-hidden min-w-[260px] text-[11px]">
                          <div className="bg-slate-100 border-b border-slate-800 px-3 py-1.5 font-bold text-center underline">
                            Bei Anfragen und Zahlungen bitte immer Kundennummer, Rechnungsnummer und Datum eingeben!
                          </div>
                          <div className="divide-y divide-slate-300">
                            <div className="flex justify-between px-3 py-1">
                              <span className="text-slate-700">Rechnungsnummer</span>
                              <span className="font-mono font-bold">{invNumber}</span>
                            </div>
                            <div className="flex justify-between px-3 py-1">
                              <span className="text-slate-700">Kundennummer</span>
                              <span className="font-mono font-bold">{clientCode}</span>
                            </div>
                            <div className="flex justify-between px-3 py-1">
                              <span className="text-slate-700">Rechnungsdatum</span>
                              <span className="font-mono font-bold">{todayDe}</span>
                            </div>
                          </div>
                          <div className="border-t border-slate-300 px-3 py-1 text-[10px] font-bold italic text-rose-700 text-center">
                            Bitte Rechnungsnummer bei Zahlung angeben!
                          </div>
                        </div>
                      </div>

                      {/* Kunde Block */}
                      <div className="border-b-2 border-slate-800 pb-2 text-[11px] space-y-1">
                        <div className="font-bold text-slate-900">Kunde:</div>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-x-4 gap-y-0.5">
                          <div>
                            <div><span className="underline">Name:</span> <strong>{lastName}</strong></div>
                            <div><span className="underline">Vorname:</span> {firstName || '—'}</div>
                          </div>
                          <div>
                            <div><span className="underline">Straße:</span> {entry.client.address || '—'}</div>
                            <div><span className="underline">PLZ / Ort:</span> {entry.client.zip || ''} {entry.client.city || ''}</div>
                          </div>
                          <div>
                            <div><span className="underline">geb. am:</span> {birthDe}</div>
                            <div><span className="underline">Vers.-Nr.:</span> <span className="font-mono">{entry.client.insuranceNumber || '—'}</span></div>
                          </div>
                        </div>
                      </div>

                      {/* Tagesgenaue Einzelaufstellung */}
                      <div className="border border-slate-800 overflow-hidden">
                        <table className="w-full text-left text-xs border-collapse">
                          <thead className="bg-slate-100 border-b border-slate-800 text-slate-900 font-bold">
                            <tr>
                              <th className="p-2 pl-3 border-r border-slate-400">Datum</th>
                              <th className="p-2 border-r border-slate-400">Leistungsart / Einzelpreis</th>
                              <th className="p-2 text-center border-r border-slate-400">Stunden</th>
                              <th className="p-2 pr-3 text-right">Summe</th>
                            </tr>
                          </thead>
                          <tbody>
                            {itemizedRows.length === 0 ? (
                              <tr>
                                <td colSpan={4} className="p-4 text-center text-slate-500">
                                  Keine abgeschlossenen Einsätze in {proofMonth} vorhanden.
                                </td>
                              </tr>
                            ) : (
                              itemizedRows.map(row => (
                                <tr key={row.id} className="border-b border-slate-400 align-top">
                                  <td className="p-2 pl-3 font-mono font-semibold border-r border-slate-300 whitespace-nowrap">
                                    {row.dateDe}
                                    <div className="text-[10px] text-slate-500 font-normal">{row.timeRange}</div>
                                  </td>
                                  <td className="p-2 border-r border-slate-300">
                                    <div className="flex justify-between gap-2">
                                      <span className="font-semibold">Entlastungsleistung § 45b</span>
                                      <span className="font-mono text-slate-700">{fmtEur(hourlyRate)}</span>
                                    </div>
                                    <div className="text-slate-600 mt-0.5">Fahrtpauschale</div>
                                  </td>
                                  <td className="p-2 text-center font-mono border-r border-slate-300 whitespace-nowrap">
                                    <div>{fmtHrs(row.hrs)}</div>
                                    <div className="text-[10px] text-slate-400">({row.mins} Min.)</div>
                                  </td>
                                  <td className="p-2 pr-3 text-right font-mono whitespace-nowrap">
                                    <div className="font-semibold">{fmtEur(row.lineAmount)}</div>
                                    <div className="text-slate-700 mt-0.5">{fmtEur(row.travelFee)}</div>
                                  </td>
                                </tr>
                              ))
                            )}
                          </tbody>
                          <tfoot>
                            <tr className="bg-slate-50 border-t-2 border-slate-800">
                              <td colSpan={3} className="p-2.5 pr-4 text-right font-bold text-slate-900 text-sm">
                                Gesamtbetrag
                              </td>
                              <td className="p-2.5 pr-3 text-right font-mono font-bold text-slate-900 text-sm whitespace-nowrap">
                                {fmtEur(itemizedTotal)}
                              </td>
                            </tr>
                          </tfoot>
                        </table>
                      </div>

                      <div className="space-y-2 text-[11px] text-slate-800">
                        <div className="italic text-slate-700">Umsatzsteuerbefreit nach § 4 Nr. 16 g UStG</div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-1">
                          <div><strong>Leistungszeitraum:</strong> {periodDe}</div>
                          <div><strong>Zahlungskonditionen:</strong> innerhalb 10 Kalendertagen ab Rechnungseingang ohne jeden Abzug</div>
                        </div>
                      </div>

                      <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 text-[11px] space-y-1">
                        <div className="font-bold text-slate-900">
                          Bankverbindung (Zahlung bitte unter Angabe der Rechnungs-Nr. {invNumber}):
                        </div>
                        <div className="flex flex-wrap gap-x-6 gap-y-1 text-slate-700 font-mono">
                          <span>Empfänger: {settings?.ownerName || 'Mehtap Sarac'} / {settings?.companyName || 'A-CURA'}</span>
                          <span>Bank: {settings?.bankName || 'Sparkasse Wetzlar'}</span>
                          <span>IBAN: {settings?.bankIban || 'DE87 5155 0035 0003 0042 07'}</span>
                          <span>BIC: {settings?.bankBic || 'HELADEF1WET'}</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* LEISTUNGSNACHWEIS */}
                  {(printDocMode === 'proof' || printDocMode === 'both') && (
                    <div
                      style={entryIdx < modalEntries.length - 1 ? { pageBreakAfter: 'always' } : undefined}
                      className={`space-y-4 ${entryIdx < modalEntries.length - 1 ? 'pb-6 border-b border-dashed border-slate-300' : ''}`}
                    >
                      {companyHeader}
                      <h2 className="text-lg font-bold text-slate-900">
                        Leistungsnachweis für die Pflegekasse ({proofMonth})
                      </h2>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-slate-50 p-4 rounded-2xl border border-slate-200">
                        <div>
                          <div className="text-[10px] font-bold text-slate-400 uppercase">Leistungsempfänger</div>
                          <div className="font-bold text-sm text-slate-900 mt-0.5">
                            {entry.client.name}
                          </div>
                          <div className="text-xs font-semibold text-brand-700 mt-0.5">
                            Pflegegrad {entry.client.careLevel}
                          </div>
                        </div>
                        <div>
                          <div className="text-[10px] font-bold text-slate-400 uppercase">Pflegekasse &amp; Versichertennummer</div>
                          <div className="font-bold text-sm text-slate-900 mt-0.5">
                            {entry.client.healthInsurance || '—'}
                          </div>
                          <div className="font-mono text-slate-700 mt-0.5">
                            Vers.-Nr.: {entry.client.insuranceNumber || '—'}
                          </div>
                          <div className="text-emerald-700 font-bold mt-1">
                            Gesamtzeit im Monat: {entry.totalHours.toFixed(2)} Std. ({entry.shifts.length} Einsätze)
                          </div>
                        </div>
                      </div>

                      <div className="border border-slate-200 rounded-2xl overflow-hidden">
                        <table className="w-full text-left text-xs">
                          <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 font-bold">
                            <tr>
                              <th className="p-2.5 pl-3">Datum</th>
                              <th className="p-2.5">Uhrzeit &amp; Dauer</th>
                              <th className="p-2.5">Betreuungskraft</th>
                              <th className="p-2.5">Erbrachte Leistungen</th>
                              <th className="p-2.5 text-center">Unterschrift Klient</th>
                              <th className="p-2.5 pr-3 text-center">Unterschrift Mitarbeiter</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100">
                            {entry.shifts.map(sh => {
                              const emp = employees.find(e => e.id === sh.employeeId);
                              const sTime = sh.actualStartTime || sh.startTime;
                              const eTime = sh.actualEndTime || sh.endTime;
                              const mins = calcMinutes(sTime, eTime);
                              const srvList = (sh.completedServices || []).filter(
                                x => !x.includes('45b') && !x.toLowerCase().includes('entlastungsleistung')
                              );
                              return (
                                <tr key={sh.id} className="align-top">
                                  <td className="p-2.5 pl-3 font-mono font-bold text-slate-900 whitespace-nowrap">
                                    {new Date(sh.date + 'T12:00:00').toLocaleDateString('de-DE')}
                                  </td>
                                  <td className="p-2.5 font-mono text-slate-700 whitespace-nowrap">
                                    <div>{sTime}–{eTime}</div>
                                    <div className="text-[10px] text-slate-400">{(mins / 60).toFixed(2)} Std.</div>
                                  </td>
                                  <td className="p-2.5 text-slate-800 font-medium">
                                    {emp?.name || 'Mitarbeiter'}
                                  </td>
                                  <td className="p-2.5 text-slate-700">
                                    {srvList.length > 0 ? (
                                      <ul className="space-y-0.5">
                                        {srvList.map(item => (
                                          <li key={item}>✓ {item}</li>
                                        ))}
                                      </ul>
                                    ) : (
                                      <span className="text-slate-400">
                                        {sh.completed ? 'Alltagsbegleitung durchgeführt' : 'Geplant'}
                                      </span>
                                    )}
                                  </td>
                                  <td className="p-2.5 text-center">
                                    {sh.clientSignature && sh.clientSignature.startsWith('data:image/') ? (
                                      <img
                                        src={sh.clientSignature}
                                        alt="Unterschrift Klient"
                                        className="h-10 mx-auto object-contain border border-slate-200 rounded bg-white p-0.5"
                                      />
                                    ) : sh.clientSignature ? (
                                      <span className="text-emerald-700 font-bold text-[10px]">
                                        ✓ Bestätigt
                                      </span>
                                    ) : (
                                      <span className="text-slate-400 text-[10px]">Offen</span>
                                    )}
                                  </td>
                                  <td className="p-2.5 pr-3 text-center">
                                    {sh.employeeSignature && sh.employeeSignature.startsWith('data:image/') ? (
                                      <img
                                        src={sh.employeeSignature}
                                        alt="Unterschrift Mitarbeiter"
                                        className="h-10 mx-auto object-contain border border-slate-200 rounded bg-white p-0.5"
                                      />
                                    ) : (
                                      <span className="text-slate-400 text-[10px]">Offen</span>
                                    )}
                                  </td>
                                </tr>
                              );
                            })}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}
                </div>
                );
              })}
            </div>

            <div className="no-print p-4 sm:px-6 border-t border-slate-200 bg-slate-50 flex items-center justify-between shrink-0 text-xs">
              <button
                type="button"
                onClick={closeProofModal}
                className="px-4 py-2 bg-white border border-slate-200 hover:bg-slate-100 text-slate-700 font-bold rounded-xl"
              >
                Schließen
              </button>
              <button
                type="button"
                onClick={handlePrintProof}
                className="px-5 py-2 bg-brand-700 hover:bg-brand-800 text-white font-bold rounded-xl flex items-center gap-2 shadow-sm"
              >
                <Printer className="w-4 h-4" />
                <span>Drucken / Als PDF speichern</span>
              </button>
            </div>
          </div>
        </div>
        );
      })()}
    </div>
  );
};
