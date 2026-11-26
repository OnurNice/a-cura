import React, { useState } from 'react';
import { Download, CheckCircle2, AlertTriangle, Filter } from 'lucide-react';
import { Client } from '../types';

interface BillingViewProps {
  clients: Client[];
}

export const BillingView: React.FC<BillingViewProps> = ({ clients }) => {
  const [selectedKasse, setSelectedKasse] = useState('all');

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
    const entlastungsbetrag = 131.0;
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

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-black text-slate-900 tracking-tight">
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

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
          <div className="text-xs font-semibold text-slate-500 mb-1">
            § 45b Entlastungsleistungen (131 €/Klient)
          </div>
          <div className="text-2xl font-black text-slate-900">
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
          <div className="text-2xl font-black text-blue-700">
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
          <div className="text-2xl font-black text-emerald-600">
            {grandTotal.toLocaleString('de-DE', { style: 'currency', currency: 'EUR' })}
          </div>
          <div className="text-[11px] text-slate-400 mt-2">
            Filter: {selectedKasse === 'all' ? 'Alle Pflegekassen' : selectedKasse}
          </div>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="bg-white p-3 rounded-2xl border border-slate-200 shadow-xs flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-700">
          <Filter className="w-4 h-4 text-slate-400" />
          <span>Pflegekasse filtern:</span>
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
        <span className="text-xs text-slate-500">
          {clientBilling.length} Klienten in Liste
        </span>
      </div>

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
                <th className="p-3.5 text-right font-black">Summe</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {clientBilling.map(({ client, hasAbtretung, entlastungsbetrag, verhinderungspauschale, total }) => (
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
                  <td className="p-3.5 text-right font-mono font-black text-emerald-700">
                    {total.toFixed(2)} €
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
