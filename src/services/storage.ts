import { Employee, Client, Tour, Shift, Absence, PayrollRecord, AppNotification, ChatMessage, AppSettings } from '../types';
import {
  INITIAL_EMPLOYEES,
  INITIAL_CLIENTS,
  INITIAL_TOURS,
  INITIAL_SHIFTS,
  INITIAL_ABSENCES,
  INITIAL_PAYROLL
} from '../data/mockData';
import {
  fetchCollectionFromSupabase,
  isSupabaseConfigured,
  syncCollectionToSupabase
} from './supabase';

const STORAGE_KEYS = {
  EMPLOYEES: 'a_cura_employees_v9',
  CLIENTS: 'a_cura_clients_v9',
  TOURS: 'a_cura_tours_v9',
  SHIFTS: 'a_cura_shifts_v9',
  ABSENCES: 'a_cura_absences_v9',
  PAYROLL: 'a_cura_payroll_v9',
  NOTIFICATIONS: 'a_cura_notifications_v9',
  MESSAGES: 'a_cura_messages_v9',
  SETTINGS: 'a_cura_settings_v1',
  AUTH: 'a_cura_auth_v9'
};

export const DEFAULT_APP_SETTINGS: AppSettings = {
  id: 'default',
  companyName: 'A-CURA Ambulanter Betreuungsdienst',
  ownerName: 'Mehtap Sarac',
  address: 'Lahnstraße 45',
  zip: '35606',
  city: 'Solms',
  phone: '0157 / 54150233',
  mobile: '0157 / 54150233',
  email: 'sarac@a-cura.de',
  ikNumber: '460616286',
  taxNumber: '039 863 63051',
  bankName: 'Sparkasse Wetzlar',
  bankIban: 'DE87 5155 0035 0003 0042 07',
  bankBic: 'HELADEF1WET',
  budget45bEuro: 131,
  adminPassword: '',
  lexwareApiKey: '',
  checklistActivities: [
    'Wohnung reinigen / Haushalt',
    'Einkaufen & Besorgungen',
    'Wäsche waschen & bügeln',
    'Kochen / Mahlzeiten',
    'Spaziergang & Gesellschaft',
    'Arzt- & Behördenbegleitung'
  ],
  clientQuickNotes: [
    'Kunde ist im Urlaub',
    'Nur vormittags',
    'Nur ab 10 Uhr'
  ]
};

let remoteHydrated = false;

function safeSetItem(key: string, value: string): void {
  try {
    localStorage.setItem(key, value);
  } catch (err) {
    console.warn(`[StorageService] localStorage.setItem failed for ${key}:`, err);
  }
}

export const StorageService = {
  getEmployees(): Employee[] {
    const data = localStorage.getItem(STORAGE_KEYS.EMPLOYEES);
    if (!data) {
      localStorage.setItem(STORAGE_KEYS.EMPLOYEES, JSON.stringify(INITIAL_EMPLOYEES));
      return INITIAL_EMPLOYEES;
    }
    try {
      return JSON.parse(data);
    } catch {
      return INITIAL_EMPLOYEES;
    }
  },

  saveEmployees(employees: Employee[]): void {
    safeSetItem(STORAGE_KEYS.EMPLOYEES, JSON.stringify(employees));
    if (remoteHydrated) void syncCollectionToSupabase('acura_employees', employees);
  },

  getClients(): Client[] {
    const data = localStorage.getItem(STORAGE_KEYS.CLIENTS);
    if (!data) {
      localStorage.setItem(STORAGE_KEYS.CLIENTS, JSON.stringify(INITIAL_CLIENTS));
      return INITIAL_CLIENTS;
    }
    try {
      return JSON.parse(data);
    } catch {
      return INITIAL_CLIENTS;
    }
  },

  saveClients(clients: Client[]): void {
    safeSetItem(STORAGE_KEYS.CLIENTS, JSON.stringify(clients));
    if (remoteHydrated) void syncCollectionToSupabase('acura_clients', clients);
  },

  getTours(): Tour[] {
    const data = localStorage.getItem(STORAGE_KEYS.TOURS);
    if (!data) {
      localStorage.setItem(STORAGE_KEYS.TOURS, JSON.stringify(INITIAL_TOURS));
      return INITIAL_TOURS;
    }
    try {
      return JSON.parse(data);
    } catch {
      return INITIAL_TOURS;
    }
  },

  saveTours(tours: Tour[]): void {
    safeSetItem(STORAGE_KEYS.TOURS, JSON.stringify(tours));
    if (remoteHydrated) void syncCollectionToSupabase('acura_tours', tours);
  },

  getShifts(): Shift[] {
    const data = localStorage.getItem(STORAGE_KEYS.SHIFTS);
    if (!data) {
      localStorage.setItem(STORAGE_KEYS.SHIFTS, JSON.stringify(INITIAL_SHIFTS));
      return INITIAL_SHIFTS;
    }
    try {
      return JSON.parse(data);
    } catch {
      return INITIAL_SHIFTS;
    }
  },

  saveShifts(shifts: Shift[]): void {
    safeSetItem(STORAGE_KEYS.SHIFTS, JSON.stringify(shifts));
    if (remoteHydrated) void syncCollectionToSupabase('acura_shifts', shifts);
  },

  getAbsences(): Absence[] {
    const data = localStorage.getItem(STORAGE_KEYS.ABSENCES);
    if (!data) {
      localStorage.setItem(STORAGE_KEYS.ABSENCES, JSON.stringify(INITIAL_ABSENCES));
      return INITIAL_ABSENCES;
    }
    try {
      return JSON.parse(data);
    } catch {
      return INITIAL_ABSENCES;
    }
  },

  saveAbsences(absences: Absence[]): void {
    safeSetItem(STORAGE_KEYS.ABSENCES, JSON.stringify(absences));
    if (remoteHydrated) void syncCollectionToSupabase('acura_absences', absences);
  },

  getPayroll(): PayrollRecord[] {
    const data = localStorage.getItem(STORAGE_KEYS.PAYROLL);
    if (!data) {
      localStorage.setItem(STORAGE_KEYS.PAYROLL, JSON.stringify(INITIAL_PAYROLL));
      return INITIAL_PAYROLL;
    }
    try {
      return JSON.parse(data);
    } catch {
      return INITIAL_PAYROLL;
    }
  },

  savePayroll(payroll: PayrollRecord[]): void {
    safeSetItem(STORAGE_KEYS.PAYROLL, JSON.stringify(payroll));
    if (remoteHydrated) void syncCollectionToSupabase('acura_payroll', payroll);
  },

  getNotifications(): AppNotification[] {
    const data = localStorage.getItem(STORAGE_KEYS.NOTIFICATIONS);
    if (!data) return [];
    try {
      return JSON.parse(data);
    } catch {
      return [];
    }
  },

  saveNotifications(notifications: AppNotification[]): void {
    safeSetItem(STORAGE_KEYS.NOTIFICATIONS, JSON.stringify(notifications));
    if (remoteHydrated) void syncCollectionToSupabase('acura_notifications', notifications);
  },

  getMessages(): ChatMessage[] {
    const data = localStorage.getItem(STORAGE_KEYS.MESSAGES);
    if (!data) return [];
    try {
      return JSON.parse(data);
    } catch {
      return [];
    }
  },

  saveMessages(messages: ChatMessage[]): void {
    safeSetItem(STORAGE_KEYS.MESSAGES, JSON.stringify(messages));
    if (remoteHydrated) void syncCollectionToSupabase('acura_messages', messages);
  },

  getSettings(): AppSettings {
    const data = localStorage.getItem(STORAGE_KEYS.SETTINGS);
    if (!data) {
      localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(DEFAULT_APP_SETTINGS));
      return DEFAULT_APP_SETTINGS;
    }
    try {
      const parsed = JSON.parse(data);
      const isOldPlaceholderAddr =
        !parsed.address ||
        parsed.address === 'Lahnstraße' ||
        parsed.address === 'Ostendstraße 10';
      return {
        ...DEFAULT_APP_SETTINGS,
        ...parsed,
        address: isOldPlaceholderAddr ? DEFAULT_APP_SETTINGS.address : parsed.address,
        zip: isOldPlaceholderAddr ? DEFAULT_APP_SETTINGS.zip : parsed.zip || DEFAULT_APP_SETTINGS.zip,
        city: isOldPlaceholderAddr ? DEFAULT_APP_SETTINGS.city : parsed.city || DEFAULT_APP_SETTINGS.city,
        bankName: parsed.bankName?.trim() || DEFAULT_APP_SETTINGS.bankName,
        bankIban: parsed.bankIban?.trim() || DEFAULT_APP_SETTINGS.bankIban,
        bankBic: parsed.bankBic?.trim() || DEFAULT_APP_SETTINGS.bankBic
      };
    } catch {
      return DEFAULT_APP_SETTINGS;
    }
  },

  saveSettings(settings: AppSettings): void {
    safeSetItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
    if (remoteHydrated) void syncCollectionToSupabase('acura_settings', [settings]);
  },

  async loadFromSupabase(
    onCollectionLoaded?: (
      key:
        | 'employees'
        | 'clients'
        | 'tours'
        | 'shifts'
        | 'absences'
        | 'payroll'
        | 'notifications'
        | 'messages'
        | 'settings',
      value: unknown
    ) => void
  ): Promise<{
    employees?: Employee[];
    clients?: Client[];
    tours?: Tour[];
    shifts?: Shift[];
    absences?: Absence[];
    payroll?: PayrollRecord[];
    notifications?: AppNotification[];
    messages?: ChatMessage[];
    settings?: AppSettings;
  } | null> {
    if (!isSupabaseConfigured) return null;

    const loadAndCache = async <T,>(
      remoteKey: string,
      storageKey: string,
      stateKey:
        | 'employees'
        | 'clients'
        | 'tours'
        | 'shifts'
        | 'absences'
        | 'payroll'
        | 'notifications'
        | 'messages'
        | 'settings',
      transform?: (raw: T[]) => unknown
    ): Promise<T[] | null> => {
      const data = await fetchCollectionFromSupabase<T>(remoteKey);
      if (data && data.length > 0) {
        const valueToStore = transform ? transform(data) : data;
        safeSetItem(storageKey, JSON.stringify(valueToStore));
        onCollectionLoaded?.(stateKey, valueToStore);
      }
      return data;
    };

    const [employees, clients, tours, shifts, absences, payroll, notifications, messages, settingsList] =
      await Promise.all([
        loadAndCache<Employee>('acura_employees', STORAGE_KEYS.EMPLOYEES, 'employees'),
        loadAndCache<Client>('acura_clients', STORAGE_KEYS.CLIENTS, 'clients'),
        loadAndCache<Tour>('acura_tours', STORAGE_KEYS.TOURS, 'tours'),
        loadAndCache<Shift>('acura_shifts', STORAGE_KEYS.SHIFTS, 'shifts'),
        loadAndCache<Absence>('acura_absences', STORAGE_KEYS.ABSENCES, 'absences'),
        loadAndCache<PayrollRecord>('acura_payroll', STORAGE_KEYS.PAYROLL, 'payroll'),
        loadAndCache<AppNotification>('acura_notifications', STORAGE_KEYS.NOTIFICATIONS, 'notifications'),
        loadAndCache<ChatMessage>('acura_messages', STORAGE_KEYS.MESSAGES, 'messages'),
        loadAndCache<AppSettings>('acura_settings', STORAGE_KEYS.SETTINGS, 'settings', list => ({
          ...DEFAULT_APP_SETTINGS,
          ...list[0]
        }))
      ]);
    const allResults = [employees, clients, tours, shifts, absences, payroll, notifications, messages, settingsList];
    const reachable = allResults.some(r => r !== null);
    if (!reachable) return null;
    remoteHydrated = true;
    return {
      employees: employees && employees.length > 0 ? employees : undefined,
      clients: clients && clients.length > 0 ? clients : undefined,
      tours: tours && tours.length > 0 ? tours : undefined,
      shifts: shifts && shifts.length > 0 ? shifts : undefined,
      absences: absences && absences.length > 0 ? absences : undefined,
      payroll: payroll && payroll.length > 0 ? payroll : undefined,
      notifications: notifications && notifications.length > 0 ? notifications : undefined,
      messages: messages && messages.length > 0 ? messages : undefined,
      settings:
        settingsList && settingsList.length > 0
          ? { ...DEFAULT_APP_SETTINGS, ...settingsList[0] }
          : undefined
    };
  },

  resetAll(): void {
    localStorage.setItem(STORAGE_KEYS.EMPLOYEES, JSON.stringify(INITIAL_EMPLOYEES));
    localStorage.setItem(STORAGE_KEYS.CLIENTS, JSON.stringify(INITIAL_CLIENTS));
    localStorage.setItem(STORAGE_KEYS.TOURS, JSON.stringify(INITIAL_TOURS));
    localStorage.setItem(STORAGE_KEYS.SHIFTS, JSON.stringify(INITIAL_SHIFTS));
    localStorage.setItem(STORAGE_KEYS.ABSENCES, JSON.stringify(INITIAL_ABSENCES));
    localStorage.setItem(STORAGE_KEYS.PAYROLL, JSON.stringify(INITIAL_PAYROLL));
  }
};
