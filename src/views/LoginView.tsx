import React, { useState } from 'react';
import { Lock, ShieldCheck, Car, Building2, ArrowRight, Globe, Download, Smartphone, Eye, EyeOff } from 'lucide-react';
import { Employee } from '../types';
import { triggerPwaInstall } from '../lib/pwaInstall';

export interface AuthSession {
  role: 'admin' | 'driver';
  userName: string;
  employeeId?: string;
}

interface LoginViewProps {
  employees: Employee[];
  adminPassword?: string;
  onLogin: (session: AuthSession) => void;
  onOpenWebsite: () => void;
}

export const LoginView: React.FC<LoginViewProps> = ({
  employees,
  adminPassword,
  onLogin,
  onOpenWebsite
}) => {
  const [loginMode, setLoginMode] = useState<'admin' | 'driver'>('admin');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [selectedEmployeeId, setSelectedEmployeeId] = useState(
    employees.find(e => e.id !== 'emp-1' && e.status === 'active')?.id || employees[0]?.id || ''
  );
  const [driverPin, setDriverPin] = useState('');
  const [error, setError] = useState('');
  const [installHint, setInstallHint] = useState<string | null>(null);

  const isIos =
    typeof navigator !== 'undefined' && /iPhone|iPad|iPod/i.test(navigator.userAgent);

  const handleInstallClick = async (targetRole: 'admin' | 'driver') => {
    setLoginMode(targetRole);
    if (isIos) {
      setInstallHint(
        targetRole === 'driver'
          ? 'Auf dem iPhone gibt es keinen direkten Download-Button: 1) Tippe in Safari/Chrome auf das Teilen-Symbol (Viereck mit Pfeil nach oben ↑). 2) Wähle „Zum Home-Bildschirm“ → „Hinzufügen“. 3) Öffne danach die App vom Startbildschirm und melde dich einmalig mit deiner PIN an.'
          : 'Auf dem iPhone: 1) Tippe auf das Teilen-Symbol (Viereck mit Pfeil ↑). 2) Wähle „Zum Home-Bildschirm“ → „Hinzufügen“. 3) Danach mit deinem Passwort anmelden.'
      );
      return;
    }
    const result = await triggerPwaInstall();
    if (result === 'manual') {
      setInstallHint(
        targetRole === 'driver'
          ? 'Pfleger-App installieren: In Chrome oben rechts auf Menü (⋮) → „App installieren“ bzw. „Zum Startbildschirm hinzufügen“ tippen. Danach einmalig mit deiner PIN anmelden.'
          : 'Leitungs-App installieren: In Chrome oben rechts auf Menü (⋮) → „App installieren“ tippen. Danach mit Ihrem Passwort anmelden.'
      );
    } else if (result === 'accepted') {
      setInstallHint('A-CURA App wird auf Ihrem Startbildschirm installiert.');
    }
  };

  const handleAdminSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = password.trim().toLowerCase();
    const customPass = (adminPassword || '').trim().toLowerCase();
    if (
      (customPass && cleaned === customPass) ||
      cleaned === 'acura2026' ||
      cleaned === 'mehtap2026'
    ) {
      setError('');
      onLogin({ role: 'admin', userName: 'Mehtap Sarac', employeeId: 'emp-1' });
    } else {
      setError('Falsches Passwort. Bitte prüfen Sie Ihre Zugangsdaten.');
    }
  };

  const handleDriverSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const emp = employees.find(x => x.id === selectedEmployeeId);
    if (!emp) return;
    const expectedPin = emp.pin || '1234';
    if (driverPin.trim() === expectedPin) {
      setError('');
      onLogin({ role: 'driver', userName: emp.name, employeeId: emp.id });
    } else {
      setError(`Ungültige Fahrer-PIN für ${emp.name}.`);
    }
  };

  return (
    <div className="min-h-screen bg-[#f5f7fa] flex flex-col justify-center items-center p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-[0_8px_24px_rgba(0,0,0,0.06)] border border-slate-200/90 overflow-hidden">
        {/* Top CI Header */}
        <div className="bg-brand-800 px-6 py-7 text-white text-center border-b border-brand-900/20">
          <div className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-white/15 mb-3">
            <ShieldCheck className="w-6 h-6 text-white" strokeWidth={1.6} />
          </div>
          <h1 className="text-2xl font-semibold tracking-tight">A-CURA Cockpit</h1>
          <p className="text-blue-100 text-sm mt-1">
            Betreuungsdienst Mehtap Sarac · Lahnstraße 45, 35606 Solms
          </p>
        </div>

        {/* App Download Box für Leitung & Pfleger (Ganz oben!) */}
        <div className="p-4 sm:px-6 bg-slate-50/90 border-b border-slate-200 space-y-2.5">
          <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800">
            <Smartphone className="w-4 h-4 text-blue-700" />
            <span>
              {isIos
                ? 'App auf dem iPhone zum Home-Bildschirm hinzufügen'
                : 'App direkt auf dem Startbildschirm speichern'}
            </span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => handleInstallClick('admin')}
              className="p-2.5 rounded-xl border border-blue-200 bg-blue-50/80 hover:bg-blue-100 text-blue-900 text-left transition flex items-center gap-2"
            >
              <Download className="w-4 h-4 text-blue-700 shrink-0" />
              <div>
                <div className="text-[11px] font-bold leading-tight">Leitungs-Version</div>
                <div className="text-[10px] text-blue-700">Für Mehtap / Büro</div>
              </div>
            </button>
            <button
              type="button"
              onClick={() => handleInstallClick('driver')}
              className="p-2.5 rounded-xl border border-emerald-200 bg-emerald-50/80 hover:bg-emerald-100 text-emerald-900 text-left transition flex items-center gap-2"
            >
              <Download className="w-4 h-4 text-emerald-700 shrink-0" />
              <div>
                <div className="text-[11px] font-bold leading-tight">Pfleger-Version</div>
                <div className="text-[10px] text-emerald-700">Für Fahrer im Auto</div>
              </div>
            </button>
          </div>
          {installHint && (
            <div className="p-2.5 rounded-xl bg-white border border-slate-200 text-[11px] text-slate-700 leading-relaxed">
              {installHint}
            </div>
          )}
        </div>

        {/* Mode Switch */}
        <div className="grid grid-cols-2 border-b border-slate-200 bg-slate-50/70">
          <button
            type="button"
            onClick={() => {
              setLoginMode('admin');
              setError('');
            }}
            className={`py-3 text-sm font-semibold flex items-center justify-center gap-2 transition ${
              loginMode === 'admin'
                ? 'bg-white text-blue-700 border-b-2 border-blue-700'
                : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            <Building2 className="w-4 h-4" />
            Büro & Leitung
          </button>
          <button
            type="button"
            onClick={() => {
              setLoginMode('driver');
              setError('');
            }}
            className={`py-3 text-sm font-semibold flex items-center justify-center gap-2 transition ${
              loginMode === 'driver'
                ? 'bg-white text-blue-700 border-b-2 border-blue-700'
                : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            <Car className="w-4 h-4" />
            Pfleger-App (Auto)
          </button>
        </div>

        <div className="p-6">
          {error && (
            <div className="mb-4 p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm">
              {error}
            </div>
          )}

          {loginMode === 'admin' ? (
            <form onSubmit={handleAdminSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1.5">
                  Zugang
                </label>
                <input
                  type="text"
                  readOnly
                  value="Mehtap Sarac (Geschäftsführung)"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 bg-slate-50 text-slate-700 text-sm font-medium"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1.5">
                  Passwort
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    autoCapitalize="none"
                    autoCorrect="off"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    placeholder="Passwort eingeben..."
                    className="w-full pl-10 pr-10 py-2.5 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none text-sm"
                    autoFocus
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(prev => !prev)}
                    className="absolute right-3 top-2.5 text-slate-400 hover:text-slate-600 p-0.5"
                    title={showPassword ? 'Passwort verbergen' : 'Passwort anzeigen'}
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
              <button
                type="submit"
                className="w-full py-2.5 px-4 bg-blue-700 hover:bg-blue-800 text-white font-semibold rounded-lg shadow-sm flex items-center justify-center gap-2 transition"
              >
                Anmelden
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          ) : (
            <form onSubmit={handleDriverSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1.5">
                  Mitarbeiter/in auswählen
                </label>
                <select
                  value={selectedEmployeeId}
                  onChange={e => setSelectedEmployeeId(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-slate-800 text-sm focus:ring-2 focus:ring-blue-600 outline-none"
                >
                  {employees
                    .filter(e => e.id !== 'emp-1')
                    .map(emp => (
                      <option key={emp.id} value={emp.id}>
                        {emp.name} ({emp.role})
                      </option>
                    ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1.5">
                  Fahrer-PIN
                </label>
                <input
                  type="password"
                  inputMode="numeric"
                  value={driverPin}
                  onChange={e => setDriverPin(e.target.value)}
                  placeholder="4-stellige PIN..."
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-600 outline-none text-sm"
                />
              </div>
              <button
                type="submit"
                className="w-full py-2.5 px-4 bg-blue-700 hover:bg-blue-800 text-white font-semibold rounded-lg shadow-sm flex items-center justify-center gap-2 transition"
              >
                Tagestour starten
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}

          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
            <span>DSGVO-geschützt · IK 460616286</span>
            <button
              type="button"
              onClick={onOpenWebsite}
              className="inline-flex items-center gap-1 text-blue-700 hover:underline font-medium"
            >
              <Globe className="w-3.5 h-3.5" />
              Öffentliche Website
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
