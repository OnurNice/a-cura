import React, { useState } from 'react';
import {
  Car,
  Phone,
  CheckCircle2,
  AlertTriangle,
  Search,
  UserPlus,
  Pencil,
  Bus,
  Bike,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  FileCheck,
  MapPin
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { Client, Employee, EmployeeDocuments, Role } from '../types';
import { calculateEmployeeAssignedHours } from '../services/routeOptimizer';

interface EmployeesViewProps {
  employees: Employee[];
  clients?: Client[];
  onAddEmployee: (emp: Employee) => void;
  onUpdateEmployee: (emp: Employee) => void;
}

const DEFAULT_DOCS: EmployeeDocuments = {
  personalfragebogen: false,
  arbeitsvertrag: false,
  fuehrungszeugnis: false,
  basisqualifikation: false,
  ersteHilfe: false,
  bgwUnterweisung: false,
  fuehrerschein: false
};

const DOC_ITEMS: { key: keyof EmployeeDocuments; label: string }[] = [
  { key: 'personalfragebogen', label: 'Personalfragebogen' },
  { key: 'arbeitsvertrag', label: 'Arbeitsvertrag' },
  { key: 'fuehrungszeugnis', label: 'Führungszeugnis' },
  { key: 'basisqualifikation', label: '§ 45a/b Zertifikat' },
  { key: 'ersteHilfe', label: 'Erste Hilfe' },
  { key: 'bgwUnterweisung', label: 'BGW-Unterweisung' },
  { key: 'fuehrerschein', label: 'Führerschein' }
];

type MobilityChoice = 'eigenes_pkw' | 'dienstwagen' | 'oepnv' | 'fahrrad';
type DayKey = 'Mo' | 'Di' | 'Mi' | 'Do' | 'Fr' | 'Sa' | 'So';
const DAYS_OF_WEEK: DayKey[] = ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'];

export const EmployeesView: React.FC<EmployeesViewProps> = ({
  employees,
  clients = [],
  onAddEmployee,
  onUpdateEmployee
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isWizardOpen, setIsWizardOpen] = useState(false);
  const [editingEmployeeId, setEditingEmployeeId] = useState<string | null>(null);
  const [step, setStep] = useState<1 | 2 | 3>(1);

  // Wizard states
  const [name, setName] = useState('');
  const [role, setRole] = useState<Role>('Betreuungskraft');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [hasLicense, setHasLicense] = useState(false);
  const [mobility, setMobility] = useState<MobilityChoice>('oepnv');
  const [contractHours, setContractHours] = useState(20);
  const [availableDays, setAvailableDays] = useState<DayKey[]>(['Mo', 'Di', 'Mi', 'Do', 'Fr']);
  const [earliestStartTime, setEarliestStartTime] = useState('07:00');
  const [latestEndTime, setLatestEndTime] = useState('16:00');
  const [hourlyWage, setHourlyWage] = useState('14.50');
  const [vacationDays, setVacationDays] = useState<number>(24);
  const [remainingVacationDays, setRemainingVacationDays] = useState<number>(24);
  const [entryDate, setEntryDate] = useState<string>('');
  const [exitDate, setExitDate] = useState<string>('');
  const [allergiesNotes, setAllergiesNotes] = useState<string>('');
  const [employmentType, setEmploymentType] = useState<'Minijob' | 'Teilzeit' | 'Vollzeit'>('Teilzeit');
  const [taxClass, setTaxClass] = useState<'I' | 'II' | 'III' | 'IV' | 'V' | 'VI'>('I');
  const [healthInsurance, setHealthInsurance] = useState<string>('AOK Hessen');
  const [iban, setIban] = useState<string>('');
  const [wizardDocs, setWizardDocs] = useState<EmployeeDocuments>({ ...DEFAULT_DOCS });

  const filteredEmployees = employees.filter(
    e =>
      e.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      e.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
      e.assignedVehicle.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (e.address || '').toLowerCase().includes(searchTerm.toLowerCase())
  );

  const openNewWizard = () => {
    setEditingEmployeeId(null);
    setName('');
    setRole('Betreuungskraft');
    setPhone('');
    setEmail('');
    setAddress('');
    setHasLicense(false);
    setMobility('oepnv');
    setContractHours(20);
    setAvailableDays(['Mo', 'Di', 'Mi', 'Do', 'Fr']);
    setEarliestStartTime('07:00');
    setLatestEndTime('16:00');
    setHourlyWage('14.50');
    setVacationDays(24);
    setRemainingVacationDays(24);
    setEntryDate(new Date().toISOString().split('T')[0]);
    setExitDate('');
    setAllergiesNotes('');
    setEmploymentType('Teilzeit');
    setTaxClass('I');
    setHealthInsurance('AOK Hessen');
    setIban('');
    setWizardDocs({ ...DEFAULT_DOCS });
    setStep(1);
    setIsWizardOpen(true);
  };

  const openEditWizard = (emp: Employee) => {
    setEditingEmployeeId(emp.id);
    setName(emp.name);
    setRole(emp.role);
    setPhone(emp.phone);
    setEmail(emp.email);
    setAddress(emp.address);
    setHasLicense(emp.hasDriverLicense);
    if (emp.assignedVehicle.toLowerCase().includes('eigen')) setMobility('eigenes_pkw');
    else if (emp.assignedVehicle.toLowerCase().includes('dienst') || emp.hasDriverLicense) setMobility('dienstwagen');
    else if (emp.assignedVehicle.toLowerCase().includes('fahrrad')) setMobility('fahrrad');
    else setMobility('oepnv');
    setContractHours(emp.contractHours);
    setAvailableDays(emp.availableDays || ['Mo', 'Di', 'Mi', 'Do', 'Fr']);
    setEarliestStartTime(emp.earliestStartTime || '07:00');
    setLatestEndTime(emp.latestEndTime || '16:00');
    setHourlyWage(emp.hourlyWage.toString());
    setVacationDays(emp.vacationDaysPerYear ?? 24);
    setRemainingVacationDays(emp.remainingVacationDays ?? emp.vacationDaysPerYear ?? 24);
    setEntryDate(emp.entryDate || '');
    setExitDate(emp.exitDate || '');
    setAllergiesNotes(emp.allergiesNotes || '');
    setEmploymentType(
      emp.employmentType || (emp.contractHours <= 10 ? 'Minijob' : emp.contractHours >= 38 ? 'Vollzeit' : 'Teilzeit')
    );
    setTaxClass(emp.taxClass || 'I');
    setHealthInsurance(emp.healthInsurance || 'AOK Hessen');
    setIban(emp.iban || '');
    setWizardDocs(emp.documents || { ...DEFAULT_DOCS });
    setStep(1);
    setIsWizardOpen(true);
  };

  const mobilityToLabel = (m: MobilityChoice, lic: boolean): string => {
    if (m === 'eigenes_pkw') return 'Eigenes Auto (PKW)';
    if (m === 'dienstwagen') return lic ? 'A-Cura Dienstwagen' : 'PKW / Mitfahrer';
    if (m === 'fahrrad') return 'Fahrrad / Zu Fuß';
    return 'Bus & Bahn (ÖPNV)';
  };

  const handleSaveWizard = async () => {
    if (!name.trim()) return;
    const initials = name
      .split(' ')
      .filter(Boolean)
      .map(p => p[0])
      .join('')
      .slice(0, 2)
      .toUpperCase();

    const finalDocs: EmployeeDocuments = {
      ...wizardDocs,
      fuehrerschein: hasLicense || wizardDocs.fuehrerschein
    };

    const quals = ['§ 45b SGB XI'];
    if (finalDocs.basisqualifikation) quals.push('Basisqualifikation § 45a');
    if (finalDocs.ersteHilfe) quals.push('Erste Hilfe');
    if (hasLicense) quals.push('Führerschein Kl. B');

    const existing = editingEmployeeId ? employees.find(e => e.id === editingEmployeeId) : undefined;
    let lat = existing?.lat;
    let lng = existing?.lng;

    if (address.trim() && (address.trim() !== existing?.address || lat == null || lng == null)) {
      try {
        const q = encodeURIComponent(`${address.trim()}, Germany`);
        const res = await fetch(`https://nominatim.openstreetmap.org/search?format=json&limit=1&q=${q}`);
        if (res.ok) {
          const data = await res.json();
          if (Array.isArray(data) && data.length > 0) {
            lat = parseFloat(data[0].lat);
            lng = parseFloat(data[0].lon);
          }
        }
      } catch {
        // Keep existing or undefined coordinates
      }
    } else if (!address.trim()) {
      lat = undefined;
      lng = undefined;
    }

    if (existing) {
      onUpdateEmployee({
        ...existing,
        name: name.trim(),
        role,
        phone,
        email,
        address: address.trim(),
        lat,
        lng,
        hasDriverLicense: hasLicense,
        assignedVehicle: mobilityToLabel(mobility, hasLicense),
        contractHours,
        availableDays,
        earliestStartTime,
        latestEndTime,
        hourlyWage: Number(hourlyWage) || 14.5,
        vacationDaysPerYear: vacationDays,
        remainingVacationDays,
        entryDate: entryDate || undefined,
        exitDate: exitDate || undefined,
        allergiesNotes: allergiesNotes.trim() || undefined,
        employmentType,
        taxClass,
        healthInsurance: healthInsurance.trim() || undefined,
        iban: iban.trim() || undefined,
        qualifications: quals,
        documents: finalDocs
      });
    } else {
      const newEmp: Employee = {
        id: `emp-${Date.now()}`,
        name: name.trim(),
        role,
        qualifications: quals,
        hasDriverLicense: hasLicense,
        assignedVehicle: mobilityToLabel(mobility, hasLicense),
        phone,
        email,
        address: address.trim(),
        lat,
        lng,
        contractHours,
        availableDays,
        earliestStartTime,
        latestEndTime,
        hourlyWage: Number(hourlyWage) || 14.5,
        vacationDaysPerYear: vacationDays,
        remainingVacationDays: vacationDays,
        entryDate: entryDate || undefined,
        exitDate: exitDate || undefined,
        allergiesNotes: allergiesNotes.trim() || undefined,
        employmentType,
        taxClass,
        healthInsurance: healthInsurance.trim() || undefined,
        iban: iban.trim() || undefined,
        overtimeHours: 0,
        status: 'active',
        avatar: initials || 'MA',
        documents: finalDocs
      };
      onAddEmployee(newEmp);
      confetti({ particleCount: 70, spread: 60, origin: { y: 0.7 } });
    }

    setIsWizardOpen(false);
  };

  const wizardDocsDone = DOC_ITEMS.filter(d => wizardDocs[d.key]).length;
  const wizardScore = Math.round(((step / 3) * 0.4 + (wizardDocsDone / DOC_ITEMS.length) * 0.6) * 100);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-black text-slate-900 tracking-tight">
              Team & Personalakten
            </h1>
            <span className="bg-brand-100 text-brand-800 text-xs font-bold px-2.5 py-0.5 rounded-full">
              {employees.length} Mitarbeiter
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Mobilität (Auto / ÖPNV), Führerscheine, Arbeitszeit & Pflichtunterlagen direkt bearbeiten.
          </p>
        </div>

        <button
          onClick={openNewWizard}
          className="px-4 py-2.5 bg-brand-700 hover:bg-brand-800 text-white font-bold text-xs rounded-xl shadow-sm transition flex items-center gap-2"
        >
          <UserPlus className="w-4 h-4" />
          <span>Neuen Mitarbeiter einrichten</span>
        </button>
      </div>

      {/* Search Bar */}
      <div className="bg-white p-3 rounded-2xl border border-slate-200 shadow-xs flex items-center justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            placeholder="Mitarbeiter, Führerschein, ÖPNV suchen..."
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-800 outline-none focus:ring-2 focus:ring-brand-500"
          />
        </div>
        <div className="text-xs font-semibold text-slate-500 hidden sm:block">
          {employees.filter(e => e.hasDriverLicense).length} mit Führerschein ·{' '}
          {employees.filter(e => !e.hasDriverLicense).length} ÖPNV / Offen
        </div>
      </div>

      {/* Employees Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredEmployees.map(emp => {
          const docs = emp.documents || DEFAULT_DOCS;
          const doneCount = DOC_ITEMS.filter(d => docs[d.key]).length;

          const toggleDoc = (key: keyof EmployeeDocuments) => {
            onUpdateEmployee({
              ...emp,
              hasDriverLicense: key === 'fuehrerschein' ? !docs[key] : emp.hasDriverLicense,
              documents: { ...docs, [key]: !docs[key] }
            });
          };

          return (
            <div
              key={emp.id}
              className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs hover:border-brand-300 transition space-y-4"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-full bg-brand-700 text-white font-bold text-sm flex items-center justify-center ring-2 ring-brand-500/20">
                    {emp.avatar}
                  </div>
                  <div>
                    <h3 className="font-extrabold text-slate-900 text-sm leading-tight">
                      {emp.name}
                    </h3>
                    <div className="text-xs text-brand-700 font-bold mt-0.5">{emp.role}</div>
                  </div>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => openEditWizard(emp)}
                    title="Daten & Mobilität bearbeiten"
                    className="p-1.5 text-slate-400 hover:text-brand-700 hover:bg-brand-50 rounded-lg transition"
                  >
                    <Pencil className="w-3.5 h-3.5" />
                  </button>
                  <span
                    className={`text-[10px] font-black px-2 py-0.5 rounded-full ${
                      emp.status === 'active'
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                        : emp.status === 'sick'
                        ? 'bg-rose-50 text-rose-700 border border-rose-200'
                        : 'bg-amber-50 text-amber-700 border border-amber-200'
                    }`}
                  >
                    {emp.status === 'active' ? 'Aktiv' : emp.status === 'sick' ? 'Krank' : 'Urlaub'}
                  </span>
                </div>
              </div>

              {/* Mobility Badge */}
              <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-100 flex items-center justify-between text-xs">
                <div className="flex items-center gap-1.5 text-slate-700 font-semibold">
                  {emp.hasDriverLicense ? (
                    <Car className="w-3.5 h-3.5 text-brand-600" />
                  ) : (
                    <Bus className="w-3.5 h-3.5 text-slate-500" />
                  )}
                  <span>{emp.assignedVehicle}</span>
                </div>
                <span
                  className={`text-[10px] font-bold px-2 py-0.5 rounded border ${
                    emp.hasDriverLicense
                      ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                      : 'bg-white text-slate-600 border-slate-200'
                  }`}
                >
                  {emp.hasDriverLicense ? 'Führerschein' : 'ÖPNV / Offen'}
                </span>
              </div>

              {/* Contract overview */}
              {(() => {
                const assignedHours = calculateEmployeeAssignedHours(emp.id, clients);
                const isOver = emp.contractHours > 0 && assignedHours > emp.contractHours;
                return (
                  <div className="pt-2 border-t border-slate-100 grid grid-cols-3 gap-2 text-center text-xs">
                    <div>
                      <div className="text-[10px] text-slate-400 font-semibold">Wochenstd.</div>
                      <div className="font-bold text-slate-800">{emp.contractHours}h</div>
                      <div
                        className={`text-[10px] font-semibold ${
                          isOver ? 'text-rose-600' : assignedHours > 0 ? 'text-brand-600' : 'text-slate-400'
                        }`}
                      >
                        {assignedHours}h gebucht
                      </div>
                    </div>
                    <div>
                      <div className="text-[10px] text-slate-400 font-semibold">Stundenlohn</div>
                      <div className="font-bold text-slate-800">{emp.hourlyWage.toFixed(2)} €</div>
                    </div>
                    <div>
                      <div className="text-[10px] text-slate-400 font-semibold">Urlaub Rest</div>
                      <div className="font-bold text-slate-800">{emp.remainingVacationDays} T.</div>
                    </div>
                  </div>
                );
              })()}

              {/* Availability summary */}
              {(emp.availableDays?.length || emp.earliestStartTime || emp.latestEndTime) && (
                <div className="px-2.5 py-1.5 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-between text-[10px]">
                  <span className="font-bold text-slate-600">
                    {emp.availableDays?.join(', ') || 'Mo–Fr'}
                  </span>
                  <span className="font-mono font-semibold text-slate-500">
                    {emp.earliestStartTime || '07:00'} – {emp.latestEndTime || '16:00'}
                  </span>
                </div>
              )}

              {/* Entry & Exit Date */}
              {(emp.entryDate || emp.exitDate) && (
                <div className="px-2.5 py-1.5 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-between text-[10px]">
                  <span className="text-slate-600 font-semibold">
                    {emp.entryDate
                      ? `Eintritt: ${new Date(emp.entryDate + 'T12:00:00').toLocaleDateString('de-DE')}`
                      : 'Eintritt: —'}
                  </span>
                  {emp.exitDate && (
                    <span className="text-rose-700 font-bold">
                      Austritt: {new Date(emp.exitDate + 'T12:00:00').toLocaleDateString('de-DE')}
                    </span>
                  )}
                </div>
              )}

              {/* Allergies */}
              {emp.allergiesNotes && (
                <div className="px-2.5 py-1.5 rounded-xl bg-amber-50 border border-amber-200 text-[10px] font-bold text-amber-900 flex items-center gap-1.5">
                  <AlertTriangle className="w-3 h-3 text-amber-600 shrink-0" />
                  <span className="truncate">Allergie: {emp.allergiesNotes}</span>
                </div>
              )}

              {/* Personalakte Checkliste */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  <span>Personalakte</span>
                  <span className={doneCount === DOC_ITEMS.length ? 'text-emerald-600' : 'text-amber-600'}>
                    {doneCount}/{DOC_ITEMS.length}
                  </span>
                </div>
                <div className="flex flex-wrap gap-1">
                  {DOC_ITEMS.map(item => {
                    const ok = docs[item.key];
                    return (
                      <button
                        key={item.key}
                        type="button"
                        onClick={() => toggleDoc(item.key)}
                        className={`text-[10px] font-medium px-2 py-0.5 rounded-md border flex items-center gap-1 transition ${
                          ok
                            ? 'bg-emerald-50 text-emerald-800 border-emerald-200 hover:bg-emerald-100'
                            : 'bg-amber-50/70 text-amber-800 border-amber-200 hover:bg-amber-100'
                        }`}
                      >
                        {ok ? (
                          <CheckCircle2 className="w-2.5 h-2.5 text-emerald-600" />
                        ) : (
                          <AlertTriangle className="w-2.5 h-2.5 text-amber-500" />
                        )}
                        {item.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Address & Contact footer */}
              <div className="pt-2 border-t border-slate-100 space-y-1.5 text-[11px] text-slate-500">
                <div className="flex items-center justify-between gap-2">
                  <span className="flex items-center gap-1 truncate">
                    <MapPin className={`w-3 h-3 shrink-0 ${emp.address ? 'text-brand-600' : 'text-amber-500'}`} />
                    {emp.address ? (
                      <span className="truncate text-slate-700 font-medium">{emp.address}</span>
                    ) : (
                      <button
                        type="button"
                        onClick={() => openEditWizard(emp)}
                        className="text-amber-700 font-semibold hover:underline"
                      >
                        Adresse eintragen →
                      </button>
                    )}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1">
                    <Phone className="w-3 h-3 text-slate-400" />
                    <span>{emp.phone || '—'}</span>
                  </span>
                  <span className="truncate max-w-[140px] text-slate-400">{emp.email || '—'}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Gamification 3-Step Employee Wizard Modal */}
      {isWizardOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full shadow-2xl border border-slate-200 overflow-hidden">
            {/* Wizard Top Header + Progress Bar */}
            <div className="bg-gradient-to-r from-blue-900 to-blue-700 p-5 text-white">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-blue-200" />
                  <h2 className="text-base font-bold">
                    {editingEmployeeId ? `${name} bearbeiten` : 'Neuen Mitarbeiter einrichten'}
                  </h2>
                </div>
                <button
                  onClick={() => setIsWizardOpen(false)}
                  className="text-blue-200 hover:text-white font-bold text-sm"
                >
                  ✕
                </button>
              </div>
              <div className="mt-3 flex items-center gap-2 text-[11px] text-blue-100">
                <span>Schritt {step} von 3</span>
                <div className="flex-1 h-2 bg-white/20 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-emerald-400 rounded-full transition-all duration-300"
                    style={{ width: `${(step / 3) * 100}%` }}
                  />
                </div>
                <span className="font-mono font-bold">{wizardScore}% Score</span>
              </div>
            </div>

            <div className="p-6 space-y-5 text-xs">
              {step === 1 && (
                <div className="space-y-4">
                  <div className="font-bold text-sm text-slate-900">1. Wer verstärkt das A-Cura Team?</div>
                  <div>
                    <label className="font-bold text-slate-700 block mb-1">Vor- & Nachname *</label>
                    <input
                      type="text"
                      value={name}
                      onChange={e => setName(e.target.value)}
                      placeholder="z.B. Ayse Yilmaz"
                      className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-brand-600"
                      autoFocus
                    />
                  </div>
                  <div>
                    <label className="font-bold text-slate-700 block mb-1.5">Rolle im Team</label>
                    <div className="grid grid-cols-2 gap-2">
                      {(['Betreuungskraft', 'Pflegehelfer', 'Fachkraft', 'PDL'] as Role[]).map(r => (
                        <button
                          key={r}
                          type="button"
                          onClick={() => setRole(r)}
                          className={`p-2.5 rounded-xl border text-left font-bold transition ${
                            role === r
                              ? 'bg-brand-50 border-brand-600 text-brand-800'
                              : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                          }`}
                        >
                          {r}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="font-bold text-slate-700 block mb-1">Handynummer</label>
                      <input
                        type="text"
                        value={phone}
                        onChange={e => setPhone(e.target.value)}
                        placeholder="0176 / ..."
                        className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                      />
                    </div>
                    <div>
                      <label className="font-bold text-slate-700 block mb-1">E-Mail</label>
                      <input
                        type="email"
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                        placeholder="name@beispiel.de"
                        className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="font-bold text-slate-700 block mb-1">
                      Wohnadresse (Startpunkt für beste Route)
                    </label>
                    <input
                      type="text"
                      value={address}
                      onChange={e => setAddress(e.target.value)}
                      placeholder="z.B. Frankfurter Str. 42, 35578 Wetzlar"
                      className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-brand-600"
                    />
                  </div>
                  <div>
                    <label className="font-bold text-slate-700 block mb-1">
                      Allergien / Unverträglichkeiten (optional)
                    </label>
                    <input
                      type="text"
                      value={allergiesNotes}
                      onChange={e => setAllergiesNotes(e.target.value)}
                      placeholder="z.B. Katzenhaare, Hundehaare, Latex, Duftstoffe (leer = keine)"
                      className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-brand-600"
                    />
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-4">
                  <div className="font-bold text-sm text-slate-900">
                    2. Mobilität: Wie fährt {name.split(' ')[0] || 'die Person'} zu den Kunden?
                  </div>

                  {/* Driver License Toggle */}
                  <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                    <div>
                      <div className="font-bold text-slate-900">Führerschein Klasse B vorhanden?</div>
                      <div className="text-[11px] text-slate-500">Wichtig für Überland-Touren (Lahnau, Hüttenberg, Aßlar)</div>
                    </div>
                    <div className="flex gap-1.5">
                      <button
                        type="button"
                        onClick={() => setHasLicense(true)}
                        className={`px-3 py-1.5 rounded-lg font-bold transition ${
                          hasLicense ? 'bg-emerald-600 text-white' : 'bg-white border border-slate-200 text-slate-600'
                        }`}
                      >
                        Ja
                      </button>
                      <button
                        type="button"
                        onClick={() => setHasLicense(false)}
                        className={`px-3 py-1.5 rounded-lg font-bold transition ${
                          !hasLicense ? 'bg-slate-800 text-white' : 'bg-white border border-slate-200 text-slate-600'
                        }`}
                      >
                        Nein
                      </button>
                    </div>
                  </div>

                  {/* 4 Visual Mobility Cards */}
                  <div className="grid grid-cols-2 gap-2.5">
                    {[
                      { id: 'eigenes_pkw' as MobilityChoice, icon: Car, title: 'Eigenes Auto', sub: 'Fährt eigenen PKW' },
                      { id: 'dienstwagen' as MobilityChoice, icon: Car, title: 'Dienstwagen', sub: 'Fährt A-Cura Auto' },
                      { id: 'oepnv' as MobilityChoice, icon: Bus, title: 'Bus & Bahn', sub: 'ÖPNV / Monatsticket' },
                      { id: 'fahrrad' as MobilityChoice, icon: Bike, title: 'Rad / Zu Fuß', sub: 'Wetzlar Innenstadt' }
                    ].map(opt => {
                      const Icon = opt.icon;
                      const active = mobility === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => {
                            setMobility(opt.id);
                            if (opt.id === 'eigenes_pkw' || opt.id === 'dienstwagen') setHasLicense(true);
                          }}
                          className={`p-3 rounded-2xl border text-left transition flex items-start gap-2.5 ${
                            active
                              ? 'bg-brand-50 border-brand-600 ring-1 ring-brand-600'
                              : 'bg-white border-slate-200 hover:bg-slate-50'
                          }`}
                        >
                          <div className={`p-2 rounded-xl ${active ? 'bg-brand-600 text-white' : 'bg-slate-100 text-slate-600'}`}>
                            <Icon className="w-4 h-4" />
                          </div>
                          <div>
                            <div className="font-bold text-slate-900">{opt.title}</div>
                            <div className="text-[10px] text-slate-500">{opt.sub}</div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-4">
                  <div className="font-bold text-sm text-slate-900">
                    3. Arbeitszeit & Personalakte ({wizardDocsDone}/{DOC_ITEMS.length} komplett)
                  </div>

                  <div>
                    <label className="font-bold text-slate-700 block mb-1.5">Vertragsmodell</label>
                    <div className="grid grid-cols-4 gap-2">
                      {[
                        { label: 'Minijob', h: 10 },
                        { label: 'Teilzeit 20h', h: 20 },
                        { label: 'Teilzeit 30h', h: 30 },
                        { label: 'Vollzeit', h: 40 }
                      ].map(m => (
                        <button
                          key={m.h}
                          type="button"
                          onClick={() => setContractHours(m.h)}
                          className={`py-2 px-1 rounded-xl border font-bold text-[11px] transition ${
                            contractHours === m.h
                              ? 'bg-brand-700 text-white border-brand-700'
                              : 'bg-slate-50 text-slate-700 border-slate-200'
                          }`}
                        >
                          {m.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className={`grid gap-3 ${editingEmployeeId ? 'grid-cols-3' : 'grid-cols-2'}`}>
                    <div>
                      <label className="font-bold text-slate-700 block mb-1">Stundenlohn (€)</label>
                      <input
                        type="number"
                        step="0.5"
                        value={hourlyWage}
                        onChange={e => setHourlyWage(e.target.value)}
                        className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-mono font-bold"
                      />
                    </div>
                    <div>
                      <label className="font-bold text-slate-700 block mb-1">Urlaubstage / Jahr</label>
                      <input
                        type="number"
                        min={0}
                        max={40}
                        value={vacationDays}
                        onChange={e => {
                          const val = Math.max(0, Number(e.target.value) || 0);
                          setVacationDays(val);
                          if (!editingEmployeeId) setRemainingVacationDays(val);
                        }}
                        className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-mono font-bold"
                      />
                    </div>
                    {editingEmployeeId && (
                      <div>
                        <label className="font-bold text-slate-700 block mb-1">Resturlaub (Tage)</label>
                        <input
                          type="number"
                          min={0}
                          max={40}
                          value={remainingVacationDays}
                          onChange={e => setRemainingVacationDays(Math.max(0, Number(e.target.value) || 0))}
                          className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-mono font-bold"
                        />
                      </div>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="font-bold text-slate-700 block mb-1">Eintrittsdatum</label>
                      <input
                        type="date"
                        value={entryDate}
                        onChange={e => setEntryDate(e.target.value)}
                        className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-mono"
                      />
                    </div>
                    <div>
                      <label className="font-bold text-slate-700 block mb-1">Austrittsdatum (optional)</label>
                      <input
                        type="date"
                        value={exitDate}
                        onChange={e => setExitDate(e.target.value)}
                        className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-mono"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-2.5">
                    <div>
                      <label className="font-bold text-slate-700 block mb-1">Beschäftigungsart</label>
                      <select
                        value={employmentType}
                        onChange={e => setEmploymentType(e.target.value as 'Minijob' | 'Teilzeit' | 'Vollzeit')}
                        className="w-full p-2 bg-slate-50 border border-slate-200 rounded-xl font-semibold"
                      >
                        <option value="Minijob">Minijob</option>
                        <option value="Teilzeit">Teilzeit</option>
                        <option value="Vollzeit">Vollzeit</option>
                      </select>
                    </div>
                    <div>
                      <label className="font-bold text-slate-700 block mb-1">Steuerklasse</label>
                      <select
                        value={taxClass}
                        onChange={e => setTaxClass(e.target.value as any)}
                        className="w-full p-2 bg-slate-50 border border-slate-200 rounded-xl font-semibold"
                      >
                        {(['I', 'II', 'III', 'IV', 'V', 'VI'] as const).map(c => (
                          <option key={c} value={c}>
                            Kl. {c}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="font-bold text-slate-700 block mb-1">Krankenkasse</label>
                      <input
                        type="text"
                        value={healthInsurance}
                        onChange={e => setHealthInsurance(e.target.value)}
                        placeholder="AOK Hessen"
                        className="w-full p-2 bg-slate-50 border border-slate-200 rounded-xl"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="font-bold text-slate-700 block mb-1">IBAN (für Lohnüberweisung)</label>
                    <input
                      type="text"
                      value={iban}
                      onChange={e => setIban(e.target.value)}
                      placeholder="DE89 3704 0044 ..."
                      className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-mono"
                    />
                  </div>

                  <div>
                    <label className="font-bold text-slate-700 block mb-1.5">
                      Verfügbare Arbeitstage
                    </label>
                    <div className="flex flex-wrap gap-1.5">
                      {DAYS_OF_WEEK.map(d => {
                        const active = availableDays.includes(d);
                        return (
                          <button
                            key={d}
                            type="button"
                            onClick={() =>
                              setAvailableDays(prev =>
                                active ? prev.filter(x => x !== d) : [...prev, d]
                              )
                            }
                            className={`px-3 py-1.5 rounded-xl font-bold border transition ${
                              active
                                ? 'bg-brand-700 text-white border-brand-700'
                                : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                            }`}
                          >
                            {d}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="font-bold text-slate-700 block mb-1">
                        Früheste Arbeitszeit
                      </label>
                      <input
                        type="time"
                        value={earliestStartTime}
                        onChange={e => setEarliestStartTime(e.target.value)}
                        className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-mono font-bold"
                      />
                    </div>
                    <div>
                      <label className="font-bold text-slate-700 block mb-1">
                        Späteste Arbeitszeit
                      </label>
                      <input
                        type="time"
                        value={latestEndTime}
                        onChange={e => setLatestEndTime(e.target.value)}
                        className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-mono font-bold"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="font-bold text-slate-700 mb-1.5 flex items-center gap-1.5">
                      <FileCheck className="w-4 h-4 text-brand-600" />
                      Welche Unterlagen liegen schon vor?
                    </label>
                    <div className="flex flex-wrap gap-1.5">
                      {DOC_ITEMS.map(d => {
                        const active = wizardDocs[d.key];
                        return (
                          <button
                            key={d.key}
                            type="button"
                            onClick={() => setWizardDocs(prev => ({ ...prev, [d.key]: !prev[d.key] }))}
                            className={`px-2.5 py-1.5 rounded-lg border text-[11px] font-semibold flex items-center gap-1.5 transition ${
                              active
                                ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                                : 'bg-white text-slate-500 border-slate-200'
                            }`}
                          >
                            <CheckCircle2 className={`w-3.5 h-3.5 ${active ? 'text-emerald-600' : 'text-slate-300'}`} />
                            {d.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {/* Navigation Buttons */}
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                {step > 1 ? (
                  <button
                    type="button"
                    onClick={() => setStep((step - 1) as 1 | 2)}
                    className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl flex items-center gap-1.5"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    Zurück
                  </button>
                ) : (
                  <div />
                )}

                {step < 3 ? (
                  <button
                    type="button"
                    disabled={step === 1 && !name.trim()}
                    onClick={() => setStep((step + 1) as 2 | 3)}
                    className="px-5 py-2.5 bg-brand-700 hover:bg-brand-800 disabled:opacity-40 text-white font-bold rounded-xl flex items-center gap-1.5"
                  >
                    Weiter
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleSaveWizard}
                    className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl flex items-center gap-1.5 shadow-sm"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    {editingEmployeeId ? 'Änderungen speichern' : 'Mitarbeiter anlegen!'}
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
