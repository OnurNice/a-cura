import React, { useState } from 'react';
import {
  LayoutDashboard,
  Navigation,
  Smartphone,
  Users,
  CalendarDays,
  CalendarOff,
  UserCheck,
  ReceiptEuro,
  FileCheck2,
  MapPin,
  MessageSquare,
  Menu,
  X,
  Settings
} from 'lucide-react';

export type NavTab =
  | 'dashboard'
  | 'tours'
  | 'caregiver'
  | 'clients'
  | 'roster'
  | 'absence'
  | 'employees'
  | 'payroll'
  | 'billing'
  | 'messages'
  | 'settings';

interface SidebarProps {
  currentTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  pendingSickCount: number;
  unreadMessagesCount?: number;
  activeToursCount: number;
  totalClientsCount: number;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentTab,
  onSelectTab,
  pendingSickCount,
  unreadMessagesCount = 0
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const menuItems = [
    { id: 'dashboard' as NavTab, label: 'Leitstand', shortLabel: 'Start', icon: LayoutDashboard },
    { id: 'tours' as NavTab, label: 'Touren & KI-Routen', shortLabel: 'Touren', icon: Navigation },
    { id: 'caregiver' as NavTab, label: 'Pfleger-App (Mobil)', shortLabel: 'Pfleger', icon: Smartphone },
    {
      id: 'messages' as NavTab,
      label: 'Team-Nachrichten',
      shortLabel: 'Chat',
      icon: MessageSquare,
      badge: unreadMessagesCount > 0 ? `${unreadMessagesCount}` : null
    },
    { id: 'clients' as NavTab, label: 'Klienten & Akten', shortLabel: 'Klienten', icon: Users },
    { id: 'roster' as NavTab, label: 'Dienstplan', shortLabel: 'Dienstplan', icon: CalendarDays },
    {
      id: 'absence' as NavTab,
      label: 'Urlaub & Krankheit',
      shortLabel: 'Abwesenheit',
      icon: CalendarOff,
      badge: pendingSickCount > 0 ? `${pendingSickCount} AU` : null
    },
    { id: 'employees' as NavTab, label: 'Mitarbeiter & KFZ', shortLabel: 'Team', icon: UserCheck },
    { id: 'payroll' as NavTab, label: 'Lohnbuchhaltung', shortLabel: 'Lohn', icon: ReceiptEuro },
    { id: 'billing' as NavTab, label: 'Abrechnung & Nachweise', shortLabel: 'Kasse', icon: FileCheck2 },
    { id: 'settings' as NavTab, label: 'Einstellungen', shortLabel: 'Setup', icon: Settings }
  ];

  const primaryMobileIds: NavTab[] = ['dashboard', 'tours', 'clients', 'employees'];
  const primaryMobileItems = menuItems.filter(m => primaryMobileIds.includes(m.id));
  const secondaryMobileItems = menuItems.filter(m => !primaryMobileIds.includes(m.id));

  const handleMobileSelect = (tab: NavTab) => {
    onSelectTab(tab);
    setMobileMenuOpen(false);
  };

  return (
    <>
      {/* Desktop Sidebar (nur ab lg = 1024px sichtbar!) */}
      <aside className="hidden lg:flex w-64 shrink-0 bg-white border-r border-slate-200/80 min-h-[calc(100vh-4rem)] flex-col justify-between p-4">
        <div>
          <nav className="space-y-1">
            {menuItems.map(item => {
              const Icon = item.icon;
              const isActive = currentTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => onSelectTab(item.id)}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-[13px] transition-colors duration-150 ${
                    isActive
                      ? 'bg-brand-50 text-brand-800 font-semibold'
                      : 'text-slate-600 font-medium hover:text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Icon
                      strokeWidth={1.6}
                      className={`w-4 h-4 shrink-0 ${
                        isActive ? 'text-brand-700' : 'text-slate-400'
                      }`}
                    />
                    <span>{item.label}</span>
                  </div>
                  {item.badge && (
                    <span className="text-[11px] font-medium tabular-nums px-1.5 py-0.5 rounded bg-rose-50 text-rose-700 border border-rose-200/70">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Subtle Stützpunkt Info */}
        <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/60 text-xs text-slate-600">
          <div className="flex items-center gap-1.5 font-bold text-slate-800 mb-1">
            <MapPin className="w-3.5 h-3.5 text-brand-600" />
            <span>A-Cura Wetzlar</span>
          </div>
          <div className="text-[11px] text-slate-500">Lahnstraße 45, 35606 Solms</div>
          <div className="text-[11px] font-mono text-slate-400 mt-1">06441 / 7869627</div>
        </div>
      </aside>

      {/* Mobile Slide-Up Drawer für alle weiteren Bereiche */}
      {mobileMenuOpen && (
        <div
          className="lg:hidden fixed inset-0 z-40 bg-slate-900/50 backdrop-blur-xs flex items-end"
          onClick={() => setMobileMenuOpen(false)}
        >
          <div
            className="w-full bg-white rounded-t-3xl p-5 pb-24 shadow-2xl border-t border-slate-200 space-y-3"
            onClick={e => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <span className="text-sm font-semibold text-slate-900">Alle Bereiche</span>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {secondaryMobileItems.map(item => {
                const Icon = item.icon;
                const isActive = currentTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleMobileSelect(item.id)}
                    className={`flex items-center justify-between p-3 rounded-2xl border text-xs font-bold transition ${
                      isActive
                        ? 'bg-brand-50 text-brand-800 border-brand-300'
                        : 'bg-slate-50 text-slate-700 border-slate-200'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <Icon className={`w-4 h-4 ${isActive ? 'text-brand-700' : 'text-slate-500'}`} />
                      <span className="truncate">{item.shortLabel}</span>
                    </span>
                    {item.badge && (
                      <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-rose-100 text-rose-800">
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Mobile Native Bottom Navigation (< 1024px) */}
      <nav className="lg:hidden fixed bottom-0 inset-x-0 z-50 bg-white/95 backdrop-blur border-t border-slate-200 px-2 py-1.5 flex items-center justify-around shadow-lg">
        {primaryMobileItems.map(item => {
          const Icon = item.icon;
          const isActive = currentTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleMobileSelect(item.id)}
              className={`flex flex-col items-center justify-center py-1 px-2.5 rounded-xl min-w-[58px] transition ${
                isActive ? 'text-brand-700' : 'text-slate-500'
              }`}
            >
              <Icon className={`w-5 h-5 ${isActive ? 'text-brand-700' : 'text-slate-400'}`} />
              <span className={`text-[10px] mt-0.5 ${isActive ? 'font-bold' : 'font-medium'}`}>
                {item.shortLabel}
              </span>
            </button>
          );
        })}

        <button
          type="button"
          onClick={() => setMobileMenuOpen(prev => !prev)}
          className={`flex flex-col items-center justify-center py-1 px-2.5 rounded-xl min-w-[58px] relative transition ${
            mobileMenuOpen || !primaryMobileIds.includes(currentTab)
              ? 'text-brand-700'
              : 'text-slate-500'
          }`}
        >
          <Menu className="w-5 h-5" />
          <span className="text-[10px] mt-0.5 font-medium">Mehr</span>
          {(unreadMessagesCount > 0 || pendingSickCount > 0) && (
            <span className="absolute top-1 right-3 w-2 h-2 rounded-full bg-rose-500" />
          )}
        </button>
      </nav>
    </>
  );
};
