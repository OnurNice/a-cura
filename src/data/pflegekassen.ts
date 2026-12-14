export interface PflegekasseInfo {
  name: string;
  department: string;
  contactPerson: string;
  email: string;
  phone: string;
  note?: string;
}

const RAW_PFLEGEKASSEN: PflegekasseInfo[] = [
  { name: 'AOK Hessen', department: 'Pflegekasse / Abrechnung § 45b & § 39', contactPerson: '', email: '', phone: '' },
  { name: 'AOK Rheinland-Pfalz / Saarland', department: 'Pflegekasse', contactPerson: '', email: '', phone: '' },
  { name: 'BAHN-BKK', department: 'Pflegekasse', contactPerson: '', email: '', phone: '' },
  { name: 'Barmer', department: 'Pflegekasse', contactPerson: '', email: '', phone: '' },
  { name: 'BKK', department: 'Pflegekasse (allgemein)', contactPerson: '', email: '', phone: '' },
  { name: 'BKK 24', department: 'Pflegekasse', contactPerson: '', email: '', phone: '' },
  { name: 'BKK Freudenberg', department: 'Pflegekasse', contactPerson: '', email: '', phone: '' },
  { name: 'DAK-Gesundheit', department: 'Pflegekasse', contactPerson: '', email: '', phone: '' },
  { name: 'Debeka-BKK', department: 'Pflegekasse', contactPerson: '', email: '', phone: '' },
  { name: 'Hanseatische Krankenkasse', department: 'Pflegekasse (HEK)', contactPerson: '', email: '', phone: '' },
  { name: 'IKK classic', department: 'Pflegekasse', contactPerson: '', email: '', phone: '' },
  { name: 'IKK Südwest', department: 'Pflegekasse', contactPerson: '', email: '', phone: '' },
  { name: 'KKH', department: 'Kaufmännische Krankenkasse – Pflegekasse', contactPerson: '', email: '', phone: '' },
  { name: 'Knappschaft', department: 'Pflegekasse', contactPerson: '', email: '', phone: '' },
  {
    name: 'Lahn-Dill-Kreis (Sozialamt / HZP)',
    department: 'Fachdienst Hilfen für pflegebedürftige Menschen',
    contactPerson: 'Fachdienst HZP',
    email: 'hzp@lahn-dill-kreis.de',
    phone: ''
  },
  { name: 'SBK Siemens-Betriebskrankenkasse', department: 'Pflegekasse', contactPerson: '', email: '', phone: '' },
  { name: 'Techniker Krankenkasse', department: 'TK-Pflegeversicherung', contactPerson: '', email: '', phone: '' },
  {
    name: 'Privat versichert (Selbstzahler)',
    department: 'Direktabrechnung',
    contactPerson: 'Versicherte Person direkt',
    email: '',
    phone: '',
    note: 'Die Rechnung wird direkt an die versicherte Person adressiert und auf Wunsch per Post oder E-Mail versendet.'
  }
];

export const INITIAL_PFLEGEKASSEN: PflegekasseInfo[] = [...RAW_PFLEGEKASSEN].sort((a, b) =>
  a.name.localeCompare(b.name, 'de')
);

const KASSEN_STORAGE_KEY = 'a_cura_pflegekassen_contacts_v1';

export function loadPflegekassenContacts(): PflegekasseInfo[] {
  try {
    const raw = localStorage.getItem(KASSEN_STORAGE_KEY);
    if (raw) {
      const saved = JSON.parse(raw) as PflegekasseInfo[];
      const savedByName = new Map(saved.map(k => [k.name.toLowerCase(), k]));
      return INITIAL_PFLEGEKASSEN.map(
        def => savedByName.get(def.name.toLowerCase()) || def
      );
    }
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
