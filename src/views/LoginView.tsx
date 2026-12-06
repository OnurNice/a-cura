import React, { useState } from 'react';
import { Lock, ShieldCheck, Car, Building2, ArrowRight, Globe, Download, Smartphone } from 'lucide-react';
import { Employee } from '../types';
import { triggerPwaInstall } from '../lib/pwaInstall';

export interface AuthSession {
  role: 'admin' | 'driver';
  userName: string;
  employeeId?: string;
}

interface LoginViewProps {
  employees: Employee[];
  onLogin: (session: AuthSession) => void;
  onOpenWebsite: () => void;
}

export const LoginView: React.FC<LoginViewProps> = ({
  employees,
  onLogin,
  onOpenWebsite
}) => {
  const [loginMode, setLoginMode] = useState<'admin' | 'driver'>('admin');
  const [password, setPassword] = useState('');
  const [selectedEmployeeId, setSelectedEmployeeId] = useState(
    employees.find(e => e.id !== 'emp-1' && e.status === 'active')?.id || employees[0]?.id || ''
  );
  const [driverPin, setDriverPin] = useState('');
  const [error, setError] = useState('');
  const [installHint, setInstallHint] = useState<string | null>(null);

  const handleInstallClick = async (targetRole: 'admin' | 'driver') => {
    setLoginMode(targetRole);
    const result = await triggerPwaInstall();
    if (result === 'manual') {
      setInstallHint(
        targetRole === 'driver'
          ? 'Pfleger-App installieren: In Chrome oben rechts auf ⋮ → „App installieren“ tippen (iPhone: Teilen □↑ → „Zum Home-Bildschirm“). Danach PIN 1234 nutzen!'
          : 'Leitungs-App installieren: In Chrome oben rechts auf ⋮ → „App installieren“ tippen (iPhone: Teilen □↑ → „Zum Home-Bildschirm“). Danach mit acura2026 anmelden!'
      );
    } else if (result === 'accepted') {
      setInstallHint('✅ A-CURA App wird auf deinem Startbildschirm installiert!');
    }
  };

  const handleAdminSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password.trim() === 'acura2026' || password.trim() === 'mehtap2026') {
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
    if (driverPin.trim() === '1234' || driverPin.trim() === '2026') {
      setError('');
      onLogin({ role: 'driver', userName: emp.name, employeeId: emp.id });
    } else {
      setError('Ungültige Fahrer-PIN.');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center items-center p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
        {/* Top CI Header */}
        <div className="bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 px-6 py-7 text-white text-center">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-white/15 backdrop-blur mb-3">
            <ShieldCheck className="w-7 h-7 text-white" />
          </div>
          <h1 className="text-2xl font-bold tracking-tight">A-CURA Cockpit</h1>
          <p className="text-blue-100 text-sm mt-1">
            Betreuungsdienst Mehtap Sarac · Ostendstr. 10, Wetzlar
          </p>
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
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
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
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
                  Passwort
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                  <input
                    type="password"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    placeholder="Passwort eingeben..."
                    className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none text-sm"
                    autoFocus
                  />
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
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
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
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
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

          {/* App Download Box für Leitung & Pfleger */}
          <div className="mt-5 pt-4 border-t border-slate-100 space-y-2.5">
            <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800">
              <Smartphone className="w-4 h-4 text-blue-700" />
              <span>App direkt aufs Handy herunterladen</span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => handleInstallClick('admin')}
                className="p-2.5 rounded-xl border border-blue-200 bg-blue-50/70 hover:bg-blue-100 text-blue-900 text-left transition flex items-center gap-2"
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
                className="p-2.5 rounded-xl border border-emerald-200 bg-emerald-50/70 hover:bg-emerald-100 text-emerald-900 text-left transition flex items-center gap-2"
              >
                <Download className="w-4 h-4 text-emerald-700 shrink-0" />
                <div>
                  <div className="text-[11px] font-bold leading-tight">Pfleger-Version</div>
                  <div className="text-[10px] text-emerald-700">Für Fahrer im Auto</div>
                </div>
              </button>
            </div>
            {installHint && (
              <div className="p-2.5 rounded-xl bg-slate-100 border border-slate-200 text-[11px] text-slate-700 leading-relaxed">
                {installHint}
              </div>
            )}
          </div>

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
