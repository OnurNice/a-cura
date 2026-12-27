import React, { useRef, useState } from 'react';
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
  FileCheck,
  Users,
  Route,
  PenLine,
  Upload,
  Camera,
  RotateCcw,
  Trash2,
  Printer,
  Mail,
  FileText,
  X
} from 'lucide-react';
import confetti from 'canvas-confetti';
import {
  AppSettings,
  Client,
  Employee,
  EmployeeDocuments,
  Role,
  StoredDocumentFile
} from '../types';
import { escapeHtml, openPrintableDocument, readAndCompressFile } from '../lib/imageUtils';

interface EmployeesViewProps {
  employees: Employee[];
  clients?: Client[];
  settings?: AppSettings;
  onAddEmployee: (emp: Employee) => void;
  onUpdateEmployee: (emp: Employee) => void;
  onDeleteEmployee?: (empId: string) => void;
  onCreateTourForEmployee?: (emp: Employee, selectedClientIds: string[]) => void;
}

const DEFAULT_DOCS: EmployeeDocuments = {
  personalfragebogen: false,
  arbeitsvertrag: false,
  krankenversicherungskarte: false,
  sozialversicherungsausweis: false,
  steuerIdMeldung: false,
  fuehrungszeugnis: false,
  basisqualifikation: false,
  ersteHilfe: false,
  bgwUnterweisung: false,
  fuehrerschein: false
};

const DOC_ITEMS: { key: keyof EmployeeDocuments; label: string }[] = [
  { key: 'personalfragebogen', label: 'Personalfragebogen' },
  { key: 'arbeitsvertrag', label: 'Arbeitsvertrag' },
  { key: 'krankenversicherungskarte', label: 'Krankenkassenkarte' },
  { key: 'sozialversicherungsausweis', label: 'SV-Ausweis / Nr.' },
  { key: 'steuerIdMeldung', label: 'Steuer-ID Finanzamt' },
  { key: 'fuehrungszeugnis', label: 'Erw. Führungszeugnis' },
  { key: 'basisqualifikation', label: '§ 45a/b Zertifikat' },
  { key: 'ersteHilfe', label: 'Erste Hilfe' },
  { key: 'bgwUnterweisung', label: 'BGW-Unterweisung' },
  { key: 'fuehrerschein', label: 'Führerschein' }
];

const EMP_SIGN_DOCS = [
  'Arbeitsvertrag',
  'Personalfragebogen',
  'Datenschutz & Schweigepflicht',
  'BGW-Unterweisung'
];

type MobilityChoice = 'eigenes_pkw' | 'dienstwagen' | 'oepnv' | 'fahrrad';

export const EmployeesView: React.FC<EmployeesViewProps> = ({
  employees,
  clients = [],
  settings,
  onAddEmployee,
  onUpdateEmployee,
  onDeleteEmployee,
  onCreateTourForEmployee
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isWizardOpen, setIsWizardOpen] = useState(false);
  const [editingEmployeeId, setEditingEmployeeId] = useState<string | null>(null);
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);

  // Step 1: Personalien & Adresse
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [role, setRole] = useState<Role>('Betreuungskraft');
  const [streetAddress, setStreetAddress] = useState('');
  const [zipCity, setZipCity] = useState('35578 Wetzlar');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');

  // Step 2: Mobilität & KFZ
  const [hasLicense, setHasLicense] = useState(false);
  const [mobility, setMobility] = useState<MobilityChoice>('oepnv');

  // Step 3: Arbeitszeiten, Vertrag, Personalfragebogen & Akte
  const [contractHours, setContractHours] = useState(20);
  const [hourlyWage, setHourlyWage] = useState('14.50');
  const [workDays, setWorkDays] = useState<string[]>(['Mo', 'Di', 'Mi', 'Do', 'Fr']);
  const [workTimeRange, setWorkTimeRange] = useState('08:00 - 14:00');
  const [employmentType, setEmploymentType] = useState<'Minijob' | 'Teilzeit' | 'Vollzeit'>('Teilzeit');
  const [entryDate, setEntryDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [birthDate, setBirthDate] = useState('');
  const [birthPlace, setBirthPlace] = useState('');
  const [nationality, setNationality] = useState('');
  const [taxId, setTaxId] = useState('');
  const [taxClass, setTaxClass] = useState<'I' | 'II' | 'III' | 'IV' | 'V' | 'VI'>('I');
  const [socialSecurityNumber, setSocialSecurityNumber] = useState('');
  const [healthInsurance, setHealthInsurance] = useState('AOK Hessen');
  const [iban, setIban] = useState('');
  const [wizardDocs, setWizardDocs] = useState<EmployeeDocuments>({ ...DEFAULT_DOCS });
  const [wizardDocFiles, setWizardDocFiles] = useState<Partial<Record<keyof EmployeeDocuments, StoredDocumentFile>>>({});

  // Employee Digital Signature & Documents Modal
  const [signingEmp, setSigningEmp] = useState<Employee | null>(null);
  const [signDocs, setSignDocs] = useState<string[]>(['Arbeitsvertrag', 'Personalfragebogen', 'Datenschutz & Schweigepflicht']);
  const [signedByName, setSignedByName] = useState('');
  const [hasDrawnSig, setHasDrawnSig] = useState(false);
  const signCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDrawingRef = useRef(false);

  const [docsModalEmpId, setDocsModalEmpId] = useState<string | null>(null);
  const [previewDocSrc, setPreviewDocSrc] = useState<{ src: string; title: string } | null>(null);

  // Step 4: Klienten zuweisen -> Automatische Route
  const [clientSearch, setClientSearch] = useState('');
  const [selectedClientIds, setSelectedClientIds] = useState<string[]>([]);

  const filteredEmployees = employees.filter(
    e =>
      e.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      e.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
      e.assignedVehicle.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const openEmpSignModal = (emp: Employee) => {
    setSigningEmp(emp);
    setSignedByName(emp.name);
    setHasDrawnSig(false);
    setSignDocs(['Arbeitsvertrag', 'Personalfragebogen', 'Datenschutz & Schweigepflicht']);
  };

  const getEmpCanvasPoint = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = signCanvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * canvas.width,
      y: ((e.clientY - rect.top) / rect.height) * canvas.height
    };
  };

  const handleEmpPointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = signCanvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    isDrawingRef.current = true;
    const { x, y } = getEmpCanvasPoint(e);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = '#0f172a';
  };

  const handleEmpPointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current) return;
    const canvas = signCanvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    const { x, y } = getEmpCanvasPoint(e);
    ctx.lineTo(x, y);
    ctx.stroke();
    setHasDrawnSig(true);
  };

  const clearEmpSignatureCanvas = () => {
    const canvas = signCanvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (canvas && ctx) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
    setHasDrawnSig(false);
  };

  const handleSaveEmpSignature = () => {
    if (!signingEmp || !signCanvasRef.current || !hasDrawnSig) return;
    const dataUrl = signCanvasRef.current.toDataURL('image/png');
    const prevDocs = signingEmp.documents || { ...DEFAULT_DOCS };
    const updatedEmp: Employee = {
      ...signingEmp,
      documents: {
        ...prevDocs,
        arbeitsvertrag: signDocs.includes('Arbeitsvertrag') ? true : prevDocs.arbeitsvertrag,
        personalfragebogen: signDocs.includes('Personalfragebogen') ? true : prevDocs.personalfragebogen,
        bgwUnterweisung: signDocs.includes('BGW-Unterweisung') ? true : prevDocs.bgwUnterweisung
      },
      digitalSignature: {
        dataUrl,
        signedAt: new Date().toISOString(),
        signedBy: signedByName.trim() || signingEmp.name,
        docs: signDocs
      }
    };
    onUpdateEmployee(updatedEmp);
    confetti({ particleCount: 60, spread: 60, origin: { y: 0.7 } });
    setSigningEmp(updatedEmp);
  };

  const printEmployeeContract = (emp: Employee) => {
    const company = settings?.companyName || 'A-CURA Ambulanter Betreuungsdienst';
    const addr = `${settings?.address || 'Lahnstraße 45'}, ${settings?.zip || '35606'} ${settings?.city || 'Solms'}`;
    openPrintableDocument(
      `Personalakte & Arbeitsvertrag - ${emp.name}`,
      `<div class="header">
        <div>
          <div class="brand">${escapeHtml(company)}</div>
          <div class="muted">${escapeHtml(addr)} · Inhaberin: ${escapeHtml(settings?.ownerName || 'Mehtap Sarac')}</div>
        </div>
        <div style="text-align:right">
          <strong>Digitaler Personalfragebogen &amp; Vertrag</strong><br/>
          <span class="muted">Erstellt am ${new Date().toLocaleDateString('de-DE')}</span>
        </div>
      </div>
      <div class="box">
        <h3>Stammdaten &amp; Personalfragebogen</h3>
        <table>
          <tr><th>Name</th><td><strong>${escapeHtml(emp.name)}</strong> (${escapeHtml(emp.role)})</td></tr>
          <tr><th>Adresse</th><td>${escapeHtml(emp.address || '—')}</td></tr>
          <tr><th>Geburtsdatum / -ort</th><td>${escapeHtml(emp.birthDate || '—')}${emp.birthPlace ? ` · ${escapeHtml(emp.birthPlace)}` : ''}</td></tr>
          <tr><th>Staatsangehörigkeit</th><td>${escapeHtml(emp.nationality || '—')}</td></tr>
          <tr><th>Telefon / E-Mail</th><td>${escapeHtml(emp.phone || '—')} · ${escapeHtml(emp.email || '—')}</td></tr>
          <tr><th>Beschäftigung / Eintritt</th><td>${escapeHtml(emp.employmentType || 'Teilzeit')} (${emp.contractHours} Std./Wo · ${emp.hourlyWage.toFixed(2)} €/Std.) · ab ${escapeHtml(emp.entryDate || '—')}</td></tr>
          <tr><th>Steuer-ID / Steuerklasse</th><td>${escapeHtml(emp.taxId || '—')} · Klasse ${escapeHtml(emp.taxClass || 'I')}</td></tr>
          <tr><th>SV-Nummer / Krankenkasse</th><td>${escapeHtml(emp.socialSecurityNumber || '—')} · ${escapeHtml(emp.healthInsurance || '—')}</td></tr>
          <tr><th>IBAN</th><td>${escapeHtml(emp.iban || '—')}</td></tr>
        </table>
      </div>
      ${
        emp.digitalSignature
          ? `<div class="sig-box">
              <strong>Digital unterzeichnete Unterlagen:</strong> ${escapeHtml(emp.digitalSignature.docs.join(', '))}<br/>
              <span class="muted">Unterzeichnet von ${escapeHtml(emp.digitalSignature.signedBy)} am ${new Date(emp.digitalSignature.signedAt).toLocaleString('de-DE')}</span>
              <img class="sig-img" src="${emp.digitalSignature.dataUrl}" alt="Unterschrift" />
            </div>`
          : ''
      }`
    );
  };

  const openNewWizard = () => {
    setEditingEmployeeId(null);
    setFirstName('');
    setLastName('');
    setRole('Betreuungskraft');
    setStreetAddress('');
    setZipCity('35578 Wetzlar');
    setPhone('');
    setEmail('');
    setHasLicense(false);
    setMobility('oepnv');
    setContractHours(20);
    setHourlyWage('14.50');
    setWorkDays(['Mo', 'Di', 'Mi', 'Do', 'Fr']);
    setWorkTimeRange('08:00 - 14:00');
    setEmploymentType('Teilzeit');
    setEntryDate(new Date().toISOString().slice(0, 10));
    setBirthDate('');
    setBirthPlace('');
    setNationality('');
    setTaxId('');
    setTaxClass('I');
    setSocialSecurityNumber('');
    setHealthInsurance('AOK Hessen');
    setIban('');
    setWizardDocs({ ...DEFAULT_DOCS });
    setWizardDocFiles({});
    setClientSearch('');
    setSelectedClientIds([]);
    setStep(1);
    setIsWizardOpen(true);
  };

  const openEditWizard = (emp: Employee) => {
    setEditingEmployeeId(emp.id);
    const parts = emp.name.trim().split(' ');
    setFirstName(parts[0] || '');
    setLastName(parts.slice(1).join(' ') || '');
    setRole(emp.role);
    const addrParts = (emp.address || '').split(',');
    setStreetAddress(addrParts[0]?.trim() || '');
    setZipCity(addrParts[1]?.trim() || '35578 Wetzlar');
    setPhone(emp.phone);
    setEmail(emp.email);
    setHasLicense(emp.hasDriverLicense);
    if (emp.assignedVehicle.toLowerCase().includes('eigen')) setMobility('eigenes_pkw');
    else if (emp.assignedVehicle.toLowerCase().includes('dienst') || emp.hasDriverLicense) setMobility('dienstwagen');
    else if (emp.assignedVehicle.toLowerCase().includes('fahrrad')) setMobility('fahrrad');
    else setMobility('oepnv');
    setContractHours(emp.contractHours);
    setHourlyWage(emp.hourlyWage.toString());
    setEmploymentType(emp.employmentType || 'Teilzeit');
    setEntryDate(emp.entryDate || new Date().toISOString().slice(0, 10));
    setBirthDate(emp.birthDate || '');
    setBirthPlace(emp.birthPlace || '');
    setNationality(emp.nationality || '');
    setTaxId(emp.taxId || '');
    setTaxClass(emp.taxClass || 'I');
    setSocialSecurityNumber(emp.socialSecurityNumber || '');
    setHealthInsurance(emp.healthInsurance || 'AOK Hessen');
    setIban(emp.iban || '');
    setWizardDocs({ ...DEFAULT_DOCS, ...(emp.documents || {}) });
    setWizardDocFiles(emp.documentFiles || {});
    setClientSearch('');
    setSelectedClientIds([]);
    setStep(1);
    setIsWizardOpen(true);
  };

  const mobilityToLabel = (m: MobilityChoice, lic: boolean): string => {
    if (m === 'eigenes_pkw') return 'Eigenes Auto (PKW)';
    if (m === 'dienstwagen') return lic ? 'A-Cura Dienstwagen' : 'PKW / Mitfahrer';
    if (m === 'fahrrad') return 'Fahrrad / Zu Fuß';
    return 'Bus & Bahn (ÖPNV)';
  };

  const handleSaveWizard = (openSignatureAfter = false) => {
    const fullName = `${firstName.trim()} ${lastName.trim()}`.trim();
    if (!fullName) return;

    const initials = `${firstName.trim()[0] || ''}${lastName.trim()[0] || ''}`.toUpperCase() || 'MA';
    const fullAddress = [streetAddress.trim(), zipCity.trim()].filter(Boolean).join(', ');

    const finalDocs: EmployeeDocuments = {
      ...wizardDocs,
      personalfragebogen: Boolean(wizardDocs.personalfragebogen || taxId.trim() || iban.trim() || birthDate),
      fuehrerschein: hasLicense || wizardDocs.fuehrerschein
    };

    const quals = ['§ 45b SGB XI'];
    if (finalDocs.basisqualifikation) quals.push('Basisqualifikation § 45a');
    if (finalDocs.ersteHilfe) quals.push('Erste Hilfe');
    if (hasLicense) quals.push('Führerschein Kl. B');

    let savedEmp: Employee;

    if (editingEmployeeId) {
      const existing = employees.find(e => e.id === editingEmployeeId);
      savedEmp = {
        ...(existing as Employee),
        name: fullName,
        role,
        phone,
        email,
        address: fullAddress,
        hasDriverLicense: hasLicense,
        assignedVehicle: mobilityToLabel(mobility, hasLicense),
        contractHours,
        hourlyWage: Number(hourlyWage) || 14.5,
        employmentType,
        entryDate: entryDate || undefined,
        birthDate: birthDate || undefined,
        birthPlace: birthPlace.trim() || undefined,
        nationality: nationality.trim() || undefined,
        taxId: taxId.trim() || undefined,
        taxClass,
        socialSecurityNumber: socialSecurityNumber.trim() || undefined,
        healthInsurance: healthInsurance.trim() || undefined,
        iban: iban.trim() || undefined,
        qualifications: quals,
        documents: finalDocs,
        documentFiles: wizardDocFiles
      };
      onUpdateEmployee(savedEmp);
    } else {
      savedEmp = {
        id: `emp-${Date.now()}`,
        name: fullName,
        role,
        qualifications: quals,
        hasDriverLicense: hasLicense,
        assignedVehicle: mobilityToLabel(mobility, hasLicense),
        phone,
        email,
        address: fullAddress,
        contractHours,
        hourlyWage: Number(hourlyWage) || 14.5,
        employmentType,
        entryDate: entryDate || undefined,
        birthDate: birthDate || undefined,
        birthPlace: birthPlace.trim() || undefined,
        nationality: nationality.trim() || undefined,
        taxId: taxId.trim() || undefined,
        taxClass,
        socialSecurityNumber: socialSecurityNumber.trim() || undefined,
        healthInsurance: healthInsurance.trim() || undefined,
        iban: iban.trim() || undefined,
        vacationDaysPerYear: contractHours >= 30 ? 28 : 24,
        remainingVacationDays: contractHours >= 30 ? 28 : 24,
        overtimeHours: 0,
        status: 'active',
        avatar: initials,
        pin: String(Math.floor(1000 + Math.random() * 9000)),
        documents: finalDocs,
        documentFiles: wizardDocFiles
      };
      onAddEmployee(savedEmp);
    }

    confetti({ particleCount: 90, spread: 70, origin: { y: 0.65 } });
    setIsWizardOpen(false);

    if (selectedClientIds.length > 0 && onCreateTourForEmployee) {
      onCreateTourForEmployee(savedEmp, selectedClientIds);
    }

    if (openSignatureAfter) {
      openEmpSignModal(savedEmp);
    }
  };

  const wizardDocsDone = DOC_ITEMS.filter(d => wizardDocs[d.key]).length;
  const fullNamePreview = `${firstName} ${lastName}`.trim();
  const filteredClientsForWizard = clients.filter(
    c =>
      c.name.toLowerCase().includes(clientSearch.toLowerCase()) ||
      c.address.toLowerCase().includes(clientSearch.toLowerCase()) ||
      c.city.toLowerCase().includes(clientSearch.toLowerCase())
  );

  // Gamification completion percentage
  const stepCompletion = Math.round(
    ((step / 4) * 0.65 + (selectedClientIds.length > 0 ? 0.2 : 0) + (wizardDocsDone / DOC_ITEMS.length) * 0.15) * 100
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-semibold text-slate-900 tracking-tight">
              Team & Personalakten
            </h1>
            <span className="bg-brand-100 text-brand-800 text-xs font-bold px-2.5 py-0.5 rounded-full">
              {employees.length} Mitarbeiter
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Mitarbeiter anlegen, Mobilität (KFZ / ÖPNV) festlegen, Klienten zuweisen & Route automatisch berechnen.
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
                    title="Daten, Mobilität & Route bearbeiten"
                    className="p-1.5 text-slate-400 hover:text-brand-700 hover:bg-brand-50 rounded-lg transition"
                  >
                    <Pencil className="w-3.5 h-3.5" />
                  </button>
                  {onDeleteEmployee && emp.id !== 'emp-1' && (
                    <button
                      type="button"
                      onClick={() => {
                        const ok = window.confirm(
                          `Mitarbeiter/in „${emp.name}“ wirklich dauerhaft löschen?`
                        );
                        if (!ok) return;
                        onDeleteEmployee(emp.id);
                      }}
                      title="Mitarbeiter löschen"
                      className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                  <span
                    className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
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
              <div className="pt-2 border-t border-slate-100 grid grid-cols-3 gap-2 text-center text-xs">
                <div>
                  <div className="text-[10px] text-slate-400 font-semibold">Wochenstd.</div>
                  <div className="font-bold text-slate-800">{emp.contractHours}h</div>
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

              {/* Personalakte Checkliste & Digital-Aktionen */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-[11px] font-medium text-slate-500">
                  <span>Personalakte &amp; Scans</span>
                  <span className={doneCount === DOC_ITEMS.length ? 'text-emerald-600 font-bold' : 'text-amber-600 font-bold'}>
                    {doneCount}/{DOC_ITEMS.length}
                  </span>
                </div>
                <div className="flex flex-wrap gap-1">
                  {DOC_ITEMS.map(item => {
                    const ok = Boolean(docs[item.key]);
                    const hasFile = Boolean(emp.documentFiles?.[item.key]);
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
                        <span>{item.label}</span>
                        {hasFile && <Camera className="w-2.5 h-2.5 text-brand-600" />}
                      </button>
                    );
                  })}
                </div>

                {emp.digitalSignature && (
                  <div className="p-2 rounded-xl bg-emerald-50/70 border border-emerald-200 flex items-center justify-between gap-2 text-[10px]">
                    <div className="min-w-0">
                      <div className="font-bold text-emerald-900 truncate">
                        ✓ Digital unterschrieben ({emp.digitalSignature.signedBy})
                      </div>
                      <div className="text-emerald-700 truncate">
                        {new Date(emp.digitalSignature.signedAt).toLocaleDateString('de-DE')} · {emp.digitalSignature.docs.length} Dokumente
                      </div>
                    </div>
                    <img
                      src={emp.digitalSignature.dataUrl}
                      alt="Unterschrift"
                      className="h-8 rounded border border-emerald-200 bg-white px-1 shrink-0"
                    />
                  </div>
                )}

                <div className="grid grid-cols-2 gap-1.5 pt-1">
                  <button
                    type="button"
                    onClick={() => setDocsModalEmpId(emp.id)}
                    className="py-1.5 px-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-[11px] flex items-center justify-center gap-1 transition"
                  >
                    <Camera className="w-3.5 h-3.5 text-brand-600" />
                    <span>Fotos / Belege ({Object.keys(emp.documentFiles || {}).length})</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => openEmpSignModal(emp)}
                    className="py-1.5 px-2.5 rounded-xl bg-brand-700 hover:bg-brand-800 text-white font-bold text-[11px] flex items-center justify-center gap-1 transition"
                  >
                    <PenLine className="w-3.5 h-3.5" />
                    <span>{emp.digitalSignature ? 'Vertrag / Signatur' : 'Am Laptop signieren'}</span>
                  </button>
                </div>
              </div>

              {/* Contact & PIN footer */}
              <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
                <span className="flex items-center gap-1">
                  <Phone className="w-3 h-3 text-slate-400" />
                  <span>{emp.phone || '—'}</span>
                </span>
                <span className="font-mono font-bold text-brand-700 bg-brand-50 px-2 py-0.5 rounded border border-brand-200">
                  PIN: {emp.pin || '1234'}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Gamification 4-Step Employee & Auto-Route Wizard */}
      {isWizardOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full shadow-2xl border border-slate-200 overflow-hidden max-h-[92vh] flex flex-col">
            {/* Wizard Header + Progress Bar */}
            <div className="bg-brand-800 p-4 sm:p-5 text-white shrink-0 border-b border-brand-900/20">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <UserPlus className="w-5 h-5 text-blue-200" strokeWidth={1.6} />
                  <h2 className="text-base font-semibold">
                    {editingEmployeeId ? `${fullNamePreview} bearbeiten` : 'Neuen Mitarbeiter einrichten'}
                  </h2>
                </div>
                <button
                  onClick={() => setIsWizardOpen(false)}
                  className="text-blue-200 hover:text-white font-semibold text-sm"
                >
                  ✕
                </button>
              </div>
              <div className="mt-3 flex items-center gap-2 text-[11px] text-blue-100">
                <span>Schritt {step} von 4</span>
                <div className="flex-1 h-2 bg-white/20 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-emerald-400 rounded-full transition-[width] duration-300"
                    style={{ width: `${(step / 4) * 100}%` }}
                  />
                </div>
                <span className="font-mono tabular-nums font-semibold">{stepCompletion}%</span>
              </div>
            </div>

            <div className="p-5 sm:p-6 space-y-4 text-xs overflow-y-auto flex-1">
              {/* STEP 1: Vorname, Nachname, Adresse, Kontakt */}
              {step === 1 && (
                <div className="space-y-3.5">
                  <div className="font-bold text-sm text-slate-900">1. Stammdaten & Wohnadresse</div>
                  <div className="grid grid-cols-2 gap-2.5">
                    <div>
                      <label className="font-bold text-slate-700 block mb-1">Vorname *</label>
                      <input
                        type="text"
                        value={firstName}
                        onChange={e => setFirstName(e.target.value)}
                        placeholder="z.B. Viktoriia"
                        className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-brand-600"
                        autoFocus
                      />
                    </div>
                    <div>
                      <label className="font-bold text-slate-700 block mb-1">Nachname *</label>
                      <input
                        type="text"
                        value={lastName}
                        onChange={e => setLastName(e.target.value)}
                        placeholder="z.B. Savitska"
                        className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-brand-600"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-2.5">
                    <div className="col-span-2">
                      <label className="font-bold text-slate-700 block mb-1">Straße & Hausnummer</label>
                      <input
                        type="text"
                        value={streetAddress}
                        onChange={e => setStreetAddress(e.target.value)}
                        placeholder="z.B. Braunfelser Str. 11"
                        className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                      />
                    </div>
                    <div>
                      <label className="font-bold text-slate-700 block mb-1">PLZ / Ort</label>
                      <input
                        type="text"
                        value={zipCity}
                        onChange={e => setZipCity(e.target.value)}
                        className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                      />
                    </div>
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
                  <div className="grid grid-cols-2 gap-2.5">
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
                </div>
              )}

              {/* STEP 2: Mobilität & KFZ */}
              {step === 2 && (
                <div className="space-y-4">
                  <div className="font-bold text-sm text-slate-900">
                    2. Mobilität & KFZ: Wie fährt {firstName || 'sie'} zu den Kunden?
                  </div>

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

              {/* STEP 3: Arbeitszeiten & Personalakte */}
              {step === 3 && (
                <div className="space-y-4">
                  <div className="font-bold text-sm text-slate-900">
                    3. Arbeitszeiten, Lohn & Personalakte ({wizardDocsDone}/{DOC_ITEMS.length})
                  </div>

                  <div className="space-y-2">
                    <label className="font-bold text-slate-700 block">
                      Vertragsmodell & Wochenstunden
                    </label>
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
                    <div className="flex items-center gap-2 pt-1">
                      <label className="text-[11px] font-semibold text-slate-600 whitespace-nowrap">
                        Oder manuell (z. B. 23,75 Std.):
                      </label>
                      <input
                        type="number"
                        step="0.01"
                        min="0"
                        max="60"
                        value={contractHours}
                        onChange={e => setContractHours(Math.max(0, Number(e.target.value) || 0))}
                        placeholder="z.B. 23.75"
                        className="w-28 p-2 bg-slate-50 border border-slate-200 rounded-xl font-mono font-bold text-slate-900"
                      />
                      <span className="text-[11px] font-bold text-slate-500">Std./Woche</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    <div>
                      <label className="font-bold text-slate-700 block mb-1">Typische Arbeitszeit</label>
                      <input
                        type="text"
                        value={workTimeRange}
                        onChange={e => setWorkTimeRange(e.target.value)}
                        className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-mono"
                      />
                    </div>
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
                  </div>

                  <div>
                    <label className="font-bold text-slate-700 block mb-1.5">Arbeitstage</label>
                    <div className="flex gap-1.5 flex-wrap">
                      {['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'].map(d => {
                        const active = workDays.includes(d);
                        return (
                          <button
                            key={d}
                            type="button"
                            onClick={() =>
                              setWorkDays(prev => (active ? prev.filter(x => x !== d) : [...prev, d]))
                            }
                            className={`px-3 py-1.5 rounded-lg font-bold border transition ${
                              active ? 'bg-brand-700 text-white border-brand-700' : 'bg-white text-slate-600 border-slate-200'
                            }`}
                          >
                            {d}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Digitaler Personalfragebogen */}
                  <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2.5">
                    <div className="font-bold text-slate-900 flex items-center gap-1.5">
                      <FileText className="w-4 h-4 text-brand-600" />
                      <span>Digitaler Personalfragebogen (Steuer &amp; Kasse)</span>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                      <div>
                        <label className="text-[10px] font-bold text-slate-600 block mb-0.5">Beschäftigungsart</label>
                        <select
                          value={employmentType}
                          onChange={e => setEmploymentType(e.target.value as 'Minijob' | 'Teilzeit' | 'Vollzeit')}
                          className="w-full p-2 bg-white border border-slate-200 rounded-lg text-xs"
                        >
                          <option value="Minijob">Minijob</option>
                          <option value="Teilzeit">Teilzeit</option>
                          <option value="Vollzeit">Vollzeit</option>
                        </select>
                      </div>
                      <div>
                        <label className="text-[10px] font-bold text-slate-600 block mb-0.5">Eintrittsdatum</label>
                        <input
                          type="date"
                          value={entryDate}
                          onChange={e => setEntryDate(e.target.value)}
                          className="w-full p-2 bg-white border border-slate-200 rounded-lg text-xs font-mono"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] font-bold text-slate-600 block mb-0.5">Geburtsdatum</label>
                        <input
                          type="date"
                          value={birthDate}
                          onChange={e => setBirthDate(e.target.value)}
                          className="w-full p-2 bg-white border border-slate-200 rounded-lg text-xs font-mono"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] font-bold text-slate-600 block mb-0.5">Geburtsort</label>
                        <input
                          type="text"
                          value={birthPlace}
                          onChange={e => setBirthPlace(e.target.value)}
                          placeholder="z.B. Kiew / Wetzlar"
                          className="w-full p-2 bg-white border border-slate-200 rounded-lg text-xs"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] font-bold text-slate-600 block mb-0.5">Staatsangehörigkeit</label>
                        <input
                          type="text"
                          value={nationality}
                          onChange={e => setNationality(e.target.value)}
                          placeholder="z.B. Ukrainisch / Deutsch"
                          className="w-full p-2 bg-white border border-slate-200 rounded-lg text-xs"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] font-bold text-slate-600 block mb-0.5">Steuerklasse</label>
                        <select
                          value={taxClass}
                          onChange={e => setTaxClass(e.target.value as 'I' | 'II' | 'III' | 'IV' | 'V' | 'VI')}
                          className="w-full p-2 bg-white border border-slate-200 rounded-lg text-xs"
                        >
                          {(['I', 'II', 'III', 'IV', 'V', 'VI'] as const).map(c => (
                            <option key={c} value={c}>Klasse {c}</option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="text-[10px] font-bold text-slate-600 block mb-0.5">Steuer-ID</label>
                        <input
                          type="text"
                          value={taxId}
                          onChange={e => setTaxId(e.target.value)}
                          placeholder="11-stellige ID"
                          className="w-full p-2 bg-white border border-slate-200 rounded-lg text-xs font-mono"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] font-bold text-slate-600 block mb-0.5">SV-Nummer</label>
                        <input
                          type="text"
                          value={socialSecurityNumber}
                          onChange={e => setSocialSecurityNumber(e.target.value)}
                          placeholder="z.B. 12 010190 M 001"
                          className="w-full p-2 bg-white border border-slate-200 rounded-lg text-xs font-mono"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] font-bold text-slate-600 block mb-0.5">Krankenkasse</label>
                        <input
                          type="text"
                          value={healthInsurance}
                          onChange={e => setHealthInsurance(e.target.value)}
                          placeholder="z.B. AOK Hessen"
                          className="w-full p-2 bg-white border border-slate-200 rounded-lg text-xs"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="text-[10px] font-bold text-slate-600 block mb-0.5">IBAN (Gehaltskonto)</label>
                      <input
                        type="text"
                        value={iban}
                        onChange={e => setIban(e.target.value)}
                        placeholder="DE00 0000 0000 0000 0000 00"
                        className="w-full p-2 bg-white border border-slate-200 rounded-lg text-xs font-mono"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="font-bold text-slate-700 mb-1.5 flex items-center gap-1.5">
                      <FileCheck className="w-4 h-4 text-brand-600" />
                      Unterlagen abhaken oder direkt fotografieren / hochladen
                    </label>
                    <div className="space-y-1.5">
                      {DOC_ITEMS.map(d => {
                        const active = Boolean(wizardDocs[d.key]);
                        const uploaded = wizardDocFiles[d.key];
                        return (
                          <div
                            key={d.key}
                            className={`px-2.5 py-1.5 rounded-xl border flex items-center justify-between gap-2 transition ${
                              active
                                ? 'bg-emerald-50/70 border-emerald-300'
                                : 'bg-white border-slate-200'
                            }`}
                          >
                            <button
                              type="button"
                              onClick={() => setWizardDocs(prev => ({ ...prev, [d.key]: !prev[d.key] }))}
                              className="flex items-center gap-1.5 text-[11px] font-semibold text-left flex-1"
                            >
                              <CheckCircle2 className={`w-3.5 h-3.5 shrink-0 ${active ? 'text-emerald-600' : 'text-slate-300'}`} />
                              <span className={active ? 'text-emerald-900' : 'text-slate-700'}>{d.label}</span>
                            </button>
                            <div className="flex items-center gap-1.5">
                              {uploaded && (
                                <span className="text-[10px] font-bold text-emerald-700 truncate max-w-[90px]">
                                  ✓ {uploaded.fileName}
                                </span>
                              )}
                              <label className="px-2 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-[10px] font-bold inline-flex items-center gap-1 cursor-pointer">
                                <Camera className="w-3 h-3 text-brand-600" />
                                <span>{uploaded ? 'Ersetzen' : 'Foto / PDF'}</span>
                                <input
                                  type="file"
                                  accept="image/*,application/pdf"
                                  className="hidden"
                                  onChange={e => {
                                    const file = e.target.files?.[0];
                                    if (!file) return;
                                    readAndCompressFile(file, (dataUrl, fileName) => {
                                      setWizardDocFiles(prev => ({
                                        ...prev,
                                        [d.key]: { dataUrl, fileName, uploadedAt: new Date().toISOString() }
                                      }));
                                      setWizardDocs(prev => ({ ...prev, [d.key]: true }));
                                    });
                                    e.target.value = '';
                                  }}
                                />
                              </label>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 4: Klienten zuweisen -> Route automatisch berechnen! */}
              {step === 4 && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="font-bold text-sm text-slate-900 flex items-center gap-1.5">
                      <Users className="w-4 h-4 text-brand-600" />
                      <span>4. Patienten zuweisen ({selectedClientIds.length} gewählt)</span>
                    </div>
                    {selectedClientIds.length > 0 && (
                      <span className="text-[10px] font-bold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full">
                        Route wird erstellt!
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-slate-500">
                    Wähle die Klienten aus, die {firstName || 'diese Mitarbeiterin'} fährt – danach berechnet das System automatisch die kürzeste Route durch Wetzlar!
                  </p>

                  <div className="relative">
                    <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={clientSearch}
                      onChange={e => setClientSearch(e.target.value)}
                      placeholder="Klient oder Stadtteil (z.B. Nauborn, Lahnau) suchen..."
                      className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs outline-none focus:ring-2 focus:ring-brand-500"
                    />
                  </div>

                  <div className="max-h-56 overflow-y-auto space-y-1.5 pr-1">
                    {filteredClientsForWizard.map(c => {
                      const checked = selectedClientIds.includes(c.id);
                      return (
                        <button
                          key={c.id}
                          type="button"
                          onClick={() =>
                            setSelectedClientIds(prev =>
                              checked ? prev.filter(id => id !== c.id) : [...prev, c.id]
                            )
                          }
                          className={`w-full p-2.5 rounded-xl border text-left flex items-center justify-between transition ${
                            checked
                              ? 'bg-brand-50 border-brand-500 ring-1 ring-brand-500'
                              : 'bg-white border-slate-200 hover:bg-slate-50'
                          }`}
                        >
                          <div className="min-w-0 pr-2">
                            <div className="font-bold text-slate-900 truncate">{c.name}</div>
                            <div className="text-[10px] text-slate-500 truncate">
                              {c.address || 'Adresse offen'}, {c.city} · PG {c.careLevel}
                            </div>
                          </div>
                          <div
                            className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 border ${
                              checked ? 'bg-brand-600 border-brand-600 text-white' : 'border-slate-300 bg-white'
                            }`}
                          >
                            {checked && <CheckCircle2 className="w-3.5 h-3.5" />}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Navigation Buttons */}
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between shrink-0">
                {step > 1 ? (
                  <button
                    type="button"
                    onClick={() => setStep((step - 1) as 1 | 2 | 3)}
                    className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl flex items-center gap-1.5"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    Zurück
                  </button>
                ) : (
                  <div />
                )}

                {step < 4 ? (
                  <button
                    type="button"
                    disabled={step === 1 && !firstName.trim()}
                    onClick={() => setStep((step + 1) as 2 | 3 | 4)}
                    className="px-5 py-2.5 bg-brand-700 hover:bg-brand-800 disabled:opacity-40 text-white font-bold rounded-xl flex items-center gap-1.5"
                  >
                    Weiter
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                ) : (
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleSaveWizard(true)}
                      className="px-4 py-2.5 bg-brand-700 hover:bg-brand-800 text-white font-bold rounded-xl flex items-center gap-1.5 shadow-sm"
                    >
                      <PenLine className="w-4 h-4" />
                      <span>Speichern &amp; am Laptop signieren</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleSaveWizard(false)}
                      className="px-4 sm:px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl flex items-center gap-1.5 shadow-sm"
                    >
                      <Route className="w-4 h-4" />
                      <span>
                        {selectedClientIds.length > 0
                          ? `Speichern & Route berechnen (${selectedClientIds.length})`
                          : editingEmployeeId
                          ? 'Änderungen speichern'
                          : 'Mitarbeiter speichern'}
                      </span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal: Mitarbeiter-Dokumente abfotografieren / hochladen */}
      {docsModalEmpId && (() => {
        const emp = employees.find(e => e.id === docsModalEmpId);
        if (!emp) return null;
        const docs = { ...DEFAULT_DOCS, ...(emp.documents || {}) };
        const files = emp.documentFiles || {};

        return (
          <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl max-w-2xl w-full shadow-2xl border border-slate-200 overflow-hidden max-h-[90vh] flex flex-col">
              <div className="bg-brand-800 p-4 sm:p-5 text-white flex items-center justify-between">
                <div>
                  <h2 className="text-base font-bold">Personalakte &amp; Foto-Uploads: {emp.name}</h2>
                  <p className="text-[11px] text-blue-100">
                    Krankenkassenkarte, SV-Nummer, Steuer-ID, Führungszeugnis direkt fotografieren oder hochladen – kein Einscannen mehr!
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setDocsModalEmpId(null)}
                  className="text-blue-200 hover:text-white p-1"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-5 overflow-y-auto space-y-2.5 text-xs">
                {DOC_ITEMS.map(item => {
                  const ok = Boolean(docs[item.key]);
                  const file = files[item.key];
                  return (
                    <div
                      key={item.key}
                      className={`p-3 rounded-2xl border flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 ${
                        ok ? 'bg-emerald-50/60 border-emerald-200' : 'bg-slate-50 border-slate-200'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateEmployee({
                              ...emp,
                              documents: { ...docs, [item.key]: !ok }
                            })
                          }
                          className="shrink-0"
                        >
                          <CheckCircle2 className={`w-5 h-5 ${ok ? 'text-emerald-600' : 'text-slate-300'}`} />
                        </button>
                        <div className="min-w-0">
                          <div className="font-bold text-slate-900">{item.label}</div>
                          <div className="text-[11px] text-slate-500 truncate">
                            {file
                              ? `${file.fileName} (${new Date(file.uploadedAt).toLocaleDateString('de-DE')})`
                              : ok
                                ? 'Abgehakt (ohne Datei)'
                                : 'Noch nicht hochgeladen'}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        {file && (
                          <>
                            {file.dataUrl.startsWith('data:image/') ? (
                              <button
                                type="button"
                                onClick={() => setPreviewDocSrc({ src: file.dataUrl, title: `${emp.name} · ${item.label}` })}
                                className="px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 hover:bg-slate-100 text-[11px] font-bold text-brand-700"
                              >
                                Ansehen
                              </button>
                            ) : (
                              <a
                                href={file.dataUrl}
                                download={file.fileName}
                                className="px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 hover:bg-slate-100 text-[11px] font-bold text-brand-700"
                              >
                                Öffnen
                              </a>
                            )}
                            <button
                              type="button"
                              onClick={() => {
                                const nextFiles = { ...files };
                                delete nextFiles[item.key];
                                onUpdateEmployee({ ...emp, documentFiles: nextFiles });
                              }}
                              className="p-1.5 rounded-lg bg-white border border-slate-200 text-rose-600 hover:bg-rose-50"
                              title="Datei entfernen"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </>
                        )}
                        <label className="px-3 py-1.5 rounded-lg bg-brand-700 hover:bg-brand-800 text-white text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer">
                          <Upload className="w-3.5 h-3.5" />
                          <span>{file ? 'Ersetzen' : 'Foto / PDF'}</span>
                          <input
                            type="file"
                            accept="image/*,application/pdf"
                            className="hidden"
                            onChange={e => {
                              const picked = e.target.files?.[0];
                              if (!picked) return;
                              readAndCompressFile(picked, (dataUrl, fileName) => {
                                onUpdateEmployee({
                                  ...emp,
                                  documents: { ...docs, [item.key]: true },
                                  documentFiles: {
                                    ...files,
                                    [item.key]: {
                                      dataUrl,
                                      fileName,
                                      uploadedAt: new Date().toISOString()
                                    }
                                  }
                                });
                              });
                              e.target.value = '';
                            }}
                          />
                        </label>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="px-5 py-3 border-t border-slate-100 bg-slate-50 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => printEmployeeContract(emp)}
                  className="px-3.5 py-2 rounded-xl bg-white border border-slate-200 hover:bg-slate-100 text-slate-700 font-bold text-xs inline-flex items-center gap-1.5"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Personalakte drucken / PDF</span>
                </button>
                <button
                  type="button"
                  onClick={() => setDocsModalEmpId(null)}
                  className="px-4 py-2 rounded-xl bg-brand-700 hover:bg-brand-800 text-white font-bold text-xs"
                >
                  Fertig
                </button>
              </div>
            </div>
          </div>
        );
      })()}

      {/* Modal: Arbeitsvertrag & Personalfragebogen am MacBook / Laptop unterschreiben */}
      {signingEmp && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-2xl w-full shadow-2xl border border-slate-200 overflow-hidden max-h-[92vh] flex flex-col">
            <div className="bg-gradient-to-r from-blue-900 to-blue-700 p-5 text-white flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2">
                <PenLine className="w-5 h-5 text-blue-200" />
                <div>
                  <h2 className="text-base font-bold">Mitarbeiter-Unterschrift am Laptop / MacBook</h2>
                  <p className="text-[11px] text-blue-100">
                    {signingEmp.name} · {signingEmp.role} · {signingEmp.contractHours} Std./Wo · {signingEmp.hourlyWage.toFixed(2)} €/Std.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSigningEmp(null)}
                className="text-blue-200 hover:text-white p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 space-y-4 text-xs overflow-y-auto">
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 grid grid-cols-2 gap-2 text-[11px]">
                <div><span className="text-slate-400">Adresse:</span> <strong>{signingEmp.address || '—'}</strong></div>
                <div><span className="text-slate-400">Eintritt:</span> <strong>{signingEmp.entryDate || '—'}</strong></div>
                <div><span className="text-slate-400">Steuer-ID:</span> <strong className="font-mono">{signingEmp.taxId || '—'}</strong></div>
                <div><span className="text-slate-400">Krankenkasse:</span> <strong>{signingEmp.healthInsurance || '—'}</strong></div>
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1.5">
                  Unterzeichnete Dokumente:
                </label>
                <div className="grid grid-cols-2 gap-1.5">
                  {EMP_SIGN_DOCS.map(docLabel => {
                    const checked = signDocs.includes(docLabel);
                    return (
                      <label
                        key={docLabel}
                        className={`p-2 rounded-xl border flex items-center gap-2 cursor-pointer text-[11px] font-semibold ${
                          checked ? 'bg-emerald-50 border-emerald-300 text-emerald-900' : 'bg-white border-slate-200 text-slate-500'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() =>
                            setSignDocs(prev =>
                              checked ? prev.filter(x => x !== docLabel) : [...prev, docLabel]
                            )
                          }
                          className="rounded text-brand-600"
                        />
                        <span>{docLabel}</span>
                      </label>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">
                  Name der Mitarbeiterin / des Mitarbeiters
                </label>
                <input
                  type="text"
                  value={signedByName}
                  onChange={e => setSignedByName(e.target.value)}
                  className="w-full p-2 bg-slate-50 border border-slate-200 rounded-xl font-semibold"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="font-bold text-slate-700">
                    Großes Unterschriftenfeld (Trackpad, Maus, Stift oder Touch)
                  </label>
                  <button
                    type="button"
                    onClick={clearEmpSignatureCanvas}
                    className="text-[11px] font-bold text-slate-500 hover:text-slate-800 inline-flex items-center gap-1"
                  >
                    <RotateCcw className="w-3 h-3" />
                    Löschen
                  </button>
                </div>
                <canvas
                  ref={signCanvasRef}
                  width={720}
                  height={260}
                  onPointerDown={handleEmpPointerDown}
                  onPointerMove={handleEmpPointerMove}
                  onPointerUp={() => {
                    isDrawingRef.current = false;
                  }}
                  onPointerCancel={() => {
                    isDrawingRef.current = false;
                  }}
                  style={{ touchAction: 'none' }}
                  className="w-full h-56 bg-slate-50 border-2 border-dashed border-slate-300 rounded-2xl cursor-crosshair"
                />
              </div>

              {signingEmp.digitalSignature && (
                <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 flex flex-wrap items-center justify-between gap-2">
                  <div className="text-[11px] text-emerald-900 font-bold">
                    ✓ Gespeichert ({new Date(signingEmp.digitalSignature.signedAt).toLocaleString('de-DE')})
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => printEmployeeContract(signingEmp)}
                      className="px-3 py-1.5 rounded-lg bg-white border border-emerald-300 text-emerald-900 font-bold text-[11px] inline-flex items-center gap-1"
                    >
                      <Printer className="w-3.5 h-3.5" />
                      <span>Vertrag drucken / PDF</span>
                    </button>
                    {signingEmp.email && (
                      <a
                        href={`mailto:${encodeURIComponent(signingEmp.email)}?subject=${encodeURIComponent(`Dein Arbeitsvertrag & Unterlagen – ${settings?.companyName || 'A-CURA'}`)}&body=${encodeURIComponent(`Hallo ${signingEmp.name},\n\nvielen Dank für das Ausfüllen und die digitale Unterschrift (${signingEmp.digitalSignature.docs.join(', ')}).\n\nViele Grüße\n${settings?.ownerName || 'Mehtap Sarac'}`)}`}
                        className="px-3 py-1.5 rounded-lg bg-brand-700 text-white font-bold text-[11px] inline-flex items-center gap-1"
                      >
                        <Mail className="w-3.5 h-3.5" />
                        <span>Per E-Mail senden</span>
                      </a>
                    )}
                  </div>
                </div>
              )}

              <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => printEmployeeContract(signingEmp)}
                  className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl inline-flex items-center gap-1.5"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Vorschau / PDF</span>
                </button>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setSigningEmp(null)}
                    className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl"
                  >
                    Schließen
                  </button>
                  <button
                    type="button"
                    disabled={!hasDrawnSig || signDocs.length === 0}
                    onClick={handleSaveEmpSignature}
                    className="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-40 text-white font-bold rounded-xl flex items-center gap-1.5 shadow-sm"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    Digital speichern &amp; abhaken
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {previewDocSrc && (
        <div
          onClick={() => setPreviewDocSrc(null)}
          className="fixed inset-0 z-50 bg-slate-900/80 flex items-center justify-center p-4"
        >
          <div className="relative max-w-3xl max-h-[90vh]" onClick={e => e.stopPropagation()}>
            <div className="mb-2 flex items-center justify-between text-white text-xs font-bold">
              <span>{previewDocSrc.title}</span>
              <button
                type="button"
                onClick={() => setPreviewDocSrc(null)}
                className="p-1.5 rounded-full bg-white text-slate-900"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <img
              src={previewDocSrc.src}
              alt={previewDocSrc.title}
              className="max-h-[82vh] rounded-2xl bg-white object-contain shadow-2xl"
            />
          </div>
        </div>
      )}
    </div>
  );
};
