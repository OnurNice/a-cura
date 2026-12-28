import React, { useEffect, useState } from 'react';
import {
  Settings,
  CheckSquare,
  StickyNote,
  Building2,
  KeyRound,
  Plus,
  Trash2,
  CheckCircle2,
  RotateCcw,
  Mail,
  ExternalLink,
  AlertCircle,
  Loader2,
  Eye,
  EyeOff
} from 'lucide-react';
import { AppSettings, Employee } from '../types';
import { DEFAULT_APP_SETTINGS } from '../services/storage';

interface SettingsViewProps {
  settings: AppSettings;
  employees: Employee[];
  onSaveSettings: (next: AppSettings) => void;
  onUpdateEmployee: (emp: Employee) => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({
  settings,
  employees,
  onSaveSettings,
  onUpdateEmployee
}) => {
  const [draft, setDraft] = useState<AppSettings>(settings);
  const [newActivity, setNewActivity] = useState('');
  const [newQuickNote, setNewQuickNote] = useState('');
  const [savedBanner, setSavedBanner] = useState(false);

  // E-Mail-Versand (Google Workspace SMTP)
  const [smtpUser, setSmtpUser] = useState(settings.email || 'sarac@a-cura.de');
  const [smtpFromName, setSmtpFromName] = useState(`A-CURA – ${settings.ownerName || 'Mehtap Sarac'}`);
  const [smtpAppPassword, setSmtpAppPassword] = useState('');
  const [showSmtpPw, setShowSmtpPw] = useState(false);
  const [smtpStatus, setSmtpStatus] = useState<{
    configured: boolean;
    user: string;
    fromName: string;
  } | null>(null);
  const [smtpSaving, setSmtpSaving] = useState(false);
  const [smtpFeedback, setSmtpFeedback] = useState<{ ok: boolean; msg: string } | null>(null);

  useEffect(() => {
    fetch('/api/email/status', { cache: 'no-store' })
      .then(r => (r.ok ? r.json() : null))
      .then(data => {
        if (!data) return;
        const st = data as { configured: boolean; user: string; fromName: string };
        setSmtpStatus(st);
        if (st.user) setSmtpUser(st.user);
        if (st.fromName) setSmtpFromName(st.fromName);
      })
      .catch(() => undefined);
  }, []);

  const handleSaveSmtp = async () => {
    setSmtpSaving(true);
    setSmtpFeedback(null);
    try {
      const res = await fetch('/api/email/config', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          user: smtpUser.trim() || 'sarac@a-cura.de',
          fromName: smtpFromName.trim() || `A-CURA – ${settings.ownerName || 'Mehtap Sarac'}`,
          appPassword: smtpAppPassword
        })
      });
      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        user?: string;
        fromName?: string;
        error?: string;
      };
      if (!res.ok || !data.ok) {
        setSmtpFeedback({
          ok: false,
          msg: data.error || 'Verbindungstest fehlgeschlagen.'
        });
        return;
      }
      setSmtpStatus({
        configured: true,
        user: data.user || smtpUser,
        fromName: data.fromName || smtpFromName
      });
      setSmtpAppPassword('');
      setSmtpFeedback({
        ok: true,
        msg: `✓ Verbunden mit ${data.user || smtpUser}! E-Mails inkl. PDF werden ab sofort automatisch versendet.`
      });
    } catch {
      setSmtpFeedback({
        ok: false,
        msg: 'Netzwerkfehler beim Testen der Verbindung.'
      });
    } finally {
      setSmtpSaving(false);
    }
  };

  useEffect(() => {
    setDraft(prev => (JSON.stringify(prev) === JSON.stringify(settings) ? prev : settings));
  }, [settings]);

  const commitSettings = (next: AppSettings) => {
    setDraft(next);
    onSaveSettings(next);
    setSavedBanner(true);
    window.setTimeout(() => setSavedBanner(false), 2500);
  };

  const handleAddActivity = () => {
    const val = newActivity.trim();
    if (!val || draft.checklistActivities.includes(val)) return;
    commitSettings({
      ...draft,
      checklistActivities: [...draft.checklistActivities, val]
    });
    setNewActivity('');
  };

  const handleRemoveActivity = (item: string) => {
    commitSettings({
      ...draft,
      checklistActivities: draft.checklistActivities.filter(x => x !== item)
    });
  };

  const handleAddQuickNote = () => {
    const val = newQuickNote.trim();
    if (!val || draft.clientQuickNotes.includes(val)) return;
    commitSettings({
      ...draft,
      clientQuickNotes: [...draft.clientQuickNotes, val]
    });
    setNewQuickNote('');
  };

  const handleRemoveQuickNote = (item: string) => {
    commitSettings({
      ...draft,
      clientQuickNotes: draft.clientQuickNotes.filter(x => x !== item)
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
              App-Einstellungen & Vorlagen
            </h1>
            <span className="bg-brand-100 text-brand-800 text-xs font-bold px-2.5 py-0.5 rounded-full">
              Für Mehtap
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Passe Checklisten, Schnellnotizen, Briefkopf, § 45b-Budget und PINs direkt selbst an – alle Änderungen gelten sofort für alle Handys.
          </p>
        </div>

        <button
          type="button"
          onClick={() => commitSettings(draft)}
          className="px-4 py-2.5 bg-brand-700 hover:bg-brand-800 text-white font-bold text-xs rounded-xl shadow-sm inline-flex items-center gap-2 transition"
        >
          <CheckCircle2 className="w-4 h-4" />
          <span>Einstellungen speichern</span>
        </button>
      </div>

      {savedBanner && (
        <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-xs font-bold text-emerald-900 flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          <span>Gespeichert & mit allen Geräten synchronisiert!</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* 1. Leistungs-Checkliste der Fahrerinnen */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-5 space-y-4">
          <div className="flex items-center gap-2">
            <CheckSquare className="w-4 h-4 text-brand-600" />
            <h2 className="text-sm font-bold text-slate-900">
              Leistungs-Checkliste in der Handy-App
            </h2>
          </div>
          <p className="text-xs text-slate-500">
            Diese Punkte können Viktoriia & Liudmyla vor der Kunden-Unterschrift abhaken.
          </p>

          <div className="flex gap-2">
            <input
              type="text"
              value={newActivity}
              onChange={e => setNewActivity(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleAddActivity()}
              placeholder="Neue Leistung z. B. Fenster putzen..."
              className="flex-1 px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs"
            />
            <button
              type="button"
              onClick={handleAddActivity}
              className="px-3 py-2 bg-brand-700 hover:bg-brand-800 text-white font-bold rounded-xl text-xs inline-flex items-center gap-1"
            >
              <Plus className="w-3.5 h-3.5" />
              Hinzufügen
            </button>
          </div>

          <div className="space-y-1.5">
            {draft.checklistActivities.map(item => (
              <div
                key={item}
                className="flex items-center justify-between px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs"
              >
                <span className="font-medium text-slate-800">{item}</span>
                <button
                  type="button"
                  onClick={() => handleRemoveActivity(item)}
                  className="text-slate-400 hover:text-rose-600 p-1"
                  title="Entfernen"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* 2. Klienten Schnell-Notizen */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-5 space-y-4">
          <div className="flex items-center gap-2">
            <StickyNote className="w-4 h-4 text-amber-600" />
            <h2 className="text-sm font-bold text-slate-900">
              Schnell-Notizen bei Klienten
            </h2>
          </div>
          <p className="text-xs text-slate-500">
            Diese Buttons erscheinen beim Anlegen/Bearbeiten eines Klienten unter „Notiz zu Besuchszeiten“.
          </p>

          <div className="flex gap-2">
            <input
              type="text"
              value={newQuickNote}
              onChange={e => setNewQuickNote(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleAddQuickNote()}
              placeholder="Neuer Schnell-Button z. B. Schlüssel bei Nachbar..."
              className="flex-1 px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs"
            />
            <button
              type="button"
              onClick={handleAddQuickNote}
              className="px-3 py-2 bg-amber-600 hover:bg-amber-700 text-white font-bold rounded-xl text-xs inline-flex items-center gap-1"
            >
              <Plus className="w-3.5 h-3.5" />
              Hinzufügen
            </button>
          </div>

          <div className="space-y-1.5">
            {draft.clientQuickNotes.map(item => (
              <div
                key={item}
                className="flex items-center justify-between px-3 py-2 bg-amber-50/70 border border-amber-200 rounded-xl text-xs"
              >
                <span className="font-semibold text-amber-950">{item}</span>
                <button
                  type="button"
                  onClick={() => handleRemoveQuickNote(item)}
                  className="text-amber-600 hover:text-rose-600 p-1"
                  title="Entfernen"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* 3. Firmendaten & Briefkopf für Leistungsnachweise */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-5 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Building2 className="w-4 h-4 text-brand-600" />
              <h2 className="text-sm font-bold text-slate-900">
                Firmendaten, Briefkopf & § 45b-Satz
              </h2>
            </div>
            <button
              type="button"
              onClick={() => commitSettings(DEFAULT_APP_SETTINGS)}
              className="text-[11px] font-semibold text-slate-500 hover:text-slate-800 inline-flex items-center gap-1"
            >
              <RotateCcw className="w-3 h-3" />
              Standard
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div>
              <label className="font-bold text-slate-600 block mb-1">Firmenname</label>
              <input
                type="text"
                value={draft.companyName}
                onChange={e => setDraft({ ...draft, companyName: e.target.value })}
                className="w-full p-2 bg-slate-50 border border-slate-200 rounded-xl"
              />
            </div>
            <div>
              <label className="font-bold text-slate-600 block mb-1">Inhaberin / Leitung</label>
              <input
                type="text"
                value={draft.ownerName}
                onChange={e => setDraft({ ...draft, ownerName: e.target.value })}
                className="w-full p-2 bg-slate-50 border border-slate-200 rounded-xl"
              />
            </div>
            <div>
              <label className="font-bold text-slate-600 block mb-1">Straße & Hausnummer</label>
              <input
                type="text"
                value={draft.address}
                onChange={e => setDraft({ ...draft, address: e.target.value })}
                placeholder="z. B. Lahnstraße 45"
                className="w-full p-2 bg-slate-50 border border-slate-200 rounded-xl"
              />
            </div>
            <div className="grid grid-cols-3 gap-2">
              <div>
                <label className="font-bold text-slate-600 block mb-1">PLZ</label>
                <input
                  type="text"
                  value={draft.zip}
                  onChange={e => setDraft({ ...draft, zip: e.target.value })}
                  className="w-full p-2 bg-slate-50 border border-slate-200 rounded-xl"
                />
              </div>
              <div className="col-span-2">
                <label className="font-bold text-slate-600 block mb-1">Ort</label>
                <input
                  type="text"
                  value={draft.city}
                  onChange={e => setDraft({ ...draft, city: e.target.value })}
                  className="w-full p-2 bg-slate-50 border border-slate-200 rounded-xl"
                />
              </div>
            </div>
            <div>
              <label className="font-bold text-slate-600 block mb-1">Telefon</label>
              <input
                type="text"
                value={draft.phone}
                onChange={e => setDraft({ ...draft, phone: e.target.value })}
                className="w-full p-2 bg-slate-50 border border-slate-200 rounded-xl"
              />
            </div>
            <div>
              <label className="font-bold text-slate-600 block mb-1">IK-Nummer</label>
              <input
                type="text"
                value={draft.ikNumber}
                onChange={e => setDraft({ ...draft, ikNumber: e.target.value })}
                className="w-full p-2 bg-slate-50 border border-slate-200 rounded-xl font-mono"
              />
            </div>
            <div>
              <label className="font-bold text-slate-600 block mb-1">§ 45b Budget (€ / Monat)</label>
              <input
                type="number"
                value={draft.budget45bEuro}
                onChange={e => setDraft({ ...draft, budget45bEuro: Number(e.target.value) || 131 })}
                className="w-full p-2 bg-slate-50 border border-slate-200 rounded-xl font-mono font-bold"
              />
            </div>
            <div>
              <label className="font-bold text-slate-600 block mb-1">E-Mail</label>
              <input
                type="email"
                value={draft.email}
                onChange={e => setDraft({ ...draft, email: e.target.value })}
                className="w-full p-2 bg-slate-50 border border-slate-200 rounded-xl"
              />
            </div>
            <div>
              <label className="font-bold text-slate-600 block mb-1">Steuernummer</label>
              <input
                type="text"
                value={draft.taxNumber || ''}
                onChange={e => setDraft({ ...draft, taxNumber: e.target.value })}
                placeholder="039 863 63051"
                className="w-full p-2 bg-slate-50 border border-slate-200 rounded-xl font-mono"
              />
            </div>
            <div className="sm:col-span-2 pt-2 border-t border-slate-100">
              <div className="text-[11px] font-bold text-brand-700 mb-2">
                Bankverbindung (erscheint auf der Rechnung für die Pflegekasse)
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <input
                  type="text"
                  value={draft.bankName || ''}
                  onChange={e => setDraft({ ...draft, bankName: e.target.value })}
                  placeholder="Bankname (z. B. Sparkasse Wetzlar)"
                  className="w-full p-2 bg-slate-50 border border-slate-200 rounded-xl"
                />
                <input
                  type="text"
                  value={draft.bankIban || ''}
                  onChange={e => setDraft({ ...draft, bankIban: e.target.value })}
                  placeholder="IBAN (DE...)"
                  className="w-full p-2 bg-slate-50 border border-slate-200 rounded-xl font-mono"
                />
                <input
                  type="text"
                  value={draft.bankBic || ''}
                  onChange={e => setDraft({ ...draft, bankBic: e.target.value })}
                  placeholder="BIC"
                  className="w-full p-2 bg-slate-50 border border-slate-200 rounded-xl font-mono"
                />
              </div>
            </div>
          </div>
        </div>

        {/* 4. Passwort & Mitarbeiter-PINs */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-5 space-y-4">
          <div className="flex items-center gap-2">
            <KeyRound className="w-4 h-4 text-brand-600" />
            <h2 className="text-sm font-bold text-slate-900">
              Zugänge & Mitarbeiter-PINs
            </h2>
          </div>

          <div className="text-xs">
            <label className="font-bold text-slate-600 block mb-1">
              Neues Büro-Passwort für Mehtap (leer lassen = Standard behalten)
            </label>
            <input
              type="text"
              value={draft.adminPassword}
              onChange={e => setDraft({ ...draft, adminPassword: e.target.value })}
              placeholder="z. B. neues Passwort eingeben..."
              className="w-full p-2 bg-slate-50 border border-slate-200 rounded-xl"
            />
          </div>

          <div className="space-y-2 pt-1">
            <div className="text-xs font-bold text-slate-700">Fahrer-PINs (4-stellig):</div>
            {employees
              .filter(e => e.id !== 'emp-1')
              .map(emp => (
                <div
                  key={emp.id}
                  className="flex items-center justify-between gap-3 p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs"
                >
                  <div>
                    <div className="font-bold text-slate-900">{emp.name}</div>
                    <div className="text-[10px] text-slate-500">{emp.role}</div>
                  </div>
                  <input
                    type="text"
                    maxLength={6}
                    value={emp.pin || ''}
                    onChange={e => onUpdateEmployee({ ...emp, pin: e.target.value })}
                    placeholder="PIN"
                    className="w-24 px-2.5 py-1.5 bg-white border border-slate-200 rounded-lg font-mono font-bold text-center"
                  />
                </div>
              ))}
          </div>
        </div>

        {/* 5. E-Mail-Versand (sarac@a-cura.de) */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-xs p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-brand-600" />
              <h2 className="text-sm font-bold text-slate-900">
                Automatischer E-Mail-Versand (mit PDF-Anhang)
              </h2>
            </div>
            <span
              className={`px-2.5 py-1 rounded-full text-[11px] font-bold border ${
                smtpStatus?.configured
                  ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                  : 'bg-amber-50 text-amber-800 border-amber-200'
              }`}
            >
              {smtpStatus?.configured
                ? `✓ Verbunden (${smtpStatus.user})`
                : 'Noch nicht eingerichtet'}
            </span>
          </div>

          <div className="p-3.5 rounded-xl bg-brand-50/70 border border-brand-200 text-xs text-slate-700 space-y-1.5 leading-relaxed">
            <div className="font-bold text-brand-950">
              Einmalige Einrichtung (ca. 2 Minuten):
            </div>
            <ol className="list-decimal list-inside space-y-1 text-[11px]">
              <li>
                Öffne dein Google-Konto für <strong>sarac@a-cura.de</strong> unter{' '}
                <a
                  href="https://myaccount.google.com/apppasswords"
                  target="_blank"
                  rel="noreferrer"
                  className="text-brand-700 font-bold underline inline-flex items-center gap-0.5"
                >
                  myaccount.google.com/apppasswords
                  <ExternalLink className="w-3 h-3" />
                </a>{' '}
                (falls nicht sichtbar: zuerst 2-Faktor-Authentifizierung aktivieren).
              </li>
              <li>
                Vergib als Namen z. B. <strong>A-CURA App</strong> und klicke auf{' '}
                <strong>Erstellen</strong>.
              </li>
              <li>
                Kopiere den <strong>16-stelligen Code</strong> unten rein und klicke auf{' '}
                <strong>Speichern &amp; Verbindung testen</strong>. Das Passwort wird verschlüsselt gespeichert und nie wieder angezeigt.
              </li>
            </ol>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
            <div>
              <label className="font-bold text-slate-600 block mb-1">Absender-E-Mail</label>
              <input
                type="email"
                value={smtpUser}
                onChange={e => setSmtpUser(e.target.value)}
                placeholder="sarac@a-cura.de"
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
              />
            </div>
            <div>
              <label className="font-bold text-slate-600 block mb-1">Absender-Name</label>
              <input
                type="text"
                value={smtpFromName}
                onChange={e => setSmtpFromName(e.target.value)}
                placeholder="A-CURA – Mehtap Sarac"
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
              />
            </div>
            <div>
              <label className="font-bold text-slate-600 block mb-1">
                Google App-Passwort (16 Zeichen)
              </label>
              <div className="relative">
                <input
                  type={showSmtpPw ? 'text' : 'password'}
                  value={smtpAppPassword}
                  onChange={e => setSmtpAppPassword(e.target.value)}
                  placeholder="abcd efgh ijkl mnop"
                  className="w-full p-2.5 pr-9 bg-slate-50 border border-slate-200 rounded-xl font-mono"
                />
                <button
                  type="button"
                  onClick={() => setShowSmtpPw(prev => !prev)}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                  title={showSmtpPw ? 'Verbergen' : 'Anzeigen'}
                >
                  {showSmtpPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              disabled={smtpSaving || smtpAppPassword.replace(/\s+/g, '').length < 12}
              onClick={handleSaveSmtp}
              className="px-4 py-2.5 bg-brand-700 hover:bg-brand-800 disabled:opacity-45 text-white font-bold text-xs rounded-xl inline-flex items-center gap-2 shadow-sm transition"
            >
              {smtpSaving ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Prüfe Verbindung…</span>
                </>
              ) : (
                <>
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Speichern &amp; Verbindung testen</span>
                </>
              )}
            </button>
            {smtpStatus?.configured && (
              <span className="text-[11px] text-slate-500">
                Gesendet-Kopien landen automatisch im Ordner „Gesendet“ von {smtpStatus.user}.
              </span>
            )}
          </div>

          {smtpFeedback && (
            <div
              className={`p-3 rounded-xl border text-xs font-bold flex items-center gap-2 ${
                smtpFeedback.ok
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                  : 'bg-rose-50 border-rose-200 text-rose-800'
              }`}
            >
              {smtpFeedback.ok ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              ) : (
                <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
              )}
              <span>{smtpFeedback.msg}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
