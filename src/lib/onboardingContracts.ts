import { AppSettings, Client, ClientDocuments } from '../types';
import { escapeHtml, openPrintableDocument } from './imageUtils';

export interface IndividualServiceOptions {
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
}

export interface OnboardingContractOptions {
  docs?: (keyof ClientDocuments)[];
  hourlyRate?: number; // 37.50 (Standard) or 25.00
  signedBy?: string;
  signatureDataUrl?: string;
  signedAt?: string;
  servicePlan?: IndividualServiceOptions;
  includeWiderruf?: boolean;
}

function formatEuro(val: number): string {
  return (
    val.toLocaleString('de-DE', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }) + ' €'
  );
}

function checkBox(checked: boolean): string {
  return `<span style="display:inline-block;width:13px;height:13px;line-height:11px;text-align:center;border:1px solid #334155;border-radius:2px;font-size:10px;margin-right:6px;vertical-align:middle;">${checked ? '✓' : '&nbsp;'}</span>`;
}

function buildHeader(settings?: AppSettings, variant: 'standard' | 'agb' | 'dsgvo' = 'standard') {
  const owner = escapeHtml(settings?.ownerName || 'Mehtap Sarac');
  const street = escapeHtml(settings?.address || 'Lahnstraße 45');
  const zip = escapeHtml(settings?.zip || '35606');
  const city = escapeHtml(settings?.city || 'Solms');
  const mobile = escapeHtml(settings?.mobile || settings?.phone || '0157-54150233');
  const ik = escapeHtml(settings?.ikNumber || '460616286');
  const email = escapeHtml(settings?.email || 'sarac@a-cura.de');

  if (variant === 'agb' || variant === 'dsgvo') {
    return `
      <div style="display:flex;justify-content:space-between;align-items:flex-start;border-bottom:2px solid #cbd5e1;padding-bottom:10px;margin-bottom:16px;font-size:10.5px;color:#334155;">
        <div>
          <div style="font-size:18px;font-weight:900;color:#be185d;letter-spacing:0.04em;">A-CURA</div>
          <div style="font-size:10px;color:#64748b;">Ambulanter Betreuungsdienst</div>
        </div>
        <div style="text-align:right;line-height:1.42;">
          <div style="font-weight:700;color:#0f172a;">A-Cura</div>
          <div>${owner}</div>
          <div>${street}, ${zip} ${city}</div>
          <div>Mobil: ${mobile}</div>
          <div>${email} · www.a-cura.de</div>
          <div>IK – Nummer: ${ik}</div>
        </div>
      </div>
    `;
  }

  return `
    <div style="display:flex;justify-content:space-between;align-items:flex-start;border-bottom:2px solid #cbd5e1;padding-bottom:10px;margin-bottom:14px;font-size:10.5px;color:#334155;">
      <div style="display:flex;gap:14px;align-items:flex-start;">
        <div>
          <div style="font-size:18px;font-weight:900;color:#be185d;letter-spacing:0.04em;">A-CURA</div>
          <div style="font-size:10px;color:#64748b;">Betreuungsdienst</div>
        </div>
        <div style="line-height:1.4;">
          <div style="font-weight:700;color:#0f172a;">A-Cura</div>
          <div>${owner}</div>
          <div>${street}</div>
          <div>${zip} ${city}</div>
          <div>URL: www.a-cura.de</div>
        </div>
      </div>
      <div style="text-align:right;line-height:1.42;">
        <div>Mobil: ${mobile}</div>
        <div>IK-Nummer: ${ik}</div>
        <div>E-Mail: ${email}</div>
      </div>
    </div>
  `;
}

function buildFooter(settings?: AppSettings) {
  const street = escapeHtml(settings?.address || 'Lahnstraße 45');
  const zip = escapeHtml(settings?.zip || '35606');
  const city = escapeHtml(settings?.city || 'Solms');
  const mobile = escapeHtml(settings?.mobile || settings?.phone || '0157-54150233');
  const email = escapeHtml(settings?.email || 'sarac@a-cura.de');
  const tax = escapeHtml(settings?.taxNumber || '039 863 63051');

  return `
    <div style="margin-top:20px;padding-top:8px;border-top:1px solid #cbd5e1;text-align:center;font-size:9.5px;color:#475569;line-height:1.4;">
      ${zip} ${city}, ${street} • Mobil ${mobile}<br/>
      ${email} • Finanzamt Wetzlar Steuernummer ${tax}
    </div>
  `;
}

function buildSignatureBlock(
  city: string,
  opts: OnboardingContractOptions,
  label = 'Unterschrift des Versicherten/gesetzl. Vertreter'
) {
  const dateStr = opts.signedAt
    ? new Date(opts.signedAt).toLocaleDateString('de-DE')
    : new Date().toLocaleDateString('de-DE');
  const placeDate = `${escapeHtml(city)}, ${dateStr}`;
  const sigImg = opts.signatureDataUrl
    ? `<img src="${opts.signatureDataUrl}" alt="Unterschrift" style="max-height:58px;max-width:270px;background:#fff;padding:2px;display:block;" />`
    : `<div style="height:42px;"></div>`;

  return `
    <div style="display:flex;justify-content:space-between;align-items:flex-end;gap:28px;margin-top:24px;">
      <div style="min-width:190px;">
        <div style="padding-bottom:6px;font-size:11.5px;border-bottom:1px solid #0f172a;min-height:22px;">${placeDate}</div>
        <div style="font-size:9.5px;color:#475569;margin-top:4px;">Ort, Datum</div>
      </div>
      <div style="flex:1;max-width:340px;">
        <div style="padding-bottom:3px;border-bottom:1px solid #0f172a;min-height:44px;display:flex;align-items:flex-end;">${sigImg}</div>
        <div style="font-size:9.5px;color:#475569;margin-top:4px;">
          ${label}${opts.signedBy ? ` (${escapeHtml(opts.signedBy)})` : ''}
        </div>
      </div>
    </div>
  `;
}

function buildClientSummaryBlock(client: Client) {
  const birth = client.birthDate
    ? new Date(client.birthDate + 'T12:00:00').toLocaleDateString('de-DE')
    : '—';
  const addr =
    [client.address, [client.zip, client.city].filter(Boolean).join(' ')]
      .filter(Boolean)
      .join(', ') || '—';

  return `
    <div style="margin:10px 0 12px;font-size:11px;line-height:1.48;border:1px solid #cbd5e1;border-radius:8px;padding:9px 12px;background:#f8fafc;">
      <div><strong>Kunde:</strong> ${escapeHtml(client.name)}</div>
      <div><strong>Adresse:</strong> ${escapeHtml(addr)}</div>
      <div><strong>Geburtsdatum:</strong> ${escapeHtml(birth)}</div>
      <div><strong>Pflegegrad:</strong> ${client.careLevel}</div>
      <div><strong>Pflegekasse:</strong> ${escapeHtml(client.healthInsurance || '—')}</div>
      <div><strong>Vers.-Nummer:</strong> ${escapeHtml(client.insuranceNumber || '—')}</div>
    </div>
  `;
}

export function buildOnboardingContractHtml(
  client: Client,
  settings: AppSettings | undefined,
  opts: OnboardingContractOptions = {}
): string {
  const docs =
    opts.docs && opts.docs.length > 0
      ? opts.docs
      : ['kundenfragebogen', 'leistungsvereinbarung', 'betreuungsvereinbarung', 'abtretungserklaerung', 'agb'];

  const includeBetreuung = docs.includes('betreuungsvereinbarung') || docs.includes('kundenfragebogen');
  const includeLeistung = docs.includes('leistungsvereinbarung');
  const includeAbtretung = docs.includes('abtretungserklaerung');
  const includeAgb = docs.includes('agb');
  const includeWiderruf = opts.includeWiderruf !== false;

  const owner = escapeHtml(settings?.ownerName || 'Mehtap Sarac');
  const street = escapeHtml(settings?.address || 'Lahnstraße 45');
  const zip = escapeHtml(settings?.zip || '35606');
  const city = settings?.city || 'Solms';
  const cityEsc = escapeHtml(city);
  const mobile = escapeHtml(settings?.mobile || settings?.phone || '0157-54150233');
  const ik = escapeHtml(settings?.ikNumber || '460616286');
  const email = escapeHtml(settings?.email || 'sarac@a-cura.de');
  const hourlyRate = typeof opts.hourlyRate === 'number' && opts.hourlyRate > 0 ? opts.hourlyRate : 37.5;
  const dateStr = opts.signedAt
    ? new Date(opts.signedAt).toLocaleDateString('de-DE')
    : new Date().toLocaleDateString('de-DE');

  const clientAddr = [client.address, [client.zip, client.city].filter(Boolean).join(' ')]
    .filter(Boolean)
    .join(', ');
  const clientBirth = client.birthDate
    ? new Date(client.birthDate + 'T12:00:00').toLocaleDateString('de-DE')
    : '—';

  const sp = opts.servicePlan || {};
  const interval =
    sp.interval ||
    (client.visitInterval === 'weekly'
      ? 'weekly'
      : client.visitInterval === 'biweekly'
        ? 'biweekly'
        : client.visitInterval === 'monthly'
          ? 'monthly'
          : 'custom');
  const durationHours =
    sp.durationHours ||
    (client.durationMinutes
      ? (client.durationMinutes / 60).toLocaleString('de-DE', { maximumFractionDigits: 2 })
      : '');
  const scopeSet = new Set(
    sp.scope && sp.scope.length > 0
      ? sp.scope
      : ['betreuung', 'einkauf', 'gespraeche', 'hauswirtschaft']
  );
  const roomSet = new Set(sp.rooms || []);
  const fundingSet = new Set(sp.funding && sp.funding.length > 0 ? sp.funding : ['45b']);

  const pages: string[] = [];

  // 1. Betreuungs- und Entlastungsvereinbarung gem. § 45b SGB XI (2 Seiten)
  if (includeBetreuung) {
    pages.push(`
      <div class="ex-page">
        ${buildHeader(settings, 'standard')}
        <div style="text-align:right;font-size:11px;color:#334155;margin-bottom:6px;">${dateStr}</div>
        <h1 style="font-size:14.5px;text-decoration:underline;margin:0 0 8px;">Betreuungs- und Entlastungsvereinbarung gem. §45b SGB XI</h1>
        ${buildClientSummaryBlock(client)}

        <div style="font-size:11.5px;font-weight:700;text-decoration:underline;margin:10px 0 4px;">Gegenstand der Vereinbarung</div>
        <p>A-Cura erbringt für die oben genannte Person Betreuungs- und Entlastungsleistungen gem. §45b SGB XI im häuslichen Umfeld.</p>
        <p>Die Leistungen dienen insbesondere der Unterstützung im Alltag, der sozialen Betreuung sowie der Entlastung pflegender Angehöriger.</p>
        <p>Medizinische Behandlungspflege sowie körperbezogene Pflegemaßnahmen sind nicht Bestandteil dieser Vereinbarung.</p>

        <div style="font-size:11.5px;font-weight:700;text-decoration:underline;margin:10px 0 4px;">Leistungsübersicht</div>
        <ul style="margin:4px 0 8px 18px;padding:0;">
          <li>Betreuung und soziale Begleitung</li>
          <li>Unterstützung im Alltag</li>
          <li>Begleitung bei Einkäufen oder Terminen</li>
          <li>Gespräche und Aktivierung</li>
          <li>Hauswirtschaftliche Tätigkeiten</li>
        </ul>

        <p style="margin:8px 0 4px;">Hierfür stellen wir in Rechnung:</p>
        <table style="width:100%;max-width:430px;border-collapse:collapse;margin:4px 0 8px;font-size:11.5px;">
          <tbody>
            <tr>
              <td style="padding:4px 6px;border-bottom:1px solid #cbd5e1;">Betreuungs- und Entlastungsleistung pro Stunde:</td>
              <td style="padding:4px 6px;border-bottom:1px solid #cbd5e1;text-align:right;font-weight:700;">${escapeHtml(formatEuro(hourlyRate))}</td>
            </tr>
            <tr>
              <td style="padding:4px 6px;border-bottom:1px solid #cbd5e1;">zzgl. Hausbesuchspauschale pro Fahrt:</td>
              <td style="padding:4px 6px;border-bottom:1px solid #cbd5e1;text-align:right;font-weight:700;">8,50 €</td>
            </tr>
          </tbody>
        </table>
        <p>Zusätzliche Fahrten (z. B. Einkäufe, Arztbesuche) werden mit <strong>0,50 € pro gefahrenen Kilometer</strong> berechnet. Diese Kosten sind privat zu begleichen.</p>

        <div style="font-size:11.5px;font-weight:700;text-decoration:underline;margin:10px 0 4px;">Erstaufnahme / Leistungsbeginn</div>
        <p>Vor Beginn der laufenden Betreuungs- und Entlastungsleistungen erfolgt ein Ersttermin zur Feststellung des individuellen Unterstützungsbedarfs, zur Besprechung des Leistungsumfangs und zur Erstellung der Leistungsvereinbarung.</p>
        <p>Der Ersttermin wird nach dem tatsächlich erforderlichen Zeitaufwand abgerechnet. Rein interne Verwaltungs-, Vorbereitungs- und Dokumentations-Tätigkeiten, die ohne Anwesenheit des Kunden erfolgen, werden nicht als Leistungszeit gegenüber der Pflegekasse abgerechnet. Soweit Kosten des Ersttermins nicht von der Pflegekasse übernommen werden, erfolgt eine private Abrechnung nur nach gesonderter Vereinbarung.</p>
        ${buildFooter(settings)}
      </div>
    `);

    pages.push(`
      <div class="ex-page ex-break">
        ${buildHeader(settings, 'standard')}
        <div style="font-size:11.5px;font-weight:700;text-decoration:underline;margin:6px 0 4px;">Abrechnung</div>
        <p>Die Abrechnung erfolgt monatlich auf Grundlage der tatsächlich erbrachten Leistungen. Die erbrachten Leistungen sowie Einsatzzeiten werden in einem Leistungsnachweis dokumentiert und vom Kunden bzw. dessen gesetzlichen Vertreter durch Unterschrift bestätigt.</p>
        <p>Sofern eine Kostenübernahme durch die zuständige Pflegekasse erfolgt und eine entsprechende Abtretungserklärung vorliegt, kann die Abrechnung direkt mit der Pflegekasse erfolgen.</p>
        <p>Nicht erstattungsfähige Leistungen werden dem Kunden privat in Rechnung gestellt.</p>

        <div style="font-size:11.5px;font-weight:700;text-decoration:underline;margin:12px 0 4px;">Datenschutz und Vertragsunterlagen</div>
        <p>Die Allgemeinen Geschäftsbedingungen sowie die Datenschutzerklärung wurden dem Kunden separat zur Verfügung gestellt und Bestandteil dieser Vereinbarung.</p>
        <p>Die Widerrufsbelehrung sowie das Widerrufsformular wurden dem Kunden ebenfalls separat zur Verfügung gestellt.</p>
        <p>Änderungen und Ergänzungen dieser Vereinbarung bedürfen der Schriftform.</p>

        <div style="font-size:11.5px;font-weight:700;text-decoration:underline;margin:12px 0 4px;">Terminabsagen</div>
        <p>Vereinbarte Termine sind möglichst frühzeitig abzusagen.<br/>Bei einer Absage weniger als 24 Stunden vor dem vereinbarten Termin kann ein pauschaler Ausfallersatz in Höhe von 50,00 € berechnet werden, sofern der Termin nicht anderweitig vergeben werden kann. Dem Kunden bleibt ausdrücklich der Nachweis vorbehalten, dass kein oder ein wesentlich geringerer Schaden entstanden ist. Dem Dienstleister bleibt der Nachweis eines höheren Schadens vorbehalten.</p>

        <div style="font-size:11.5px;font-weight:700;text-decoration:underline;margin:12px 0 4px;">Kündigung</div>
        <p><strong>Diese Vereinbarung kann von beiden Seiten schriftlich mit einer Frist von 14 Tagen gekündigt werden.<br/>Das Recht zur außerordentlichen Kündigung bleibt unberührt.</strong></p>

        <p style="margin-top:20px;">Mit freundlichem Gruß</p>
        <p style="font-weight:700;margin-top:4px;">A-Cura</p>

        ${buildSignatureBlock(city, opts)}
        ${buildFooter(settings)}
      </div>
    `);
  }

  // 2. Individuelle Leistungsvereinbarung (2 Seiten) — NEU aus E-Mail 29.12.2026
  if (includeLeistung) {
    pages.push(`
      <div class="ex-page ex-break">
        ${buildHeader(settings, 'standard')}
        <div style="text-align:right;font-size:11px;color:#334155;margin-bottom:6px;">${dateStr}</div>
        <h1 style="font-size:14.5px;text-decoration:underline;margin:0 0 8px;">Individuelle Leistungsvereinbarung</h1>
        ${buildClientSummaryBlock(client)}

        <p style="margin:8px 0 10px;">Leistungsvereinbarung lt. persönliches Gespräch vom <strong>${escapeHtml(sp.conversationDate || dateStr)}</strong>.</p>

        <div style="font-size:11.5px;font-weight:700;margin:8px 0 4px;">1. Einsatzplanung</div>
        <div style="font-size:11px;line-height:1.65;">
          <div>Leistungsbeginn: <strong>${escapeHtml(sp.startDate || '__________________')}</strong></div>
          <div>${checkBox(interval === 'weekly')}wöchentlich</div>
          <div>${checkBox(interval === 'biweekly')}Alle zwei Wochen</div>
          <div>${checkBox(interval === 'monthly')}Einmal monatlich</div>
          <div>${checkBox(interval === 'multi_monthly')}Mehrmals monatlich</div>
          <div>${checkBox(interval === 'custom')}Nach individuellem Bedarf</div>
          <div style="margin-top:4px;">Anzahl der Einsätze pro Monat: <strong>${escapeHtml(sp.visitsPerMonth || '____________')}</strong></div>
          <div>Dauer je Einsatz: <strong>${escapeHtml(durationHours || '________')}</strong> Stunden</div>
        </div>

        <div style="font-size:11.5px;font-weight:700;margin:12px 0 4px;">2. Vereinbarter Leistungsumfang</div>
        <div style="font-size:11px;line-height:1.65;">
          <div>${checkBox(scopeSet.has('betreuung'))}Betreuung und soziale Begleitung</div>
          <div>${checkBox(scopeSet.has('einkauf'))}Begleitung bei Einkäufen und Terminen</div>
          <div>${checkBox(scopeSet.has('gespraeche'))}Gespräche und Aktivierung</div>
          <div>${checkBox(scopeSet.has('hauswirtschaft'))}Haushaltsnahe Tätigkeiten (Wohnungsreinigung, Wäschepflege und allgemeine Unterstützung im Haushalt)</div>
        </div>

        <div style="font-size:11px;font-weight:700;margin:10px 0 4px;">Zu vereinbarende Räumlichkeiten:</div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:3px 16px;font-size:11px;line-height:1.55;">
          <div>${checkBox(roomSet.has('Küche'))}Küche</div>
          <div>${checkBox(roomSet.has('Wohnzimmer'))}Wohnzimmer</div>
          <div>${checkBox(roomSet.has('Schlafzimmer'))}Schlafzimmer</div>
          <div>${checkBox(roomSet.has('Kinderzimmer'))}Kinderzimmer</div>
          <div>${checkBox(roomSet.has('Gästezimmer'))}Gästezimmer</div>
          <div>${checkBox(roomSet.has('Badezimmer'))}Badezimmer</div>
          <div>${checkBox(roomSet.has('WC'))}WC</div>
          <div>${checkBox(roomSet.has('Flur / Eingangsbereich'))}Flur / Eingangsbereich</div>
          <div style="grid-column:1 / -1;">${checkBox(Boolean(sp.otherRooms?.trim()))}Sonstige Räumlichkeiten: <strong>${escapeHtml(sp.otherRooms || '__________________________')}</strong></div>
        </div>

        <div style="font-size:11px;font-weight:700;margin:10px 0 4px;">Besondere Wünsche und individuelle Vereinbarungen:</div>
        <div style="border-top:1px solid #334155;padding-top:6px;min-height:36px;font-size:11px;color:#0f172a;">
          ${escapeHtml(sp.specialWishes || client.visitNotes || '')}
        </div>
        ${buildFooter(settings)}
      </div>
    `);

    pages.push(`
      <div class="ex-page ex-break">
        ${buildHeader(settings, 'standard')}
        <div style="font-size:11.5px;font-weight:700;margin:10px 0 4px;">3. Finanzierung und Abrechnungsart</div>
        <div style="font-size:11px;line-height:1.68;">
          <div style="color:#475569;margin-bottom:2px;">Mehrfachauswahl möglich.</div>
          <div>${checkBox(fundingSet.has('45b'))}Entlastungsbetrag gemäß § 45b SGB XI</div>
          <div>${checkBox(fundingSet.has('39'))}Verhinderungspflege gemäß § 39 SGB XI</div>
          <div>${checkBox(fundingSet.has('45a'))}Umwandlungsanspruch gemäß § 45a Abs. 4 SGB XI (bis zu 40 % der Pflegesachleistungen)</div>
          <div>${checkBox(fundingSet.has('privat'))}Privatleistungen / Selbstzahler</div>
          <div>${checkBox(Boolean(sp.otherFunding?.trim()))}Sonstige Kostenträger: <strong>${escapeHtml(sp.otherFunding || '______________________')}</strong></div>
        </div>

        <div style="font-size:11px;font-weight:700;margin:14px 0 4px;">Gewünschte Abrechnungsreihenfolge:</div>
        <div style="border-top:1px solid #334155;padding-top:6px;min-height:32px;font-size:11px;">
          ${escapeHtml(sp.fundingOrder || '')}
        </div>

        <div style="font-size:11.5px;font-weight:700;margin:14px 0 4px;">4. Allgemeine Vereinbarungen</div>
        <p>Die Abrechnung erfolgt entsprechend der ausgewählten Abrechnungsarten unter Berücksichtigung der gesetzlichen Voraussetzungen, der verfügbaren Leistungsbudgets und der jeweils vereinbarten Vergütung.<br/>Leistungen, die nicht durch die ausgewählten Leistungsbudgets gedeckt sind, werden dem Kunden privat in Rechnung gestellt.</p>
        <p>Änderungen des Leistungsumfangs, des Unterstützungsbedarfs oder der gewünschten Abrechnungsart sind A-CURA rechtzeitig mitzuteilen.</p>
        <p>Die vereinbarten Tätigkeiten werden im Rahmen der gebuchten Einsatzzeit unter Berücksichtigung des individuellen Bedarfs und der gemeinsam festgelegten Prioritäten durchgeführt.</p>

        <p style="margin-top:20px;">Mit freundlichem Gruß</p>
        <p style="font-weight:700;margin-top:4px;">A-Cura</p>

        ${buildSignatureBlock(city, opts)}
        ${buildFooter(settings)}
      </div>
    `);
  }

  // 3. Abtretungserklärung gem. § 45b SGB XI (1 Seite)
  if (includeAbtretung) {
    pages.push(`
      <div class="ex-page ex-break">
        <div style="border-bottom:1px solid #0f172a;padding-bottom:8px;margin-bottom:20px;text-align:right;">
          <div style="font-size:18px;font-weight:800;color:#0f172a;">${escapeHtml(client.name)}</div>
          <div style="font-size:11px;color:#475569;">${escapeHtml(clientAddr || '—')}</div>
        </div>

        <div style="text-align:right;font-size:12px;margin-bottom:24px;">${dateStr}</div>

        <div style="font-size:12px;margin-bottom:24px;line-height:1.5;">
          <div>Pflegekasse</div>
          <div style="font-weight:700;">${escapeHtml(client.healthInsurance || '—')}</div>
        </div>

        <h1 style="font-size:15px;font-weight:800;margin:0 0 18px;line-height:1.35;">
          Abtretungserklärung der Geldleistungen aus Entlastungsleistungen gem. § 45b SGB XI
        </h1>

        <div style="font-size:12px;line-height:1.65;margin-bottom:18px;">
          <div>Kunde: <strong>${escapeHtml(client.name)}</strong></div>
          <div>Adresse: ${escapeHtml(clientAddr || '—')}</div>
          <div>Geburtsdatum: ${escapeHtml(clientBirth)}</div>
          <div>Vers.-Nummer: ${escapeHtml(client.insuranceNumber || '—')}</div>
        </div>

        <p style="font-size:12px;margin-bottom:20px;">
          Hiermit trete ich die bewilligten Geldleistungen aus § 45b SGB XI an die A-Cura ab.
        </p>

        <table style="border-collapse:collapse;font-size:12px;margin-bottom:24px;">
          <tbody>
            <tr>
              <td style="padding:2px 24px 2px 0;vertical-align:top;">Empfänger:</td>
              <td style="padding:2px 0;line-height:1.5;">
                <strong>A-CURA – Inh.: ${owner} –</strong><br/>
                ${street}<br/>
                ${zip} ${cityEsc}
              </td>
            </tr>
            <tr>
              <td style="padding:10px 24px 2px 0;">IK-Nummer:</td>
              <td style="padding:10px 0 2px;font-weight:700;font-family:monospace;">${ik}</td>
            </tr>
          </tbody>
        </table>

        <p style="font-size:12px;margin-bottom:32px;">
          Die Abtretungserklärung gilt fort, bis ich diese schriftlich widerrufe.
        </p>

        ${buildSignatureBlock(city, opts)}
      </div>
    `);
  }

  // 4. AGB 04/2023 (2 Seiten)
  if (includeAgb) {
    pages.push(`
      <div class="ex-page ex-break">
        ${buildHeader(settings, 'agb')}
        <div style="text-align:center;margin-bottom:10px;">
          <div style="font-size:13.5px;font-weight:800;letter-spacing:0.02em;">ALLGEMEINE GESCHÄFTSBEDINGUNGEN</div>
          <div style="font-size:11px;color:#334155;">für Dienstleistungen der Firma A-Cura, gültig ab 04/2023</div>
        </div>

        <div style="font-size:10px;line-height:1.4;color:#0f172a;">
          <p><strong>1. Geltungsbereich</strong><br/>
          Die nachstehenden allgemeinen Geschäftsbedingungen gelten für alle Rechtsgeschäfte der hauswirtschaftlichen Dienstleistungsfirma A-Cura (incl. ihrer Mitarbeiter und Mitarbeiterinnen) – nachstehend Dienstleister genannt – mit seinem Vertragspartner – nachstehend Auftraggeber – genannt.<br/>
          Soweit einzelvertragliche Regelungen bestehen, welche von den Bestimmungen dieser AGB abweichen, oder ihnen widersprechen, gehen die einzelvertraglichen Regelungen vor.</p>

          <p><strong>2. Vertragsgegenstand</strong><br/>
          <strong>2.1</strong> Die Vertragsparteien vereinbaren die Zusammenarbeit gemäß der spezifischen, individualvertraglichen Vereinbarung. Die genaue Auflistung der Beauftragung wird in der Leistungsvereinbarung genau genannt. Hierzu zählen diverse haushaltsnahe Dienstleistungen, wie Wohnungspflege, Einkäufe, Nahrungszubereitung, Betreuungsdienstleistungen und Begleitungen.<br/>
          <strong>2.2</strong> Die Fensterreinigung wird max. zweimal im Jahr durchgeführt. Wobei nur Fenster in erreichbarer Höhe gereinigt werden können, hierzu muss der Auftraggeber die nötigen sicherheitsgeprüften Leiter und Utensilien zur Verfügung stellen.<br/>
          <strong>2.3</strong> Im Ersttermin werden der Leistungsinhalt und Leistungsumfang individuell mit dem Auftraggeber vereinbart und in der Leistungsvereinbarung schriftlich unterschrieben festgehalten. Änderungen in der Leistungsvereinbarung sind nur schriftlich möglich und sind mit dem Dienstleister abzuklären.<br/>
          <strong>2.4</strong> Kann ein vereinbarter Termin aus Gründen, die der Auftraggeber zu vertreten hat, nicht durchgeführt werden, gilt die Regelung zu Terminabsagen in der jeweiligen Leistungsvereinbarung. Weitergehende pauschale Berechnungen ohne konkreten Schadensnachweis erfolgen nicht.<br/>
          <strong>2.5</strong> Falls der Dienstleister die Vereinbarung nicht einhalten kann, ist dieser verpflichtet, es dem Auftraggeber unverzüglich mitzuteilen und einen Alternativtermin bzw. Leistung anzubieten, falls der Auftraggeber dies wünscht.</p>

          <p><strong>3. Zustandekommen des Vertrages</strong><br/>
          <strong>3.1</strong> Das Vertragsverhältnis für die Dienstleistungen kommt zustande, durch das Vorliegen eines unterschriebenen Vertrages und der dazugehörigen Leistungsvereinbarung zwischen dem Auftraggeber und dem Dienstleister.<br/>
          <strong>3.2</strong> Die Leistungsvereinbarung ist Bestandteil des Vertrages.</p>

          <p><strong>4. Vertragsdauer und Kündigung</strong><br/>
          <strong>4.1</strong> Der Vertrag beginnt mit Abschluss des Vertrages und der Leistungsvereinbarung und gilt für eine unbestimmte Dauer bzw. bis zur Kündigung seitens des Auftraggebers und/oder der Dienstleister.<br/>
          <strong>4.2</strong> Der Vertrag kann ordentlich gekündigt werden. Diesbezüglich wird eine Frist von 14 Tagen vereinbart.<br/>
          <strong>4.3</strong> Eine fristlose Kündigung aus wichtigem Grunde ist möglich. Ein wichtiger Grund liegt beispielsweise vor, wenn der Auftraggeber mit zwei fälligen, aufeinander folgenden Zahlungen in Verzug ist und nach Ablauf einer angemessenen Nachfrist nicht leistet.<br/>
          <strong>4.4</strong> Eine Abwerbeklausel wird nicht vereinbart.</p>

          <p><strong>5. Leistungsumfang, Pflichten der Vertragspartner</strong><br/>
          <strong>5.1</strong> Die vom Dienstleister zu erbringenden Leistungen umfassen in der Regel die detailliert aufgelisteten Leistungen, gemäß dem vom Auftraggeber erteilten Leistungsvereinbarung.<br/>
          <strong>5.2</strong> Die Vertragspartner können im Vertrag einen Zeitplan für die Leistungserbringung und einen geplanten Endtermin für die Beendigung von Dienstleistungen vereinbaren.<br/>
          <strong>5.3</strong> Ist dem Dienstleister die vertraglich geschuldete Erbringung eines Auftrags tatsächlich nicht möglich, so hat er den Auftraggeber unverzüglich darüber in Kenntnis zu setzen. Außerdem bietet der Dienstleister in solchen Fällen eine Vertretung im Rahmen der betrieblichen Möglichkeiten an, diese können auch auf Wunsch an anderen Tagen und Zeiten stattfinden.</p>
        </div>
        ${buildFooter(settings)}
      </div>
    `);

    pages.push(`
      <div class="ex-page ex-break">
        ${buildHeader(settings, 'agb')}
        <div style="font-size:10px;line-height:1.42;color:#0f172a;">
          <p><strong>5.4</strong> Der Auftraggeber muss dem Dienstleister den freien Zutritt zum Leistungsort zu den vereinbarten Zeiten ermöglichen, um die vereinbarten Leistungen zu erbringen.<br/>
          Alle Hilfs- und Arbeitsmittel zur Leistungserbringung müssen vom Auftraggeber in ausreichender Menge zur Verfügung gestellt werden. Umwelt- und gesundheitsschädigende Mittel (z. B. zur Reinigung Salzsäure) werden grundsätzlich nicht verwendet.</p>

          <p><strong>5.5</strong> Die Leistungstage bzw. Zeiten sind in der Regel von Montag bis Freitag in der Zeit von 8.00 Uhr bis 17.00 Uhr zu erbringen. An Wochenenden und Feiertagen können zusätzliche Leistungen vereinbart werden, die vorher schriftlich mit Vertrag abgesprochen worden sind.</p>

          <p><strong>5.6</strong> Jeder der Vertragspartner kann beim anderen Vertragspartner in schriftlicher Form Änderungen des vereinbarten Leistungsumfangs beantragen. Nach Erhalt eines Änderungsantrags wird der Empfänger prüfen, ob und zu welchen Bedingungen die Änderung durchführbar ist und dem Antragsteller die Zustimmung bzw. Ablehnung unverzüglich in Textform mitteilen und gegebenenfalls begründen. Erfordert ein Änderungsantrag des Auftraggebers eine umfangreiche Überprüfung, kann der Überprüfungsaufwand hierfür vom Dienstleister bei vorheriger Ankündigung berechnet werden, sofern der Auftraggeber dennoch auf der Überprüfung des Änderungsantrages besteht.</p>

          <p><strong>6. Preise und Zahlungsbedingungen</strong><br/>
          <strong>6.1</strong> Dienstleistungen werden zu dem im unterschriebenen Leistungsnachweis in Rechnung gestellt. Die Rechnung wird nach dem Ablauf des jeweiligen Leistungsmonats aufgrund der geführten und vom Auftraggeber unterschriebenen Nachweisen erstellt. Auf Wunsch kann dem Auftraggeber gegen eine Verwaltungsgebühr eine Kopie der Nachweise erstellt werden.<br/>
          <strong>6.2</strong> Zusätzliche Vereinbarungen, die außerhalb des festen Leistungsnachweises gestellt worden sind, werden mit in der Rechnung aufgeführt, die nach Ablauf des Leistungsmonats erstellt worden ist (z. B. Leistungen an Feiertagen oder außerhalb der vereinbarten Leistungszeiten). Hierbei werden die Kosten lt. der zusätzlichen Vereinbarung in Rechnung gestellt.<br/>
          <strong>6.3</strong> Die Leistungen sind nach Abschn. 4.16.5 Abs. 12 UStAE umsatzsteuerbefreit.<br/>
          <strong>6.4</strong> Rechnungen sind bei Erhalt ohne Abzug zahlbar. Ist der Rechnungsbetrag nicht innerhalb von 30 Tagen nach dem Rechnungsdatum eingegangen, ist der Dienstleister berechtigt Verzugszinsen geltend zu machen. Die Verzugszinsen betragen 5 % p.a. über dem zur Zeit der Berechnung geltenden Basiszinssatz.</p>

          <p><strong>7. Haftung</strong><br/>
          <strong>7.1</strong> Der Dienstleister haftet in Fällen des Vorsatzes oder der groben Fahrlässigkeit nach den gesetzlichen Bestimmungen. Für leichte Fahrlässigkeit haftet der Dienstleister ausschließlich nach den Vorschriften des Produkthaftungsgesetzes, wegen der Verletzung des Lebens, des Körpers oder der Gesundheit oder wegen der Verletzung wesentlicher Vertragspflichten. Der Schadensersatzanspruch für die leicht fahrlässige Verletzung wesentlicher Vertragspflichten ist jedoch auf den vertragstypischen, vorhersehbaren Schaden begrenzt, soweit nicht wegen der Verletzung des Lebens, des Körpers oder der Gesundheit gehaftet wird. Für das Verschulden von Erfüllungsgehilfen und Vertretern haftet der Dienstleister in demselben Umfang.<br/>
          <strong>7.2</strong> Die Regelung des vorstehenden Absatzes (7.1) erstreckt sich auf Schadensersatz neben der Leistung, den Schadensersatz statt der Leistung und den Ersatzanspruch wegen vergeblicher Aufwendungen, gleich aus welchem Rechtsgrund, einschließlich der Haftung wegen Mängeln, Verzugs oder Unmöglichkeit.</p>

          <p><strong>8. Gerichtsstand</strong><br/>
          Für die Geschäftsverbindung zwischen den Parteien gilt ausschließlich deutsches Recht.<br/>
          Hat der Auftraggeber keinen allgemeinen Gerichtsstand in Deutschland oder in einem anderen EU-Mitgliedstaat, ist ausschließlich Gerichtsstand für sämtliche Streitigkeiten aus diesem Vertrag unser Geschäftssitz.</p>

          <p><strong>9. Sonstige Bestimmungen</strong></p>
        </div>

        ${buildSignatureBlock(city, opts, 'Unterschrift (AGB erhalten & zur Kenntnis genommen)')}
        ${buildFooter(settings)}
      </div>
    `);
  }

  // 5. Informationen zur Datenerhebung gemäß Artikel 13 DSGVO (3 Seiten) — Originaltext aus E-Mail 29.12.2026
  pages.push(`
    <div class="ex-page ex-break">
      ${buildHeader(settings, 'dsgvo')}
      <h1 style="font-size:14.5px;margin:0 0 12px;">Informationen zur Datenerhebung gemäß Artikel 13 DSGVO</h1>

      <div style="font-size:11.5px;font-weight:700;margin:12px 0 4px;">1. Verantwortlicher und Datenschutzbeauftragter</div>
      <p>Verantwortlicher für die Datenerhebung und Datenverarbeitung ist</p>
      <p style="font-weight:700;margin:6px 0 12px;">A-Cura -Inh.: ${owner}-<br/>${street}, ${zip} ${cityEsc}</p>

      <div style="font-size:11.5px;font-weight:700;margin:12px 0 4px;">2. Erhebung und Speicherung personenbezogener Daten sowie Art und Zweck und deren Verwendung</div>
      <p>Wir erheben folgende Daten:</p>
      <ul style="margin:4px 0 8px 20px;padding:0;line-height:1.55;">
        <li>Anrede, Vorname, Nachname</li>
        <li>E-Mail-Adresse</li>
        <li>Anschrift</li>
        <li>Telefonnummer (Festnetz und/oder Mobilfunk)</li>
        <li>Geburtsdatum</li>
        <li>Krankenkasse</li>
        <li>Versichertennummer</li>
        <li>Pflegegrad</li>
        <li>Pflegesituation (Haushalt, Krankheiten)</li>
        <li>Angehörige (Name, Anschrift, Telefonnummer, Verwandtschaftsgrad, Vollmacht)</li>
        <li>Sonstiges:</li>
      </ul>
      ${buildFooter(settings)}
    </div>
  `);

  pages.push(`
    <div class="ex-page ex-break">
      ${buildHeader(settings, 'dsgvo')}
      <p>Wir erheben Ihre Daten zum Zweck:</p>
      <ul style="margin:4px 0 8px 20px;padding:0;">
        <li>der Vertragsdurchführung</li>
        <li>der Erfüllung unserer vertraglichen und vorvertraglichen Pflichten</li>
      </ul>
      <p>Die Datenerhebung und Datenverarbeitung ist für die Durchführung des Vertrags erforderlich und beruht auf Artikel 6 Abs.1 b) DSGVO.</p>
      <ul style="margin:4px 0 8px 20px;padding:0;">
        <li>Soweit wir für Verarbeitungsvorgänge personenbezogener Daten Ihre Einwilligung eingeholt haben, dient Art. 6 Absatz 1 lit. a EU-Datenschutz-Grundverordnung (DS-GVO) als Rechtsgrundlage.</li>
        <li>Rechtsgrundlage für Direktwerbung infolge des Verkaufs unserer Ware oder unserer Dienstleistungen ist § 7 Abs. 3 UWG.</li>
      </ul>

      <div style="font-size:11.5px;font-weight:700;margin:12px 0 4px;">3. Weitergabe von Daten an Dritte</div>
      <p style="font-size:10.5px;line-height:1.45;">Eine Übermittlung Ihrer persönlichen Daten an Dritte zu anderen als den im Folgenden aufgeführten Zwecken findet nicht statt. Soweit dies nach Art. 6 Abs. 1 S. 1 lit. b DSGVO für die Abwicklung des Vertragsverhältnisses mit Ihnen erforderlich ist, werden Ihre personenbezogenen Daten an Dritte weitergegeben. Empfänger der Daten sind öffentliche Stellen, die Daten aufgrund gesetzlicher Vorschriften erhalten (z. B. Sozialversicherungsträger, Pflegekassen), interne Stellen, die an der Ausführung der jeweiligen Geschäftsprozesse beteiligt sind (Personalverwaltung, Buchhaltung, Bankinstitute/Zahlungsdienstleister, Rechnungswesen, Kundenservice, Marketing, Vertrieb), bei Versandprodukten an das von uns beauftragte Transportunternehmen/Versandunternehmen, Vertragspartner, Geschäftspartner soweit es die gesetzlichen Bestimmungen fordern bzw. zulassen.</p>

      <div style="font-size:11.5px;font-weight:700;margin:12px 0 4px;">4. Ihre Rechte</div>
      <div style="font-size:10.2px;line-height:1.42;">
        <p>Sie haben das Recht:</p>
        <p>gemäß Art. 7 Abs. 3 DSGVO Ihre einmal erteilte Einwilligung jederzeit gegenüber uns zu widerrufen. Dies hat zur Folge, dass wir die Datenverarbeitung, die auf dieser Einwilligung beruhte, für die Zukunft nicht mehr fortführen dürfen;</p>
        <p>gemäß Art. 15 DSGVO Auskunft über Ihre von uns verarbeiteten personenbezogenen Daten zu verlangen. Insbesondere können Sie Auskunft über die Verarbeitungszwecke, die Kategorie der personenbezogenen Daten, die Kategorien von Empfängern, gegenüber denen Ihre Daten offengelegt wurden oder werden, die geplante Speicherdauer, das Bestehen eines Rechts auf Berichtigung, Löschung, Einschränkung der Verarbeitung oder Widerspruch, das Bestehen eines Beschwerderechts, die Herkunft Ihrer Daten, sofern diese nicht bei uns erhoben wurden, sowie über das Bestehen einer automatisierten Entscheidungsfindung einschließlich Profiling und ggf. aussagekräftigen Informationen zu deren Einzelheiten verlangen;</p>
        <p>gemäß Art. 16 DSGVO unverzüglich die Berichtigung unrichtiger oder Vervollständigung Ihrer bei uns gespeicherten personenbezogenen Daten zu verlangen;</p>
        <p>gemäß Art. 17 DSGVO die Löschung Ihrer bei uns gespeicherten personenbezogenen Daten zu verlangen, soweit nicht die Verarbeitung zur Ausübung des Rechts auf freie Meinungsäußerung und Information, zur Erfüllung einer rechtlichen Verpflichtung, aus Gründen des öffentlichen Interesses oder zur Geltendmachung, Ausübung oder Verteidigung von Rechtsansprüchen erforderlich ist;</p>
        <p>gemäß Art. 18 DSGVO die Einschränkung der Verarbeitung Ihrer personenbezogenen Daten zu verlangen, soweit die Richtigkeit der Daten von Ihnen bestritten wird, die Verarbeitung unrechtmäßig ist, Sie aber deren Löschung ablehnen und wir die Daten nicht mehr benötigen, Sie jedoch diese zur Geltendmachung, Ausübung oder Verteidigung von Rechtsansprüchen benötigen oder Sie gemäß Art. 21 DSGVO Widerspruch gegen die Verarbeitung eingelegt haben;</p>
        <p>gemäß Art. 20 DSGVO Ihre personenbezogenen Daten, die Sie uns bereitgestellt haben, in einem strukturierten, gängigen und maschinenlesebaren Format zu erhalten oder die Übermittlung an einen anderen Verantwortlichen zu verlangen und</p>
        <p>gemäß Art. 77 DSGVO sich bei einer Aufsichtsbehörde zu beschweren. In der Regel können Sie sich hierfür an die Aufsichtsbehörde Ihres üblichen Aufenthaltsortes oder Arbeitsplatzes oder unseres Firmensitzes wenden.</p>
      </div>

      <div style="font-size:11.5px;font-weight:700;margin:10px 0 4px;">5. Routinemäßige Löschung und Sperrung personenbezogener Daten</div>
      <p style="font-size:10.2px;line-height:1.42;">Wir verarbeiten und speichern Ihre personenbezogene nur für den Zeitraum, der zur Erreichung des Speicherungszwecks erforderlich ist oder sofern dies durch die Europäischen Richtlinien- und Verordnungsgeber oder einen anderen Gesetzgeber in Gesetzen oder Vorschriften, welchen der für die Verarbeitung Verantwortliche unterliegt, vorgesehen wurde.<br/>Entfällt der Speicherungszweck oder läuft eine vom Europäischen Richtlinien- und Verordnungsgeber oder einem anderen zuständigen Gesetzgeber vorgeschriebene Speicherfrist ab, werden die personenbezogenen Daten routinemäßig und entsprechend den gesetzlichen Vorschriften gesperrt oder gelöscht.</p>
      ${buildFooter(settings)}
    </div>
  `);

  pages.push(`
    <div class="ex-page ex-break">
      ${buildHeader(settings, 'dsgvo')}
      <div style="font-size:11.5px;font-weight:700;margin:10px 0 6px;">6. Widerspruchs- und Widerrufsrecht, Auskunfts- Löschungs- und Berichtigungsbegehren</div>
      <p>Sie haben jederzeit die Möglichkeit, Ihre Einwilligung zur Verarbeitung der personenbezogenen Daten mit Wirkung für die Zukunft zu widerrufen und Ihre personenbezogenen Daten löschen bzw. abändern zu lassen. Sind die Daten zur Erfüllung des Vertrages oder zur Durchführung vorvertraglicher Maßnahmen erforderlich, ist eine vorzeitige Löschung der Daten nur möglich, soweit nicht vertragliche oder gesetzliche Verpflichtungen einer Löschung entgegenstehen.</p>
      <p>Auskunfts-, Berichtigungs- und Löschungsbegehren sowie der Widerruf bzw. der Widerspruch bezüglich der weitergehenden Nutzung der Daten eventuell an uns erteilter Einwilligungen können wie folgt formlos erklärt werden:</p>
      <p style="margin:10px 0;">
        per Post:<br/>
        <strong>${street}<br/>${zip} ${cityEsc}</strong>
      </p>
      <p style="margin:10px 0 24px;">per E-Mail: <strong>${email}</strong></p>

      ${buildSignatureBlock(city, opts, 'Unterschrift (Datenschutzinformation Art. 13 DSGVO erhalten)')}
      ${buildFooter(settings)}
    </div>
  `);

  // 6. Widerrufsbelehrung, Muster-Widerrufsformular & Erklärung zum sofortigen Leistungsbeginn (4 Seiten) — NEU aus E-Mail 29.12.2026
  if (includeWiderruf) {
    pages.push(`
      <div class="ex-page ex-break">
        ${buildHeader(settings, 'standard')}
        <div style="text-align:right;font-size:11px;color:#334155;margin-bottom:8px;">${dateStr}</div>
        <h1 style="font-size:15px;margin:0 0 12px;">Widerrufsbelehrung</h1>

        <p style="font-weight:700;">Widerrufsrecht</p>
        <p>Sie haben das Recht, binnen vierzehn Tagen ohne Angabe von Gründen diesen Vertrag zu widerrufen.</p>
        <p>Die Widerrufsfrist beträgt vierzehn Tage ab dem Tag des Vertragsabschlusses.</p>
        <p>Um Ihr Widerrufsrecht auszuüben, müssen Sie uns</p>

        <div style="margin:14px 0;padding:12px 14px;border:1px solid #cbd5e1;border-radius:8px;background:#f8fafc;line-height:1.55;">
          <strong>A-Cura</strong><br/>
          ${owner}<br/>
          ${street}<br/>
          ${zip} ${cityEsc}<br/>
          Mobil: ${mobile}<br/>
          E-Mail: ${email}
        </div>

        <p>mittels einer eindeutigen Erklärung (z. B. ein mit der Post versandter Brief oder E-Mail) über Ihren Entschluss informieren, diesen Vertrag zu widerrufen.</p>
        <p>Zur Wahrung der Widerrufsfrist reicht es aus, dass Sie die Mitteilung über die Ausübung des Widerrufsrechts vor Ablauf der Widerrufsfrist absenden.</p>
        ${buildFooter(settings)}
      </div>
    `);

    pages.push(`
      <div class="ex-page ex-break">
        ${buildHeader(settings, 'standard')}
        <h2 style="font-size:14px;margin:6px 0 10px;">Folgen des Widerrufs</h2>
        <p>Wenn Sie diesen Vertrag widerrufen, haben wir Ihnen alle Zahlungen, die wir von Ihnen erhalten haben, unverzüglich und spätestens binnen vierzehn Tagen ab dem Tag zurückzuzahlen, an dem die Mitteilung über Ihren Widerruf bei uns eingegangen ist.</p>
        <p>Für diese Rückzahlung verwenden wir dasselbe Zahlungsmittel, das Sie bei der ursprünglichen Transaktion eingesetzt haben, es sei denn, mit Ihnen wurde ausdrücklich etwas anderes vereinbart.</p>
        <p>Haben Sie verlangt, dass die Dienstleistungen während der Widerrufsfrist beginnen sollen, so haben Sie uns einen angemessenen Betrag zu zahlen, der dem Anteil der bis zu dem Zeitpunkt, zu dem Sie uns von der Ausübung des Widerrufsrechts hinsichtlich dieses Vertrags unterrichten, bereits erbrachten Dienstleistungen entspricht.</p>
        ${buildFooter(settings)}
      </div>
    `);

    pages.push(`
      <div class="ex-page ex-break">
        ${buildHeader(settings, 'standard')}
        <h2 style="font-size:14.5px;margin:6px 0 10px;">Muster-Widerrufsformular</h2>
        <p style="color:#475569;">(Wenn Sie den Vertrag widerrufen wollen, dann füllen Sie bitte dieses Formular aus und senden Sie es zurück.)</p>

        <div style="margin:14px 0;padding:12px 14px;border:1px solid #cbd5e1;border-radius:8px;background:#f8fafc;line-height:1.55;">
          An:<br/>
          <strong>A-Cura</strong><br/>
          ${owner}<br/>
          ${street}<br/>
          ${zip} ${cityEsc}<br/>
          E-Mail: ${email}
        </div>

        <p style="margin-top:16px;">Hiermit widerrufe(n) ich/wir den von mir/uns abgeschlossenen Vertrag über die Erbringung der folgenden Dienstleistungen:</p>
        <div style="border-bottom:1px solid #334155;height:24px;margin-bottom:14px;"></div>

        <p>Vertragsabschluss am: <span style="display:inline-block;border-bottom:1px solid #334155;min-width:240px;">&nbsp;</span></p>
        <p>Name des Kunden: <span style="display:inline-block;border-bottom:1px solid #334155;min-width:260px;">&nbsp;</span></p>
        <p>Anschrift des Kunden: <span style="display:inline-block;border-bottom:1px solid #334155;min-width:245px;">&nbsp;</span></p>
        <div style="border-bottom:1px solid #334155;height:22px;margin:4px 0 18px;"></div>

        <p>Unterschrift des Kunden:<br/><span style="font-size:10px;color:#475569;">(nur bei Mitteilung auf Papier)</span></p>
        <div style="border-bottom:1px solid #334155;height:30px;max-width:340px;margin-bottom:16px;"></div>

        <p>Datum: <span style="display:inline-block;border-bottom:1px solid #334155;min-width:200px;">&nbsp;</span></p>
        ${buildFooter(settings)}
      </div>
    `);

    pages.push(`
      <div class="ex-page ex-break">
        ${buildHeader(settings, 'standard')}
        <h2 style="font-size:14.5px;margin:6px 0 10px;">Erklärung zum sofortigen Leistungsbeginn</h2>
        <p style="font-weight:700;margin-bottom:10px;">Erklärung zum vorzeitigen Leistungsbeginn</p>
        <p>${checkBox(sp.earlyStartRequested !== false)}Ich verlange ausdrücklich, dass A-Cura bereits vor Ablauf der gesetzlichen Widerrufsfrist mit der vereinbarten Dienstleistung beginnt.</p>
        <p>Mir ist bekannt, dass ich bei vollständiger Vertragserfüllung durch A-Cura mein Widerrufsrecht verlieren kann.</p>

        ${buildSignatureBlock(
          city,
          sp.earlyStartRequested !== false ? opts : { ...opts, signatureDataUrl: undefined },
          'Unterschrift Kunde / vertretungsberechtigte Person'
        )}
        ${buildFooter(settings)}
      </div>
    `);
  }

  return `
    <style>
      .ex-page { font-size: 11px; line-height: 1.44; color: #0f172a; }
      .ex-break { page-break-before: always; break-before: page; }
    </style>
    ${pages.join('\n')}
  `;
}

export function printOnboardingContract(
  client: Client,
  settings: AppSettings | undefined,
  opts: OnboardingContractOptions = {}
): void {
  openPrintableDocument(
    `Aufnahmeunterlagen - ${client.name}`,
    buildOnboardingContractHtml(client, settings, opts)
  );
}
