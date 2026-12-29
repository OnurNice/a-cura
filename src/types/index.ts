export type Role = 'PDL' | 'Fachkraft' | 'Pflegehelfer' | 'Betreuungskraft' | 'Wundexperte';

export interface VitalRecord {
  id: string;
  timestamp: string;
  bloodPressureSystolic?: number;
  bloodPressureDiastolic?: number;
  heartRate?: number;
  bloodSugar?: number; // mg/dl
  weightKg?: number;
  temperatureCelsius?: number;
  oxygenSaturation?: number; // SpO2 %
  notes?: string;
}

export interface EmployeeDocuments {
  personalfragebogen: boolean;
  arbeitsvertrag: boolean;
  fuehrungszeugnis: boolean;
  basisqualifikation: boolean;
  ersteHilfe: boolean;
  bgwUnterweisung: boolean;
  fuehrerschein: boolean;
  krankenversicherungskarte?: boolean;
  sozialversicherungsausweis?: boolean;
  steuerIdMeldung?: boolean;
}

export interface StoredDocumentFile {
  dataUrl: string;
  fileName: string;
  uploadedAt: string;
}

export interface DigitalSignatureRecord {
  dataUrl: string;
  signedAt: string;
  signedBy: string;
  docs: string[];
}

export interface Employee {
  id: string;
  name: string;
  role: Role;
  qualifications: string[];
  hasDriverLicense: boolean;
  assignedVehicle: string;
  phone: string;
  email: string;
  address: string;
  lat?: number;
  lng?: number;
  contractHours: number; // e.g. 38.5
  birthDate?: string; // YYYY-MM-DD
  birthPlace?: string;
  nationality?: string;
  maritalStatus?: string;
  entryDate?: string; // YYYY-MM-DD Eintrittsdatum
  exitDate?: string; // YYYY-MM-DD Austrittsdatum
  availableDays?: ('Mo' | 'Di' | 'Mi' | 'Do' | 'Fr' | 'Sa' | 'So')[];
  earliestStartTime?: string; // e.g. '07:00'
  latestEndTime?: string; // e.g. '16:00'
  hourlyWage: number; // e.g. 23.50 €
  baseSalary?: number;
  vacationDaysPerYear: number;
  remainingVacationDays: number;
  overtimeHours: number;
  status: 'active' | 'sick' | 'vacation' | 'off';
  avatar: string;
  pin?: string;
  allergiesNotes?: string;
  employmentType?: 'Minijob' | 'Teilzeit' | 'Vollzeit';
  taxClass?: 'I' | 'II' | 'III' | 'IV' | 'V' | 'VI';
  taxId?: string;
  socialSecurityNumber?: string;
  healthInsurance?: string;
  iban?: string;
  bankName?: string;
  documents?: EmployeeDocuments;
  documentFiles?: Partial<Record<keyof EmployeeDocuments, StoredDocumentFile>>;
  digitalSignature?: DigitalSignatureRecord;
}

export interface ClientDocuments {
  kundenfragebogen: boolean;
  leistungsvereinbarung: boolean;
  betreuungsvereinbarung: boolean;
  abtretungserklaerung: boolean;
  agb: boolean;
  vollmacht: boolean;
  lastschriftmandat?: boolean;
}

export interface Client {
  id: string;
  name: string;
  birthDate?: string; // YYYY-MM-DD
  careLevel: 1 | 2 | 3 | 4 | 5; // Pflegegrad
  healthInsurance: string; // e.g. 'AOK Hessen'
  insuranceNumber: string;
  address: string;
  zip: string;
  city: string;
  lat: number;
  lng: number;
  phone: string;
  email?: string;
  emergencyContact: {
    name: string;
    phone: string;
    relation: string;
  };
  doctor: {
    name: string;
    phone: string;
  };
  keyBox: {
    hasKey: boolean;
    location?: string;
    pinCode?: string;
  };
  visitDays: ('Mo' | 'Di' | 'Mi' | 'Do' | 'Fr' | 'Sa' | 'So')[];
  visitInterval?: 'weekly' | 'biweekly' | 'monthly' | 'flexible'; // Wöchentlich, Alle 14 Tage, Monatlich, Flexibel
  preferredTime: string; // e.g. '07:30 - 08:15'
  visitNotes?: string; // e.g. 'Kunde ist im Urlaub, Nur vormittags, Nur ab 10 Uhr'
  durationMinutes: number; // standard care duration
  assignedDriverId?: string; // Stammfahrer / zugeteilte Betreuungskraft
  sgbXI_Services: string[]; // Grundpflege (Körperpflege, Ernährung, Mobilität)
  sgbV_Services: string[]; // Behandlungspflege (Medikamente, BZ, Verbände)
  requiresQualifiedNurse: boolean;
  allergiesNotes?: string;
  pets?: {
    hasPet: boolean;
    details?: string;
  };
  vitalHistory: VitalRecord[];
  notifiedMonths?: string[]; // e.g. ['2027-01'] - Monate, für die Termine mitgeteilt wurden
  documents?: ClientDocuments;
  erstgespraechDone?: boolean;
  erstgespraechPhoto?: string; // Base64 Data-URL
  documentPhotos?: Partial<Record<keyof ClientDocuments | 'pflegebescheid' | 'krankenkassenkarte', StoredDocumentFile>>;
  digitalSignature?: {
    dataUrl: string;
    signedAt: string;
    signedBy: string;
    docs: (keyof ClientDocuments)[];
    hourlyRate?: number;
    includeWiderruf?: boolean;
    servicePlan?: {
      conversationDate?: string;
      startDate?: string;
      interval?: 'weekly' | 'biweekly' | 'monthly' | 'multi_monthly' | 'custom';
      visitsPerMonth?: string;
      durationHours?: string;
      scope?: string[];
      rooms?: string[];
      otherRooms?: string;
      specialWishes?: string;
      funding?: string[];
      otherFunding?: string;
      fundingOrder?: string;
      earlyStartRequested?: boolean;
    };
  };
  priceAdjustment2027?: {
    dataUrl: string;
    signedAt: string;
    signedBy: string;
    representativeRole?: string;
    contractDate?: string;
    offerDate: string;
    earlyStartRequested: boolean;
  };
  verhinderungspflege39?: {
    dataUrl: string;
    signedAt: string;
    signedBy: string;
    representativeRole?: string;
  };
  umwandlungsanspruch45a?: {
    dataUrl: string;
    signedAt: string;
    signedBy: string;
    representativeRole?: string;
    startDate?: string;
    mode: 'max' | '20' | 'custom';
    customAmountEuro?: string;
  };
}

export interface TourStop {
  id: string;
  clientId: string;
  order: number;
  plannedArrival: string;
  plannedDeparture: string;
  actualArrival?: string;
  actualDeparture?: string;
  status: 'pending' | 'in_progress' | 'completed' | 'skipped';
  completedServices: string[];
  vitalRecord?: VitalRecord;
  clientSignature?: string;
  nurseNotes?: string;
}

export interface Tour {
  id: string;
  name: string;
  shift: 'Früh' | 'Spät' | 'Nacht';
  date: string;
  driverId: string;
  vehicle: string;
  stops: TourStop[];
  totalDistanceKm: number;
  totalDurationMin: number;
  unoptimizedDistanceKm?: number;
  fuelSavedKm?: number;
  co2SavedKg?: number;
  status: 'geplant' | 'unterwegs' | 'abgeschlossen';
}

export interface Shift {
  id: string;
  employeeId: string;
  date: string; // YYYY-MM-DD
  type: 'D' | 'F' | 'S' | 'N' | 'T' | 'U' | 'K' | 'Frei'; // D = Dienst (freie Uhrzeit), U = Urlaub, K = Krank, Frei
  startTime: string;
  endTime: string;
  clientId?: string;
  clientName?: string;
  unpaidBreakMin?: number;
  tourId?: string;
  notes?: string;
  completed?: boolean;
  actualStartTime?: string;
  actualEndTime?: string;
  clientSignature?: string;
  employeeSignature?: string;
  completedServices?: string[];
}

export interface Absence {
  id: string;
  employeeId: string;
  type: 'Krankheit' | 'Urlaub' | 'Fortbildung' | 'Sonderurlaub';
  startDate: string;
  endDate: string;
  status: 'beantragt' | 'genehmigt' | 'abgelehnt';
  substituteId?: string;
  affectedClientIds?: string[];
  clientSubstitutions?: Record<string, string>; // clientId -> substituteEmployeeId
  doctorCertificate: boolean; // AU Bescheinigung
  reason?: string;
}

export interface PayrollRecord {
  id: string;
  employeeId: string;
  month: string; // e.g. '2026-11'
  baseHours: number;
  actualHours: number;
  overtimeHours: number;
  nightHours: number; // +25% Zuschlag (§3b EStG)
  sundayHours: number; // +50% Zuschlag (§3b EStG)
  holidayHours: number; // +125% Zuschlag (§3b EStG)
  hourlyWage: number;
  baseGross: number;
  sfnBonuses: number;
  carDeduction: number;
  totalGross: number;
  estimatedNet: number;
  employerTotal: number;
  payoutDate: string;
  status: 'entwurf' | 'geprüft' | 'freigegeben';
  publishedToApp?: boolean;
  publishedAt?: string;
  payslipDocument?: StoredDocumentFile;
}

export interface AppNotification {
  id: string;
  recipientRole: 'admin' | 'driver';
  employeeId?: string;
  title: string;
  message: string;
  type: 'shift_change' | 'vacation_request' | 'vacation_status' | 'sick_report' | 'employee_message' | 'payslip_ready';
  createdAt: string;
  read: boolean;
}

export interface ChatMessage {
  id: string;
  employeeId: string;
  senderRole: 'admin' | 'driver';
  senderName: string;
  text: string;
  imageDataUrl?: string;
  imageName?: string;
  createdAt: string;
  readByAdmin: boolean;
  readByEmployee: boolean;
}

export interface AppSettings {
  id: string;
  companyName: string;
  ownerName: string;
  address: string;
  zip: string;
  city: string;
  phone: string;
  mobile: string;
  email: string;
  ikNumber: string;
  taxNumber?: string;
  bankName?: string;
  bankIban?: string;
  bankBic?: string;
  budget45bEuro: number;
  adminPassword: string;
  lexwareApiKey?: string;
  checklistActivities: string[];
  clientQuickNotes: string[];
}
