import React, { useState } from 'react';
import {
  Plus,
  UserCheck,
  Calendar,
  HeartCrack,
  Palmtree,
  Users,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { Absence, Client, Employee, Shift } from '../types';

interface AbsenceViewProps {
  absences: Absence[];
  employees: Employee[];
  clients: Client[];
  shifts?: Shift[];
  onAddAbsence: (absence: Absence) => void;
  onUpdateAbsence: (absence: Absence) => void;
  onSyncToRoster?: (absence: Absence) => number;
}

export const AbsenceView: React.FC<AbsenceViewProps> = ({
  absences,
  employees,
  clients,
  shifts = [],
  onAddAbsence,
  onUpdateAbsence,
  onSyncToRoster
}) => {
  const [filterType, setFilterType] = useState<string>('all');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [expandedAbsenceIds, setExpandedAbsenceIds] = useState<Record<string, boolean>>({});
  const [syncNotice, setSyncNotice] = useState<string | null>(null);

  // Form states
  const [selectedEmpId, setSelectedEmpId] = useState<string>(employees[0]?.id || '');
  const [absenceType, setAbsenceType] = useState<'Krankheit' | 'Urlaub' | 'Fortbildung'>('Urlaub');
  const [startDate, setStartDate] = useState<string>(() => new Date().toISOString().slice(0, 10));
  const [endDate, setEndDate] = useState<string>(() => new Date().toISOString().slice(0, 10));
  const [hasDoctorCert, setHasDoctorCert] = useState<boolean>(true);
  const [reason, setReason] = useState<string>('');
  const [modalAffectedIds, setModalAffectedIds] = useState<string[]>(() =>
    clients.filter(c => c.assignedDriverId === (employees[0]?.id || '')).map(c => c.id)
  );
  const [modalSubstitutions, setModalSubstitutions] = useState<Record<string, string>>({});

  const getEmployeeClients = (empId: string, sDate?: string, eDate?: string) => {
    if (sDate && eDate && shifts.length > 0) {
      const scheduledIds = new Set(
        shifts
          .filter(
            s =>
              s.employeeId === empId &&
              s.date >= sDate &&
              s.date <= eDate &&
              s.type === 'D' &&
              Boolean(s.clientId)
          )
          .map(s => s.clientId!)
      );
      if (scheduledIds.size > 0) {
        return clients.filter(c => scheduledIds.has(c.id));
      }
    }
    return clients.filter(c => c.assignedDriverId === empId);
  };

  const openModal = () => {
    const defaultEmpId = employees[0]?.id || '';
    setSelectedEmpId(defaultEmpId);
    setModalAffectedIds(getEmployeeClients(defaultEmpId, startDate, endDate).map(c => c.id));
    setModalSubstitutions({});
    setReason('');
    setIsModalOpen(true);
  };

  const handleSelectEmployeeInModal = (empId: string) => {
    setSelectedEmpId(empId);
    setModalAffectedIds(getEmployeeClients(empId, startDate, endDate).map(c => c.id));
    setModalSubstitutions({});
  };

  const filteredAbsences = absences.filter(
    a => filterType === 'all' || a.type === filterType
  );

  const handleCreateAbsence = (e: React.FormEvent) => {
    e.preventDefault();
    const newAbs: Absence = {
      id: `abs-${Date.now()}`,
      employeeId: selectedEmpId,
      type: absenceType,
      startDate,
      endDate,
      status: 'genehmigt',
      affectedClientIds: modalAffectedIds,
      clientSubstitutions: modalSubstitutions,
      doctorCertificate: absenceType === 'Krankheit' ? hasDoctorCert : false,
      reason: reason || (absenceType === 'Krankheit' ? 'AU gemeldet' : 'Erholungsurlaub')
    };

    onAddAbsence(newAbs);
    setExpandedAbsenceIds(prev => ({ ...prev, [newAbs.id]: true }));
    setIsModalOpen(false);
  };

  const assignGlobalSubstitute = (absenceId: string, substituteId: string) => {
    const existing = absences.find(a => a.id === absenceId);
    if (!existing) return;
    const empClients = getEmployeeClients(existing.employeeId, existing.startDate, existing.endDate);
    const affected =
      existing.affectedClientIds && existing.affectedClientIds.length > 0
        ? existing.affectedClientIds
        : empClients.map(c => c.id);

    const nextSubs: Record<string, string> = { ...(existing.clientSubstitutions || {}) };
    affected.forEach(cid => {
      if (substituteId) nextSubs[cid] = substituteId;
      else delete nextSubs[cid];
    });

    onUpdateAbsence({
      ...existing,
      substituteId: substituteId || undefined,
      affectedClientIds: affected,
      clientSubstitutions: nextSubs
    });
  };

  const toggleClientAffected = (absence: Absence, clientId: string) => {
    const empClients = getEmployeeClients(absence.employeeId, absence.startDate, absence.endDate);
    const currentAffected =
      absence.affectedClientIds !== undefined
        ? absence.affectedClientIds
        : empClients.map(c => c.id);
    const isIncluded = currentAffected.includes(clientId);
    const nextAffected = isIncluded
      ? currentAffected.filter(id => id !== clientId)
      : [...currentAffected, clientId];

    onUpdateAbsence({
      ...absence,
      affectedClientIds: nextAffected
    });
  };

  const setClientSubstitute = (absence: Absence, clientId: string, subId: string) => {
    const empClients = getEmployeeClients(absence.employeeId, absence.startDate, absence.endDate);
    const currentAffected =
      absence.affectedClientIds !== undefined
        ? absence.affectedClientIds
        : empClients.map(c => c.id);
    const nextAffected =
      subId && !currentAffected.includes(clientId)
        ? [...currentAffected, clientId]
        : currentAffected;
    const nextSubs = { ...(absence.clientSubstitutions || {}) };
    if (subId) nextSubs[clientId] = subId;
    else delete nextSubs[clientId];

    onUpdateAbsence({
      ...absence,
      affectedClientIds: nextAffected,
      clientSubstitutions: nextSubs
    });
  };

  // Calculate coverage KPI across all absences
  const coverageStats = absences.reduce(
    (acc, abs) => {
      const empClients = getEmployeeClients(abs.employeeId, abs.startDate, abs.endDate);
      const affected =
        abs.affectedClientIds !== undefined
          ? abs.affectedClientIds
          : empClients.map(c => c.id);
      if (affected.length === 0) return acc;
      acc.total += affected.length;
      affected.forEach(cid => {
        if (abs.clientSubstitutions?.[cid] || abs.substituteId) {
          acc.covered += 1;
        }
      });
      return acc;
    },
    { total: 0, covered: 0 }
  );
  const coveragePercent =
    coverageStats.total === 0
      ? 100
      : Math.round((coverageStats.covered / coverageStats.total) * 100);

  const modalEmpClients = getEmployeeClients(selectedEmpId, startDate, endDate);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-semibold text-slate-900 tracking-tight">
              Krankheits- & Urlaubsplan
            </h1>
            <span className="bg-rose-100 text-rose-800 text-xs font-bold px-2.5 py-0.5 rounded-full">
              Fehlzeiten & Vertretungsmanagement
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Mitarbeiter-Abwesenheiten erfassen, Klienten des Mitarbeiters einsehen und gezielt Vertretungen auswählen.
          </p>
        </div>

        <button
          onClick={openModal}
          className="px-4 py-2.5 bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs rounded-xl shadow-md shadow-brand-500/20 transition flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          <span>Abwesenheit eintragen</span>
        </button>
      </div>

      {/* Quick Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center">
            <HeartCrack className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xl font-semibold tabular-nums text-slate-900">
              {absences.filter(a => a.type === 'Krankheit').length}
            </div>
            <div className="text-xs text-slate-500 font-semibold">Aktuelle Krankmeldungen (AU)</div>
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
            <Palmtree className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xl font-semibold tabular-nums text-slate-900">
              {absences.filter(a => a.type === 'Urlaub').length}
            </div>
            <div className="text-xs text-slate-500 font-semibold">Erholungsurlaub eingetragen</div>
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
            <UserCheck className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xl font-semibold tabular-nums text-emerald-700">{coveragePercent}%</div>
            <div className="text-xs text-slate-500 font-semibold">
              Klienten-Vertretung gesichert ({coverageStats.covered}/{coverageStats.total})
            </div>
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2">
        <button
          onClick={() => setFilterType('all')}
          className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
            filterType === 'all'
              ? 'bg-slate-900 text-white'
              : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
          }`}
        >
          Alle ({absences.length})
        </button>
        <button
          onClick={() => setFilterType('Krankheit')}
          className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
            filterType === 'Krankheit'
              ? 'bg-rose-600 text-white'
              : 'bg-white text-rose-700 hover:bg-rose-50 border border-slate-200'
          }`}
        >
          Krankheit / AU
        </button>
        <button
          onClick={() => setFilterType('Urlaub')}
          className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
            filterType === 'Urlaub'
              ? 'bg-amber-600 text-white'
              : 'bg-white text-amber-700 hover:bg-amber-50 border border-slate-200'
          }`}
        >
          Urlaub
        </button>
      </div>

      {/* Absences Table / Cards */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="divide-y divide-slate-100">
          {filteredAbsences.map(absence => {
            const employee = employees.find(e => e.id === absence.employeeId);
            const isSick = absence.type === 'Krankheit';
            const empClients = getEmployeeClients(absence.employeeId, absence.startDate, absence.endDate);
            const affectedIds =
              absence.affectedClientIds !== undefined
                ? absence.affectedClientIds
                : empClients.map(c => c.id);
            const coveredCount = affectedIds.filter(
              cid => absence.clientSubstitutions?.[cid] || absence.substituteId
            ).length;
            const isExpanded = expandedAbsenceIds[absence.id] ?? empClients.length > 0;
            const activeSubstitutes = employees.filter(
              e => e.id !== absence.employeeId && e.status === 'active'
            );

            return (
              <div key={absence.id} className="p-4 space-y-3">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-brand-700 text-white font-bold text-xs flex items-center justify-center ring-2 ring-slate-100">
                      {employee?.avatar || 'AC'}
                    </div>
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-bold text-slate-900 text-sm">
                          {employee?.name}
                        </span>
                        <span
                          className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                            isSick
                              ? 'bg-rose-100 text-rose-800'
                              : 'bg-amber-100 text-amber-800'
                          }`}
                        >
                          {absence.type}
                        </span>
                        {absence.doctorCertificate && (
                          <span className="text-[10px] font-bold bg-emerald-50 text-emerald-700 px-1.5 py-0.2 rounded border border-emerald-200">
                            ✓ eAU liegt vor
                          </span>
                        )}
                      </div>
                      <div className="text-xs text-slate-500 mt-0.5">
                        {absence.reason || 'Keine Notiz'}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 text-xs">
                    {/* Date range */}
                    <div className="bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-200 font-mono font-bold text-slate-700 flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-slate-400" />
                      <span>{absence.startDate} bis {absence.endDate}</span>
                    </div>

                    {/* Global Substitute selector */}
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] font-semibold text-slate-500">Alle vertreten:</span>
                      <select
                        value={absence.substituteId || ''}
                        onChange={e => assignGlobalSubstitute(absence.id, e.target.value)}
                        className="p-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-bold text-slate-800"
                      >
                        <option value="">-- Keine Vertretung --</option>
                        {activeSubstitutes.map(e => (
                          <option key={e.id} value={e.id}>
                            {e.name} ({e.role})
                          </option>
                        ))}
                      </select>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        setExpandedAbsenceIds(prev => ({ ...prev, [absence.id]: !isExpanded }))
                      }
                      className="px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold inline-flex items-center gap-1"
                    >
                      <Users className="w-3.5 h-3.5 text-brand-600" />
                      <span>
                        Klienten ({coveredCount}/{affectedIds.length})
                      </span>
                      {isExpanded ? (
                        <ChevronUp className="w-3.5 h-3.5" />
                      ) : (
                        <ChevronDown className="w-3.5 h-3.5" />
                      )}
                    </button>

                    {/* Status / Approval actions */}
                    {absence.status === 'beantragt' ? (
                      <div className="flex items-center gap-1.5">
                        <span className="text-[11px] font-bold px-2 py-1 rounded-lg bg-amber-100 text-amber-900 border border-amber-300">
                          Beantragt
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateAbsence({ ...absence, status: 'genehmigt' })}
                          className="text-xs font-bold px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white transition"
                        >
                          Genehmigen
                        </button>
                        <button
                          type="button"
                          onClick={() => onUpdateAbsence({ ...absence, status: 'abgelehnt' })}
                          className="text-xs font-bold px-2.5 py-1 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 transition"
                        >
                          Ablehnen
                        </button>
                      </div>
                    ) : (
                      <span
                        className={`text-xs font-bold px-2.5 py-1 rounded-lg border ${
                          absence.status === 'abgelehnt'
                            ? 'bg-rose-50 text-rose-700 border-rose-200'
                            : 'bg-emerald-50 text-emerald-800 border-emerald-200'
                        }`}
                      >
                        {absence.status === 'abgelehnt' ? 'Abgelehnt' : 'Genehmigt'}
                      </span>
                    )}
                  </div>
                </div>

                {/* Per-Client Substitution Overview */}
                {isExpanded && (
                  <div className="bg-slate-50 border border-slate-200 rounded-2xl p-3.5 space-y-2">
                    <div className="flex items-center justify-between text-xs gap-2 flex-wrap">
                      <span className="font-bold text-slate-800">
                        Klienten-Übersicht von {employee?.name} – auswählen, wer vertreten werden soll:
                      </span>
                      <div className="flex items-center gap-2">
                        <span className="text-[11px] text-slate-500">
                          {empClients.length} zugeteilte Klienten
                        </span>
                        {onSyncToRoster && absence.status === 'genehmigt' && (
                          <button
                            type="button"
                            onClick={() => {
                              const count = onSyncToRoster(absence);
                              setSyncNotice(
                                count > 0
                                  ? `${count} Einsätze im Dienstplan auf Vertretung umgetragen & Abwesenheit eingetragen!`
                                  : 'Abwesenheit im Dienstplan aktualisiert!'
                              );
                              setTimeout(() => setSyncNotice(null), 4000);
                            }}
                            className="px-2.5 py-1 rounded-lg bg-brand-600 hover:bg-brand-700 text-white font-bold text-[11px] transition"
                          >
                            In Dienstplan übernehmen
                          </button>
                        )}
                      </div>
                    </div>
                    {syncNotice && (
                      <div className="text-[11px] font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-lg px-2.5 py-1.5">
                        ✓ {syncNotice}
                      </div>
                    )}

                    {empClients.length === 0 ? (
                      <div className="text-xs text-slate-500 py-2">
                        Diesem Mitarbeiter sind aktuell noch keine Klienten fest zugeteilt (unter „Klienten“ zuweisbar).
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                        {empClients.map(client => {
                          const isSelected = affectedIds.includes(client.id);
                          const currentSub =
                            absence.clientSubstitutions?.[client.id] || absence.substituteId || '';

                          return (
                            <div
                              key={client.id}
                              className={`p-2.5 rounded-xl border flex items-center justify-between gap-2 text-xs transition ${
                                isSelected
                                  ? 'bg-white border-brand-200 shadow-2xs'
                                  : 'bg-slate-100/70 border-slate-200 opacity-65'
                              }`}
                            >
                              <label className="flex items-start gap-2 cursor-pointer min-w-0 flex-1">
                                <input
                                  type="checkbox"
                                  checked={isSelected}
                                  onChange={() => toggleClientAffected(absence, client.id)}
                                  className="mt-0.5 rounded text-brand-600"
                                />
                                <div className="min-w-0">
                                  <div className="font-bold text-slate-900 truncate">
                                    {client.name}
                                  </div>
                                  <div className="text-[10px] text-slate-500 truncate">
                                    {client.visitDays.join(', ')} · {client.preferredTime}
                                  </div>
                                </div>
                              </label>

                              {isSelected ? (
                                <select
                                  value={currentSub}
                                  onChange={e =>
                                    setClientSubstitute(absence, client.id, e.target.value)
                                  }
                                  className={`p-1.5 rounded-lg border text-[11px] font-bold max-w-[190px] ${
                                    currentSub === '__skip__'
                                      ? 'bg-slate-100 border-slate-300 text-slate-600'
                                      : currentSub
                                        ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                                        : 'bg-amber-50 border-amber-300 text-amber-900'
                                  }`}
                                >
                                  <option value="">Vertretung wählen...</option>
                                  <option value="__skip__">🚫 Keine Vertretung (wird ausgelassen)</option>
                                  {activeSubstitutes.map(sub => (
                                    <option key={sub.id} value={sub.id}>
                                      {sub.name}
                                    </option>
                                  ))}
                                </select>
                              ) : (
                                <span className="text-[10px] font-semibold text-slate-400 shrink-0">
                                  Keine Vertretung
                                </span>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Modal: New Absence */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-xl w-full p-6 shadow-2xl border border-slate-200 space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h2 className="text-lg font-semibold text-slate-900">
                Abwesenheit & Klienten-Vertretung eintragen
              </h2>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 font-bold"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleCreateAbsence} className="space-y-3.5 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Mitarbeiter *</label>
                  <select
                    value={selectedEmpId}
                    onChange={e => handleSelectEmployeeInModal(e.target.value)}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-bold"
                  >
                    {employees.map(e => (
                      <option key={e.id} value={e.id}>
                        {e.name} ({e.role})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="font-bold text-slate-700 block mb-1">Art der Abwesenheit</label>
                  <select
                    value={absenceType}
                    onChange={e => setAbsenceType(e.target.value as any)}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-bold"
                  >
                    <option value="Urlaub">Erholungsurlaub</option>
                    <option value="Krankheit">Krankheit (AU)</option>
                    <option value="Fortbildung">Fortbildung / Qualifizierung</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Von Datum</label>
                  <input
                    type="date"
                    required
                    value={startDate}
                    onChange={e => setStartDate(e.target.value)}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-mono"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Bis Datum</label>
                  <input
                    type="date"
                    required
                    value={endDate}
                    onChange={e => setEndDate(e.target.value)}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-mono"
                  />
                </div>
              </div>

              {/* Client selection for this employee */}
              <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-2xl space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-800 flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5 text-brand-600" />
                    Klienten von {employees.find(e => e.id === selectedEmpId)?.name} ({modalEmpClients.length})
                  </span>
                  {modalEmpClients.length > 0 && (
                    <button
                      type="button"
                      onClick={() =>
                        setModalAffectedIds(
                          modalAffectedIds.length === modalEmpClients.length
                            ? []
                            : modalEmpClients.map(c => c.id)
                        )
                      }
                      className="text-[11px] font-bold text-brand-700 hover:underline"
                    >
                      {modalAffectedIds.length === modalEmpClients.length
                        ? 'Alle abwählen'
                        : 'Alle auswählen'}
                    </button>
                  )}
                </div>

                {modalEmpClients.length === 0 ? (
                  <div className="text-[11px] text-slate-500">
                    Diesem Mitarbeiter sind noch keine festen Klienten zugeteilt.
                  </div>
                ) : (
                  <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
                    {modalEmpClients.map(c => {
                      const checked = modalAffectedIds.includes(c.id);
                      return (
                        <div
                          key={c.id}
                          className="p-2 bg-white rounded-xl border border-slate-200 flex items-center justify-between gap-2"
                        >
                          <label className="flex items-center gap-2 cursor-pointer min-w-0 flex-1">
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() =>
                                setModalAffectedIds(prev =>
                                  checked ? prev.filter(id => id !== c.id) : [...prev, c.id]
                                )
                              }
                              className="rounded text-brand-600"
                            />
                            <div className="min-w-0">
                              <div className="font-bold text-slate-800 truncate">{c.name}</div>
                              <div className="text-[10px] text-slate-500">
                                {c.visitDays.join(', ')} · {c.preferredTime}
                              </div>
                            </div>
                          </label>
                          {checked && (
                            <select
                              value={modalSubstitutions[c.id] || ''}
                              onChange={e =>
                                setModalSubstitutions(prev => ({
                                  ...prev,
                                  [c.id]: e.target.value
                                }))
                              }
                              className="p-1.5 bg-slate-50 border border-slate-200 rounded-lg text-[11px] font-bold max-w-[150px]"
                            >
                              <option value="">Vertretung...</option>
                              {employees
                                .filter(e => e.id !== selectedEmpId && e.status === 'active')
                                .map(sub => (
                                  <option key={sub.id} value={sub.id}>
                                    {sub.name}
                                  </option>
                                ))}
                            </select>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              {absenceType === 'Krankheit' && (
                <label className="flex items-center gap-2 p-2 bg-slate-50 border border-slate-200 rounded-xl cursor-pointer">
                  <input
                    type="checkbox"
                    checked={hasDoctorCert}
                    onChange={e => setHasDoctorCert(e.target.checked)}
                    className="rounded text-brand-600"
                  />
                  <span className="font-bold text-slate-700">
                    Ärztliche Arbeitsunfähigkeitsbescheinigung (eAU) liegt vor
                  </span>
                </label>
              )}

              <div>
                <label className="font-bold text-slate-700 block mb-1">Bemerkung</label>
                <input
                  type="text"
                  value={reason}
                  onChange={e => setReason(e.target.value)}
                  placeholder="z.B. Erholungsurlaub / Grippaler Infekt"
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-xl font-bold"
                >
                  Abbrechen
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl font-bold shadow-md"
                >
                  Speichern
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
