export interface PflegekasseInfo {
  name: string;
  department: string;
  contactPerson: string;
  email: string;
  phone: string;
  note?: string;
}

export const INITIAL_PFLEGEKASSEN: PflegekasseInfo[] = [
  {
    name: 'AOK Hessen',
    department: 'Pflegekasse / Abrechnung § 45b & § 39',
    contactPerson: '',
    email: '',
    phone: ''
  },
  {
    name: 'AOK Rheinland-Pfalz / Saarland',
    department: 'Pflegekasse',
    contactPerson: '',
    email: '',
    phone: ''
  },
  {
    name: 'Bahn-BKK Frankfurt',
    department: 'Pflegekasse',
    contactPerson: '',
    email: '',
    phone: ''
  },
  {
    name: 'Barmer',
    department: 'Pflegekasse',
    contactPerson: '',
    email: '',
    phone: ''
  },
  {
    name: 'BKK 24',
    department: 'Pflegekasse',
    contactPerson: '',
    email: '',
    phone: ''
  },
  {
    name: 'BKK Freudenberg',
    department: 'Pflegekasse',
    contactPerson: '',
    email: '',
    phone: ''
  },
  {
    name: 'DAK-Gesundheit',
    department: 'Pflegekasse',
    contactPerson: '',
    email: '',
    phone: ''
  },
  {
    name: 'Debeka-BKK',
    department: 'Pflegekasse',
    contactPerson: '',
    email: '',
    phone: ''
  },
  {
    name: 'Hanseatische Krankenkasse',
    department: 'Pflegekasse (HEK)',
    contactPerson: '',
    email: '',
    phone: ''
  },
  {
    name: 'IKK Brandenburg',
    department: 'Pflegekasse',
    contactPerson: '',
    email: '',
    phone: ''
  },
  {
    name: 'IKK Südwest',
    department: 'Pflegekasse',
    contactPerson: '',
    email: '',
    phone: ''
  },
  {
    name: 'KKH',
    department: 'Kaufmännische Krankenkasse – Pflegekasse',
    contactPerson: '',
    email: '',
    phone: ''
  },
  {
    name: 'Knappschaft',
    department: 'Pflegekasse',
    contactPerson: '',
    email: '',
    phone: ''
  },
  {
    name: 'Lahn-Dill-Kreis (Sozialamt / HZP)',
    department: 'Fachdienst Hilfen für pflegebedürftige Menschen',
    contactPerson: 'Fachdienst HZP',
    email: 'hzp@lahn-dill-kreis.de',
    phone: ''
  },
  {
    name: 'SBK',
    department: 'Siemens-Betriebskrankenkasse – Pflegekasse',
    contactPerson: '',
    email: '',
    phone: ''
  },
  {
    name: 'Techniker Krankenkasse',
    department: 'TK-Pflegeversicherung',
    contactPerson: '',
    email: '',
    phone: ''
  },
  {
    name: 'Privat versichert (Selbstzahler)',
    department: 'Direktabrechnung',
    contactPerson: 'Versicherte Person direkt',
    email: '',
    phone: '',
    note: 'Die Rechnung wird direkt an die versicherte Person adressiert und auf Wunsch per Post oder E-Mail versendet.'
  }
];

const KASSEN_STORAGE_KEY = 'a_cura_pflegekassen_contacts_v1';

export function loadPflegekassenContacts(): PflegekasseInfo[] {
  try {
    const raw = localStorage.getItem(KASSEN_STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    // ignore
  }
  return INITIAL_PFLEGEKASSEN;
}

export function savePflegekassenContacts(list: PflegekasseInfo[]): void {
  try {
    localStorage.setItem(KASSEN_STORAGE_KEY, JSON.stringify(list));
  } catch {
    // ignore
  }
}
