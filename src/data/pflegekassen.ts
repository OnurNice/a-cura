export interface PflegekasseInfo {
  name: string;
  department: string;
  contactPerson: string;
  email: string;
  phone: string;
  note?: string;
}

const RAW_PFLEGEKASSEN: PflegekasseInfo[] = [
  { name: 'AOK Baden-Württemberg', department: 'Pflegekasse', contactPerson: '', email: '', phone: '' },
  { name: 'AOK Bayern', department: 'Pflegekasse', contactPerson: '', email: '', phone: '' },
  { name: 'AOK Bremen/Bremerhaven', department: 'Pflegekasse', contactPerson: '', email: '', phone: '' },
  { name: 'AOK Hessen', department: 'Pflegekasse / Abrechnung § 45b & § 39', contactPerson: '', email: '', phone: '' },
  { name: 'AOK Niedersachsen', department: 'Pflegekasse', contactPerson: '', email: '', phone: '' },
  { name: 'AOK Nordost', department: 'Pflegekasse', contactPerson: '', email: '', phone: '' },
  { name: 'AOK NordWest', department: 'Pflegekasse', contactPerson: '', email: '', phone: '' },
  { name: 'AOK PLUS', department: 'Pflegekasse', contactPerson: '', email: '', phone: '' },
  { name: 'AOK Rheinland/Hamburg', department: 'Pflegekasse', contactPerson: '', email: '', phone: '' },
  { name: 'AOK Rheinland-Pfalz / Saarland', department: 'Pflegekasse', contactPerson: '', email: '', phone: '' },
  { name: 'AOK Sachsen-Anhalt', department: 'Pflegekasse', contactPerson: '', email: '', phone: '' },
  { name: 'Audi BKK', department: 'Pflegekasse', contactPerson: '', email: '', phone: '' },
  { name: 'BAHN-BKK', department: 'Pflegekasse', contactPerson: '', email: '', phone: '' },
  { name: 'Bahn-BKK Frankfurt', department: 'Pflegekasse', contactPerson: '', email: '', phone: '' },
  { name: 'Barmer', department: 'Pflegekasse', contactPerson: '', email: '', phone: '' },
  { name: 'Bergische Krankenkasse', department: 'Pflegekasse', contactPerson: '', email: '', phone: '' },
  { name: 'Bertelsmann BKK', department: 'Pflegekasse', contactPerson: '', email: '', phone: '' },
  { name: 'BIG direkt gesund', department: 'Pflegekasse', contactPerson: '', email: '', phone: '' },
  { name: 'BKK', department: 'Pflegekasse', contactPerson: '', email: '', phone: '' },
  { name: 'BKK 24', department: 'Pflegekasse', contactPerson: '', email: '', phone: '' },
  { name: 'BKK Akzo Nobel Bayern', department: 'Pflegekasse', contactPerson: '', email: '', phone: '' },
  { name: 'BKK Diakonie', department: 'Pflegekasse', contactPerson: '', email: '', phone: '' },
  { name: 'BKK EWE', department: 'Pflegekasse', contactPerson: '', email: '', phone: '' },
  { name: 'BKK exklusiv', department: 'Pflegekasse', contactPerson: '', email: '', phone: '' },
  { name: 'BKK Faber-Castell & Partner', department: 'Pflegekasse', contactPerson: '', email: '', phone: '' },
  { name: 'BKK Firmus', department: 'Pflegekasse', contactPerson: '', email: '', phone: '' },
  { name: 'BKK Freudenberg', department: 'Pflegekasse', contactPerson: '', email: '', phone: '' },
  { name: 'BKK GILDEMEISTER SEIDENSTICKER', department: 'Pflegekasse', contactPerson: '', email: '', phone: '' },
  { name: 'BKK Herford Minden Ravensberg', department: 'Pflegekasse', contactPerson: '', email: '', phone: '' },
  { name: 'BKK Linde', department: 'Pflegekasse', contactPerson: '', email: '', phone: '' },
  { name: 'BKK Melitta HMR', department: 'Pflegekasse', contactPerson: '', email: '', phone: '' },
  { name: 'BKK Miele', department: 'Pflegekasse', contactPerson: '', email: '', phone: '' },
  { name: 'BKK Pfalz', department: 'Pflegekasse', contactPerson: '', email: '', phone: '' },
  { name: 'BKK ProVita', department: 'Pflegekasse', contactPerson: '', email: '', phone: '' },
  { name: 'BKK Public', department: 'Pflegekasse', contactPerson: '', email: '', phone: '' },
  { name: 'BKK RWE', department: 'Pflegekasse', contactPerson: '', email: '', phone: '' },
  { name: 'BKK Scheufelen', department: 'Pflegekasse', contactPerson: '', email: '', phone: '' },
  { name: 'BKK Technoform', department: 'Pflegekasse', contactPerson: '', email: '', phone: '' },
  { name: 'BKK Textilgruppe Hof', department: 'Pflegekasse', contactPerson: '', email: '', phone: '' },
  { name: 'BKK VBU (mkk – meine krankenkasse)', department: 'Pflegekasse', contactPerson: '', email: '', phone: '' },
  { name: 'BKK VDN', department: 'Pflegekasse', contactPerson: '', email: '', phone: '' },
  { name: 'BKK VerbundPlus', department: 'Pflegekasse', contactPerson: '', email: '', phone: '' },
  { name: 'BKK Werra-Meissner', department: 'Pflegekasse', contactPerson: '', email: '', phone: '' },
  { name: 'BKK Wirtschaft & Finanzen', department: 'Pflegekasse', contactPerson: '', email: '', phone: '' },
  { name: 'BKK Würth', department: 'Pflegekasse', contactPerson: '', email: '', phone: '' },
  { name: 'BKK ZF & Partner', department: 'Pflegekasse', contactPerson: '', email: '', phone: '' },
  { name: 'BMW BKK', department: 'Pflegekasse', contactPerson: '', email: '', phone: '' },
  { name: 'Bosch BKK', department: 'Pflegekasse', contactPerson: '', email: '', phone: '' },
  { name: 'Continentale BKK', department: 'Pflegekasse', contactPerson: '', email: '', phone: '' },
  { name: 'DAK-Gesundheit', department: 'Pflegekasse', contactPerson: '', email: '', phone: '' },
  { name: 'Debeka BKK', department: 'Pflegekasse', contactPerson: '', email: '', phone: '' },
  { name: 'Debeka-BKK', department: 'Pflegekasse', contactPerson: '', email: '', phone: '' },
  { name: 'energie-BKK', department: 'Pflegekasse', contactPerson: '', email: '', phone: '' },
  { name: 'Ernst & Young BKK', department: 'Pflegekasse', contactPerson: '', email: '', phone: '' },
  { name: 'Hanseatische Krankenkasse', department: 'Pflegekasse (HEK)', contactPerson: '', email: '', phone: '' },
  { name: 'Heimat Krankenkasse', department: 'Pflegekasse', contactPerson: '', email: '', phone: '' },
  { name: 'hkk Krankenkasse', department: 'Pflegekasse', contactPerson: '', email: '', phone: '' },
  { name: 'IKK – Die Innovationskasse', department: 'Pflegekasse', contactPerson: '', email: '', phone: '' },
  { name: 'IKK Brandenburg', department: 'Pflegekasse', contactPerson: '', email: '', phone: '' },
  { name: 'IKK classic', department: 'Pflegekasse', contactPerson: '', email: '', phone: '' },
  { name: 'IKK gesund plus', department: 'Pflegekasse', contactPerson: '', email: '', phone: '' },
  { name: 'IKK Südwest', department: 'Pflegekasse', contactPerson: '', email: '', phone: '' },
  { name: 'KKH', department: 'Kaufmännische Krankenkasse – Pflegekasse', contactPerson: '', email: '', phone: '' },
  { name: 'KKH Kaufmännische Krankenkasse', department: 'Pflegekasse', contactPerson: '', email: '', phone: '' },
  { name: 'Knappschaft', department: 'Pflegekasse', contactPerson: '', email: '', phone: '' },
  { name: 'Koenig & Bauer BKK', department: 'Pflegekasse', contactPerson: '', email: '', phone: '' },
  { name: 'Krones BKK', department: 'Pflegekasse', contactPerson: '', email: '', phone: '' },
  {
    name: 'Lahn-Dill-Kreis (Sozialamt / HZP)',
    department: 'Fachdienst Hilfen für pflegebedürftige Menschen',
    contactPerson: 'Fachdienst HZP',
    email: 'hzp@lahn-dill-kreis.de',
    phone: ''
  },
  { name: 'Mercedes-Benz BKK', department: 'Pflegekasse', contactPerson: '', email: '', phone: '' },
  { name: 'Merck BKK', department: 'Pflegekasse', contactPerson: '', email: '', phone: '' },
  { name: 'mhplus BKK', department: 'Pflegekasse', contactPerson: '', email: '', phone: '' },
  { name: 'Mobil Krankenkasse', department: 'Pflegekasse', contactPerson: '', email: '', phone: '' },
  { name: 'Novitas BKK', department: 'Pflegekasse', contactPerson: '', email: '', phone: '' },
  { name: 'pronova BKK', department: 'Pflegekasse', contactPerson: '', email: '', phone: '' },
  { name: 'R+V BKK', department: 'Pflegekasse', contactPerson: '', email: '', phone: '' },
  { name: 'Salus BKK', department: 'Pflegekasse', contactPerson: '', email: '', phone: '' },
  { name: 'SBK', department: 'Siemens-Betriebskrankenkasse – Pflegekasse', contactPerson: '', email: '', phone: '' },
  { name: 'SBK Siemens-Betriebskrankenkasse', department: 'Pflegekasse', contactPerson: '', email: '', phone: '' },
  { name: 'SECURVITA BKK', department: 'Pflegekasse', contactPerson: '', email: '', phone: '' },
  { name: 'SKD BKK', department: 'Pflegekasse', contactPerson: '', email: '', phone: '' },
  { name: 'Sozialversicherung für Landwirtschaft, Forsten und Gartenbau (SVLFG)', department: 'Landwirtschaftliche Pflegekasse', contactPerson: '', email: '', phone: '' },
  { name: 'Südzucker BKK', department: 'Pflegekasse', contactPerson: '', email: '', phone: '' },
  { name: 'Techniker Krankenkasse', department: 'TK-Pflegeversicherung', contactPerson: '', email: '', phone: '' },
  { name: 'TUI BKK', department: 'Pflegekasse', contactPerson: '', email: '', phone: '' },
  { name: 'VIACTIV Krankenkasse', department: 'Pflegekasse', contactPerson: '', email: '', phone: '' },
  { name: 'vivida bkk', department: 'Pflegekasse', contactPerson: '', email: '', phone: '' },
  { name: 'WMF BKK', department: 'Pflegekasse', contactPerson: '', email: '', phone: '' },
  // Private Pflegepflichtversicherungen & Beihilfe
  { name: 'Allianz Private Krankenversicherung', department: 'Private Pflegepflichtversicherung', contactPerson: '', email: '', phone: '' },
  { name: 'AXA Krankenversicherung', department: 'Private Pflegepflichtversicherung', contactPerson: '', email: '', phone: '' },
  { name: 'Barmenia Krankenversicherung', department: 'Private Pflegepflichtversicherung', contactPerson: '', email: '', phone: '' },
  { name: 'Debeka Krankenversicherung (Privat)', department: 'Private Pflegepflichtversicherung / Beihilfe', contactPerson: '', email: '', phone: '' },
  { name: 'DKV Deutsche Krankenversicherung', department: 'Private Pflegepflichtversicherung', contactPerson: '', email: '', phone: '' },
  { name: 'Gothaer Krankenversicherung', department: 'Private Pflegepflichtversicherung', contactPerson: '', email: '', phone: '' },
  { name: 'HanseMerkur Krankenversicherung', department: 'Private Pflegepflichtversicherung', contactPerson: '', email: '', phone: '' },
  { name: 'HUK-COBURG Krankenversicherung', department: 'Private Pflegepflichtversicherung', contactPerson: '', email: '', phone: '' },
  { name: 'Postbeamtenkrankenkasse (PBeaKK)', department: 'Pflegeversicherung / Beihilfe', contactPerson: '', email: '', phone: '' },
  { name: 'Signal Iduna Krankenversicherung', department: 'Private Pflegepflichtversicherung', contactPerson: '', email: '', phone: '' },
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
      const merged = INITIAL_PFLEGEKASSEN.map(
        def => savedByName.get(def.name.toLowerCase()) || def
      );
      for (const s of saved) {
        if (!INITIAL_PFLEGEKASSEN.some(d => d.name.toLowerCase() === s.name.toLowerCase())) {
          merged.push(s);
        }
      }
      return merged.sort((a, b) => a.name.localeCompare(b.name, 'de'));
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
