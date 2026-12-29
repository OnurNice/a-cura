import React, { useState, useRef } from 'react';
import {
  Users,
  Search,
  Plus,
  Phone,
  MapPin,
  Key,
  ShieldAlert,
  Calendar,
  Clock,
  HeartPulse,
  Filter,
  Check,
  FileText,
  UserPlus,
  Pencil,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Car,
  Upload,
  Camera,
  Trash2,
  AlertTriangle,
  PenLine,
  RotateCcw,
  Printer,
  Mail
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { AppSettings, Client, ClientDocuments, Employee, Shift, StoredDocumentFile } from '../types';
import { INITIAL_PFLEGEKASSEN } from '../data/pflegekassen';
import { calculateEmployeeAssignedHours, suggestBestDriversForClient } from '../services/routeOptimizer';
import { escapeHtml, openPrintableDocument, readAndCompressFile } from '../lib/imageUtils';
import {
  buildPriceAdjustment2027Html,
  printPriceAdjustment2027
} from '../lib/priceAdjustment2027';
import {
  buildUmwandlungsanspruch45aHtml,
  buildVerhinderungspflege39Html,
  printUmwandlungsanspruch45a,
  printVerhinderungspflege39
} from '../lib/extraAgreements';
import {
  EmailDocumentModal,
  EmailDocumentPayload
} from '../components/EmailDocumentModal';
import { buildOnboardingContractHtml } from '../lib/onboardingContracts';

interface ClientsViewProps {
  clients: Client[];
  employees: Employee[];
  shifts?: Shift[];
  settings?: AppSettings;
  quickNotes?: string[];
  onAddClient: (client: Client) => void;
  onUpdateClient: (client: Client) => void;
  onDeleteClient?: (clientId: string) => void;
  onScheduleClientToRoster?: (client: Client) => void;
}

const DEFAULT_ACTIVITIES = [
  '§ 45b Entlastungsleistungen',
  '§ 39 Verhinderungspflege',
  'Wohnung reinigen / Haushalt',
  'Einkaufen & Besorgungen',
  'Wäsche waschen & bügeln',
  'Kochen / Mahlzeiten',
  'Spaziergang & Gesellschaft',
  'Arzt- & Behördenbegleitung'
];

const PFLEGEKASSEN_LIST = INITIAL_PFLEGEKASSEN.map(k => k.name);

export const ClientsView: React.FC<ClientsViewProps> = ({
  clients,
  employees,
  shifts = [],
  settings,
  quickNotes = ['Kunde ist im Urlaub', 'Nur vormittags', 'Nur ab 10 Uhr'],
  onAddClient,
  onUpdateClient,
  onDeleteClient,
  onScheduleClientToRoster
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCareLevel, setFilterCareLevel] = useState<string>('all');
  const [filterDay, setFilterDay] = useState<string>('all');
  const [filterDriver, setFilterDriver] = useState<string>('all');
  const [onlyMissingData, setOnlyMissingData] = useState(false);
  const [onlyUnsignedPrice2027, setOnlyUnsignedPrice2027] = useState(false);
  const [apptMonth, setApptMonth] = useState<string>('2027-01');
  const [apptCopied, setApptCopied] = useState(false);
  const [selectedClientId, setSelectedClientId] = useState<string>(clients[0]?.id || '');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingClientId, setEditingClientId] = useState<string | null>(null);
  const [wizardStep, setWizardStep] = useState<1 | 2 | 3>(1);

  // Digital Contract Signature Modal state
  const [isSignModalOpen, setIsSignModalOpen] = useState(false);
  const [signDocs, setSignDocs] = useState<(keyof ClientDocuments)[]>([
    'kundenfragebogen',
    'leistungsvereinbarung',
    'betreuungsvereinbarung',
    'abtretungserklaerung',
    'agb',
    'vollmacht'
  ]);
  const [signedByName, setSignedByName] = useState('');
  const [signClientEmail, setSignClientEmail] = useState('');
  const [signHourlyRate, setSignHourlyRate] = useState<number>(37.5);
  const [signIncludeWiderruf, setSignIncludeWiderruf] = useState<boolean>(true);
  const [spStartDate, setSpStartDate] = useState<string>('');
  const [spInterval, setSpInterval] = useState<'weekly' | 'biweekly' | 'monthly' | 'multi_monthly' | 'custom'>('biweekly');
  const [spVisitsPerMonth, setSpVisitsPerMonth] = useState<string>('');
  const [spDurationHours, setSpDurationHours] = useState<string>('');
  const [spRooms, setSpRooms] = useState<string[]>([]);
  const [spOtherRooms, setSpOtherRooms] = useState<string>('');
  const [spFunding, setSpFunding] = useState<string[]>(['45b']);
  const [spSpecialWishes, setSpSpecialWishes] = useState<string>('');
  const [spEarlyStart, setSpEarlyStart] = useState<boolean>(true);
  const [hasDrawnSignature, setHasDrawnSignature] = useState(false);
  const signCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDrawingRef = useRef(false);

  const openSignModal = (client: Client) => {
    const saved = client.digitalSignature;
    const savedSp = saved?.servicePlan;
    setSelectedClientId(client.id);
    setSignedByName(saved?.signedBy || client.name);
    setSignClientEmail(client.email || '');
    setSignHourlyRate(saved?.hourlyRate || 37.5);
    setSignIncludeWiderruf(saved?.includeWiderruf !== false);
    setSpStartDate(savedSp?.startDate || new Date().toLocaleDateString('de-DE'));
    setSpInterval(
      savedSp?.interval ||
        (client.visitInterval === 'weekly'
          ? 'weekly'
          : client.visitInterval === 'monthly'
            ? 'monthly'
            : client.visitInterval === 'biweekly'
              ? 'biweekly'
              : 'custom')
    );
    setSpVisitsPerMonth(savedSp?.visitsPerMonth || '');
    setSpDurationHours(
      savedSp?.durationHours ||
        (client.durationMinutes
          ? (client.durationMinutes / 60).toLocaleString('de-DE', { maximumFractionDigits: 2 })
          : '')
    );
    setSpRooms(savedSp?.rooms || []);
    setSpOtherRooms(savedSp?.otherRooms || '');
    setSpFunding(savedSp?.funding && savedSp.funding.length > 0 ? savedSp.funding : ['45b']);
    setSpSpecialWishes(savedSp?.specialWishes || client.visitNotes || '');
    setSpEarlyStart(savedSp?.earlyStartRequested !== false);
    setHasDrawnSignature(false);
    setSignDocs([
      'kundenfragebogen',
      'leistungsvereinbarung',
      'betreuungsvereinbarung',
      'abtretungserklaerung',
      'agb',
      'vollmacht'
    ]);
    setIsSignModalOpen(true);
  };

  const DOC_LABEL_MAP: Record<keyof ClientDocuments, string> = {
    kundenfragebogen: 'Kundenfragebogen',
    leistungsvereinbarung: 'Leistungsvereinbarung',
    betreuungsvereinbarung: 'Beratungs- & Betreuungsvereinbarung',
    abtretungserklaerung: 'Abtretungserklärung (§ 45b SGB XI)',
    agb: 'AGBs & Dokumentenerhalt',
    vollmacht: 'Vollmacht',
    lastschriftmandat: 'SEPA-Lastschriftmandat'
  };

  const buildClientContractHtml = (client: Client): string => {
    const saved = client.digitalSignature;
    const docs = saved?.docs || signDocs;
    const sigUrl =
      isSignModalOpen && hasDrawnSignature
        ? signCanvasRef.current?.toDataURL('image/png')
        : saved?.dataUrl;
    const sigAt =
      isSignModalOpen && hasDrawnSignature
        ? new Date().toISOString()
        : saved?.signedAt;
    const rate = isSignModalOpen ? signHourlyRate : saved?.hourlyRate || 37.5;
    const includeWiderruf = isSignModalOpen
      ? signIncludeWiderruf
      : saved?.includeWiderruf !== false;
    const servicePlan = isSignModalOpen
      ? {
          conversationDate: new Date().toLocaleDateString('de-DE'),
          startDate: spStartDate,
          interval: spInterval,
          visitsPerMonth: spVisitsPerMonth,
          durationHours: spDurationHours,
          rooms: spRooms,
          otherRooms: spOtherRooms,
          funding: spFunding,
          specialWishes: spSpecialWishes,
          earlyStartRequested: spEarlyStart
        }
      : saved?.servicePlan;
    return buildOnboardingContractHtml(client, settings, {
      docs,
      hourlyRate: rate,
      includeWiderruf,
      servicePlan,
      signedBy: saved?.signedBy || signedByName || client.name,
      signatureDataUrl: sigUrl,
      signedAt: sigAt
    });
  };

  const printClientContract = (client: Client) => {
    openPrintableDocument(
      `Aufnahmeunterlagen - ${client.name}`,
      buildClientContractHtml(client)
    );
  };

  const [emailModalPayload, setEmailModalPayload] = useState<EmailDocumentPayload | null>(null);

  const sendContractByEmail = (client: Client) => {
    const recipient = (signClientEmail || client.email || '').trim();
    const docNames = (client.digitalSignature?.docs || signDocs).map(k => DOC_LABEL_MAP[k] || k);
    setEmailModalPayload({
      client,
      defaultTo: recipient,
      docLabel: 'Komplettes Aufnahmepaket (PDF)',
      pdfFilename: `Aufnahmeunterlagen_${client.name}.pdf`,
      pdfHtml: buildClientContractHtml(client),
      subject: `Ihre Aufnahmeunterlagen – ${settings?.companyName || 'A-CURA'}`,
      text: `Guten Tag ${client.name},\n\nvielen Dank für Ihr Vertrauen und das heutige Aufnahmegespräch.\n\nIm Anhang erhalten Sie Ihre vollständigen Aufnahmeunterlagen als PDF:\n- Betreuungs- und Entlastungsvereinbarung gem. § 45b SGB XI (2 Seiten)\n- Individuelle Leistungsvereinbarung (2 Seiten)\n- Abtretungserklärung gem. § 45b SGB XI (1 Seite)\n- Allgemeine Geschäftsbedingungen (AGB 04/2023, 2 Seiten)\n- Informationen zur Datenerhebung gemäß Art. 13 DSGVO (3 Seiten)\n- Widerrufsbelehrung, Muster-Widerrufsformular & Erklärung zum sofortigen Leistungsbeginn (4 Seiten)\n\nUnterzeichnete Unterlagen: ${docNames.join(', ')}\nPflegekasse: ${client.healthInsurance} (Pflegegrad ${client.careLevel})\n\nMit freundlichen Grüßen\n${settings?.ownerName || 'Mehtap Sarac'}\n${settings?.companyName || 'A-CURA Ambulanter Betreuungsdienst'}\n${settings?.address || 'Lahnstraße 45'}, ${settings?.zip || '35606'} ${settings?.city || 'Solms'}\nMobil: ${settings?.mobile || settings?.phone || '0157 / 54150233'}`
    });
  };

  const getCanvasPoint = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = signCanvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * canvas.width,
      y: ((e.clientY - rect.top) / rect.height) * canvas.height
    };
  };

  const startDrawing = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = signCanvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    isDrawingRef.current = true;
    const { x, y } = getCanvasPoint(e);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = '#0f172a';
  };

  const drawMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current) return;
    const canvas = signCanvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    const { x, y } = getCanvasPoint(e);
    ctx.lineTo(x, y);
    ctx.stroke();
    setHasDrawnSignature(true);
  };

  const stopDrawing = () => {
    isDrawingRef.current = false;
  };

  const clearSignatureCanvas = () => {
    const canvas = signCanvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (canvas && ctx) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
    setHasDrawnSignature(false);
  };

  const handleSaveDigitalSignature = () => {
    if (!selectedClient || !signCanvasRef.current || !hasDrawnSignature) return;
    const dataUrl = signCanvasRef.current.toDataURL('image/png');
    const prevDocs = selectedClient.documents || {
      kundenfragebogen: false,
      leistungsvereinbarung: false,
      betreuungsvereinbarung: false,
      abtretungserklaerung: false,
      agb: false,
      vollmacht: false
    };
    const updatedDocs: ClientDocuments = { ...prevDocs };
    signDocs.forEach(k => {
      updatedDocs[k] = true;
    });
    const updatedClient: Client = {
      ...selectedClient,
      email: signClientEmail.trim() || selectedClient.email,
      documents: updatedDocs,
      digitalSignature: {
        dataUrl,
        signedAt: new Date().toISOString(),
        signedBy: signedByName.trim() || selectedClient.name,
        docs: signDocs,
        hourlyRate: signHourlyRate,
        includeWiderruf: signIncludeWiderruf,
        servicePlan: {
          conversationDate: new Date().toLocaleDateString('de-DE'),
          startDate: spStartDate,
          interval: spInterval,
          visitsPerMonth: spVisitsPerMonth,
          durationHours: spDurationHours,
          rooms: spRooms,
          otherRooms: spOtherRooms,
          funding: spFunding,
          specialWishes: spSpecialWishes,
          earlyStartRequested: spEarlyStart
        }
      }
    };
    onUpdateClient(updatedClient);
    confetti({ particleCount: 50, spread: 60, origin: { y: 0.7 } });
  };

  // Preisanpassung 2027 Digital Signature Modal state
  const [isPaModalOpen, setIsPaModalOpen] = useState(false);
  const [paOfferDate, setPaOfferDate] = useState(() => new Date().toLocaleDateString('de-DE'));
  const [paContractDate, setPaContractDate] = useState('');
  const [paSignedBy, setPaSignedBy] = useState('');
  const [paRepRole, setPaRepRole] = useState('');
  const [paEarlyStart, setPaEarlyStart] = useState(false);
  const [paHasDrawn, setPaHasDrawn] = useState(false);
  const paCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const paIsDrawingRef = useRef(false);

  const openPriceAdjustmentModal = (client: Client) => {
    setSelectedClientId(client.id);
    setPaOfferDate(client.priceAdjustment2027?.offerDate || new Date().toLocaleDateString('de-DE'));
    setPaContractDate(client.priceAdjustment2027?.contractDate || '');
    setPaSignedBy(client.priceAdjustment2027?.signedBy || client.name);
    setPaRepRole(client.priceAdjustment2027?.representativeRole || '');
    setPaEarlyStart(Boolean(client.priceAdjustment2027?.earlyStartRequested));
    setPaHasDrawn(false);
    setIsPaModalOpen(true);
  };

  const getPaCanvasPoint = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = paCanvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * canvas.width,
      y: ((e.clientY - rect.top) / rect.height) * canvas.height
    };
  };

  const startPaDrawing = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = paCanvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    paIsDrawingRef.current = true;
    const { x, y } = getPaCanvasPoint(e);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = '#0f172a';
  };

  const drawPaMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!paIsDrawingRef.current) return;
    const canvas = paCanvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    const { x, y } = getPaCanvasPoint(e);
    ctx.lineTo(x, y);
    ctx.stroke();
    setPaHasDrawn(true);
  };

  const stopPaDrawing = () => {
    paIsDrawingRef.current = false;
  };

  const clearPaCanvas = () => {
    const canvas = paCanvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (canvas && ctx) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
    setPaHasDrawn(false);
  };

  const handleSavePriceAdjustment = () => {
    if (!selectedClient || !paCanvasRef.current || !paHasDrawn) return;
    const dataUrl = paCanvasRef.current.toDataURL('image/png');
    const updatedClient: Client = {
      ...selectedClient,
      priceAdjustment2027: {
        dataUrl,
        signedAt: new Date().toISOString(),
        signedBy: paSignedBy.trim() || selectedClient.name,
        representativeRole: paRepRole.trim() || undefined,
        contractDate: paContractDate.trim() || undefined,
        offerDate: paOfferDate.trim() || new Date().toLocaleDateString('de-DE'),
        earlyStartRequested: paEarlyStart
      }
    };
    onUpdateClient(updatedClient);
    confetti({ particleCount: 50, spread: 60, origin: { y: 0.7 } });
  };

  const sendPriceAdjustmentEmail = (client: Client) => {
    const recipient = (client.email || '').trim();
    const saved = client.priceAdjustment2027;
    const offerDate = saved?.offerDate || paOfferDate;
    const contractDate = saved?.contractDate || paContractDate || '—';
    const pdfHtml = buildPriceAdjustment2027Html(client, settings, {
      offerDate,
      contractDate: saved?.contractDate || paContractDate,
      signedBy: saved?.signedBy || paSignedBy || client.name,
      representativeRole: saved?.representativeRole || paRepRole,
      earlyStartRequested: saved ? saved.earlyStartRequested : paEarlyStart,
      signatureDataUrl: paHasDrawn
        ? paCanvasRef.current?.toDataURL('image/png')
        : saved?.dataUrl,
      signedAt: paHasDrawn ? new Date().toISOString() : saved?.signedAt
    });
    setEmailModalPayload({
      client,
      defaultTo: recipient,
      docLabel: 'Preisanpassung 2027 (4 Seiten)',
      pdfFilename: `Preisanpassung-2027_${client.name}.pdf`,
      pdfHtml,
      subject: `Preisanpassung ab 01.01.2027 – A-Cura ${settings?.ownerName || 'Mehtap Sarac'}`,
      text: `Guten Tag ${client.name},\n\nim Anhang erhalten Sie das 4-seitige Dokument zur Preisanpassung ab dem 01.01.2027 (Betreuungs- und Entlastungsleistungen: 37,50 EUR/Std., Hausbesuchspauschale unverändert 8,50 EUR) inkl. Zustimmungserklärung, Widerrufsbelehrung und Muster-Widerrufsformular als PDF.\n\nAngebotsdatum: ${offerDate}\nBetreuungsvereinbarung vom: ${contractDate}\n\nMit freundlichen Grüßen\n${settings?.ownerName || 'Mehtap Sarac'}\n${settings?.address || 'Lahnstraße 45'}, ${settings?.zip || '35606'} ${settings?.city || 'Solms'}\nTel: ${settings?.mobile || '0157 / 54150233'}`
    });
  };

  // Optional Extra Agreements (§ 39 Verhinderungspflege & § 45a Umwandlungsanspruch)
  const [extraDocType, setExtraDocType] = useState<'v39' | 'u45a' | null>(null);
  const [extraSignedBy, setExtraSignedBy] = useState('');
  const [extraRepRole, setExtraRepRole] = useState('');
  const [extraStartDate, setExtraStartDate] = useState(() => new Date().toLocaleDateString('de-DE'));
  const [extraU45aMode, setExtraU45aMode] = useState<'max' | '20' | 'custom'>('max');
  const [extraU45aAmount, setExtraU45aAmount] = useState('');
  const [extraHasDrawn, setExtraHasDrawn] = useState(false);
  const extraCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const extraIsDrawingRef = useRef(false);

  const openExtraDocModal = (client: Client, type: 'v39' | 'u45a') => {
    setSelectedClientId(client.id);
    setExtraDocType(type);
    setExtraHasDrawn(false);
    if (type === 'v39') {
      setExtraSignedBy(client.verhinderungspflege39?.signedBy || client.name);
      setExtraRepRole(client.verhinderungspflege39?.representativeRole || '');
    } else {
      setExtraSignedBy(client.umwandlungsanspruch45a?.signedBy || client.name);
      setExtraRepRole(client.umwandlungsanspruch45a?.representativeRole || '');
      setExtraStartDate(client.umwandlungsanspruch45a?.startDate || new Date().toLocaleDateString('de-DE'));
      setExtraU45aMode(client.umwandlungsanspruch45a?.mode || 'max');
      setExtraU45aAmount(client.umwandlungsanspruch45a?.customAmountEuro || '');
    }
  };

  const getExtraCanvasPoint = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = extraCanvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * canvas.width,
      y: ((e.clientY - rect.top) / rect.height) * canvas.height
    };
  };

  const startExtraDrawing = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = extraCanvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    extraIsDrawingRef.current = true;
    const { x, y } = getExtraCanvasPoint(e);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = '#0f172a';
  };

  const drawExtraMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!extraIsDrawingRef.current) return;
    const canvas = extraCanvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    const { x, y } = getExtraCanvasPoint(e);
    ctx.lineTo(x, y);
    ctx.stroke();
    setExtraHasDrawn(true);
  };

  const stopExtraDrawing = () => {
    extraIsDrawingRef.current = false;
  };

  const clearExtraCanvas = () => {
    const canvas = extraCanvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (canvas && ctx) ctx.clearRect(0, 0, canvas.width, canvas.height);
    setExtraHasDrawn(false);
  };

  const handleSaveExtraDoc = () => {
    if (!selectedClient || !extraDocType) return;
    const existing =
      extraDocType === 'v39'
        ? selectedClient.verhinderungspflege39
        : selectedClient.umwandlungsanspruch45a;
    const dataUrl =
      extraCanvasRef.current && extraHasDrawn
        ? extraCanvasRef.current.toDataURL('image/png')
        : existing?.dataUrl;
    if (!dataUrl) return;
    const signedAt = extraHasDrawn
      ? new Date().toISOString()
      : existing?.signedAt || new Date().toISOString();
    const cleanedCustom = extraU45aAmount.trim().replace(/\s*€\s*$/, '').trim();
    if (extraDocType === 'v39') {
      onUpdateClient({
        ...selectedClient,
        verhinderungspflege39: {
          dataUrl,
          signedAt,
          signedBy: extraSignedBy.trim() || selectedClient.name,
          representativeRole: extraRepRole.trim() || undefined
        }
      });
    } else {
      onUpdateClient({
        ...selectedClient,
        umwandlungsanspruch45a: {
          dataUrl,
          signedAt,
          signedBy: extraSignedBy.trim() || selectedClient.name,
          representativeRole: extraRepRole.trim() || undefined,
          startDate: extraStartDate.trim() || undefined,
          mode: extraU45aMode,
          customAmountEuro: extraU45aMode === 'custom' ? cleanedCustom : undefined
        }
      });
    }
    confetti({ particleCount: 50, spread: 60, origin: { y: 0.7 } });
  };

  const sendExtraDocEmail = (client: Client, type: 'v39' | 'u45a') => {
    const recipient = (client.email || '').trim();
    const isV39 = type === 'v39';
    const sigUrl =
      extraDocType === type && extraHasDrawn
        ? extraCanvasRef.current?.toDataURL('image/png')
        : isV39
          ? client.verhinderungspflege39?.dataUrl
          : client.umwandlungsanspruch45a?.dataUrl;
    const sigAt =
      extraDocType === type && extraHasDrawn
        ? new Date().toISOString()
        : isV39
          ? client.verhinderungspflege39?.signedAt
          : client.umwandlungsanspruch45a?.signedAt;

    const pdfHtml = isV39
      ? buildVerhinderungspflege39Html(client, settings, {
          signedBy: client.verhinderungspflege39?.signedBy || extraSignedBy || client.name,
          representativeRole: client.verhinderungspflege39?.representativeRole || extraRepRole,
          signatureDataUrl: sigUrl,
          signedAt: sigAt
        })
      : buildUmwandlungsanspruch45aHtml(client, settings, {
          signedBy: client.umwandlungsanspruch45a?.signedBy || extraSignedBy || client.name,
          representativeRole: client.umwandlungsanspruch45a?.representativeRole || extraRepRole,
          startDate: client.umwandlungsanspruch45a?.startDate || extraStartDate,
          mode: client.umwandlungsanspruch45a?.mode || extraU45aMode,
          customAmountEuro: client.umwandlungsanspruch45a?.customAmountEuro || extraU45aAmount,
          signatureDataUrl: sigUrl,
          signedAt: sigAt
        });

    setEmailModalPayload({
      client,
      defaultTo: recipient,
      docLabel: isV39
        ? 'Verhinderungspflege § 39 (3 Seiten)'
        : 'Umwandlungsanspruch § 45a (2 Seiten)',
      pdfFilename: isV39
        ? `Verhinderungspflege-39_${client.name}.pdf`
        : `Umwandlungsanspruch-45a_${client.name}.pdf`,
      pdfHtml,
      subject: isV39
        ? `Verhinderungspflegevereinbarung § 39 SGB XI – A-Cura ${settings?.ownerName || 'Mehtap Sarac'}`
        : `Zusatzvereinbarung Umwandlungsanspruch § 45a SGB XI – A-Cura ${settings?.ownerName || 'Mehtap Sarac'}`,
      text: `Guten Tag ${client.name},\n\nim Anhang erhalten Sie Ihre ${isV39 ? 'Verhinderungspflegevereinbarung gem. § 39 SGB XI (3 Seiten)' : 'Zusatzvereinbarung zum Umwandlungsanspruch gem. § 45a SGB XI (2 Seiten)'} als PDF.\n\nMit freundlichen Grüßen\n${settings?.ownerName || 'Mehtap Sarac'}\n${settings?.address || 'Lahnstraße 45'}, ${settings?.zip || '35606'} ${settings?.city || 'Solms'}\nTel: ${settings?.mobile || '0157 / 54150233'}`
    });
  };

  // Client wizard form state
  const [newName, setNewName] = useState('');
  const [newBirthDate, setNewBirthDate] = useState('');
  const [newCareLevel, setNewCareLevel] = useState<1 | 2 | 3 | 4 | 5>(2);
  const [newInsurance, setNewInsurance] = useState('AOK Hessen');
  const [newInsuranceNumber, setNewInsuranceNumber] = useState('');
  const [newAddress, setNewAddress] = useState('');
  const [newZip, setNewZip] = useState('35578');
  const [newCity, setNewCity] = useState('Wetzlar');
  const [newPhone, setNewPhone] = useState('');
  const [newEmail, setNewEmail] = useState('');
  const [newKeyPin, setNewKeyPin] = useState('');
  const [newContactName, setNewContactName] = useState('');
  const [newContactPhone, setNewContactPhone] = useState('');
  const [newContactRelation, setNewContactRelation] = useState('');
  const [newHasPet, setNewHasPet] = useState(false);
  const [newPetDetails, setNewPetDetails] = useState('');
  const [newTime, setNewTime] = useState('09:00 - 10:00');
  const [newDurationMinutes, setNewDurationMinutes] = useState<number>(60);
  const [newServices, setNewServices] = useState<string[]>(['§ 45b Entlastungsleistungen']);
  const [customActivityInput, setCustomActivityInput] = useState('');
  const [newVisitDays, setNewVisitDays] = useState<('Mo' | 'Di' | 'Mi' | 'Do' | 'Fr' | 'Sa' | 'So')[]>(['Mo', 'Do']);
  const [newVisitInterval, setNewVisitInterval] = useState<'weekly' | 'biweekly' | 'monthly' | 'flexible'>('biweekly');
  const [newVisitNotes, setNewVisitNotes] = useState<string>('');
  const longPressTimerRef = useRef<number | null>(null);

  const startLongPress = (client: Client) => {
    if (longPressTimerRef.current) window.clearTimeout(longPressTimerRef.current);
    longPressTimerRef.current = window.setTimeout(() => {
      openEditClientWizard(client);
      longPressTimerRef.current = null;
    }, 500);
  };

  const cancelLongPress = () => {
    if (longPressTimerRef.current) {
      window.clearTimeout(longPressTimerRef.current);
      longPressTimerRef.current = null;
    }
  };
  const [newHas39, setNewHas39] = useState(false);
  const [newAssignedDriverId, setNewAssignedDriverId] = useState<string>('');
  const [newErstgespraechDone, setNewErstgespraechDone] = useState(false);
  const [newErstgespraechPhoto, setNewErstgespraechPhoto] = useState<string | undefined>(undefined);
  const [newDocPhotos, setNewDocPhotos] = useState<
    Partial<Record<keyof ClientDocuments | 'pflegebescheid' | 'krankenkassenkarte', StoredDocumentFile>>
  >({});
  const [wizardCoords, setWizardCoords] = useState<{ lat: number; lng: number }>({ lat: 50.562, lng: 8.505 });

  const driverOptions = employees.filter(e => e.status === 'active');
  const wizardWeeklyHours = Math.max(1, newVisitDays.length);
  const wizardSuggestions = suggestBestDriversForClient(
    wizardCoords,
    employees,
    clients,
    editingClientId || undefined,
    wizardWeeklyHours,
    newHasPet
  ).slice(0, 3);

  // Filter clients
  const filteredClients = clients.filter(c => {
    const matchesSearch =
      c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.address.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.healthInsurance.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesLevel =
      filterCareLevel === 'all' || c.careLevel.toString() === filterCareLevel;

    const matchesDay =
      filterDay === 'all' || c.visitDays.includes(filterDay as any);

    const matchesDriver =
      filterDriver === 'all'
        ? true
        : filterDriver === 'unassigned'
          ? !c.assignedDriverId
          : c.assignedDriverId === filterDriver;

    const matchesMissing =
      !onlyMissingData || !c.address?.trim() || !c.phone?.trim();

    const matchesPa2027 =
      !onlyUnsignedPrice2027 || !c.priceAdjustment2027;

    return matchesSearch && matchesLevel && matchesDay && matchesDriver && matchesMissing && matchesPa2027;
  });

  const missingDataCount = clients.filter(c => !c.address?.trim() || !c.phone?.trim()).length;
  const price2027SignedCount = clients.filter(c => Boolean(c.priceAdjustment2027)).length;

  const selectedClient = clients.find(c => c.id === selectedClientId) || clients[0];

  const openNewClientWizard = () => {
    setEditingClientId(null);
    setNewName('');
    setNewBirthDate('');
    setNewCareLevel(2);
    setNewInsurance('AOK Hessen');
    setNewInsuranceNumber('');
    setNewAddress('');
    setNewZip('35578');
    setNewCity('Wetzlar');
    setNewPhone('');
    setNewEmail('');
    setNewKeyPin('');
    setNewContactName('');
    setNewContactPhone('');
    setNewContactRelation('');
    setNewHasPet(false);
    setNewPetDetails('');
    setNewTime('09:00 - 10:00');
    setNewDurationMinutes(60);
    setNewServices(['§ 45b Entlastungsleistungen']);
    setNewVisitDays(['Mo', 'Do']);
    setNewVisitInterval('biweekly');
    setNewVisitNotes('');
    setNewHas39(false);
    setNewAssignedDriverId('');
    setNewErstgespraechDone(false);
    setNewErstgespraechPhoto(undefined);
    setNewDocPhotos({});
    setWizardCoords({ lat: 50.562, lng: 8.505 });
    setWizardStep(1);
    setIsAddModalOpen(true);
  };

  const openEditClientWizard = (client: Client) => {
    setEditingClientId(client.id);
    setNewName(client.name);
    setNewBirthDate(client.birthDate || '');
    setNewCareLevel(client.careLevel);
    setNewInsurance(client.healthInsurance || 'AOK Hessen');
    setNewInsuranceNumber(client.insuranceNumber || '');
    setNewAddress(client.address || '');
    setNewZip(client.zip || '35578');
    setNewCity(client.city || 'Wetzlar');
    setNewPhone(client.phone || '');
    setNewEmail(client.email || '');
    setNewKeyPin(client.keyBox?.pinCode || '');
    setNewContactName(client.emergencyContact?.name || '');
    setNewContactPhone(client.emergencyContact?.phone || '');
    setNewContactRelation(client.emergencyContact?.relation || '');
    setNewHasPet(Boolean(client.pets?.hasPet));
    setNewPetDetails(client.pets?.details || '');
    setNewTime(client.preferredTime || '09:00 - 10:00');
    setNewDurationMinutes(client.durationMinutes || 60);
    setNewServices(
      client.sgbXI_Services && client.sgbXI_Services.length > 0
        ? client.sgbXI_Services
        : ['§ 45b Entlastungsleistungen']
    );
    setNewVisitDays(client.visitDays || ['Mo', 'Do']);
    setNewVisitInterval(client.visitInterval || 'weekly');
    setNewVisitNotes(client.visitNotes || '');
    setNewHas39(client.sgbXI_Services.some(s => s.includes('§ 39')));
    setNewAssignedDriverId(client.assignedDriverId || '');
    setNewErstgespraechDone(Boolean(client.erstgespraechDone));
    setNewErstgespraechPhoto(client.erstgespraechPhoto);
    setNewDocPhotos(client.documentPhotos || {});
    setWizardCoords({ lat: client.lat || 50.562, lng: client.lng || 8.505 });
    setWizardStep(1);
    setIsAddModalOpen(true);
  };

  const readImageAsDataUrl = (file: File, onDone: (dataUrl: string, fileName: string) => void) => {
    readAndCompressFile(file, onDone);
  };

  const handleWizardNext = async () => {
    if (wizardStep === 2) {
      let nextCoords = wizardCoords;
      const existing = editingClientId ? clients.find(c => c.id === editingClientId) : null;
      if (newAddress.trim() && newAddress.trim() !== existing?.address) {
        try {
          const q = encodeURIComponent(`${newAddress}, ${newZip} ${newCity}, Germany`);
          const res = await fetch(`https://nominatim.openstreetmap.org/search?format=json&limit=1&q=${q}`);
          if (res.ok) {
            const data = await res.json();
            if (Array.isArray(data) && data.length > 0) {
              nextCoords = { lat: parseFloat(data[0].lat), lng: parseFloat(data[0].lon) };
              setWizardCoords(nextCoords);
            }
          }
        } catch {
          // Keep existing or default coordinates
        }
      }
      if (!newAssignedDriverId) {
        const top = suggestBestDriversForClient(nextCoords, employees, clients, editingClientId || undefined)[0];
        if (top) {
          setNewAssignedDriverId(top.employee.id);
        }
      }
    }
    setWizardStep((wizardStep + 1) as 2 | 3);
  };

  const handleCreateClient = async (andScheduleToRoster = false, andSignNow = false) => {
    if (!newName.trim()) return;

    const existing = editingClientId ? clients.find(c => c.id === editingClientId) : null;
    let lat = existing?.lat || 50.562;
    let lng = existing?.lng || 8.505;

    if (newAddress.trim() && newAddress.trim() !== existing?.address) {
      try {
        const q = encodeURIComponent(`${newAddress}, ${newZip} ${newCity}, Germany`);
        const res = await fetch(`https://nominatim.openstreetmap.org/search?format=json&limit=1&q=${q}`);
        if (res.ok) {
          const data = await res.json();
          if (Array.isArray(data) && data.length > 0) {
            lat = parseFloat(data[0].lat);
            lng = parseFloat(data[0].lon);
          }
        }
      } catch {
        // Keep existing or default coordinates
      }
    }

    const services = Array.from(
      new Set([
        ...(newServices.length > 0 ? newServices : ['§ 45b Entlastungsleistungen']),
        ...(newHas39 ? ['§ 39 Verhinderungspflege'] : [])
      ])
    );

    let savedClientObj: Client;

    if (existing) {
      savedClientObj = {
        ...existing,
        name: newName.trim(),
        birthDate: newBirthDate || undefined,
        careLevel: newCareLevel,
        healthInsurance: newInsurance,
        insuranceNumber: newInsuranceNumber,
        address: newAddress.trim(),
        zip: newZip,
        city: newCity,
        lat,
        lng,
        phone: newPhone,
        email: newEmail.trim() || undefined,
        emergencyContact: {
          name: newContactName.trim(),
          phone: newContactPhone.trim(),
          relation: newContactRelation.trim()
        },
        keyBox: {
          hasKey: Boolean(newKeyPin),
          location: newKeyPin ? 'Schlüsseltresor Haustür' : undefined,
          pinCode: newKeyPin || undefined
        },
        visitDays: newVisitDays,
        visitInterval: newVisitInterval,
        preferredTime: newTime,
        visitNotes: newVisitNotes.trim() || undefined,
        durationMinutes: newDurationMinutes,
        assignedDriverId: newAssignedDriverId || undefined,
        erstgespraechDone: newErstgespraechDone,
        erstgespraechPhoto: newErstgespraechPhoto,
        documentPhotos: newDocPhotos,
        pets: {
          hasPet: newHasPet,
          details: newHasPet ? newPetDetails.trim() || undefined : undefined
        },
        sgbXI_Services: services
      };
      onUpdateClient(savedClientObj);
      if (andScheduleToRoster) {
        onScheduleClientToRoster?.(savedClientObj);
      }
    } else {
      savedClientObj = {
        id: `cl-${Date.now()}`,
        name: newName.trim(),
        birthDate: newBirthDate || undefined,
        careLevel: newCareLevel,
        healthInsurance: newInsurance,
        insuranceNumber: newInsuranceNumber,
        address: newAddress.trim(),
        zip: newZip,
        city: newCity,
        lat,
        lng,
        phone: newPhone,
        email: newEmail.trim() || undefined,
        emergencyContact: {
          name: newContactName.trim(),
          phone: newContactPhone.trim(),
          relation: newContactRelation.trim()
        },
        doctor: { name: '', phone: '' },
        keyBox: {
          hasKey: Boolean(newKeyPin),
          location: newKeyPin ? 'Schlüsseltresor Haustür' : undefined,
          pinCode: newKeyPin || undefined
        },
        visitDays: newVisitDays,
        visitInterval: newVisitInterval,
        preferredTime: newTime,
        visitNotes: newVisitNotes.trim() || undefined,
        durationMinutes: newDurationMinutes,
        assignedDriverId: newAssignedDriverId || undefined,
        erstgespraechDone: newErstgespraechDone,
        erstgespraechPhoto: newErstgespraechPhoto,
        documentPhotos: newDocPhotos,
        pets: {
          hasPet: newHasPet,
          details: newHasPet ? newPetDetails.trim() || undefined : undefined
        },
        sgbXI_Services: services,
        sgbV_Services: [],
        requiresQualifiedNurse: false,
        allergiesNotes: `Pflegegrad ${newCareLevel} · ${newInsurance}`,
        vitalHistory: [],
        documents: {
          kundenfragebogen: true,
          leistungsvereinbarung: false,
          betreuungsvereinbarung: false,
          abtretungserklaerung: false,
          agb: false,
          vollmacht: false
        }
      };
      onAddClient(savedClientObj);
      setSelectedClientId(savedClientObj.id);
      confetti({ particleCount: 70, spread: 60, origin: { y: 0.7 } });
      if (andScheduleToRoster) {
        onScheduleClientToRoster?.(savedClientObj);
      }
    }

    setIsAddModalOpen(false);
    if (andSignNow) {
      openSignModal(savedClientObj);
    }
  };

  const daysOfWeek = ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'];

  return (
    <div className="space-y-6">
      {/* Top Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-semibold text-slate-900 tracking-tight">
              Klienten- & Patientenverwaltung
            </h1>
            <span className="bg-emerald-100 text-emerald-800 text-xs font-bold px-2.5 py-0.5 rounded-full">
              {clients.length} Pflegebedürftige
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Digitale Klientenakten, Pflegegrade 1–5, Besuchstage und § 45b / § 39 Budgets im Raum Wetzlar.
          </p>
        </div>

        <button
          onClick={openNewClientWizard}
          className="px-4 py-2.5 bg-brand-700 hover:bg-brand-800 text-white font-bold text-xs rounded-xl shadow-sm transition flex items-center gap-2"
        >
          <UserPlus className="w-4 h-4" />
          <span>Neuen Klienten aufnehmen</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-3.5 sm:p-4 rounded-2xl border border-slate-200 shadow-xs grid grid-cols-1 sm:grid-cols-2 lg:flex lg:flex-wrap items-center justify-between gap-2.5 sm:gap-3">
        <div className="relative sm:col-span-2 lg:flex-1 lg:min-w-[220px]">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            placeholder="Klient, Adresse in Wetzlar, Kasse suchen..."
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-800 focus:ring-brand-500"
          />
        </div>

        {/* Filter Care Level */}
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-slate-500">Pflegegrad:</span>
          <select
            value={filterCareLevel}
            onChange={e => setFilterCareLevel(e.target.value)}
            className="text-xs font-semibold bg-slate-50 border border-slate-200 rounded-xl px-2.5 py-2 text-slate-700"
          >
            <option value="all">Alle Grade (1-5)</option>
            <option value="1">Pflegegrad 1</option>
            <option value="2">Pflegegrad 2</option>
            <option value="3">Pflegegrad 3</option>
            <option value="4">Pflegegrad 4</option>
            <option value="5">Pflegegrad 5</option>
          </select>
        </div>

        {/* Filter Day */}
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-slate-500">Besuchstag:</span>
          <select
            value={filterDay}
            onChange={e => setFilterDay(e.target.value)}
            className="text-xs font-semibold bg-slate-50 border border-slate-200 rounded-xl px-2.5 py-2 text-slate-700"
          >
            <option value="all">Alle Wochentage</option>
            {daysOfWeek.map(d => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
        </div>

        {/* Filter Driver */}
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-slate-500">Fahrer:</span>
          <select
            value={filterDriver}
            onChange={e => setFilterDriver(e.target.value)}
            className="text-xs font-semibold bg-slate-50 border border-slate-200 rounded-xl px-2.5 py-2 text-slate-700"
          >
            <option value="all">Alle Fahrer</option>
            <option value="unassigned">Ohne Fahrer</option>
            {driverOptions.map(emp => (
              <option key={emp.id} value={emp.id}>
                {emp.name}
              </option>
            ))}
          </select>
        </div>

        <button
          type="button"
          onClick={() => setOnlyMissingData(prev => !prev)}
          className={`px-3 py-2 rounded-xl text-xs font-bold border transition ${
            onlyMissingData
              ? 'bg-amber-600 text-white border-amber-600'
              : 'bg-amber-50 text-amber-900 border-amber-200 hover:bg-amber-100'
          }`}
        >
          Adresse/Tel fehlt ({missingDataCount})
        </button>

        <button
          type="button"
          onClick={() => setOnlyUnsignedPrice2027(prev => !prev)}
          className={`px-3 py-2 rounded-xl text-xs font-bold border transition inline-flex items-center gap-1.5 ${
            onlyUnsignedPrice2027
              ? 'bg-brand-600 text-white border-brand-600'
              : price2027SignedCount === clients.length && clients.length > 0
                ? 'bg-emerald-50 text-emerald-800 border-emerald-200 hover:bg-emerald-100'
                : 'bg-white text-slate-700 border-slate-300 hover:bg-brand-50 hover:border-brand-300 hover:text-brand-800'
          }`}
          title="Klienten filtern, die die Preisanpassung 2027 noch nicht unterschrieben haben"
        >
          <PenLine className="w-3.5 h-3.5" />
          <span>Preisanpassung 2027 ({price2027SignedCount}/{clients.length} ✓)</span>
        </button>
      </div>

      {/* Main Grid: Client List on Left, Active Client Dossier on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Client List (5 cols) */}
        <div className="lg:col-span-5 space-y-2.5 lg:max-h-[720px] lg:overflow-y-auto pr-0.5">
          <div className="flex items-center justify-between text-[11px] text-slate-500 font-medium px-1">
            <span>
              <strong className="text-slate-700">
                {clients.filter(c => c.assignedDriverId).length}/{clients.length}
              </strong>{' '}
              zugeordnet · Lange drücken = Bearbeiten
            </span>
          </div>
          {filteredClients.map(client => {
            const isSelected = client.id === selectedClientId;
            const assignedDriver = employees.find(e => e.id === client.assignedDriverId);
            return (
              <div
                key={client.id}
                onClick={() => setSelectedClientId(client.id)}
                onTouchStart={() => startLongPress(client)}
                onTouchEnd={cancelLongPress}
                onTouchMove={cancelLongPress}
                onMouseDown={() => startLongPress(client)}
                onMouseUp={cancelLongPress}
                onMouseLeave={cancelLongPress}
                onContextMenu={e => {
                  e.preventDefault();
                  openEditClientWizard(client);
                }}
                className={`p-3.5 rounded-2xl border cursor-pointer select-none transition text-xs space-y-2 ${
                  isSelected
                    ? 'bg-brand-50/80 border-brand-500 ring-2 ring-brand-500/20 shadow-xs'
                    : 'bg-white hover:bg-slate-50 border-slate-200'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div>
                    <div className="font-extrabold text-slate-900 text-sm">
                      {client.name}
                    </div>
                    <div className="text-[11px] text-slate-500 flex items-center gap-1 mt-0.5">
                      <MapPin className="w-3 h-3 text-slate-400" />
                      <span>
                        {[client.address, [client.zip, client.city].filter(Boolean).join(' ')].filter(Boolean).join(', ') || 'Keine Adresse'}
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <span className="text-xs font-semibold px-2 py-0.5 rounded-md bg-teal-50 text-teal-800 border border-teal-200">
                      PG {client.careLevel}
                    </span>
                    {client.priceAdjustment2027 && (
                      <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200">
                        ✓ Preis 2027
                      </span>
                    )}
                    {client.notifiedMonths?.includes(apptMonth) && (
                      <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-md bg-emerald-600 text-white">
                        ✓ Info
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex items-center justify-between text-[11px] pt-1.5 border-t border-slate-100">
                  <div className="text-slate-600 font-medium">
                    {client.healthInsurance}
                  </div>
                  <div className="flex items-center gap-1 font-mono font-bold text-slate-700">
                    <Clock className="w-3 h-3 text-brand-600" />
                    <span>{client.preferredTime} · {client.durationMinutes || 60}m</span>
                  </div>
                </div>

                {/* Days tags & Quick Driver Assignment */}
                <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                  <div className="flex items-center gap-1">
                    {daysOfWeek.map(d => {
                      const isActive = client.visitDays.includes(d as any);
                      return (
                        <span
                          key={d}
                          className={`text-[9px] font-bold px-1.5 py-0.2 rounded ${
                            isActive
                              ? 'bg-brand-600 text-white'
                              : 'bg-slate-100 text-slate-300'
                          }`}
                        >
                          {d}
                        </span>
                      );
                    })}
                  </div>
                  <div
                    className="flex items-center gap-1 flex-wrap"
                    onClick={e => e.stopPropagation()}
                    onTouchStart={e => e.stopPropagation()}
                    onMouseDown={e => e.stopPropagation()}
                  >
                    {driverOptions.slice(0, 3).map(emp => {
                      const isAssigned = client.assignedDriverId === emp.id;
                      const shortName = emp.name.split(' ')[0];
                      return (
                        <button
                          key={emp.id}
                          type="button"
                          onClick={() =>
                            onUpdateClient({
                              ...client,
                              assignedDriverId: isAssigned ? undefined : emp.id
                            })
                          }
                          className={`text-[10px] font-bold px-2 py-1 rounded-lg border transition inline-flex items-center gap-1 ${
                            isAssigned
                              ? 'bg-brand-700 text-white border-brand-700 shadow-xs'
                              : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-brand-50 hover:text-brand-700'
                          }`}
                        >
                          <Car className="w-2.5 h-2.5 shrink-0" />
                          <span>{shortName}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Client Dossier View (7 cols) */}
        {selectedClient && (
          <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 shadow-xs p-6 space-y-6">
            {/* Header info */}
            <div className="flex items-start justify-between pb-4 border-b border-slate-200 gap-3">
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h2 className="text-xl font-semibold text-slate-900">{selectedClient.name}</h2>
                  <span className="bg-brand-700 text-white text-xs font-medium px-2.5 py-0.5 rounded-md tabular-nums">
                    Pflegegrad {selectedClient.careLevel}
                  </span>
                </div>
                <p className="text-xs text-slate-500 mt-1 flex items-center gap-2 flex-wrap">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" strokeWidth={1.6} />
                    <span>
                      {selectedClient.address || 'Adresse noch nachtragen'}
                      {selectedClient.zip ? `, ${selectedClient.zip} ${selectedClient.city}` : ''}
                    </span>
                  </span>
                  {selectedClient.insuranceNumber && (
                    <>
                      <span>•</span>
                      <span>Vers.-Nr: {selectedClient.insuranceNumber}</span>
                    </>
                  )}
                  {selectedClient.birthDate && (
                    <>
                      <span>•</span>
                      <span>
                        Geb.: {new Date(selectedClient.birthDate + 'T12:00:00').toLocaleDateString('de-DE')}
                      </span>
                    </>
                  )}
                </p>
              </div>

              <div className="text-right flex flex-col items-end gap-1.5">
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => openEditClientWizard(selectedClient)}
                    className="px-3 py-1.5 bg-slate-100 hover:bg-brand-50 text-slate-700 hover:text-brand-700 border border-slate-200 hover:border-brand-300 rounded-lg text-xs font-bold inline-flex items-center gap-1.5 transition"
                  >
                    <Pencil className="w-3.5 h-3.5" />
                    Bearbeiten
                  </button>
                  {onDeleteClient && (
                    <button
                      type="button"
                      onClick={() => {
                        const ok = window.confirm(
                          `Klient „${selectedClient.name}“ wirklich dauerhaft löschen?`
                        );
                        if (!ok) return;
                        const remaining = clients.filter(c => c.id !== selectedClient.id);
                        onDeleteClient(selectedClient.id);
                        setSelectedClientId(remaining[0]?.id || '');
                      }}
                      title="Klient löschen"
                      className="px-2.5 py-1.5 bg-rose-50 hover:bg-rose-600 text-rose-700 hover:text-white border border-rose-200 hover:border-rose-600 rounded-lg text-xs font-bold inline-flex items-center gap-1 transition"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      Löschen
                    </button>
                  )}
                </div>
                <span className="text-[11px] font-bold text-slate-600">
                  {selectedClient.healthInsurance || 'Kasse offen'}
                </span>
              </div>
            </div>

            {/* § 45b Budget Progress Bar */}
            <div className="bg-blue-50/70 border border-blue-200/80 rounded-xl p-3.5 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-blue-950">
                  § 45b SGB XI Entlastungsbetrag (Monatsbudget)
                </span>
                <span className="font-mono font-bold text-blue-800">
                  131,00 € / Monat verfügbar
                </span>
              </div>
              <div className="h-2 bg-white rounded-full overflow-hidden border border-blue-200">
                <div
                  className="h-full bg-brand-600 rounded-full transition-[width] duration-300"
                  style={{ width: selectedClient.documents?.abtretungserklaerung ? '100%' : '35%' }}
                />
              </div>
              <div className="flex items-center justify-between text-[11px] text-blue-800">
                <span className="inline-flex items-center gap-1.5">
                  {selectedClient.documents?.abtretungserklaerung ? (
                    <>
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" strokeWidth={1.75} />
                      <span>Direktabrechnung mit Pflegekasse aktiv (Abtretung liegt vor)</span>
                    </>
                  ) : (
                    <>
                      <AlertTriangle className="w-3.5 h-3.5 text-amber-600 shrink-0" strokeWidth={1.75} />
                      <span>Abtretungserklärung fehlt noch für Kassen-Direktabrechnung</span>
                    </>
                  )}
                </span>
                {selectedClient.sgbXI_Services.some(s => s.includes('§ 39')) && (
                  <span className="font-bold text-emerald-700">+ § 39 Verhinderungspflege</span>
                )}
              </div>
            </div>

            {/* Visit Days & Time schedule (Direct click toggle!) */}
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                <div className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-brand-600" />
                  <span>Geplante Besuchstage (anklicken)</span>
                </div>
                <div className="text-xs font-bold text-slate-800">
                  ⏰ {selectedClient.preferredTime} ({selectedClient.durationMinutes || 60} Min.)
                </div>
              </div>
              {selectedClient.visitNotes && (
                <div className="px-2.5 py-1.5 bg-amber-50 border border-amber-200 rounded-lg text-[11px] font-semibold text-amber-900">
                  📝 Notiz: {selectedClient.visitNotes}
                </div>
              )}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[11px] font-bold text-slate-600">Rhythmus:</span>
                <div className="flex flex-wrap items-center gap-1.5">
                  {(
                    [
                      { id: 'weekly', label: 'Wöchentlich' },
                      { id: 'biweekly', label: 'Alle 14 Tage' },
                      { id: 'monthly', label: 'Monatlich' },
                      { id: 'flexible', label: 'Flexibel / Nach Bedarf' }
                    ] as const
                  ).map(opt => {
                    const active = (selectedClient.visitInterval || 'weekly') === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() =>
                          onUpdateClient({
                            ...selectedClient,
                            visitInterval: opt.id,
                            visitDays: opt.id === 'flexible' ? [] : selectedClient.visitDays
                          })
                        }
                        className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border transition ${
                          active
                            ? 'bg-brand-700 text-white border-brand-700'
                            : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
                {onScheduleClientToRoster && (
                  <button
                    type="button"
                    onClick={() => onScheduleClientToRoster(selectedClient)}
                    className="px-3 py-1.5 bg-brand-700 hover:bg-brand-800 text-white font-bold rounded-lg text-[11px] inline-flex items-center gap-1 transition shadow-2xs"
                  >
                    <Calendar className="w-3 h-3" />
                    <span>In Dienstplan übernehmen →</span>
                  </button>
                )}
              </div>

              {/* Geplante Termine im gewählten Monat (z. B. Januar 2027) */}
              {(() => {
                const clientAppts = shifts
                  .filter(
                    s =>
                      s.type === 'D' &&
                      s.date.startsWith(apptMonth) &&
                      (s.clientId === selectedClient.id || s.clientName === selectedClient.name)
                  )
                  .sort((a, b) => a.date.localeCompare(b.date) || (a.startTime || '').localeCompare(b.startTime || ''));
                const [y, m] = apptMonth.split('-').map(Number);
                const monthTitle = new Date(y, m - 1, 15).toLocaleDateString('de-DE', {
                  month: 'long',
                  year: 'numeric'
                });
                const stepApptMonth = (dir: -1 | 1) => {
                  const d = new Date(y, m - 1 + dir, 15);
                  setApptMonth(`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`);
                };
                const copyAppts = () => {
                  const lines = clientAppts.map(s => {
                    const empName = employees.find(e => e.id === s.employeeId)?.name || '—';
                    const dStr = new Date(`${s.date}T12:00:00`).toLocaleDateString('de-DE', {
                      weekday: 'short',
                      day: '2-digit',
                      month: '2-digit',
                      year: 'numeric'
                    });
                    return `• ${dStr}: ${s.startTime}–${s.endTime} Uhr (${empName})`;
                  });
                  const text = `Ihre geplanten Termine im ${monthTitle} (${selectedClient.name}):\n${lines.join('\n') || 'Noch keine Termine eingetragen.'}`;
                  navigator.clipboard?.writeText(text).catch(() => undefined);
                  setApptCopied(true);
                  window.setTimeout(() => setApptCopied(false), 2000);
                };
                return (
                  <div className="p-3 rounded-xl bg-brand-50/70 border border-brand-200 space-y-2 text-xs">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="font-bold text-brand-950 flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-brand-600" />
                        <span>Termine im {monthTitle} ({clientAppts.length})</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => stepApptMonth(-1)}
                          className="p-1 rounded-md bg-white border border-brand-200 hover:bg-brand-100 text-brand-800"
                          title="Vorheriger Monat"
                        >
                          <ArrowLeft className="w-3 h-3" />
                        </button>
                        <button
                          type="button"
                          onClick={() => stepApptMonth(1)}
                          className="p-1 rounded-md bg-white border border-brand-200 hover:bg-brand-100 text-brand-800"
                          title="Nächster Monat"
                        >
                          <ArrowRight className="w-3 h-3" />
                        </button>
                        {clientAppts.length > 0 && (
                          <button
                            type="button"
                            onClick={copyAppts}
                            className="ml-1 px-2 py-1 rounded-md bg-white border border-brand-200 hover:bg-brand-100 text-brand-800 font-bold text-[10px]"
                          >
                            {apptCopied ? '✓ Kopiert' : 'Text kopieren'}
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => {
                            const prev = selectedClient.notifiedMonths || [];
                            const next = prev.includes(apptMonth)
                              ? prev.filter(mk => mk !== apptMonth)
                              : [...prev, apptMonth];
                            onUpdateClient({ ...selectedClient, notifiedMonths: next });
                          }}
                          className={`ml-1 px-2 py-1 rounded-md border font-bold text-[10px] transition ${
                            selectedClient.notifiedMonths?.includes(apptMonth)
                              ? 'bg-emerald-600 text-white border-emerald-600 hover:bg-emerald-700'
                              : 'bg-white text-slate-700 border-brand-200 hover:bg-emerald-50 hover:border-emerald-300 hover:text-emerald-800'
                          }`}
                        >
                          {selectedClient.notifiedMonths?.includes(apptMonth)
                            ? '✓ Mitgeteilt'
                            : 'Termine mitgeteilt'}
                        </button>
                      </div>
                    </div>
                    {clientAppts.length === 0 ? (
                      <div className="text-[11px] text-brand-800/70">
                        Keine Termine in {monthTitle} im Dienstplan eingetragen.
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                        {clientAppts.map(s => {
                          const empName = employees.find(e => e.id === s.employeeId)?.name || '—';
                          const dStr = new Date(`${s.date}T12:00:00`).toLocaleDateString('de-DE', {
                            weekday: 'short',
                            day: '2-digit',
                            month: '2-digit'
                          });
                          return (
                            <div
                              key={s.id}
                              className="px-2.5 py-1.5 rounded-lg bg-white border border-brand-100 flex items-center justify-between gap-2 text-[11px]"
                            >
                              <span className="font-mono font-bold text-slate-900">{dStr}</span>
                              <span className="font-mono text-brand-700">{s.startTime}–{s.endTime}</span>
                              <span className="truncate text-slate-500 text-[10px]">{empName.split(' ')[0]}</span>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })()}
              {selectedClient.visitInterval === 'flexible' && (
                <div className="text-[11px] text-brand-700 bg-brand-50/70 border border-brand-200 rounded-lg px-2.5 py-1.5 font-medium">
                  Kein fester Kalender-Termin nötig – Einsätze werden nach Bedarf im Dienstplan oder per Abruf geplant.
                </div>
              )}
              <div className="flex flex-wrap items-center gap-1.5">
                {daysOfWeek.map(d => {
                  const dayKey = d as 'Mo' | 'Di' | 'Mi' | 'Do' | 'Fr' | 'Sa' | 'So';
                  const isVisit = selectedClient.visitDays.includes(dayKey);
                  return (
                    <button
                      key={d}
                      type="button"
                      onClick={() => {
                        const updatedDays = isVisit
                          ? selectedClient.visitDays.filter(x => x !== dayKey)
                          : [...selectedClient.visitDays, dayKey];
                        onUpdateClient({ ...selectedClient, visitDays: updatedDays });
                      }}
                      className={`text-xs font-bold px-3 py-1.5 rounded-lg transition ${
                        isVisit
                          ? 'bg-brand-600 text-white shadow-xs hover:bg-brand-700'
                          : 'bg-white text-slate-400 border border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      {d}
                    </button>
                  );
                })}
              </div>

              {/* Einsatzdauer pro Besuch (für Routenberechnung 60 / 90 Min.) */}
              <div className="pt-2 border-t border-slate-200/70 flex flex-wrap items-center justify-between gap-2">
                <span className="text-[11px] font-bold text-slate-600">Pflegedauer pro Besuch:</span>
                <div className="flex flex-wrap items-center gap-1.5">
                  {[30, 45, 60, 90, 120].map(mins => {
                    const active = (selectedClient.durationMinutes || 60) === mins;
                    return (
                      <button
                        key={mins}
                        type="button"
                        onClick={() => onUpdateClient({ ...selectedClient, durationMinutes: mins })}
                        className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border transition ${
                          active
                            ? 'bg-brand-700 text-white border-brand-700'
                            : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        {mins} Min.
                      </button>
                    );
                  })}
                  <div className="flex items-center gap-1 ml-1">
                    <input
                      type="number"
                      min="5"
                      step="5"
                      value={selectedClient.durationMinutes || 60}
                      onChange={e =>
                        onUpdateClient({
                          ...selectedClient,
                          durationMinutes: Math.max(5, Math.round(Number(e.target.value) || 0))
                        })
                      }
                      className="w-16 px-2 py-1 bg-white border border-slate-200 rounded-lg text-[11px] font-mono font-bold text-slate-800"
                    />
                    <span className="text-[10px] font-semibold text-slate-500">Min.</span>
                    <span className="text-slate-300">/</span>
                    <input
                      type="number"
                      min="0.25"
                      step="0.25"
                      value={Math.round(((selectedClient.durationMinutes || 60) / 60) * 100) / 100}
                      onChange={e =>
                        onUpdateClient({
                          ...selectedClient,
                          durationMinutes: Math.max(
                            5,
                            Math.round((Number(e.target.value) || 0) * 60)
                          )
                        })
                      }
                      className="w-16 px-2 py-1 bg-white border border-slate-200 rounded-lg text-[11px] font-mono font-bold text-slate-800"
                    />
                    <span className="text-[10px] font-semibold text-slate-500">Std.</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Assigned Driver / Stammkraft */}
            {(() => {
              const currentDriver = employees.find(e => e.id === selectedClient.assignedDriverId);
              const clientWeeklyHours = Math.round(
                ((selectedClient.visitDays.length * (selectedClient.durationMinutes || 60)) / 60) * 10
              ) / 10;
              const topSuggestion = suggestBestDriversForClient(
                { lat: selectedClient.lat, lng: selectedClient.lng },
                employees,
                clients,
                selectedClient.id,
                clientWeeklyHours,
                Boolean(selectedClient.pets?.hasPet)
              )[0];
              const currentAssignedHours = currentDriver
                ? calculateEmployeeAssignedHours(currentDriver.id, clients)
                : 0;
              return (
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-2.5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center text-xs font-semibold shrink-0 ${
                          currentDriver
                            ? 'bg-brand-600 text-white shadow-xs'
                            : 'bg-amber-100 text-amber-700 border border-amber-200'
                        }`}
                      >
                        {currentDriver ? currentDriver.avatar : <Car className="w-4 h-4" />}
                      </div>
                      <div>
                        <div className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                          <Car className="w-3.5 h-3.5 text-brand-600" />
                          <span>Zugeteilter Fahrer (Stammkraft)</span>
                        </div>
                        <div className="text-[11px] text-slate-500 mt-0.5">
                          {currentDriver
                            ? `${currentDriver.role} · ${currentDriver.assignedVehicle}`
                            : 'Noch kein fester Fahrer zugeteilt'}
                        </div>
                      </div>
                    </div>

                    <select
                      value={selectedClient.assignedDriverId || ''}
                      onChange={e =>
                        onUpdateClient({
                          ...selectedClient,
                          assignedDriverId: e.target.value || undefined
                        })
                      }
                      className={`text-xs font-bold rounded-xl px-3 py-2 border transition min-w-[210px] ${
                        currentDriver
                          ? 'bg-white border-brand-200 text-slate-800 focus:ring-brand-500'
                          : 'bg-amber-50 border-amber-300 text-amber-900 focus:ring-amber-500'
                      }`}
                    >
                      <option value="">— Fahrer auswählen —</option>
                      {driverOptions.map(emp => {
                        const hrs = calculateEmployeeAssignedHours(emp.id, clients);
                        return (
                          <option key={emp.id} value={emp.id}>
                            {emp.name} ({hrs}/{emp.contractHours}h · {emp.hasDriverLicense ? 'PKW' : 'ÖPNV'})
                          </option>
                        );
                      })}
                    </select>
                  </div>

                  {topSuggestion && topSuggestion.employee.id !== selectedClient.assignedDriverId && (
                    <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-200/80 text-[11px]">
                      <span className="text-slate-600 flex items-center gap-1.5">
                        <UserPlus className="w-3.5 h-3.5 text-brand-600 shrink-0" strokeWidth={1.6} />
                        <span>
                          Vorschlag: <strong className="text-slate-800">{topSuggestion.employee.name}</strong> ({topSuggestion.distanceKm.toFixed(1)} km · {topSuggestion.reason})
                        </span>
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          onUpdateClient({
                            ...selectedClient,
                            assignedDriverId: topSuggestion.employee.id
                          })
                        }
                        className="px-2.5 py-1 rounded-lg bg-brand-50 hover:bg-brand-100 text-brand-700 font-bold border border-brand-200 transition shrink-0"
                      >
                        Übernehmen
                      </button>
                    </div>
                  )}
                </div>
              );
            })()}

            {/* Access & Key Safe & Contacts */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Box 1: Key Safe */}
              <div className="p-3.5 bg-amber-50/70 border border-amber-200/80 rounded-xl space-y-1.5">
                <div className="text-xs font-bold text-amber-900 flex items-center gap-1.5">
                  <Key className="w-3.5 h-3.5 text-amber-600" />
                  <span>Wohnungszugang & Schlüsseltresor</span>
                </div>
                {selectedClient.keyBox.hasKey ? (
                  <div className="text-xs">
                    <div className="font-mono font-bold text-amber-900 text-sm">
                      PIN: {selectedClient.keyBox.pinCode}
                    </div>
                    <div className="text-[11px] text-amber-800 mt-0.5">
                      {selectedClient.keyBox.location}
                    </div>
                  </div>
                ) : (
                  <div className="text-xs text-amber-800">
                    Kein Tresor hinterlegt. Patient oder Angehörige öffnen persönlich.
                  </div>
                )}
              </div>

              {/* Box 2: Emergency Contact */}
              <div className="p-3.5 bg-blue-50/70 border border-blue-200/80 rounded-xl space-y-1.5">
                <div className="text-xs font-bold text-blue-900 flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-blue-600" />
                  <span>Notfallkontakt & Bevollmächtigter</span>
                </div>
                {selectedClient.emergencyContact.name ? (
                  <div className="text-xs">
                    <div className="font-bold text-slate-800">
                      {selectedClient.emergencyContact.name}
                    </div>
                    <div className="text-[11px] text-blue-700 font-medium">
                      {selectedClient.emergencyContact.phone}{' '}
                      {selectedClient.emergencyContact.relation ? `(${selectedClient.emergencyContact.relation})` : ''}
                    </div>
                  </div>
                ) : (
                  <div className="text-xs text-slate-500">
                    {selectedClient.phone ? `Klienten-Tel.: ${selectedClient.phone}` : 'Noch kein Kontakt hinterlegt'}
                  </div>
                )}
              </div>
            </div>

            {/* Haustier-Hinweis */}
            <div
              className={`px-4 py-2.5 rounded-xl border text-xs flex items-center justify-between ${
                selectedClient.pets?.hasPet
                  ? 'bg-amber-50 border-amber-200 text-amber-950'
                  : 'bg-slate-50 border-slate-200 text-slate-600'
              }`}
            >
              <span className="font-semibold">
                Haustier im Haushalt:{' '}
                {selectedClient.pets?.hasPet
                  ? selectedClient.pets.details || 'Ja (ohne nähere Angabe)'
                  : 'Nein / keine Angabe'}
              </span>
              <button
                type="button"
                onClick={() => openEditClientWizard(selectedClient)}
                className="text-[11px] font-bold text-brand-700 hover:underline"
              >
                Ändern
              </button>
            </div>

            {/* Erstgespräch & Foto-Upload + Häkchen */}
            <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/80 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                  <Camera className="w-4 h-4 text-brand-600" />
                  <span>Bild nach Erstgespräch</span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      onUpdateClient({
                        ...selectedClient,
                        erstgespraechDone: !selectedClient.erstgespraechDone
                      })
                    }
                    className={`px-2.5 py-1.5 rounded-lg text-xs font-bold border inline-flex items-center gap-1.5 transition ${
                      selectedClient.erstgespraechDone
                        ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                        : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    <CheckCircle2
                      className={`w-3.5 h-3.5 ${
                        selectedClient.erstgespraechDone ? 'text-emerald-600' : 'text-slate-400'
                      }`}
                    />
                    <span>{selectedClient.erstgespraechDone ? 'Erstgespräch abgehakt' : 'Abhaken'}</span>
                  </button>

                  <label className="px-3 py-1.5 rounded-lg bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition shadow-xs">
                    <Upload className="w-3.5 h-3.5" />
                    <span>{selectedClient.erstgespraechPhoto ? 'Foto ersetzen' : 'Foto hochladen'}</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={e => {
                        const file = e.target.files?.[0];
                        if (!file) return;
                        readImageAsDataUrl(file, dataUrl => {
                          onUpdateClient({
                            ...selectedClient,
                            erstgespraechPhoto: dataUrl,
                            erstgespraechDone: true
                          });
                        });
                      }}
                    />
                  </label>
                </div>
              </div>

              {selectedClient.erstgespraechPhoto ? (
                <div className="relative inline-block">
                  <img
                    src={selectedClient.erstgespraechPhoto}
                    alt={`Erstgespräch ${selectedClient.name}`}
                    className="max-h-48 rounded-xl border border-slate-200 object-cover shadow-xs"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      onUpdateClient({
                        ...selectedClient,
                        erstgespraechPhoto: undefined
                      })
                    }
                    className="absolute top-2 right-2 p-1.5 rounded-lg bg-white/90 hover:bg-rose-50 text-rose-600 border border-slate-200 shadow-xs"
                    title="Foto entfernen"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ) : (
                <div className="text-[11px] text-slate-500">
                  Noch kein Foto nach dem Erstgespräch hochgeladen.
                </div>
              )}
            </div>

            {/* Kundenakte (Echte Unterlagen aus Google Drive) */}
            {(() => {
              const cDocs = selectedClient.documents || {
                kundenfragebogen: false,
                leistungsvereinbarung: false,
                betreuungsvereinbarung: false,
                abtretungserklaerung: false,
                agb: false,
                vollmacht: false
              };
              const docLabels: { key: keyof ClientDocuments; label: string }[] = [
                { key: 'kundenfragebogen', label: 'Kundenfragebogen' },
                { key: 'leistungsvereinbarung', label: 'Leistungsvereinbarung' },
                { key: 'betreuungsvereinbarung', label: 'Betreuungsvereinbarung' },
                { key: 'abtretungserklaerung', label: 'Abtretungserklärung (Kasse)' },
                { key: 'agb', label: 'AGBs & Dokumentenerhalt' },
                { key: 'vollmacht', label: 'Vollmacht' },
                { key: 'lastschriftmandat', label: 'SEPA-Lastschriftmandat' }
              ];
              const totalDocCount = docLabels.length + 1;
              const count =
                docLabels.filter(d => cDocs[d.key]).length +
                (selectedClient.priceAdjustment2027 ? 1 : 0);
              const toggleClientDoc = (key: keyof ClientDocuments) => {
                onUpdateClient({
                  ...selectedClient,
                  documents: { ...cDocs, [key]: !cDocs[key] }
                });
              };
              return (
                <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-slate-800">
                    <span className="flex items-center gap-1.5">
                      <FileText className="w-4 h-4 text-brand-600" />
                      Kundenakte & Vertragsunterlagen
                    </span>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-[11px] text-slate-500 font-semibold">
                          {count}/{totalDocCount} vorhanden
                        </span>
                        <button
                          type="button"
                          onClick={() => openPriceAdjustmentModal(selectedClient)}
                          className={`px-2.5 py-1 rounded-lg text-[11px] font-bold inline-flex items-center gap-1 transition shadow-2xs ${
                            selectedClient.priceAdjustment2027
                              ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                              : 'bg-rose-600 hover:bg-rose-700 text-white'
                          }`}
                        >
                          <PenLine className="w-3 h-3" />
                          <span>
                            {selectedClient.priceAdjustment2027
                              ? 'Preisanpassung 2027 ✓'
                              : 'Preisanpassung 2027 unterschreiben'}
                          </span>
                        </button>
                        <button
                          type="button"
                          onClick={() => openSignModal(selectedClient)}
                          className="px-2.5 py-1 rounded-lg bg-brand-600 hover:bg-brand-700 text-white text-[11px] font-bold inline-flex items-center gap-1 transition shadow-2xs"
                        >
                          <PenLine className="w-3 h-3" />
                          <span>Digital unterschreiben</span>
                        </button>
                      </div>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {docLabels.map(d => {
                      const ok = cDocs[d.key];
                      return (
                        <button
                          key={d.key}
                          type="button"
                          onClick={() => toggleClientDoc(d.key)}
                          className={`text-[11px] font-medium px-2.5 py-1 rounded-lg border flex items-center gap-1.5 transition ${
                            ok
                              ? 'bg-emerald-50 text-emerald-800 border-emerald-200 hover:bg-emerald-100'
                              : 'bg-white text-slate-500 border-slate-200 hover:bg-slate-100'
                          }`}
                        >
                          <Check className={`w-3 h-3 ${ok ? 'text-emerald-600' : 'text-slate-300'}`} />
                          {d.label}
                        </button>
                      );
                    })}
                    <button
                      type="button"
                      onClick={() => openPriceAdjustmentModal(selectedClient)}
                      className={`text-[11px] font-medium px-2.5 py-1 rounded-lg border flex items-center gap-1.5 transition ${
                        selectedClient.priceAdjustment2027
                          ? 'bg-emerald-50 text-emerald-800 border-emerald-200 hover:bg-emerald-100'
                          : 'bg-rose-50 text-rose-700 border-rose-200 hover:bg-rose-100'
                      }`}
                    >
                      <Check
                        className={`w-3 h-3 ${
                          selectedClient.priceAdjustment2027 ? 'text-emerald-600' : 'text-rose-300'
                        }`}
                      />
                      Preisanpassung 2027
                    </button>
                  </div>

                  {/* Separate optionale Zusatzvereinbarungen (nicht im Standard-Vertrag enthalten) */}
                  <div className="pt-2 border-t border-slate-200/80 space-y-1.5">
                    <div className="text-[11px] font-bold text-slate-700">
                      Optionale Zusatzvereinbarungen (separat digital unterschreibbar):
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      <button
                        type="button"
                        onClick={() => openExtraDocModal(selectedClient, 'v39')}
                        className={`text-[11px] font-semibold px-2.5 py-1.5 rounded-lg border inline-flex items-center gap-1.5 transition ${
                          selectedClient.verhinderungspflege39
                            ? 'bg-emerald-50 text-emerald-800 border-emerald-300 hover:bg-emerald-100'
                            : 'bg-white text-slate-700 border-slate-300 hover:bg-brand-50 hover:border-brand-300 hover:text-brand-800'
                        }`}
                      >
                        <PenLine className="w-3 h-3" />
                        <span>
                          {selectedClient.verhinderungspflege39
                            ? '§ 39 Verhinderungspflege ✓'
                            : '§ 39 Verhinderungspflege unterschreiben'}
                        </span>
                      </button>
                      <button
                        type="button"
                        onClick={() => openExtraDocModal(selectedClient, 'u45a')}
                        className={`text-[11px] font-semibold px-2.5 py-1.5 rounded-lg border inline-flex items-center gap-1.5 transition ${
                          selectedClient.umwandlungsanspruch45a
                            ? 'bg-emerald-50 text-emerald-800 border-emerald-300 hover:bg-emerald-100'
                            : 'bg-white text-slate-700 border-slate-300 hover:bg-brand-50 hover:border-brand-300 hover:text-brand-800'
                        }`}
                      >
                        <PenLine className="w-3 h-3" />
                        <span>
                          {selectedClient.umwandlungsanspruch45a
                            ? '§ 45a Umwandlung ✓'
                            : '§ 45a Umwandlung unterschreiben'}
                        </span>
                      </button>
                    </div>
                  </div>

                  {selectedClient.verhinderungspflege39 && (
                    <div className="mt-2 pt-2.5 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3 bg-emerald-50/50 p-2.5 rounded-xl border border-emerald-200">
                      <div className="text-[11px]">
                        <div className="font-bold text-emerald-900">
                          ✓ § 39 Verhinderungspflege unterschrieben von {selectedClient.verhinderungspflege39.signedBy}
                        </div>
                        <div className="text-emerald-800/80 text-[10px]">
                          Am {new Date(selectedClient.verhinderungspflege39.signedAt).toLocaleString('de-DE', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' })}
                        </div>
                        <div className="flex flex-wrap gap-1.5 mt-1.5">
                          <button
                            type="button"
                            onClick={() =>
                              printVerhinderungspflege39(selectedClient, settings, {
                                signedBy: selectedClient.verhinderungspflege39!.signedBy,
                                representativeRole: selectedClient.verhinderungspflege39!.representativeRole,
                                signatureDataUrl: selectedClient.verhinderungspflege39!.dataUrl,
                                signedAt: selectedClient.verhinderungspflege39!.signedAt
                              })
                            }
                            className="px-2.5 py-1 rounded-lg bg-white hover:bg-slate-100 border border-emerald-300 text-emerald-900 font-bold text-[10px] inline-flex items-center gap-1"
                          >
                            <Printer className="w-3 h-3" />
                            <span>3-Seiten PDF / Drucken</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => sendExtraDocEmail(selectedClient, 'v39')}
                            className="px-2.5 py-1 rounded-lg bg-white hover:bg-slate-100 border border-emerald-300 text-emerald-900 font-bold text-[10px] inline-flex items-center gap-1"
                          >
                            <Mail className="w-3 h-3" />
                            <span>Per E-Mail</span>
                          </button>
                        </div>
                      </div>
                      <img
                        src={selectedClient.verhinderungspflege39.dataUrl}
                        alt="Unterschrift § 39"
                        className="h-12 border border-emerald-200 rounded-lg bg-white px-2"
                      />
                    </div>
                  )}

                  {selectedClient.umwandlungsanspruch45a && (
                    <div className="mt-2 pt-2.5 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3 bg-emerald-50/50 p-2.5 rounded-xl border border-emerald-200">
                      <div className="text-[11px]">
                        <div className="font-bold text-emerald-900">
                          ✓ § 45a Umwandlung unterschrieben von {selectedClient.umwandlungsanspruch45a.signedBy}
                        </div>
                        <div className="text-emerald-800/80 text-[10px]">
                          Am {new Date(selectedClient.umwandlungsanspruch45a.signedAt).toLocaleString('de-DE', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' })}
                          {selectedClient.umwandlungsanspruch45a.mode === 'custom' && selectedClient.umwandlungsanspruch45a.customAmountEuro
                            ? ` · Individuell: ${selectedClient.umwandlungsanspruch45a.customAmountEuro.replace(/\s*€\s*$/, '').trim()} €/Monat`
                            : selectedClient.umwandlungsanspruch45a.mode === '20'
                              ? ' · 20 % der Pflegesachleistung'
                              : ' · Bis zur gesetzlichen Höchstgrenze (40 %)'}
                        </div>
                        <div className="flex flex-wrap gap-1.5 mt-1.5">
                          <button
                            type="button"
                            onClick={() =>
                              printUmwandlungsanspruch45a(selectedClient, settings, {
                                signedBy: selectedClient.umwandlungsanspruch45a!.signedBy,
                                representativeRole: selectedClient.umwandlungsanspruch45a!.representativeRole,
                                startDate: selectedClient.umwandlungsanspruch45a!.startDate,
                                mode: selectedClient.umwandlungsanspruch45a!.mode,
                                customAmountEuro: selectedClient.umwandlungsanspruch45a!.customAmountEuro,
                                signatureDataUrl: selectedClient.umwandlungsanspruch45a!.dataUrl,
                                signedAt: selectedClient.umwandlungsanspruch45a!.signedAt
                              })
                            }
                            className="px-2.5 py-1 rounded-lg bg-white hover:bg-slate-100 border border-emerald-300 text-emerald-900 font-bold text-[10px] inline-flex items-center gap-1"
                          >
                            <Printer className="w-3 h-3" />
                            <span>2-Seiten PDF / Drucken</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => sendExtraDocEmail(selectedClient, 'u45a')}
                            className="px-2.5 py-1 rounded-lg bg-white hover:bg-slate-100 border border-emerald-300 text-emerald-900 font-bold text-[10px] inline-flex items-center gap-1"
                          >
                            <Mail className="w-3 h-3" />
                            <span>Per E-Mail</span>
                          </button>
                        </div>
                      </div>
                      <img
                        src={selectedClient.umwandlungsanspruch45a.dataUrl}
                        alt="Unterschrift § 45a"
                        className="h-12 border border-emerald-200 rounded-lg bg-white px-2"
                      />
                    </div>
                  )}
                  {selectedClient.priceAdjustment2027 && (
                    <div className="mt-2 pt-2.5 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3 bg-emerald-50/60 p-2.5 rounded-xl border border-emerald-200">
                      <div className="text-[11px]">
                        <div className="font-bold text-emerald-900">
                          ✓ Preisanpassung 2027 unterschrieben von {selectedClient.priceAdjustment2027.signedBy}
                        </div>
                        <div className="text-emerald-800/80 text-[10px]">
                          Am{' '}
                          {new Date(selectedClient.priceAdjustment2027.signedAt).toLocaleString('de-DE', {
                            day: '2-digit',
                            month: '2-digit',
                            year: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit'
                          })}
                          {selectedClient.priceAdjustment2027.earlyStartRequested
                            ? ' · Früherer Beginn gewählt'
                            : ' · Ab 01.01.2027 nach Widerrufsfrist'}
                        </div>
                        <div className="flex flex-wrap gap-1.5 mt-1.5">
                          <button
                            type="button"
                            onClick={() =>
                              printPriceAdjustment2027(selectedClient, settings, {
                                offerDate: selectedClient.priceAdjustment2027!.offerDate,
                                contractDate: selectedClient.priceAdjustment2027!.contractDate,
                                signedBy: selectedClient.priceAdjustment2027!.signedBy,
                                representativeRole: selectedClient.priceAdjustment2027!.representativeRole,
                                earlyStartRequested: selectedClient.priceAdjustment2027!.earlyStartRequested,
                                signatureDataUrl: selectedClient.priceAdjustment2027!.dataUrl,
                                signedAt: selectedClient.priceAdjustment2027!.signedAt
                              })
                            }
                            className="px-2.5 py-1 rounded-lg bg-white hover:bg-slate-100 border border-emerald-300 text-emerald-900 font-bold text-[10px] inline-flex items-center gap-1"
                          >
                            <Printer className="w-3 h-3" />
                            <span>4-Seiten PDF / Drucken</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => sendPriceAdjustmentEmail(selectedClient)}
                            className="px-2.5 py-1 rounded-lg bg-white hover:bg-slate-100 border border-emerald-300 text-emerald-900 font-bold text-[10px] inline-flex items-center gap-1"
                          >
                            <Mail className="w-3 h-3" />
                            <span>Per E-Mail</span>
                          </button>
                        </div>
                      </div>
                      <img
                        src={selectedClient.priceAdjustment2027.dataUrl}
                        alt="Unterschrift Preisanpassung 2027"
                        className="h-12 border border-emerald-200 rounded-lg bg-white px-2"
                      />
                    </div>
                  )}

                  {selectedClient.digitalSignature && (
                    <div className="mt-2 pt-2.5 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3 bg-white p-2.5 rounded-xl border">
                      <div className="text-[11px]">
                        <div className="font-bold text-emerald-800">
                          ✓ Digital unterschrieben von {selectedClient.digitalSignature.signedBy}
                        </div>
                        <div className="text-slate-500 text-[10px]">
                          Am{' '}
                          {new Date(selectedClient.digitalSignature.signedAt).toLocaleString('de-DE', {
                            day: '2-digit',
                            month: '2-digit',
                            year: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit'
                          })}{' '}
                          · {selectedClient.digitalSignature.docs.length} Dokumente bestätigt
                        </div>
                        <div className="flex flex-wrap gap-1.5 mt-1.5">
                          <button
                            type="button"
                            onClick={() => printClientContract(selectedClient)}
                            className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-[10px] inline-flex items-center gap-1"
                          >
                            <Printer className="w-3 h-3 text-brand-600" />
                            <span>Aufnahmeunterlagen PDF (14 S.)</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => sendContractByEmail(selectedClient)}
                            className="px-2.5 py-1 rounded-lg bg-brand-700 hover:bg-brand-800 text-white font-bold text-[10px] inline-flex items-center gap-1"
                          >
                            <Mail className="w-3 h-3" />
                            <span>Per E-Mail senden</span>
                          </button>
                        </div>
                      </div>
                      <img
                        src={selectedClient.digitalSignature.dataUrl}
                        alt="Unterschrift"
                        className="h-12 border border-slate-200 rounded-lg bg-slate-50 px-2"
                      />
                    </div>
                  )}

                  {/* Zusätzliche Vor-Ort-Dokumentenfotos */}
                  <div className="pt-2 border-t border-slate-200/80 space-y-2">
                    <div className="text-[11px] font-bold text-slate-700">
                      Unterlagen direkt vor Ort fotografieren / hochladen:
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {(
                        [
                          { key: 'pflegebescheid', label: 'Pflegegradbescheid' },
                          { key: 'krankenkassenkarte', label: 'Krankenkassenkarte' },
                          { key: 'vollmacht', label: 'Vollmacht' },
                          { key: 'betreuungsvereinbarung', label: 'Beratungsvereinbarung' },
                          { key: 'lastschriftmandat', label: 'SEPA-Lastschriftmandat' }
                        ] as const
                      ).map(item => {
                        const file = selectedClient.documentPhotos?.[item.key];
                        return (
                          <label
                            key={item.key}
                            className={`px-2.5 py-1 rounded-lg border text-[11px] font-semibold inline-flex items-center gap-1.5 cursor-pointer transition ${
                              file
                                ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                                : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100'
                            }`}
                          >
                            <Camera className="w-3 h-3 text-brand-600" />
                            <span>{file ? `✓ ${item.label}` : `+ ${item.label}`}</span>
                            <input
                              type="file"
                              accept="image/*,application/pdf"
                              className="hidden"
                              onChange={e => {
                                const f = e.target.files?.[0];
                                if (!f) return;
                                readAndCompressFile(f, (dataUrl, fileName) => {
                                  const isDocFlag =
                                    item.key === 'vollmacht' ||
                                    item.key === 'betreuungsvereinbarung' ||
                                    item.key === 'lastschriftmandat';
                                  onUpdateClient({
                                    ...selectedClient,
                                    documents: isDocFlag
                                      ? { ...cDocs, [item.key]: true }
                                      : selectedClient.documents,
                                    documentPhotos: {
                                      ...(selectedClient.documentPhotos || {}),
                                      [item.key]: {
                                        dataUrl,
                                        fileName,
                                        uploadedAt: new Date().toISOString()
                                      }
                                    }
                                  });
                                });
                                e.target.value = '';
                              }}
                            />
                          </label>
                        );
                      })}
                    </div>
                  </div>
                </div>
              );
            })()}

            {/* Aktivitätenliste & Leistungen SGB XI (für Fahrer-App im Auto!) */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-semibold text-slate-800">
                  Aktivitätenliste & Aufgaben beim Klienten
                </h3>
                <span className="text-[11px] font-semibold text-emerald-700">
                  Erscheint direkt in der Pfleger-App
                </span>
              </div>

              <div className="bg-emerald-50/60 border border-emerald-200 p-3.5 rounded-xl space-y-3 text-xs">
                <div className="flex flex-wrap gap-1.5">
                  {Array.from(new Set([...DEFAULT_ACTIVITIES, ...selectedClient.sgbXI_Services])).map(act => {
                    const isActive = selectedClient.sgbXI_Services.includes(act);
                    return (
                      <button
                        key={act}
                        type="button"
                        onClick={() => {
                          const next = isActive
                            ? selectedClient.sgbXI_Services.filter(x => x !== act)
                            : [...selectedClient.sgbXI_Services, act];
                          onUpdateClient({ ...selectedClient, sgbXI_Services: next });
                        }}
                        className={`px-2.5 py-1.5 rounded-lg border text-[11px] font-semibold flex items-center gap-1.5 transition ${
                          isActive
                            ? 'bg-emerald-600 text-white border-emerald-600 shadow-xs'
                            : 'bg-white text-slate-600 border-slate-200 hover:bg-emerald-50'
                        }`}
                      >
                        <Check className={`w-3 h-3 ${isActive ? 'text-white' : 'text-slate-300'}`} />
                        <span>{act}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Eigene Aktivität hinzufügen */}
                <div className="flex gap-2 pt-1">
                  <input
                    type="text"
                    value={customActivityInput}
                    onChange={e => setCustomActivityInput(e.target.value)}
                    onKeyDown={e => {
                      if (e.key === 'Enter' && customActivityInput.trim()) {
                        e.preventDefault();
                        const val = customActivityInput.trim();
                        if (!selectedClient.sgbXI_Services.includes(val)) {
                          onUpdateClient({
                            ...selectedClient,
                            sgbXI_Services: [...selectedClient.sgbXI_Services, val]
                          });
                        }
                        setCustomActivityInput('');
                      }
                    }}
                    placeholder="Eigene Aktivität ergänzen (z.B. Apotheke, Blumen gießen)..."
                    className="flex-1 px-3 py-1.5 rounded-lg border border-emerald-200 bg-white text-[11px] outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      const val = customActivityInput.trim();
                      if (!val) return;
                      if (!selectedClient.sgbXI_Services.includes(val)) {
                        onUpdateClient({
                          ...selectedClient,
                          sgbXI_Services: [...selectedClient.sgbXI_Services, val]
                        });
                      }
                      setCustomActivityInput('');
                    }}
                    className="px-3 py-1.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-[11px] transition"
                  >
                    + Hinzufügen
                  </button>
                </div>
              </div>

                {selectedClient.sgbV_Services.length > 0 && (
                  <div className="bg-sky-50/60 border border-sky-200 p-3 rounded-xl">
                    <div className="font-bold text-sky-900 mb-1">
                      SGB V Häusliche Krankenpflege (Ärztliche Verordnung):
                    </div>
                    <ul className="list-disc list-inside space-y-0.5 text-sky-800">
                      {selectedClient.sgbV_Services.map((s, idx) => (
                        <li key={idx}>{s}</li>
                      ))}
                    </ul>
                  </div>
                )}
            </div>

            {/* Medical Alert notes */}
            {selectedClient.allergiesNotes && (
              <div className="bg-rose-50 border border-rose-200 p-3.5 rounded-xl text-xs space-y-1">
                <div className="font-bold text-rose-800 flex items-center gap-1.5">
                  <ShieldAlert className="w-4 h-4 text-rose-600" />
                  <span>Wichtige medizinische Besonderheiten:</span>
                </div>
                <div className="text-rose-700 font-medium">
                  {selectedClient.allergiesNotes}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Gamification 3-Step Client Wizard */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full max-h-[90vh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden">
            {/* Wizard Header + Progress */}
            <div className="bg-brand-800 p-4 sm:p-5 text-white border-b border-brand-900/20 shrink-0">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <UserPlus className="w-5 h-5 text-blue-200" strokeWidth={1.6} />
                  <h2 className="text-base font-semibold">
                    {editingClientId ? `${newName} bearbeiten` : 'Neuen Klienten aufnehmen'}
                  </h2>
                </div>
                <button
                  onClick={() => setIsAddModalOpen(false)}
                  className="text-blue-200 hover:text-white font-semibold text-sm"
                >
                  ✕
                </button>
              </div>
              <div className="mt-3 flex items-center gap-2 text-[11px] text-blue-100">
                <span>Schritt {wizardStep} von 3</span>
                <div className="flex-1 h-2 bg-white/20 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-emerald-400 rounded-full transition-[width] duration-300"
                    style={{ width: `${(wizardStep / 3) * 100}%` }}
                  />
                </div>
                <span className="font-mono tabular-nums font-semibold">{Math.round((wizardStep / 3) * 100)}%</span>
              </div>
            </div>

            <div className="p-5 sm:p-6 space-y-5 text-xs overflow-y-auto flex-1">
              {wizardStep === 1 && (
                <div className="space-y-4">
                  <div className="font-bold text-sm text-slate-900">1. Person & Pflegekasse</div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="font-bold text-slate-700 block mb-1">Vor- & Nachname *</label>
                      <input
                        type="text"
                        value={newName}
                        onChange={e => setNewName(e.target.value)}
                        placeholder="z.B. Hildegard Becker"
                        className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-brand-600"
                        autoFocus
                      />
                    </div>
                    <div>
                      <label className="font-bold text-slate-700 block mb-1">Geburtsdatum</label>
                      <input
                        type="date"
                        value={newBirthDate}
                        onChange={e => setNewBirthDate(e.target.value)}
                        className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-brand-600"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="font-bold text-slate-700 block mb-1.5">Pflegegrad auswählen</label>
                    <div className="grid grid-cols-5 gap-2">
                      {([1, 2, 3, 4, 5] as const).map(pg => (
                        <button
                          key={pg}
                          type="button"
                          onClick={() => setNewCareLevel(pg)}
                          className={`py-2.5 rounded-xl border font-semibold transition-colors ${
                            newCareLevel === pg
                              ? 'bg-brand-700 text-white border-brand-700 shadow-xs'
                              : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                          }`}
                        >
                          PG {pg}
                        </button>
                      ))}
                    </div>
                    <p className="text-[11px] text-emerald-700 font-medium mt-1.5 flex items-center gap-1.5 tabular-nums">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" strokeWidth={1.75} />
                      <span>131,00 €/Monat Entlastungsbetrag (§ 45b SGB XI) verfügbar</span>
                    </p>
                  </div>
                  <div>
                    <label className="font-bold text-slate-700 block mb-1.5">Pflegekasse / Kostenträger</label>
                    <select
                      value={newInsurance}
                      onChange={e => setNewInsurance(e.target.value)}
                      className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 mb-2 outline-none focus:ring-2 focus:ring-brand-600"
                    >
                      {!PFLEGEKASSEN_LIST.includes(newInsurance) && newInsurance && (
                        <option value={newInsurance}>{newInsurance}</option>
                      )}
                      {PFLEGEKASSEN_LIST.map(k => (
                        <option key={k} value={k}>
                          {k}
                        </option>
                      ))}
                    </select>

                    {newInsurance.includes('Lahn-Dill-Kreis') && (
                      <div className="mb-2 p-2.5 rounded-xl bg-blue-50 border border-blue-200 text-[11px] text-blue-900">
                        📧 <strong>Ansprechpartner:</strong> Fachdienst Hilfen für pflegebedürftige Menschen ·{' '}
                        <span className="font-mono underline">hzp@lahn-dill-kreis.de</span>
                      </div>
                    )}

                    {newInsurance.includes('Privat') && (
                      <div className="mb-2 p-2.5 rounded-xl bg-amber-50 border border-amber-200 text-[11px] text-amber-900">
                        ℹ️ <strong>Hinweis zu privat versicherten Kunden:</strong> Die Rechnung wird direkt an die versicherte Person adressiert und auf Wunsch per Post oder E-Mail versendet.
                      </div>
                    )}

                    <input
                      type="text"
                      value={newInsuranceNumber}
                      onChange={e => setNewInsuranceNumber(e.target.value)}
                      placeholder="Versichertennummer (optional, z.B. Z320311342)"
                      className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-mono"
                    />
                  </div>
                </div>
              )}

              {wizardStep === 2 && (
                <div className="space-y-4">
                  <div className="font-bold text-sm text-slate-900">
                    2. Adresse in Wetzlar & Zugang (automatische Karten-Ortung!)
                  </div>
                  <div>
                    <label className="font-bold text-slate-700 block mb-1">Straße & Hausnummer</label>
                    <input
                      type="text"
                      value={newAddress}
                      onChange={e => setNewAddress(e.target.value)}
                      placeholder="z.B. Nauborner Straße 42"
                      className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-brand-600"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="font-bold text-slate-700 block mb-1">PLZ</label>
                      <input
                        type="text"
                        value={newZip}
                        onChange={e => setNewZip(e.target.value)}
                        className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-mono"
                      />
                    </div>
                    <div>
                      <label className="font-bold text-slate-700 block mb-1">Ort</label>
                      <input
                        type="text"
                        value={newCity}
                        onChange={e => setNewCity(e.target.value)}
                        className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label className="font-bold text-slate-700 block mb-1">Telefonnummer</label>
                      <input
                        type="text"
                        value={newPhone}
                        onChange={e => setNewPhone(e.target.value)}
                        placeholder="06441 / ..."
                        className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                      />
                    </div>
                    <div>
                      <label className="font-bold text-slate-700 block mb-1">E-Mail (für Vertrag per Mail)</label>
                      <input
                        type="email"
                        value={newEmail}
                        onChange={e => setNewEmail(e.target.value)}
                        placeholder="kunde@beispiel.de"
                        className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                      />
                    </div>
                    <div>
                      <label className="font-bold text-slate-700 block mb-1">Schlüsseltresor PIN</label>
                      <input
                        type="text"
                        value={newKeyPin}
                        onChange={e => setNewKeyPin(e.target.value)}
                        placeholder="Optional"
                        className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-mono"
                      />
                    </div>
                  </div>

                  <div className="pt-2 border-t border-slate-100 space-y-2.5">
                    <label className="font-bold text-slate-800 block">Ansprechpartner / Angehörige</label>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                      <input
                        type="text"
                        value={newContactName}
                        onChange={e => setNewContactName(e.target.value)}
                        placeholder="Name (z.B. Maria Becker)"
                        className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                      />
                      <input
                        type="text"
                        value={newContactPhone}
                        onChange={e => setNewContactPhone(e.target.value)}
                        placeholder="Telefon (0176 / ...)"
                        className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                      />
                      <input
                        type="text"
                        value={newContactRelation}
                        onChange={e => setNewContactRelation(e.target.value)}
                        placeholder="Beziehung (z.B. Tochter)"
                        className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                      />
                    </div>
                  </div>

                  <div className="pt-2 border-t border-slate-100 space-y-2">
                    <div className="flex items-center justify-between">
                      <label className="font-semibold text-slate-800">Haustier vorhanden?</label>
                      <button
                        type="button"
                        onClick={() => setNewHasPet(!newHasPet)}
                        className={`px-3 py-1 rounded-lg font-bold border transition ${
                          newHasPet
                            ? 'bg-amber-500 text-white border-amber-500'
                            : 'bg-white text-slate-600 border-slate-200'
                        }`}
                      >
                        {newHasPet ? 'Ja, Haustier vorhanden' : 'Nein'}
                      </button>
                    </div>
                    {newHasPet && (
                      <input
                        type="text"
                        value={newPetDetails}
                        onChange={e => setNewPetDetails(e.target.value)}
                        placeholder="Welche? (z.B. 1 Katze, kleiner Hund...)"
                        className="w-full p-2.5 bg-amber-50/60 border border-amber-200 rounded-xl"
                      />
                    )}
                  </div>
                </div>
              )}

              {wizardStep === 3 && (
                <div className="space-y-4">
                  <div className="font-bold text-sm text-slate-900">3. Besuchstage & Betreuungsart</div>
                  <div>
                    <label className="font-bold text-slate-700 block mb-1.5">Besuchs-Rhythmus</label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {(
                        [
                          { id: 'weekly', label: 'Wöchentlich' },
                          { id: 'biweekly', label: 'Alle 14 Tage' },
                          { id: 'monthly', label: 'Monatlich' },
                          { id: 'flexible', label: 'Flexibel' }
                        ] as const
                      ).map(opt => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => {
                            setNewVisitInterval(opt.id);
                            if (opt.id === 'flexible') setNewVisitDays([]);
                          }}
                          className={`py-2 px-2 rounded-xl font-bold border text-xs transition ${
                            newVisitInterval === opt.id
                              ? 'bg-brand-700 text-white border-brand-700'
                              : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="font-bold text-slate-700 block mb-1.5">
                      {newVisitInterval === 'flexible'
                        ? 'Bevorzugte Tage (optional – kein Pflichttermin)'
                        : 'Regelmäßige Besuchstage'}
                    </label>
                    <div className="flex flex-wrap gap-1.5">
                      {daysOfWeek.map(d => {
                        const dayKey = d as 'Mo' | 'Di' | 'Mi' | 'Do' | 'Fr' | 'Sa' | 'So';
                        const active = newVisitDays.includes(dayKey);
                        return (
                          <button
                            key={d}
                            type="button"
                            onClick={() =>
                              setNewVisitDays(prev =>
                                active ? prev.filter(x => x !== dayKey) : [...prev, dayKey]
                              )
                            }
                            className={`px-3.5 py-2 rounded-xl font-bold border transition ${
                              active
                                ? 'bg-brand-700 text-white border-brand-700'
                                : 'bg-slate-50 text-slate-600 border-slate-200'
                            }`}
                          >
                            {d}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="font-bold text-slate-700 block mb-1">Wunschzeitfenster</label>
                      <input
                        type="text"
                        value={newTime}
                        onChange={e => setNewTime(e.target.value)}
                        className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                      />
                    </div>
                    <div>
                      <label className="font-bold text-slate-700 block mb-1">
                        Pflegedauer (Minuten oder Stunden)
                      </label>
                      <div className="flex flex-wrap gap-1.5 mb-2">
                        {[30, 45, 60, 90, 120].map(m => (
                          <button
                            key={m}
                            type="button"
                            onClick={() => setNewDurationMinutes(m)}
                            className={`px-2.5 py-1.5 rounded-xl text-[11px] font-bold border transition ${
                              newDurationMinutes === m
                                ? 'bg-brand-700 text-white border-brand-700'
                                : 'bg-slate-50 text-slate-700 border-slate-200'
                            }`}
                          >
                            {m}m
                          </button>
                        ))}
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <div className="flex items-center gap-1.5">
                          <input
                            type="number"
                            min="5"
                            step="5"
                            value={newDurationMinutes}
                            onChange={e =>
                              setNewDurationMinutes(
                                Math.max(5, Math.round(Number(e.target.value) || 0))
                              )
                            }
                            className="w-full p-2 bg-slate-50 border border-slate-200 rounded-xl font-mono font-bold text-xs"
                          />
                          <span className="text-[11px] font-bold text-slate-500 shrink-0">Min.</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <input
                            type="number"
                            min="0.25"
                            step="0.25"
                            value={Math.round((newDurationMinutes / 60) * 100) / 100}
                            onChange={e =>
                              setNewDurationMinutes(
                                Math.max(5, Math.round((Number(e.target.value) || 0) * 60))
                              )
                            }
                            className="w-full p-2 bg-slate-50 border border-slate-200 rounded-xl font-mono font-bold text-xs"
                          />
                          <span className="text-[11px] font-bold text-slate-500 shrink-0">Std.</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Besuchs-Notizen & Schnell-Tags */}
                  <div className="p-3.5 bg-amber-50/60 border border-amber-200/80 rounded-2xl space-y-2">
                    <label className="font-bold text-slate-800 block text-xs">
                      Notiz zu Besuchszeiten / Status
                    </label>
                    <div className="flex flex-wrap gap-1.5">
                      {quickNotes.map(tag => {
                          const parts = newVisitNotes
                            .split(',')
                            .map(p => p.trim())
                            .filter(Boolean);
                          const isActive = parts.includes(tag);
                          return (
                            <button
                              key={tag}
                              type="button"
                              onClick={() => {
                                const next = isActive
                                  ? parts.filter(p => p !== tag)
                                  : [...parts, tag];
                                setNewVisitNotes(next.join(', '));
                              }}
                              className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border transition ${
                                isActive
                                  ? 'bg-amber-600 text-white border-amber-600'
                                  : 'bg-white text-amber-900 border-amber-200 hover:bg-amber-100/60'
                              }`}
                            >
                              {isActive ? `✓ ${tag}` : `+ ${tag}`}
                            </button>
                          );
                        }
                      )}
                    </div>
                    <input
                      type="text"
                      value={newVisitNotes}
                      onChange={e => setNewVisitNotes(e.target.value)}
                      placeholder="z.B. Kunde ist im Urlaub, Nur vormittags, Nur ab 10 Uhr..."
                      className="w-full p-2.5 bg-white border border-amber-200 rounded-xl text-xs"
                    />
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <label className="font-bold text-slate-700">Pfleger / Fahrer (Vorschlag oder manuell)</label>
                      {wizardSuggestions[0] && (
                        <span className="text-[10px] font-bold text-brand-700 bg-brand-50 px-2 py-0.5 rounded-md border border-brand-200">
                          Empfohlen: {wizardSuggestions[0].employee.name}
                        </span>
                      )}
                    </div>
                    {wizardSuggestions.length > 0 && (
                      <div className="grid grid-cols-1 gap-1.5">
                        {wizardSuggestions.map((s, idx) => {
                          const isChosen = newAssignedDriverId === s.employee.id;
                          return (
                            <button
                              key={s.employee.id}
                              type="button"
                              onClick={() => setNewAssignedDriverId(s.employee.id)}
                              className={`p-2 rounded-xl border text-left flex items-center justify-between transition ${
                                isChosen
                                  ? 'bg-brand-50 border-brand-500 text-brand-900'
                                  : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                              }`}
                            >
                              <div className="flex items-center gap-2">
                                <span className="w-6 h-6 rounded-lg bg-brand-600 text-white text-[10px] font-semibold flex items-center justify-center">
                                  {s.employee.avatar}
                                </span>
                                <div>
                                  <div className="font-bold text-xs">
                                    {s.employee.name} {idx === 0 && '★'}
                                  </div>
                                  <div className="text-[10px] text-slate-500 tabular-nums">
                                    {s.distanceKm.toFixed(1)} km · {s.reason} · {s.assignedHours}/{s.contractHours}h {!s.hasCapacity && '· voll'}{' '}
                                    {s.hasAllergyConflict && `· ${s.allergyWarning}`}
                                  </div>
                                </div>
                              </div>
                              <span className="text-[10px] font-bold text-brand-700">
                                {isChosen ? 'Ausgewählt ✓' : 'Wählen'}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    )}
                    <select
                      value={newAssignedDriverId}
                      onChange={e => setNewAssignedDriverId(e.target.value)}
                      className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-medium"
                    >
                      <option value="">— Manuell auswählen / Offen lassen —</option>
                      {driverOptions.map(emp => {
                        const hrs = calculateEmployeeAssignedHours(emp.id, clients, editingClientId || undefined);
                        return (
                          <option key={emp.id} value={emp.id}>
                            {emp.name} ({hrs}/{emp.contractHours}h · {emp.hasDriverLicense ? 'PKW' : 'ÖPNV'})
                          </option>
                        );
                      })}
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <label className="font-bold text-slate-700 block">Aktivitäten beim Klienten (zum Abhaken im Auto)</label>
                    <div className="flex flex-wrap gap-1.5">
                      {DEFAULT_ACTIVITIES.map(act => {
                        const active = newServices.includes(act);
                        return (
                          <button
                            key={act}
                            type="button"
                            onClick={() =>
                              setNewServices(prev =>
                                active ? prev.filter(x => x !== act) : [...prev, act]
                              )
                            }
                            className={`px-2.5 py-1 rounded-lg border text-[11px] font-semibold transition ${
                              active
                                ? 'bg-emerald-600 text-white border-emerald-600'
                                : 'bg-slate-50 text-slate-600 border-slate-200'
                            }`}
                          >
                            {act}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                    <div>
                      <div className="font-bold text-slate-800">Auch § 39 Verhinderungspflege?</div>
                      <div className="text-[11px] text-slate-500">Zusätzlich zum § 45b Entlastungsbetrag</div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setNewHas39(!newHas39)}
                      className={`px-3 py-1.5 rounded-lg font-bold transition ${
                        newHas39 ? 'bg-emerald-600 text-white' : 'bg-white border border-slate-200 text-slate-600'
                      }`}
                    >
                      {newHas39 ? 'Ja, aktiv' : 'Nein'}
                    </button>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <div className="font-bold text-slate-800 flex items-center gap-1.5">
                        <Camera className="w-3.5 h-3.5 text-brand-600" />
                        <span>Bild nach Erstgespräch &amp; Vor-Ort-Fotos</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => setNewErstgespraechDone(!newErstgespraechDone)}
                          className={`px-2.5 py-1 rounded-lg font-bold border inline-flex items-center gap-1 transition ${
                            newErstgespraechDone
                              ? 'bg-emerald-600 text-white border-emerald-600'
                              : 'bg-white text-slate-600 border-slate-200'
                          }`}
                        >
                          <CheckCircle2 className="w-3 h-3" />
                          <span>{newErstgespraechDone ? 'Abgehakt' : 'Abhaken'}</span>
                        </button>
                        <label className="px-2.5 py-1 rounded-lg bg-brand-600 hover:bg-brand-700 text-white font-bold inline-flex items-center gap-1 cursor-pointer">
                          <Upload className="w-3 h-3" />
                          <span>{newErstgespraechPhoto ? 'Ersetzen' : 'Bild schießen / Upload'}</span>
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={e => {
                              const file = e.target.files?.[0];
                              if (!file) return;
                              readImageAsDataUrl(file, dataUrl => {
                                setNewErstgespraechPhoto(dataUrl);
                                setNewErstgespraechDone(true);
                              });
                            }}
                          />
                        </label>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {(
                        [
                          { key: 'pflegebescheid', label: 'Pflegebescheid Foto' },
                          { key: 'krankenkassenkarte', label: 'Kassenkarte Foto' },
                          { key: 'vollmacht', label: 'Vollmacht Foto' }
                        ] as const
                      ).map(docItem => {
                        const existingPhoto = newDocPhotos[docItem.key];
                        return (
                          <label
                            key={docItem.key}
                            className={`px-2 py-1 rounded-lg border text-[11px] font-semibold inline-flex items-center gap-1 cursor-pointer ${
                              existingPhoto
                                ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                                : 'bg-white border-slate-200 text-slate-600'
                            }`}
                          >
                            <Camera className="w-3 h-3 text-brand-600" />
                            <span>{existingPhoto ? `✓ ${docItem.label}` : `+ ${docItem.label}`}</span>
                            <input
                              type="file"
                              accept="image/*,application/pdf"
                              className="hidden"
                              onChange={e => {
                                const file = e.target.files?.[0];
                                if (!file) return;
                                readAndCompressFile(file, (dataUrl, fileName) => {
                                  setNewDocPhotos(prev => ({
                                    ...prev,
                                    [docItem.key]: {
                                      dataUrl,
                                      fileName,
                                      uploadedAt: new Date().toISOString()
                                    }
                                  }));
                                });
                                e.target.value = '';
                              }}
                            />
                          </label>
                        );
                      })}
                    </div>
                    {newErstgespraechPhoto && (
                      <div className="relative inline-block">
                        <img
                          src={newErstgespraechPhoto}
                          alt="Erstgespräch Vorschau"
                          className="max-h-28 rounded-lg border border-slate-200 object-cover"
                        />
                        <button
                          type="button"
                          onClick={() => setNewErstgespraechPhoto(undefined)}
                          className="absolute top-1 right-1 p-1 rounded bg-white/90 text-rose-600 border border-slate-200"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Footer Buttons */}
            <div className="px-5 sm:px-6 py-3.5 border-t border-slate-100 bg-slate-50/70 flex items-center justify-between shrink-0 text-xs">
              {wizardStep > 1 ? (
                <button
                  type="button"
                  onClick={() => setWizardStep((wizardStep - 1) as 1 | 2)}
                  className="px-4 py-2 bg-white border border-slate-200 hover:bg-slate-100 text-slate-700 font-bold rounded-xl flex items-center gap-1.5"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  Zurück
                </button>
              ) : (
                <div />
              )}

              {wizardStep < 3 ? (
                <button
                  type="button"
                  disabled={wizardStep === 1 && !newName.trim()}
                  onClick={handleWizardNext}
                  className="px-5 py-2.5 bg-brand-700 hover:bg-brand-800 disabled:opacity-40 text-white font-bold rounded-xl flex items-center gap-1.5"
                >
                  Weiter
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              ) : (
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleCreateClient(false, true)}
                    className="px-4 py-2.5 bg-brand-700 hover:bg-brand-800 text-white font-bold rounded-xl flex items-center gap-1.5 shadow-sm"
                  >
                    <PenLine className="w-4 h-4" />
                    <span>{editingClientId ? 'Speichern & signieren' : 'Anlegen & direkt signieren'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleCreateClient(false, false)}
                    className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl flex items-center gap-1.5 shadow-sm"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    {editingClientId ? 'Speichern' : 'Anlegen'}
                  </button>
                  {onScheduleClientToRoster && (
                    <button
                      type="button"
                      onClick={() => handleCreateClient(true, false)}
                      className="px-4 py-2.5 bg-slate-800 hover:bg-slate-900 text-white font-bold rounded-xl flex items-center gap-1.5 shadow-sm"
                    >
                      <Calendar className="w-4 h-4" />
                      <span>& in Dienstplan →</span>
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Digital Contract Signature Modal (kein Ausdrucken nötig!) */}
      {isSignModalOpen && selectedClient && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-2xl w-full shadow-2xl border border-slate-200 overflow-hidden max-h-[92vh] flex flex-col">
            <div className="bg-gradient-to-r from-blue-900 to-blue-700 p-5 text-white flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2">
                <PenLine className="w-5 h-5 text-blue-200" />
                <div>
                  <h2 className="text-base font-bold">Digitale Vertrags- &amp; Beratungsunterzeichnung</h2>
                  <p className="text-[11px] text-blue-100">
                    {selectedClient.name} · {selectedClient.healthInsurance}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsSignModalOpen(false)}
                className="text-blue-200 hover:text-white font-bold text-sm"
              >
                ✕
              </button>
            </div>

            <div className="p-5 space-y-4 text-xs overflow-y-auto">
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1 text-[11px]">
                <div className="font-bold text-slate-900">Klientendaten:</div>
                <div className="text-slate-600">
                  {selectedClient.name}
                  {selectedClient.birthDate
                    ? ` (geb. ${new Date(selectedClient.birthDate + 'T12:00:00').toLocaleDateString('de-DE')})`
                    : ''}
                  {' · '}
                  {selectedClient.address}, {selectedClient.zip} {selectedClient.city}
                </div>
                <div className="text-slate-600">
                  Pflegegrad {selectedClient.careLevel} · {selectedClient.healthInsurance}
                  {selectedClient.insuranceNumber ? ` (${selectedClient.insuranceNumber})` : ''}
                </div>
              </div>

              <div className="p-3 rounded-xl bg-brand-50/70 border border-brand-200 space-y-2 text-[11px]">
                <div className="font-bold text-brand-950">
                  Komplettes A-CURA-Aufnahmepaket (Originaltexte, 14 Seiten):
                </div>
                <div className="text-brand-900/90 leading-relaxed">
                  • <strong>Betreuungs- &amp; Entlastungsvereinbarung § 45b</strong> (2 S.)<br />
                  • <strong>Individuelle Leistungsvereinbarung</strong> (2 S.)<br />
                  • <strong>Abtretungserklärung § 45b SGB XI</strong> (1 S.)<br />
                  • <strong>AGB 04/2023</strong> (2 S.)<br />
                  • <strong>Informationen zur Datenerhebung Art. 13 DSGVO</strong> (3 S.)<br />
                  • <strong>Widerrufsbelehrung, Muster-Formular &amp; sofortiger Leistungsbeginn</strong> (4 S.)
                </div>
                <div className="flex flex-wrap items-center gap-1.5 pt-1">
                  <span className="font-bold text-slate-700 mr-1">Stundensatz:</span>
                  {[37.5, 25].map(rate => (
                    <button
                      key={rate}
                      type="button"
                      onClick={() => setSignHourlyRate(rate)}
                      className={`px-2.5 py-1 rounded-lg border font-bold text-[10px] transition ${
                        signHourlyRate === rate
                          ? 'bg-brand-700 text-white border-brand-700'
                          : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
                      }`}
                    >
                      {rate === 37.5 ? '37,50 €/Std. (ab 01.01.2027)' : '25,00 €/Std. (bisher)'}
                    </button>
                  ))}
                  <label className="ml-auto inline-flex items-center gap-1.5 text-[10px] font-bold text-slate-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={signIncludeWiderruf}
                      onChange={e => setSignIncludeWiderruf(e.target.checked)}
                      className="rounded text-brand-600"
                    />
                    <span>inkl. Widerruf (4 S.)</span>
                  </label>
                </div>
              </div>

              {/* Schnell-Angaben für die Individuelle Leistungsvereinbarung */}
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5 text-[11px]">
                <div className="font-bold text-slate-900">
                  Individuelle Leistungsvereinbarung (optional direkt ausfüllen)
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  <div>
                    <label className="text-[10px] font-bold text-slate-600 block mb-0.5">Beginn</label>
                    <input
                      type="text"
                      value={spStartDate}
                      onChange={e => setSpStartDate(e.target.value)}
                      placeholder="01.01.2027"
                      className="w-full p-1.5 bg-white border border-slate-200 rounded-lg text-[11px]"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-slate-600 block mb-0.5">Rhythmus</label>
                    <select
                      value={spInterval}
                      onChange={e => setSpInterval(e.target.value as any)}
                      className="w-full p-1.5 bg-white border border-slate-200 rounded-lg text-[11px]"
                    >
                      <option value="weekly">Wöchentlich</option>
                      <option value="biweekly">Alle 2 Wochen</option>
                      <option value="monthly">1× monatlich</option>
                      <option value="multi_monthly">Mehrmals mtl.</option>
                      <option value="custom">Individuell</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-slate-600 block mb-0.5">Einsätze/Monat</label>
                    <input
                      type="text"
                      value={spVisitsPerMonth}
                      onChange={e => setSpVisitsPerMonth(e.target.value)}
                      placeholder="z. B. 2"
                      className="w-full p-1.5 bg-white border border-slate-200 rounded-lg text-[11px]"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-slate-600 block mb-0.5">Dauer (Std.)</label>
                    <input
                      type="text"
                      value={spDurationHours}
                      onChange={e => setSpDurationHours(e.target.value)}
                      placeholder="z. B. 1,5"
                      className="w-full p-1.5 bg-white border border-slate-200 rounded-lg text-[11px]"
                    />
                  </div>
                </div>
                <div>
                  <div className="text-[10px] font-bold text-slate-600 mb-1">Räumlichkeiten:</div>
                  <div className="flex flex-wrap gap-1">
                    {['Küche', 'Wohnzimmer', 'Schlafzimmer', 'Kinderzimmer', 'Gästezimmer', 'Badezimmer', 'WC', 'Flur / Eingangsbereich'].map(room => {
                      const on = spRooms.includes(room);
                      return (
                        <button
                          key={room}
                          type="button"
                          onClick={() =>
                            setSpRooms(prev => (on ? prev.filter(r => r !== room) : [...prev, room]))
                          }
                          className={`px-2 py-0.5 rounded-md border text-[10px] font-semibold transition ${
                            on
                              ? 'bg-emerald-100 border-emerald-400 text-emerald-900'
                              : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-100'
                          }`}
                        >
                          {on ? '✓ ' : ''}{room}
                        </button>
                      );
                    })}
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={spOtherRooms}
                    onChange={e => setSpOtherRooms(e.target.value)}
                    placeholder="Sonstige Räume (optional)..."
                    className="w-full p-1.5 bg-white border border-slate-200 rounded-lg text-[11px]"
                  />
                  <input
                    type="text"
                    value={spSpecialWishes}
                    onChange={e => setSpSpecialWishes(e.target.value)}
                    placeholder="Besondere Wünsche / Vereinbarungen..."
                    className="w-full p-1.5 bg-white border border-slate-200 rounded-lg text-[11px]"
                  />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
                  <div className="flex flex-wrap gap-1">
                    {[
                      { id: '45b', label: '§ 45b' },
                      { id: '39', label: '§ 39' },
                      { id: '45a', label: '§ 45a (40%)' },
                      { id: 'privat', label: 'Privat' }
                    ].map(f => {
                      const on = spFunding.includes(f.id);
                      return (
                        <button
                          key={f.id}
                          type="button"
                          onClick={() =>
                            setSpFunding(prev => (on ? prev.filter(x => x !== f.id) : [...prev, f.id]))
                          }
                          className={`px-2 py-0.5 rounded-md border text-[10px] font-bold transition ${
                            on
                              ? 'bg-brand-100 border-brand-400 text-brand-900'
                              : 'bg-white border-slate-200 text-slate-600'
                          }`}
                        >
                          {on ? '✓ ' : ''}{f.label}
                        </button>
                      );
                    })}
                  </div>
                  <label className="inline-flex items-center gap-1.5 text-[10px] font-bold text-slate-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={spEarlyStart}
                      onChange={e => setSpEarlyStart(e.target.checked)}
                      className="rounded text-emerald-600"
                    />
                    <span>Sofortiger Leistungsbeginn (vor Ablauf Widerrufsfrist)</span>
                  </label>
                </div>
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1.5">
                  Welche Unterlagen werden jetzt digital unterschrieben?
                </label>
                <div className="grid grid-cols-2 gap-1.5">
                  {(
                    [
                      { key: 'kundenfragebogen', label: 'Kundenfragebogen' },
                      { key: 'leistungsvereinbarung', label: 'Leistungsvereinbarung' },
                      { key: 'betreuungsvereinbarung', label: 'Beratungs- & Betreuungsvereinbarung' },
                      { key: 'abtretungserklaerung', label: 'Abtretungserklärung (§ 45b)' },
                      { key: 'agb', label: 'AGBs & Dokumentenerhalt' },
                      { key: 'vollmacht', label: 'Vollmacht' },
                      { key: 'lastschriftmandat', label: 'SEPA-Lastschriftmandat' }
                    ] as const
                  ).map(item => {
                    const checked = signDocs.includes(item.key);
                    return (
                      <label
                        key={item.key}
                        className={`p-2 rounded-xl border flex items-center gap-2 cursor-pointer text-[11px] font-semibold ${
                          checked
                            ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                            : 'bg-white border-slate-200 text-slate-500'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() =>
                            setSignDocs(prev =>
                              checked ? prev.filter(x => x !== item.key) : [...prev, item.key]
                            )
                          }
                          className="rounded text-brand-600"
                        />
                        <span>{item.label}</span>
                      </label>
                    );
                  })}
                </div>
                {onScheduleClientToRoster && (
                  <button
                    type="button"
                    onClick={() => onScheduleClientToRoster(selectedClient)}
                    className="mt-2 px-3 py-1.5 bg-brand-700 hover:bg-brand-800 text-white font-bold rounded-lg text-[11px] inline-flex items-center gap-1 transition shadow-2xs"
                  >
                    <Calendar className="w-3 h-3" />
                    <span>In Dienstplan übernehmen →</span>
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">
                    Name des Unterzeichners (Klient / Bevollmächtigter)
                  </label>
                  <input
                    type="text"
                    value={signedByName}
                    onChange={e => setSignedByName(e.target.value)}
                    className="w-full p-2 bg-slate-50 border border-slate-200 rounded-xl font-semibold"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-700 block mb-1">
                    E-Mail des Kunden (für sofortigen Versand vor Ort)
                  </label>
                  <input
                    type="email"
                    value={signClientEmail}
                    onChange={e => setSignClientEmail(e.target.value)}
                    placeholder="kunde@beispiel.de"
                    className="w-full p-2 bg-slate-50 border border-slate-200 rounded-xl"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="font-bold text-slate-700">
                    Großes Unterschriftenfeld (Trackpad, Finger, Stift oder Maus)
                  </label>
                  <button
                    type="button"
                    onClick={clearSignatureCanvas}
                    className="text-[11px] font-bold text-slate-500 hover:text-slate-800 inline-flex items-center gap-1"
                  >
                    <RotateCcw className="w-3 h-3" />
                    Löschen
                  </button>
                </div>
                <canvas
                  ref={signCanvasRef}
                  width={720}
                  height={260}
                  onPointerDown={startDrawing}
                  onPointerMove={drawMove}
                  onPointerUp={stopDrawing}
                  onPointerCancel={stopDrawing}
                  style={{ touchAction: 'none', colorScheme: 'light' }}
                  className="w-full h-56 bg-white border-2 border-dashed border-slate-300 rounded-2xl cursor-crosshair block"
                />
              </div>

              {selectedClient.digitalSignature && (
                <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 flex flex-wrap items-center justify-between gap-2">
                  <span className="font-bold text-emerald-900 text-[11px]">
                    ✓ Unterschrift gespeichert! Jetzt direkt PDF drucken oder per Mail senden:
                  </span>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => printClientContract(selectedClient)}
                      className="px-3 py-1.5 rounded-lg bg-white border border-emerald-300 text-emerald-900 font-bold text-[11px] inline-flex items-center gap-1"
                    >
                      <Printer className="w-3.5 h-3.5" />
                      <span>Aufnahmeunterlagen PDF (14 S.)</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => sendContractByEmail(selectedClient)}
                      className="px-3 py-1.5 rounded-lg bg-brand-700 hover:bg-brand-800 text-white font-bold text-[11px] inline-flex items-center gap-1"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      <span>Vor Ort per E-Mail senden</span>
                    </button>
                  </div>
                </div>
              )}

              <div className="pt-2 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => printClientContract(selectedClient)}
                    className="px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl inline-flex items-center gap-1.5"
                  >
                    <Printer className="w-3.5 h-3.5" />
                    <span>Vorschau / PDF</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => sendContractByEmail(selectedClient)}
                    className="px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl inline-flex items-center gap-1.5"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>Per E-Mail (inkl. PDF)</span>
                  </button>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setIsSignModalOpen(false)}
                    className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl"
                  >
                    Schließen
                  </button>
                  <button
                    type="button"
                    disabled={!hasDrawnSignature || signDocs.length === 0}
                    onClick={handleSaveDigitalSignature}
                    className="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-40 text-white font-bold rounded-xl flex items-center gap-1.5 shadow-sm"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    Digital speichern &amp; abhaken
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Preisanpassung 2027 Digital Signature Modal (Laptop Touchpad / Maus / Touch) */}
      {isPaModalOpen && selectedClient && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4">
          <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[94vh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between bg-slate-50 shrink-0">
              <div>
                <h2 className="text-base font-bold text-slate-900">
                  Preisanpassung 2027 – {selectedClient.name}
                </h2>
                <p className="text-[11px] text-slate-500">
                  Kundenschreiben (4 Seiten) · Direkt am Laptop per Touchpad, Maus oder Finger unterschreiben
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsPaModalOpen(false)}
                className="text-slate-400 hover:text-slate-700 p-1 text-xl font-bold"
              >
                ×
              </button>
            </div>

            <div className="p-5 overflow-y-auto space-y-4 text-xs flex-1">
              {/* Editable document dates & signer */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-slate-50 p-3.5 rounded-2xl border border-slate-200">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Angebotsdatum</label>
                  <input
                    type="text"
                    value={paOfferDate}
                    onChange={e => setPaOfferDate(e.target.value)}
                    placeholder="z. B. 27.12.2026"
                    className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Betreuungsvereinbarung vom (optional)</label>
                  <input
                    type="text"
                    value={paContractDate}
                    onChange={e => setPaContractDate(e.target.value)}
                    placeholder="z. B. 01.03.2025"
                    className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Name (unterzeichnende Person)</label>
                  <input
                    type="text"
                    value={paSignedBy}
                    onChange={e => setPaSignedBy(e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl font-semibold"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Vertretungsbefugnis (nur bei Vertretung)</label>
                  <input
                    type="text"
                    value={paRepRole}
                    onChange={e => setPaRepRole(e.target.value)}
                    placeholder="z. B. Tochter / Bevollmächtigte"
                    className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl"
                  />
                </div>
              </div>

              {/* Price table summary (Seite 1) */}
              <div className="border border-slate-200 rounded-2xl p-4 space-y-2.5 bg-white">
                <div className="font-bold text-sm text-slate-900">Seite 1: Angebot zur Preisanpassung ab 01.01.2027</div>
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-slate-100 text-slate-700">
                      <th className="p-2 border border-slate-200">Leistung</th>
                      <th className="p-2 border border-slate-200">Einheit</th>
                      <th className="p-2 border border-slate-200">Bisher</th>
                      <th className="p-2 border border-slate-200">Neu (ab 01.01.2027)</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="p-2 border border-slate-200 font-semibold">Betreuungs- und Entlastungsleistungen</td>
                      <td className="p-2 border border-slate-200">Pro Stunde</td>
                      <td className="p-2 border border-slate-200">25,00 EUR</td>
                      <td className="p-2 border border-slate-200 font-extrabold text-brand-700">37,50 EUR</td>
                    </tr>
                    <tr>
                      <td className="p-2 border border-slate-200 font-semibold">Hausbesuchspauschale</td>
                      <td className="p-2 border border-slate-200">Je Einsatz</td>
                      <td className="p-2 border border-slate-200">8,50 EUR</td>
                      <td className="p-2 border border-slate-200 font-bold">8,50 EUR</td>
                    </tr>
                  </tbody>
                </table>
                <p className="text-[11px] text-slate-600">
                  Alle Beträge sind Endpreise inkl. ggf. anfallender USt. Die übrigen Vertragsbedingungen bleiben unverändert.
                  Die Widerrufsbelehrung (Seite 3) und das Muster-Widerrufsformular (Seite 4) sind im 4-Seiten-PDF vollständig enthalten.
                </p>
              </div>

              {/* Section 1 & 2 (Seite 2) */}
              <div className="border border-slate-200 rounded-2xl p-4 space-y-2.5 bg-slate-50/70">
                <div className="font-bold text-sm text-slate-900">Seite 2: Zustimmung zur Preisänderung</div>
                <p className="text-[11px] text-slate-700">
                  <strong>1. Zustimmung:</strong> Ich stimme den neuen Preisen zu, die im oben bezeichneten Angebot von
                  A-Cura – {settings?.ownerName || 'Mehtap Sarac'} aufgeführt sind. Die neuen Preise gelten ab dem 01.01.2027,
                  jedoch frühestens nach Ablauf der 14-tägigen Widerrufsfrist.
                </p>
                <label className="flex items-start gap-2.5 p-3 rounded-xl bg-white border border-slate-200 cursor-pointer hover:border-brand-300">
                  <input
                    type="checkbox"
                    checked={paEarlyStart}
                    onChange={e => setPaEarlyStart(e.target.checked)}
                    className="mt-0.5 rounded border-slate-300 text-brand-600"
                  />
                  <span className="text-[11px] text-slate-800">
                    <strong>2. Freiwilliger früherer Beginn (optional):</strong> Ich verlange ausdrücklich, dass A-Cura
                    bereits vor Ablauf der Widerrufsfrist Leistungen zu den neuen Preisen erbringt (ab 01.01.2027, frühestens
                    ab Eingang meiner Zustimmung). Mein Widerrufsrecht bleibt bestehen.
                  </span>
                </label>
              </div>

              {/* Touchpad Signature Pad */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="font-bold text-slate-900 text-xs">
                    Unterschrift direkt hier (Laptop-Touchpad, Maus, Finger oder Stift)
                  </label>
                  <button
                    type="button"
                    onClick={clearPaCanvas}
                    className="text-[11px] font-bold text-slate-600 hover:text-slate-900 inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-slate-100 hover:bg-slate-200"
                  >
                    <RotateCcw className="w-3 h-3" />
                    Neu zeichnen
                  </button>
                </div>
                <div className="border-2 border-dashed border-brand-300 rounded-2xl overflow-hidden bg-white">
                  <canvas
                    ref={paCanvasRef}
                    width={900}
                    height={260}
                    onPointerDown={startPaDrawing}
                    onPointerMove={drawPaMove}
                    onPointerUp={stopPaDrawing}
                    onPointerCancel={stopPaDrawing}
                    onPointerLeave={stopPaDrawing}
                    style={{ touchAction: 'none', colorScheme: 'light' }}
                    className="w-full h-48 sm:h-56 bg-white cursor-crosshair block"
                  />
                </div>
                {selectedClient.priceAdjustment2027 && !paHasDrawn && (
                  <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-[11px] flex items-center justify-between gap-2">
                    <span>
                      ✓ Bereits unterschrieben von <strong>{selectedClient.priceAdjustment2027.signedBy}</strong> (
                      {new Date(selectedClient.priceAdjustment2027.signedAt).toLocaleString('de-DE')})
                    </span>
                    <img
                      src={selectedClient.priceAdjustment2027.dataUrl}
                      alt="Gespeicherte Unterschrift"
                      className="h-9 bg-white border border-emerald-200 rounded px-1.5"
                    />
                  </div>
                )}
              </div>
            </div>

            <div className="px-5 py-3.5 border-t border-slate-200 bg-slate-50 flex flex-wrap items-center justify-between gap-2 shrink-0">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    printPriceAdjustment2027(selectedClient, settings, {
                      offerDate: paOfferDate,
                      contractDate: paContractDate,
                      signedBy: paSignedBy || selectedClient.name,
                      representativeRole: paRepRole,
                      earlyStartRequested: paEarlyStart,
                      signatureDataUrl: paHasDrawn
                        ? paCanvasRef.current?.toDataURL('image/png')
                        : selectedClient.priceAdjustment2027?.dataUrl,
                      signedAt: paHasDrawn
                        ? new Date().toISOString()
                        : selectedClient.priceAdjustment2027?.signedAt
                    })
                  }
                  className="px-3 py-2 bg-white hover:bg-slate-100 text-slate-800 font-bold text-xs rounded-xl border border-slate-300 inline-flex items-center gap-1.5"
                >
                  <Printer className="w-3.5 h-3.5 text-brand-600" />
                  <span>4-Seiten PDF / Drucken</span>
                </button>
                <button
                  type="button"
                  onClick={() => sendPriceAdjustmentEmail(selectedClient)}
                  className="px-3 py-2 bg-white hover:bg-slate-100 text-slate-800 font-bold text-xs rounded-xl border border-slate-300 inline-flex items-center gap-1.5"
                >
                  <Mail className="w-3.5 h-3.5 text-brand-600" />
                  <span>Per E-Mail</span>
                </button>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setIsPaModalOpen(false)}
                  className="px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-700 font-bold text-xs rounded-xl"
                >
                  Schließen
                </button>
                <button
                  type="button"
                  disabled={!paHasDrawn}
                  onClick={handleSavePriceAdjustment}
                  className="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-40 text-white font-bold text-xs rounded-xl inline-flex items-center gap-1.5 shadow-sm"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Zustimmung speichern</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Optional Extra Agreement Signing Modal (§ 39 Verhinderungspflege / § 45a Umwandlung 40%) */}
      {extraDocType && selectedClient && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4">
          <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[94vh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between bg-slate-50 shrink-0">
              <div>
                <h2 className="text-base font-bold text-slate-900">
                  {extraDocType === 'v39'
                    ? `Verhinderungspflegevereinbarung § 39 – ${selectedClient.name}`
                    : `Umwandlungsanspruch § 45a – ${selectedClient.name}`}
                </h2>
                <p className="text-[11px] text-slate-500">
                  {extraDocType === 'v39' ? 'Separates Dokument (3 Seiten)' : 'Separates Dokument (2 Seiten)'} · Direkt per Touchpad, Maus oder Finger unterschreiben
                </p>
              </div>
              <button
                type="button"
                onClick={() => setExtraDocType(null)}
                className="text-slate-400 hover:text-slate-700 p-1 text-xl font-bold"
              >
                ×
              </button>
            </div>

            <div className="p-5 overflow-y-auto space-y-4 text-xs flex-1">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-slate-50 p-3.5 rounded-2xl border border-slate-200">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Name (unterzeichnende Person)</label>
                  <input
                    type="text"
                    value={extraSignedBy}
                    onChange={e => setExtraSignedBy(e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl font-semibold"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Vertretungsbefugnis (optional)</label>
                  <input
                    type="text"
                    value={extraRepRole}
                    onChange={e => setExtraRepRole(e.target.value)}
                    placeholder="z. B. gesetzl. Vertreter / Tochter"
                    className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl"
                  />
                </div>
                {extraDocType === 'u45a' && (
                  <div className="sm:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                    <div>
                      <label className="font-bold text-slate-700 block mb-1">Gewünscht ab dem</label>
                      <input
                        type="text"
                        value={extraStartDate}
                        onChange={e => setExtraStartDate(e.target.value)}
                        placeholder="z. B. 01.01.2027"
                        className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl"
                      />
                    </div>
                    <div>
                      <label className="font-bold text-slate-700 block mb-1">Individueller Betrag (€ / Monat)</label>
                      <input
                        type="text"
                        disabled={extraU45aMode !== 'custom'}
                        value={extraU45aAmount}
                        onChange={e => setExtraU45aAmount(e.target.value)}
                        placeholder="z. B. 300,00"
                        className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl disabled:bg-slate-100"
                      />
                    </div>
                    <div className="sm:col-span-2 space-y-1.5">
                      <label className="flex items-center gap-2 p-2.5 rounded-xl bg-white border border-slate-200 cursor-pointer">
                        <input
                          type="radio"
                          checked={extraU45aMode === '20'}
                          onChange={() => setExtraU45aMode('20')}
                        />
                        <span>Nutzung von <strong>20 %</strong> der monatlichen Pflegesachleistung (80 % Pflegegeld verbleiben)</span>
                      </label>
                      <label className="flex items-center gap-2 p-2.5 rounded-xl bg-white border border-slate-200 cursor-pointer">
                        <input
                          type="radio"
                          checked={extraU45aMode === 'max'}
                          onChange={() => setExtraU45aMode('max')}
                        />
                        <span>Nutzung des verfügbaren Umwandlungsanspruchs <strong>bis zur gesetzlichen Höchstgrenze (bis zu 40 %)</strong></span>
                      </label>
                      <label className="flex items-center gap-2 p-2.5 rounded-xl bg-white border border-slate-200 cursor-pointer">
                        <input
                          type="radio"
                          checked={extraU45aMode === 'custom'}
                          onChange={() => setExtraU45aMode('custom')}
                        />
                        <span>Nutzung eines <strong>individuellen monatlichen Höchstbetrags</strong> (siehe Feld oben)</span>
                      </label>
                    </div>
                  </div>
                )}
              </div>

              {extraDocType === 'v39' ? (
                <div className="border border-slate-200 rounded-2xl p-4 space-y-2 bg-white text-[11px] text-slate-700">
                  <div className="font-bold text-sm text-slate-900">Kurzübersicht § 39 Verhinderungspflege</div>
                  <div><strong>Vergütung:</strong> 40,00 €/Std. · Hausbesuchspauschale 8,50 € · Zusatzfahrten 0,50 €/km (privat)</div>
                  <div><strong>Erstaufnahme:</strong> Organisatorischer Aufwand wird mit 2 Stunden Leistungszeit berücksichtigt.</div>
                  <div><strong>Kündigung / Absage:</strong> 14 Tage Frist beidseitig · Absage &lt;24h: 50,00 € Ausfallersatz</div>
                  <div className="text-slate-500">Der vollständige 3-seitige Vertragstext mit Abtretungserklärung &amp; Unterschriftszeile wird im PDF ausgegeben.</div>
                </div>
              ) : (
                <div className="border border-slate-200 rounded-2xl p-4 space-y-2 bg-white text-[11px] text-slate-700">
                  <div className="font-bold text-sm text-slate-900">
                    Monatliche Beträge ({extraU45aMode === '20' ? '20 %' : 'bis zu 40 %'} Umwandlungsanspruch)
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    <div className="p-2 rounded-lg bg-slate-50 border border-slate-200">
                      <strong>PG 2:</strong> {extraU45aMode === '20' ? '159,20 €' : '318,40 €'}
                      <div className="text-[10px] text-slate-400">von 796,00 €</div>
                    </div>
                    <div className="p-2 rounded-lg bg-slate-50 border border-slate-200">
                      <strong>PG 3:</strong> {extraU45aMode === '20' ? '299,40 €' : '598,80 €'}
                      <div className="text-[10px] text-slate-400">von 1.497,00 €</div>
                    </div>
                    <div className="p-2 rounded-lg bg-slate-50 border border-slate-200">
                      <strong>PG 4:</strong> {extraU45aMode === '20' ? '371,80 €' : '743,60 €'}
                      <div className="text-[10px] text-slate-400">von 1.859,00 €</div>
                    </div>
                    <div className="p-2 rounded-lg bg-slate-50 border border-slate-200">
                      <strong>PG 5:</strong> {extraU45aMode === '20' ? '459,80 €' : '919,60 €'}
                      <div className="text-[10px] text-slate-400">von 2.299,00 €</div>
                    </div>
                  </div>
                  <div className="text-slate-500">
                    Hinweis: {extraU45aMode === '20' ? 'Bei Nutzung von 20 % verbleiben i. d. R. 80 % des Pflegegeldes.' : 'Bei voller Nutzung (40 %) verbleiben i. d. R. 60 % des Pflegegeldes.'} Der vollständige 2-seitige Text wird im PDF ausgegeben.
                  </div>
                </div>
              )}

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="font-bold text-slate-900 text-xs">
                    Unterschrift des Versicherten / gesetzl. Vertreter (Touchpad, Maus, Finger oder Stift)
                  </label>
                  <button
                    type="button"
                    onClick={clearExtraCanvas}
                    className="text-[11px] font-bold text-slate-600 hover:text-slate-900 inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-slate-100 hover:bg-slate-200"
                  >
                    <RotateCcw className="w-3 h-3" />
                    Neu zeichnen
                  </button>
                </div>
                <div className="border-2 border-dashed border-brand-300 rounded-2xl overflow-hidden bg-white">
                  <canvas
                    ref={extraCanvasRef}
                    width={900}
                    height={260}
                    onPointerDown={startExtraDrawing}
                    onPointerMove={drawExtraMove}
                    onPointerUp={stopExtraDrawing}
                    onPointerCancel={stopExtraDrawing}
                    onPointerLeave={stopExtraDrawing}
                    style={{ touchAction: 'none', colorScheme: 'light' }}
                    className="w-full h-48 sm:h-56 bg-white cursor-crosshair block"
                  />
                </div>
              </div>
            </div>

            <div className="px-5 py-3.5 border-t border-slate-200 bg-slate-50 flex flex-wrap items-center justify-between gap-2 shrink-0">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    const sigUrl = extraHasDrawn
                      ? extraCanvasRef.current?.toDataURL('image/png')
                      : extraDocType === 'v39'
                        ? selectedClient.verhinderungspflege39?.dataUrl
                        : selectedClient.umwandlungsanspruch45a?.dataUrl;
                    const sigAt = extraHasDrawn
                      ? new Date().toISOString()
                      : extraDocType === 'v39'
                        ? selectedClient.verhinderungspflege39?.signedAt
                        : selectedClient.umwandlungsanspruch45a?.signedAt;
                    if (extraDocType === 'v39') {
                      printVerhinderungspflege39(selectedClient, settings, {
                        signedBy: extraSignedBy || selectedClient.name,
                        representativeRole: extraRepRole,
                        signatureDataUrl: sigUrl,
                        signedAt: sigAt
                      });
                    } else {
                      printUmwandlungsanspruch45a(selectedClient, settings, {
                        signedBy: extraSignedBy || selectedClient.name,
                        representativeRole: extraRepRole,
                        startDate: extraStartDate,
                        mode: extraU45aMode,
                        customAmountEuro: extraU45aAmount,
                        signatureDataUrl: sigUrl,
                        signedAt: sigAt
                      });
                    }
                  }}
                  className="px-3 py-2 bg-white hover:bg-slate-100 text-slate-800 font-bold text-xs rounded-xl border border-slate-300 inline-flex items-center gap-1.5"
                >
                  <Printer className="w-3.5 h-3.5 text-brand-600" />
                  <span>{extraDocType === 'v39' ? '3-Seiten PDF / Drucken' : '2-Seiten PDF / Drucken'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => sendExtraDocEmail(selectedClient, extraDocType)}
                  className="px-3 py-2 bg-white hover:bg-slate-100 text-slate-800 font-bold text-xs rounded-xl border border-slate-300 inline-flex items-center gap-1.5"
                >
                  <Mail className="w-3.5 h-3.5 text-brand-600" />
                  <span>Per E-Mail</span>
                </button>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setExtraDocType(null)}
                  className="px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-700 font-bold text-xs rounded-xl"
                >
                  Schließen
                </button>
                <button
                  type="button"
                  disabled={
                    !extraHasDrawn &&
                    !(extraDocType === 'v39'
                      ? selectedClient.verhinderungspflege39
                      : selectedClient.umwandlungsanspruch45a)
                  }
                  onClick={handleSaveExtraDoc}
                  className="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-40 text-white font-bold text-xs rounded-xl inline-flex items-center gap-1.5 shadow-sm"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>
                    {extraHasDrawn ||
                    !(extraDocType === 'v39'
                      ? selectedClient.verhinderungspflege39
                      : selectedClient.umwandlungsanspruch45a)
                      ? 'Vereinbarung speichern'
                      : 'Änderung speichern'}
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      <EmailDocumentModal
        payload={emailModalPayload}
        settings={settings}
        onClose={() => setEmailModalPayload(null)}
        onSaveClientEmail={(client, email) => onUpdateClient({ ...client, email })}
      />
    </div>
  );
};
