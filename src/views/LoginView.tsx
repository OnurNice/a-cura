import React, { useState } from 'react';
import { Lock, ShieldCheck, Car, Building2, ArrowRight, Globe } from 'lucide-react';
import { Employee } from '../types';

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

          <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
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
