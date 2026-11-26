import React, { useState } from 'react';
import {
  Users,
  Search,
  Plus,
  Phone,
  MapPin,
  Key,
  ShieldAlert,
  Calendar,
  Clock,
  HeartPulse,
  Filter,
  Check,
  FileText,
  UserPlus,
  Pencil,
  Sparkles,
  ArrowRight,
  ArrowLeft,
  CheckCircle2
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { Client, ClientDocuments } from '../types';

interface ClientsViewProps {
  clients: Client[];
  onAddClient: (client: Client) => void;
  onUpdateClient: (client: Client) => void;
}

export const ClientsView: React.FC<ClientsViewProps> = ({
  clients,
  onAddClient,
  onUpdateClient
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCareLevel, setFilterCareLevel] = useState<string>('all');
  const [filterDay, setFilterDay] = useState<string>('all');
  const [selectedClientId, setSelectedClientId] = useState<string>(clients[0]?.id || '');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingClientId, setEditingClientId] = useState<string | null>(null);
  const [wizardStep, setWizardStep] = useState<1 | 2 | 3>(1);

  // Client wizard form state
  const [newName, setNewName] = useState('');
  const [newCareLevel, setNewCareLevel] = useState<1 | 2 | 3 | 4 | 5>(2);
  const [newInsurance, setNewInsurance] = useState('AOK Hessen');
  const [newInsuranceNumber, setNewInsuranceNumber] = useState('');
  const [newAddress, setNewAddress] = useState('');
  const [newZip, setNewZip] = useState('35578');
  const [newCity, setNewCity] = useState('Wetzlar');
  const [newPhone, setNewPhone] = useState('');
  const [newKeyPin, setNewKeyPin] = useState('');
  const [newTime, setNewTime] = useState('09:00 - 10:00');
  const [newVisitDays, setNewVisitDays] = useState<('Mo' | 'Di' | 'Mi' | 'Do' | 'Fr' | 'Sa' | 'So')[]>(['Mo', 'Do']);
  const [newHas39, setNewHas39] = useState(false);

  // Filter clients
  const filteredClients = clients.filter(c => {
    const matchesSearch =
      c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.address.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.healthInsurance.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesLevel =
      filterCareLevel === 'all' || c.careLevel.toString() === filterCareLevel;

    const matchesDay =
      filterDay === 'all' || c.visitDays.includes(filterDay as any);

    return matchesSearch && matchesLevel && matchesDay;
  });

  const selectedClient = clients.find(c => c.id === selectedClientId) || clients[0];

  const openNewClientWizard = () => {
    setEditingClientId(null);
    setNewName('');
    setNewCareLevel(2);
    setNewInsurance('AOK Hessen');
    setNewInsuranceNumber('');
    setNewAddress('');
    setNewZip('35578');
    setNewCity('Wetzlar');
    setNewPhone('');
    setNewKeyPin('');
    setNewTime('09:00 - 10:00');
    setNewVisitDays(['Mo', 'Do']);
    setNewHas39(false);
    setWizardStep(1);
    setIsAddModalOpen(true);
  };

  const openEditClientWizard = (client: Client) => {
    setEditingClientId(client.id);
    setNewName(client.name);
    setNewCareLevel(client.careLevel);
    setNewInsurance(client.healthInsurance || 'AOK Hessen');
    setNewInsuranceNumber(client.insuranceNumber || '');
    setNewAddress(client.address || '');
    setNewZip(client.zip || '35578');
    setNewCity(client.city || 'Wetzlar');
    setNewPhone(client.phone || '');
    setNewKeyPin(client.keyBox?.pinCode || '');
    setNewTime(client.preferredTime || '09:00 - 10:00');
    setNewVisitDays(client.visitDays || ['Mo', 'Do']);
    setNewHas39(client.sgbXI_Services.some(s => s.includes('§ 39')));
    setWizardStep(1);
    setIsAddModalOpen(true);
  };

  const handleCreateClient = async () => {
    if (!newName.trim()) return;

    const existing = editingClientId ? clients.find(c => c.id === editingClientId) : null;
    let lat = existing?.lat || 50.562;
    let lng = existing?.lng || 8.505;

    if (newAddress.trim() && newAddress.trim() !== existing?.address) {
      try {
        const q = encodeURIComponent(`${newAddress}, ${newZip} ${newCity}, Germany`);
        const res = await fetch(`https://nominatim.openstreetmap.org/search?format=json&limit=1&q=${q}`);
        if (res.ok) {
          const data = await res.json();
          if (Array.isArray(data) && data.length > 0) {
            lat = parseFloat(data[0].lat);
            lng = parseFloat(data[0].lon);
          }
        }
      } catch {
        // Keep existing or default coordinates
      }
    }

    const services = ['§ 45b Entlastungsleistungen'];
    if (newHas39) services.push('§ 39 Verhinderungspflege');

    if (existing) {
      const updated: Client = {
        ...existing,
        name: newName.trim(),
        careLevel: newCareLevel,
        healthInsurance: newInsurance,
        insuranceNumber: newInsuranceNumber,
        address: newAddress.trim(),
        zip: newZip,
        city: newCity,
        lat,
        lng,
        phone: newPhone,
        keyBox: {
          hasKey: Boolean(newKeyPin),
          location: newKeyPin ? 'Schlüsseltresor Haustür' : undefined,
          pinCode: newKeyPin || undefined
        },
        visitDays: newVisitDays,
        preferredTime: newTime,
        sgbXI_Services: services
      };
      onUpdateClient(updated);
    } else {
      const newClientObj: Client = {
        id: `cl-${Date.now()}`,
        name: newName.trim(),
        careLevel: newCareLevel,
        healthInsurance: newInsurance,
        insuranceNumber: newInsuranceNumber,
        address: newAddress.trim(),
        zip: newZip,
        city: newCity,
        lat,
        lng,
        phone: newPhone,
        emergencyContact: { name: '', phone: '', relation: '' },
        doctor: { name: '', phone: '' },
        keyBox: {
          hasKey: Boolean(newKeyPin),
          location: newKeyPin ? 'Schlüsseltresor Haustür' : undefined,
          pinCode: newKeyPin || undefined
        },
        visitDays: newVisitDays,
        preferredTime: newTime,
        durationMinutes: 60,
        sgbXI_Services: services,
        sgbV_Services: [],
        requiresQualifiedNurse: false,
        allergiesNotes: `Pflegegrad ${newCareLevel} · ${newInsurance}`,
        vitalHistory: [],
        documents: {
          kundenfragebogen: true,
          leistungsvereinbarung: false,
          betreuungsvereinbarung: false,
          abtretungserklaerung: false,
          agb: false,
          vollmacht: false
        }
      };
      onAddClient(newClientObj);
      setSelectedClientId(newClientObj.id);
      confetti({ particleCount: 70, spread: 60, origin: { y: 0.7 } });
    }

    setIsAddModalOpen(false);
  };

  const daysOfWeek = ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'];

  return (
    <div className="space-y-6">
      {/* Top Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-black text-slate-900 tracking-tight">
              Klienten- & Patientenverwaltung
            </h1>
            <span className="bg-emerald-100 text-emerald-800 text-xs font-bold px-2.5 py-0.5 rounded-full">
              {clients.length} Pflegebedürftige
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Digitale Klientenakten, Pflegegrade 1–5, Besuchstage und § 45b / § 39 Budgets im Raum Wetzlar.
          </p>
        </div>

        <button
          onClick={openNewClientWizard}
          className="px-4 py-2.5 bg-brand-700 hover:bg-brand-800 text-white font-bold text-xs rounded-xl shadow-sm transition flex items-center gap-2"
        >
          <UserPlus className="w-4 h-4" />
          <span>Neuen Klienten aufnehmen</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs flex flex-wrap items-center justify-between gap-3">
        <div className="relative flex-1 min-w-[240px]">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            placeholder="Klient, Adresse in Wetzlar, Kasse suchen..."
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-800 focus:ring-brand-500"
          />
        </div>

        {/* Filter Care Level */}
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-slate-500">Pflegegrad:</span>
          <select
            value={filterCareLevel}
            onChange={e => setFilterCareLevel(e.target.value)}
            className="text-xs font-semibold bg-slate-50 border border-slate-200 rounded-xl px-2.5 py-2 text-slate-700"
          >
            <option value="all">Alle Grade (1-5)</option>
            <option value="1">Pflegegrad 1</option>
            <option value="2">Pflegegrad 2</option>
            <option value="3">Pflegegrad 3</option>
            <option value="4">Pflegegrad 4</option>
            <option value="5">Pflegegrad 5</option>
          </select>
        </div>

        {/* Filter Day */}
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-slate-500">Besuchstag:</span>
          <select
            value={filterDay}
            onChange={e => setFilterDay(e.target.value)}
            className="text-xs font-semibold bg-slate-50 border border-slate-200 rounded-xl px-2.5 py-2 text-slate-700"
          >
            <option value="all">Alle Wochentage</option>
            {daysOfWeek.map(d => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Main Grid: Client List on Left, Active Client Dossier on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Client List (5 cols) */}
        <div className="lg:col-span-5 space-y-2.5 max-h-[720px] overflow-y-auto pr-1">
          {filteredClients.map(client => {
            const isSelected = client.id === selectedClientId;
            return (
              <div
                key={client.id}
                onClick={() => setSelectedClientId(client.id)}
                className={`p-3.5 rounded-2xl border cursor-pointer transition text-xs space-y-2 ${
                  isSelected
                    ? 'bg-brand-50/80 border-brand-500 ring-2 ring-brand-500/20 shadow-xs'
                    : 'bg-white hover:bg-slate-50 border-slate-200'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div>
                    <div className="font-extrabold text-slate-900 text-sm">
                      {client.name}
                    </div>
                    <div className="text-[11px] text-slate-500 flex items-center gap-1 mt-0.5">
                      <MapPin className="w-3 h-3 text-slate-400" />
                      <span>{client.address}, Wetzlar</span>
                    </div>
                  </div>
                  <span className="text-xs font-black px-2 py-0.5 rounded-lg bg-teal-100 text-teal-800">
                    PG {client.careLevel}
                  </span>
                </div>

                <div className="flex items-center justify-between text-[11px] pt-1.5 border-t border-slate-100">
                  <div className="text-slate-600 font-medium">
                    {client.healthInsurance}
                  </div>
                  <div className="flex items-center gap-1 font-mono font-bold text-slate-700">
                    <Clock className="w-3 h-3 text-brand-600" />
                    <span>{client.preferredTime}</span>
                  </div>
                </div>

                {/* Days tags */}
                <div className="flex items-center gap-1">
                  {daysOfWeek.map(d => {
                    const isActive = client.visitDays.includes(d as any);
                    return (
                      <span
                        key={d}
                        className={`text-[9px] font-bold px-1.5 py-0.2 rounded ${
                          isActive
                            ? 'bg-brand-600 text-white'
                            : 'bg-slate-100 text-slate-300'
                        }`}
                      >
                        {d}
                      </span>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {/* Client Dossier View (7 cols) */}
        {selectedClient && (
          <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 shadow-xs p-6 space-y-6">
            {/* Header info */}
            <div className="flex items-start justify-between pb-4 border-b border-slate-200 gap-3">
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h2 className="text-xl font-black text-slate-900">{selectedClient.name}</h2>
                  <span className="bg-brand-600 text-white text-xs font-black px-2.5 py-0.5 rounded-lg">
                    Pflegegrad {selectedClient.careLevel}
                  </span>
                </div>
                <p className="text-xs text-slate-500 mt-1 flex items-center gap-2 flex-wrap">
                  <span>
                    📍 {selectedClient.address || 'Adresse noch nachtragen'}
                    {selectedClient.zip ? `, ${selectedClient.zip} ${selectedClient.city}` : ''}
                  </span>
                  {selectedClient.insuranceNumber && (
                    <>
                      <span>•</span>
                      <span>Vers.-Nr: {selectedClient.insuranceNumber}</span>
                    </>
                  )}
                </p>
              </div>

              <div className="text-right flex flex-col items-end gap-1.5">
                <button
                  type="button"
                  onClick={() => openEditClientWizard(selectedClient)}
                  className="px-3 py-1.5 bg-slate-100 hover:bg-brand-50 text-slate-700 hover:text-brand-700 border border-slate-200 hover:border-brand-300 rounded-lg text-xs font-bold inline-flex items-center gap-1.5 transition"
                >
                  <Pencil className="w-3.5 h-3.5" />
                  Bearbeiten
                </button>
                <span className="text-[11px] font-bold text-slate-600">
                  {selectedClient.healthInsurance || 'Kasse offen'}
                </span>
              </div>
            </div>

            {/* § 45b Budget Progress Bar */}
            <div className="bg-blue-50/70 border border-blue-200/80 rounded-xl p-3.5 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-blue-950">
                  § 45b SGB XI Entlastungsbetrag (Monatsbudget)
                </span>
                <span className="font-mono font-bold text-blue-800">
                  131,00 € / Monat verfügbar
                </span>
              </div>
              <div className="h-2 bg-white rounded-full overflow-hidden border border-blue-200">
                <div
                  className="h-full bg-brand-600 rounded-full transition-all"
                  style={{ width: selectedClient.documents?.abtretungserklaerung ? '100%' : '35%' }}
                />
              </div>
              <div className="flex items-center justify-between text-[11px] text-blue-800">
                <span>
                  {selectedClient.documents?.abtretungserklaerung
                    ? '✅ Direktabrechnung mit Pflegekasse aktiv (Abtretung liegt vor)'
                    : '⚠️ Abtretungserklärung fehlt noch für Kassen-Direktabrechnung'}
                </span>
                {selectedClient.sgbXI_Services.some(s => s.includes('§ 39')) && (
                  <span className="font-bold text-emerald-700">+ § 39 Verhinderungspflege</span>
                )}
              </div>
            </div>

            {/* Visit Days & Time schedule (Direct click toggle!) */}
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-2">
              <div className="flex items-center justify-between">
                <div className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-brand-600" />
                  <span>Geplante Besuchstage (anklicken zum Ändern)</span>
                </div>
                <div className="text-xs font-bold text-slate-800">
                  ⏰ {selectedClient.preferredTime} ({selectedClient.durationMinutes} Min.)
                </div>
              </div>
              <div className="flex items-center gap-1.5 pt-1">
                {daysOfWeek.map(d => {
                  const dayKey = d as 'Mo' | 'Di' | 'Mi' | 'Do' | 'Fr' | 'Sa' | 'So';
                  const isVisit = selectedClient.visitDays.includes(dayKey);
                  return (
                    <button
                      key={d}
                      type="button"
                      onClick={() => {
                        const updatedDays = isVisit
                          ? selectedClient.visitDays.filter(x => x !== dayKey)
                          : [...selectedClient.visitDays, dayKey];
                        onUpdateClient({ ...selectedClient, visitDays: updatedDays });
                      }}
                      className={`text-xs font-bold px-3 py-1.5 rounded-lg transition ${
                        isVisit
                          ? 'bg-brand-600 text-white shadow-xs hover:bg-brand-700'
                          : 'bg-white text-slate-400 border border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      {d}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Access & Key Safe & Contacts */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Box 1: Key Safe */}
              <div className="p-3.5 bg-amber-50/70 border border-amber-200/80 rounded-xl space-y-1.5">
                <div className="text-xs font-bold text-amber-900 flex items-center gap-1.5">
                  <Key className="w-3.5 h-3.5 text-amber-600" />
                  <span>Wohnungszugang & Schlüsseltresor</span>
                </div>
                {selectedClient.keyBox.hasKey ? (
                  <div className="text-xs">
                    <div className="font-mono font-bold text-amber-900 text-sm">
                      PIN: {selectedClient.keyBox.pinCode}
                    </div>
                    <div className="text-[11px] text-amber-800 mt-0.5">
                      {selectedClient.keyBox.location}
                    </div>
                  </div>
                ) : (
                  <div className="text-xs text-amber-800">
                    Kein Tresor hinterlegt. Patient oder Angehörige öffnen persönlich.
                  </div>
                )}
              </div>

              {/* Box 2: Emergency Contact */}
              <div className="p-3.5 bg-blue-50/70 border border-blue-200/80 rounded-xl space-y-1.5">
                <div className="text-xs font-bold text-blue-900 flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-blue-600" />
                  <span>Notfallkontakt & Bevollmächtigter</span>
                </div>
                {selectedClient.emergencyContact.name ? (
                  <div className="text-xs">
                    <div className="font-bold text-slate-800">
                      {selectedClient.emergencyContact.name}
                    </div>
                    <div className="text-[11px] text-blue-700 font-medium">
                      {selectedClient.emergencyContact.phone}{' '}
                      {selectedClient.emergencyContact.relation ? `(${selectedClient.emergencyContact.relation})` : ''}
                    </div>
                  </div>
                ) : (
                  <div className="text-xs text-slate-500">
                    {selectedClient.phone ? `Klienten-Tel.: ${selectedClient.phone}` : 'Noch kein Kontakt hinterlegt'}
                  </div>
                )}
              </div>
            </div>

            {/* Kundenakte (Echte Unterlagen aus Google Drive) */}
            {(() => {
              const cDocs = selectedClient.documents || {
                kundenfragebogen: false,
                leistungsvereinbarung: false,
                betreuungsvereinbarung: false,
                abtretungserklaerung: false,
                agb: false,
                vollmacht: false
              };
              const docLabels: { key: keyof ClientDocuments; label: string }[] = [
                { key: 'kundenfragebogen', label: 'Kundenfragebogen' },
                { key: 'leistungsvereinbarung', label: 'Leistungsvereinbarung' },
                { key: 'betreuungsvereinbarung', label: 'Betreuungsvereinbarung' },
                { key: 'abtretungserklaerung', label: 'Abtretungserklärung (Kasse)' },
                { key: 'agb', label: 'AGBs & Dokumentenerhalt' },
                { key: 'vollmacht', label: 'Vollmacht' }
              ];
              const count = docLabels.filter(d => cDocs[d.key]).length;
              const toggleClientDoc = (key: keyof ClientDocuments) => {
                onUpdateClient({
                  ...selectedClient,
                  documents: { ...cDocs, [key]: !cDocs[key] }
                });
              };
              return (
                <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-2.5">
                  <div className="flex items-center justify-between text-xs font-bold text-slate-800">
                    <span className="flex items-center gap-1.5">
                      <FileText className="w-4 h-4 text-brand-600" />
                      Kundenakte & Vertragsunterlagen
                    </span>
                    <span className="text-[11px] text-slate-500 font-semibold">
                      {count}/{docLabels.length} vorhanden
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {docLabels.map(d => {
                      const ok = cDocs[d.key];
                      return (
                        <button
                          key={d.key}
                          type="button"
                          onClick={() => toggleClientDoc(d.key)}
                          className={`text-[11px] font-medium px-2.5 py-1 rounded-lg border flex items-center gap-1.5 transition ${
                            ok
                              ? 'bg-emerald-50 text-emerald-800 border-emerald-200 hover:bg-emerald-100'
                              : 'bg-white text-slate-500 border-slate-200 hover:bg-slate-100'
                          }`}
                        >
                          <Check className={`w-3 h-3 ${ok ? 'text-emerald-600' : 'text-slate-300'}`} />
                          {d.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })()}

            {/* SGB XI Betreuungsleistungen */}
            <div className="space-y-3">
              <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                Leistungen SGB XI (§ 45b & § 39)
              </h3>
              
              <div className="space-y-2 text-xs">
                <div className="bg-emerald-50/60 border border-emerald-200 p-3 rounded-xl">
                  <div className="font-bold text-emerald-900 mb-1">
                    Betreuungs- & Entlastungsleistungen (Pflegekasse):
                  </div>
                  <ul className="list-disc list-inside space-y-0.5 text-emerald-800">
                    {selectedClient.sgbXI_Services.map((s, idx) => (
                      <li key={idx}>{s}</li>
                    ))}
                  </ul>
                </div>

                {selectedClient.sgbV_Services.length > 0 && (
                  <div className="bg-sky-50/60 border border-sky-200 p-3 rounded-xl">
                    <div className="font-bold text-sky-900 mb-1">
                      SGB V Häusliche Krankenpflege (Ärztliche Verordnung):
                    </div>
                    <ul className="list-disc list-inside space-y-0.5 text-sky-800">
                      {selectedClient.sgbV_Services.map((s, idx) => (
                        <li key={idx}>{s}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>

            {/* Medical Alert notes */}
            {selectedClient.allergiesNotes && (
              <div className="bg-rose-50 border border-rose-200 p-3.5 rounded-xl text-xs space-y-1">
                <div className="font-bold text-rose-800 flex items-center gap-1.5">
                  <ShieldAlert className="w-4 h-4 text-rose-600" />
                  <span>Wichtige medizinische Besonderheiten:</span>
                </div>
                <div className="text-rose-700 font-medium">
                  {selectedClient.allergiesNotes}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Gamification 3-Step Client Wizard */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full shadow-2xl border border-slate-200 overflow-hidden">
            {/* Wizard Header + Progress */}
            <div className="bg-gradient-to-r from-blue-900 to-blue-700 p-5 text-white">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-blue-200" />
                  <h2 className="text-base font-bold">
                    {editingClientId ? `${newName} bearbeiten` : 'Neuen Klienten aufnehmen'}
                  </h2>
                </div>
                <button
                  onClick={() => setIsAddModalOpen(false)}
                  className="text-blue-200 hover:text-white font-bold text-sm"
                >
                  ✕
                </button>
              </div>
              <div className="mt-3 flex items-center gap-2 text-[11px] text-blue-100">
                <span>Schritt {wizardStep} von 3</span>
                <div className="flex-1 h-2 bg-white/20 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-emerald-400 rounded-full transition-all duration-300"
                    style={{ width: `${(wizardStep / 3) * 100}%` }}
                  />
                </div>
                <span className="font-mono font-bold">{Math.round((wizardStep / 3) * 100)}%</span>
              </div>
            </div>

            <div className="p-6 space-y-5 text-xs">
              {wizardStep === 1 && (
                <div className="space-y-4">
                  <div className="font-bold text-sm text-slate-900">1. Person & Pflegekasse</div>
                  <div>
                    <label className="font-bold text-slate-700 block mb-1">Vor- & Nachname *</label>
                    <input
                      type="text"
                      value={newName}
                      onChange={e => setNewName(e.target.value)}
                      placeholder="z.B. Hildegard Becker"
                      className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-brand-600"
                      autoFocus
                    />
                  </div>
                  <div>
                    <label className="font-bold text-slate-700 block mb-1.5">Pflegegrad auswählen</label>
                    <div className="grid grid-cols-5 gap-2">
                      {([1, 2, 3, 4, 5] as const).map(pg => (
                        <button
                          key={pg}
                          type="button"
                          onClick={() => setNewCareLevel(pg)}
                          className={`py-2.5 rounded-xl border font-black transition ${
                            newCareLevel === pg
                              ? 'bg-brand-700 text-white border-brand-700 shadow-xs'
                              : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                          }`}
                        >
                          PG {pg}
                        </button>
                      ))}
                    </div>
                    <p className="text-[11px] text-emerald-700 font-medium mt-1.5">
                      ✅ 131,00 €/Monat Entlastungsbetrag (§ 45b SGB XI) verfügbar
                    </p>
                  </div>
                  <div>
                    <label className="font-bold text-slate-700 block mb-1.5">Pflegekasse</label>
                    <div className="flex flex-wrap gap-1.5 mb-2">
                      {['AOK Hessen', 'Techniker Krankenkasse', 'Barmer', 'DAK-Gesundheit', 'IKK classic'].map(k => (
                        <button
                          key={k}
                          type="button"
                          onClick={() => setNewInsurance(k)}
                          className={`px-2.5 py-1 rounded-lg border text-[11px] font-semibold transition ${
                            newInsurance === k
                              ? 'bg-brand-50 text-brand-800 border-brand-600'
                              : 'bg-white text-slate-600 border-slate-200'
                          }`}
                        >
                          {k}
                        </button>
                      ))}
                    </div>
                    <input
                      type="text"
                      value={newInsuranceNumber}
                      onChange={e => setNewInsuranceNumber(e.target.value)}
                      placeholder="Versichertennummer (optional, z.B. Z320311342)"
                      className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-mono"
                    />
                  </div>
                </div>
              )}

              {wizardStep === 2 && (
                <div className="space-y-4">
                  <div className="font-bold text-sm text-slate-900">
                    2. Adresse in Wetzlar & Zugang (automatische Karten-Ortung!)
                  </div>
                  <div>
                    <label className="font-bold text-slate-700 block mb-1">Straße & Hausnummer</label>
                    <input
                      type="text"
                      value={newAddress}
                      onChange={e => setNewAddress(e.target.value)}
                      placeholder="z.B. Nauborner Straße 42"
                      className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-brand-600"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="font-bold text-slate-700 block mb-1">PLZ</label>
                      <input
                        type="text"
                        value={newZip}
                        onChange={e => setNewZip(e.target.value)}
                        className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-mono"
                      />
                    </div>
                    <div>
                      <label className="font-bold text-slate-700 block mb-1">Ort</label>
                      <input
                        type="text"
                        value={newCity}
                        onChange={e => setNewCity(e.target.value)}
                        className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="font-bold text-slate-700 block mb-1">Telefonnummer</label>
                      <input
                        type="text"
                        value={newPhone}
                        onChange={e => setNewPhone(e.target.value)}
                        placeholder="06441 / ..."
                        className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                      />
                    </div>
                    <div>
                      <label className="font-bold text-slate-700 block mb-1">Schlüsseltresor PIN</label>
                      <input
                        type="text"
                        value={newKeyPin}
                        onChange={e => setNewKeyPin(e.target.value)}
                        placeholder="Optional"
                        className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-mono"
                      />
                    </div>
                  </div>
                </div>
              )}

              {wizardStep === 3 && (
                <div className="space-y-4">
                  <div className="font-bold text-sm text-slate-900">3. Besuchstage & Betreuungsart</div>
                  <div>
                    <label className="font-bold text-slate-700 block mb-1.5">Regelmäßige Besuchstage</label>
                    <div className="flex flex-wrap gap-1.5">
                      {daysOfWeek.map(d => {
                        const dayKey = d as 'Mo' | 'Di' | 'Mi' | 'Do' | 'Fr' | 'Sa' | 'So';
                        const active = newVisitDays.includes(dayKey);
                        return (
                          <button
                            key={d}
                            type="button"
                            onClick={() =>
                              setNewVisitDays(prev =>
                                active ? prev.filter(x => x !== dayKey) : [...prev, dayKey]
                              )
                            }
                            className={`px-3.5 py-2 rounded-xl font-bold border transition ${
                              active
                                ? 'bg-brand-700 text-white border-brand-700'
                                : 'bg-slate-50 text-slate-600 border-slate-200'
                            }`}
                          >
                            {d}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                  <div>
                    <label className="font-bold text-slate-700 block mb-1">Wunschzeitfenster</label>
                    <input
                      type="text"
                      value={newTime}
                      onChange={e => setNewTime(e.target.value)}
                      className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                    />
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                    <div>
                      <div className="font-bold text-slate-800">Auch § 39 Verhinderungspflege?</div>
                      <div className="text-[11px] text-slate-500">Zusätzlich zum § 45b Entlastungsbetrag</div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setNewHas39(!newHas39)}
                      className={`px-3 py-1.5 rounded-lg font-bold transition ${
                        newHas39 ? 'bg-emerald-600 text-white' : 'bg-white border border-slate-200 text-slate-600'
                      }`}
                    >
                      {newHas39 ? 'Ja, aktiv' : 'Nein'}
                    </button>
                  </div>
                </div>
              )}

              {/* Footer Buttons */}
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                {wizardStep > 1 ? (
                  <button
                    type="button"
                    onClick={() => setWizardStep((wizardStep - 1) as 1 | 2)}
                    className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl flex items-center gap-1.5"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    Zurück
                  </button>
                ) : (
                  <div />
                )}

                {wizardStep < 3 ? (
                  <button
                    type="button"
                    disabled={wizardStep === 1 && !newName.trim()}
                    onClick={() => setWizardStep((wizardStep + 1) as 2 | 3)}
                    className="px-5 py-2.5 bg-brand-700 hover:bg-brand-800 disabled:opacity-40 text-white font-bold rounded-xl flex items-center gap-1.5"
                  >
                    Weiter
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleCreateClient}
                    className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl flex items-center gap-1.5 shadow-sm"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    {editingClientId ? 'Änderungen speichern' : 'Klient anlegen!'}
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
