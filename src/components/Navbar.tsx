import React, { useState } from 'react';
import { HeartHandshake, RotateCcw, LogOut, Bell, RefreshCw } from 'lucide-react';
import { AuthSession } from '../views/LoginView';
import { AppNotification } from '../types';

interface NavbarProps {
  currentMode: 'app' | 'website';
  onChangeMode: (mode: 'app' | 'website') => void;
  onResetData: () => void;
  activeToursCount: number;
  authSession?: AuthSession | null;
  onLogout?: () => void;
  notifications?: AppNotification[];
  onMarkNotificationRead?: (id: string) => void;
  onOpenAbsenceTab?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentMode,
  onChangeMode,
  onResetData,
  authSession,
  onLogout,
  notifications = [],
  onMarkNotificationRead,
  onOpenAbsenceTab
}) => {
  const [notifOpen, setNotifOpen] = useState(false);
  const adminNotifs = notifications.filter(n => n.recipientRole === 'admin');
  const unreadAdminCount = adminNotifs.filter(n => !n.read).length;
  return (
    <header className="sticky top-0 z-50 bg-white border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14 sm:h-16 gap-2">
          
          {/* Logo & CI */}
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <div className="w-8 h-8 sm:w-9 sm:h-9 shrink-0 rounded-xl bg-brand-700 flex items-center justify-center text-white shadow-sm">
              <HeartHandshake className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="font-semibold text-sm sm:text-lg tracking-tight text-slate-900 truncate">
                  A-CURA<span className="text-brand-700">.de</span>
                </span>
                <span className="hidden sm:inline-block text-[10px] font-semibold text-slate-500 bg-slate-100 px-2 py-0.5 rounded">
                  Wetzlar
                </span>
              </div>
              <p className="text-[11px] text-slate-400 font-medium hidden sm:block">
                Ambulanter Betreuungsdienst
              </p>
            </div>
          </div>

          {/* Clean Segmented Mode Control */}
          <nav className="flex items-center bg-slate-100 p-1 rounded-xl shrink-0">
            <button
              onClick={() => onChangeMode('app')}
              className={`px-2.5 sm:px-4 py-1 sm:py-1.5 text-[11px] sm:text-xs font-medium rounded-lg transition-colors duration-150 ${
                currentMode === 'app'
                  ? 'bg-white text-brand-800 shadow-xs font-semibold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <span className="sm:hidden">App</span>
              <span className="hidden sm:inline">Betriebssystem</span>
            </button>
            <button
              onClick={() => onChangeMode('website')}
              className={`px-2.5 sm:px-4 py-1 sm:py-1.5 text-[11px] sm:text-xs font-medium rounded-lg transition-colors duration-150 ${
                currentMode === 'website'
                  ? 'bg-white text-brand-800 shadow-xs font-semibold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Webseite
            </button>
          </nav>

          {/* Profile & Notifications */}
          <div className="flex items-center gap-3">
            {authSession?.role === 'admin' && (
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setNotifOpen(prev => !prev)}
                  title="Benachrichtigungen"
                  className="relative p-2 text-slate-500 hover:text-brand-700 hover:bg-slate-100 rounded-lg transition"
                >
                  <Bell className="w-4 h-4" />
                  {unreadAdminCount > 0 && (
                    <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-rose-600 text-white text-[10px] font-semibold tabular-nums flex items-center justify-center">
                      {unreadAdminCount}
                    </span>
                  )}
                </button>

                {notifOpen && (
                  <div className="absolute right-0 mt-2 w-80 bg-white rounded-xl shadow-[0_8px_24px_rgba(0,0,0,0.06)] border border-slate-200 z-50 overflow-hidden">
                    <div className="px-4 py-2.5 border-b border-slate-100 flex items-center justify-between bg-slate-50">
                      <span className="text-xs font-bold text-slate-900">
                        Benachrichtigungen ({unreadAdminCount} neu)
                      </span>
                      <button
                        type="button"
                        onClick={() => setNotifOpen(false)}
                        className="text-[11px] text-slate-400 hover:text-slate-700"
                      >
                        ✕
                      </button>
                    </div>
                    <div className="max-h-72 overflow-y-auto divide-y divide-slate-100">
                      {adminNotifs.length === 0 ? (
                        <div className="p-4 text-xs text-slate-500 text-center">
                          Keine neuen Anträge oder Meldungen.
                        </div>
                      ) : (
                        adminNotifs.slice(0, 10).map(n => (
                          <button
                            key={n.id}
                            type="button"
                            onClick={() => {
                              onMarkNotificationRead?.(n.id);
                              setNotifOpen(false);
                              onOpenAbsenceTab?.();
                            }}
                            className={`w-full text-left p-3 hover:bg-slate-50 transition ${
                              !n.read ? 'bg-amber-50/60' : ''
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-xs font-bold text-slate-900">{n.title}</span>
                              {!n.read && (
                                <span className="w-2 h-2 rounded-full bg-rose-600 shrink-0" />
                              )}
                            </div>
                            <div className="text-[11px] text-slate-600 mt-0.5">{n.message}</div>
                          </button>
                        ))
                      )}
                    </div>
                  </div>
                )}
              </div>
            )}

            <button
              type="button"
              onClick={async () => {
                if ('caches' in window) {
                  const keys = await caches.keys();
                  await Promise.all(keys.map(k => caches.delete(k)));
                }
                window.location.reload();
              }}
              title="App aktualisieren (Update)"
              className="px-2.5 py-1.5 text-xs font-semibold text-brand-700 bg-brand-50 hover:bg-brand-100 border border-brand-200 rounded-lg transition inline-flex items-center gap-1.5"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Update</span>
            </button>

            <button
              onClick={() => {
                if (confirm('Möchten Sie die gespeicherten A-CURA Stammdaten neu laden?')) {
                  onResetData();
                }
              }}
              title="Stammdaten neu laden"
              className="hidden sm:inline-flex p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition"
            >
              <RotateCcw className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-2 sm:pl-3 sm:border-l sm:border-slate-200">
              <div className="hidden sm:flex w-8 h-8 rounded-full bg-brand-700 text-white font-bold text-xs items-center justify-center ring-1 ring-brand-200">
                {(authSession?.userName || 'Mehtap Sarac')
                  .split(' ')
                  .map(n => n[0])
                  .join('')
                  .slice(0, 2)
                  .toUpperCase()}
              </div>
              <div className="hidden md:block text-left">
                <div className="text-xs font-bold text-slate-900 leading-tight">
                  {authSession?.userName || 'Mehtap Sarac'}
                </div>
                <div className="text-[10px] text-slate-500">
                  {authSession?.role === 'driver' ? 'Pfleger-App (Mobil)' : 'Inhaberin & Leitung'}
                </div>
              </div>
              {onLogout && authSession && (
                <button
                  onClick={onLogout}
                  title="Abmelden"
                  className="p-1.5 ml-1 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

        </div>
      </div>
    </header>
  );
};
