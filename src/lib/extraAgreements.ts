import { AppSettings, Client } from '../types';
import { escapeHtml, openPrintableDocument } from './imageUtils';

export interface ExtraAgreementSignOptions {
  signedBy?: string;
  representativeRole?: string;
  signatureDataUrl?: string;
  signedAt?: string;
}

export interface UmwandlungSignOptions extends ExtraAgreementSignOptions {
  startDate?: string;
  mode?: 'max' | 'custom';
  customAmountEuro?: string;
}

function buildHeaderAndFooter(settings?: AppSettings) {
  const owner = escapeHtml(settings?.ownerName || 'Mehtap Sarac');
  const street = escapeHtml(settings?.address || 'Lahnstraße 45');
  const zip = escapeHtml(settings?.zip || '35606');
  const city = escapeHtml(settings?.city || 'Solms');
  const mobile = escapeHtml(settings?.mobile || settings?.phone || '0157-54150233');
  const ik = escapeHtml(settings?.ikNumber || '460616286');
  const tax = escapeHtml(settings?.taxNumber || '039 863 63051');
  const email = escapeHtml(settings?.email || 'sarac@a-cura.de');

  const header = `
    <div style="display:flex;justify-content:space-between;align-items:flex-start;border-bottom:2px solid #cbd5e1;padding-bottom:12px;margin-bottom:20px;font-size:11px;color:#334155;">
      <div>
        <div style="font-size:15px;font-weight:800;color:#7e22ce;">A-CURA</div>
        <div style="font-weight:700;color:#0f172a;">${owner}</div>
        <div>${street}</div>
        <div>${zip} ${city}</div>
        <div>URL: www.a-cura.de</div>
      </div>
      <div style="text-align:right;">
        <div>Mobil: ${mobile}</div>
        <div>IK-Nummer: ${ik}</div>
        <div>E-Mail: ${email}</div>
      </div>
    </div>
  `;

  const footer = `
    <div style="margin-top:26px;padding-top:8px;border-top:1px solid #cbd5e1;text-align:center;font-size:10px;color:#475569;">
      ${zip} ${city} • ${street} • Mobil ${mobile}<br/>
      ${email} • Finanzamt Wetzlar Steuernummer ${tax}
    </div>
  `;

  return { header, footer, city };
}

function buildClientBlock(client: Client) {
  const birth = client.birthDate
    ? new Date(client.birthDate + 'T12:00:00').toLocaleDateString('de-DE')
    : '—';
  const addr = escapeHtml([client.address, [client.zip, client.city].filter(Boolean).join(' ')].filter(Boolean).join(', ') || '—');
  return `
    <div style="margin-bottom:16px;font-size:12px;line-height:1.55;">
      <div><strong>Kunde:</strong> ${escapeHtml(client.name)}</div>
      <div><strong>Adresse:</strong> ${addr}</div>
      <div><strong>Geburtsdatum:</strong> ${escapeHtml(birth)}</div>
      <div><strong>Pflegegrad:</strong> ${client.careLevel}</div>
      <div><strong>Pflegekasse:</strong> ${escapeHtml(client.healthInsurance || '—')}</div>
      <div><strong>Vers.-Nummer:</strong> ${escapeHtml(client.insuranceNumber || '—')}</div>
    </div>
  `;
}

function buildSignatureArea(city: string, opts: ExtraAgreementSignOptions) {
  const dateStr = opts.signedAt
    ? new Date(opts.signedAt).toLocaleDateString('de-DE')
    : new Date().toLocaleDateString('de-DE');
  const placeDate = `${city}, ${dateStr}`;
  const sigImg = opts.signatureDataUrl
    ? `<img src="${opts.signatureDataUrl}" alt="Unterschrift" style="max-height:68px;max-width:300px;border:1px solid #cbd5e1;border-radius:6px;background:#fff;padding:4px;" />`
    : `<div style="height:48px;"></div>`;

  return `
    <div style="display:flex;justify-content:space-between;align-items:flex-end;gap:28px;margin-top:28px;">
      <div style="min-width:190px;">
        <div style="padding-bottom:6px;font-size:12px;border-bottom:1px solid #0f172a;">${placeDate}</div>
        <div style="font-size:10px;color:#475569;margin-top:4px;">Ort, Datum</div>
      </div>
      <div style="flex:1;max-width:360px;">
        <div style="padding-bottom:4px;border-bottom:1px solid #0f172a;min-height:48px;">${sigImg}</div>
        <div style="font-size:10px;color:#475569;margin-top:4px;">
          Unterschrift des Versicherten / gesetzl. Vertreter${opts.signedBy ? ` (${escapeHtml(opts.signedBy)}${opts.representativeRole ? `, ${escapeHtml(opts.representativeRole)}` : ''})` : ''}
        </div>
      </div>
    </div>
  `;
}

export function buildVerhinderungspflege39Html(
  client: Client,
  settings: AppSettings | undefined,
  opts: ExtraAgreementSignOptions
): string {
  const { header, footer, city } = buildHeaderAndFooter(settings);
  return `
    <style>
      .ex-page { font-size: 12px; line-height: 1.5; color: #0f172a; }
      .ex-break { page-break-before: always; break-before: page; }
      .ex-table { width: 100%; border-collapse: collapse; margin: 10px 0 14px; }
      .ex-table th, .ex-table td { border-bottom: 1px solid #cbd5e1; padding: 6px 8px; text-align: left; }
      .ex-table th { font-weight: 700; border-bottom: 2px solid #0f172a; }
      .ex-h { font-size: 13px; font-weight: 700; text-decoration: underline; margin: 14px 0 6px; }
    </style>

    <!-- Seite 1 -->
    <div class="ex-page">
      ${header}
      <h1 style="font-size:16px;text-decoration:underline;margin:0 0 14px;">Verhinderungspflegevereinbarung gem. § 39 SGB XI</h1>
      ${buildClientBlock(client)}

      <p>Sehr geehrte/r ${escapeHtml(client.name)},</p>
      <p>Im Rahmen der Verhinderungspflege gemäß § 39 SGB XI übernimmt A-Cura im Einzelfall Betreuungs- und Unterstützungsleistungen für die pflegebedürftige Person, sofern die reguläre Pflegeperson zeitweise verhindert ist.</p>
      <p>Der Kunde bestätigt, dass die Leistungen ausschließlich im Rahmen einer tatsächlichen Verhinderung der regulären Pflegeperson in Anspruch genommen werden.</p>
      <p>Die Prüfung und Bewilligung der Verhinderungspflege erfolgt durch die zuständige Pflegekasse.</p>
      <p>Voraussetzung für Leistungen der Verhinderungspflege ist, dass die pflegebedürftige Person mindestens Pflegegrad 2 hat und eine tatsächliche Verhinderung der regulären Pflegeperson vorliegt.</p>

      <div style="font-weight:700;margin-top:12px;">Die Leistungen dienen insbesondere:</div>
      <ul style="margin:4px 0 10px 18px;padding:0;">
        <li>der Betreuung und Beaufsichtigung</li>
        <li>der Unterstützung im Alltag</li>
        <li>der Aktivierung und soziale Betreuung</li>
        <li>der Entlastung pflegender Angehöriger</li>
      </ul>
      <p>Medizinische Behandlungspflege sowie körperbezogene Pflegemaßnahmen nach SGB XI sind nicht Bestandteil dieser Vereinbarung.</p>

      <div style="font-weight:700;margin-top:12px;">Unsere Leistungen:</div>
      <ul style="margin:4px 0 10px 18px;padding:0;">
        <li>Gespräche und soziale Betreuung</li>
        <li>Begleitung bei Spaziergängen</li>
        <li>Begleitung zu Arzt- oder Behörden Terminen</li>
        <li>Unterstützung bei Einkäufen</li>
        <li>Unterstützung bei alltäglichen Haushaltsaufgaben</li>
        <li>Aktivierung und Beschäftigung</li>
      </ul>
      ${footer}
    </div>

    <!-- Seite 2 -->
    <div class="ex-page ex-break">
      <div class="ex-h">Vergütung</div>
      <table class="ex-table" style="max-width:440px;">
        <tbody>
          <tr><td>Verhinderungspflege nach SGB XI pro Stunde:</td><td style="text-align:right;font-weight:700;">40,00 €</td></tr>
          <tr><td>zzgl. Hausbesuchspauschale pro Haushalt:</td><td style="text-align:right;font-weight:700;">8,50 €</td></tr>
        </tbody>
      </table>
      <p>Zusätzliche Fahrten (z. B. Einkäufe, Arztbesuche) werden mit <strong>0,50 € pro gefahrenen Kilometer</strong> berechnet. Diese Kosten sind privat zu begleichen.</p>

      <div class="ex-h">Erstaufnahme / Organisation der Verhinderungspflege</div>
      <p>Vor erstmaliger Durchführung der Verhinderungspflege erfolgt ein Ersttermin zur Abstimmung der konkreten Verhinderungssituation, zur Feststellung des Unterstützungsbedarfs und zur Besprechung des möglichen Leistungsumfangs.</p>
      <p>Der Ersttermin wird nach dem tatsächlich erforderlichen Zeitaufwand abgerechnet. Rein interne Verwaltungs-, Vorbereitungs- und Dokumentationstätigkeiten, die ohne Anwesenheit des Kunden erfolgen, werden nicht als Leistungszeit gegenüber der Pflegekasse abgerechnet.</p>

      <div class="ex-h">Leistungsanspruch und jährliche Höchstbeträge</div>
      <p>Im Rahmen der Verhinderungspflege stehen Pflegebedürftigen ab dem 01.01.2027 nach der beschlossenen Neuregelung abhängig vom jeweiligen Pflegegrad folgende jährliche Höchstbeträge zur Verfügung:</p>
      <table class="ex-table" style="max-width:420px;">
        <thead>
          <tr><th>Pflegegrad</th><th style="text-align:right;">Jährlicher Höchstbetrag</th></tr>
        </thead>
        <tbody>
          <tr><td>Pflegegrad 1</td><td style="text-align:right;">1.100,00 €</td></tr>
          <tr><td>Pflegegrad 2</td><td style="text-align:right;">1.650,00 €</td></tr>
          <tr><td>Pflegegrad 3</td><td style="text-align:right;">1.650,00 €</td></tr>
          <tr><td>Pflegegrad 4</td><td style="text-align:right;">2.375,00 €</td></tr>
          <tr><td>Pflegegrad 5</td><td style="text-align:right;">3.000,00 €</td></tr>
        </tbody>
      </table>
      <p>Die Kostenübernahme richtet sich nach den jeweils geltenden gesetzlichen Bestimmungen und dem individuell noch verfügbaren Leistungsbudget bei der zuständigen Pflegekasse.</p>
      <p>Bei gesetzlichen Änderungen gelten die jeweils aktuellen Leistungsbeträge.</p>
      <p>Der Kunde verpflichtet sich, A-Cura über bereits anderweitig in Anspruch genommene sowie über Änderungen des verfügbaren Leistungsbudgets zu informieren.</p>
      <p>Eine Garantie für Kostenübernahme durch die zuständige Pflegekasse wird seitens A-Cura nicht übernommen.</p>

      <div class="ex-h">Abrechnung</div>
      <p>Die Abrechnung erfolgt monatlich nach Ablauf des Leistungsmonats auf Grundlage der tatsächlich erbrachten Leistungen im Rahmen der Verhinderungspflege.</p>
      <p>Die erbrachten Leistungen sowie Einsatzzeiten werden in einem Leistungsnachweis dokumentiert und vom Kunden bzw. der vertretungsberechtigten Person durch Unterschrift bestätigt.</p>
      <p>Voraussetzung für eine direkte Abrechnung mit der Pflegekasse ist die vorherige Beantragung und Bewilligung der Verhinderungspflege durch den Kunden bei der zuständigen Pflegekasse. Hierbei ist A-Cura als Leistungserbringer anzugeben.</p>
      <p>Sofern eine entsprechende Genehmigung sowie eine Abtretungserklärung vorliegen, kann die Abrechnung der Leistungen direkt zwischen A-Cura und der zuständigen Pflegekasse erfolgen.</p>
      ${footer}
    </div>

    <!-- Seite 3 -->
    <div class="ex-page ex-break">
      <p>Der Kunde tritt hiermit den Anspruch auf Kostenerstattung im Rahmen der bewilligten Verhinderungspflege gegenüber der zuständigen Pflegekasse in Höhe der durch A-Cura erbrachten Leistungen an das Unternehmen A-Cura ab.</p>
      <p>Die Pflegekasse wird damit ermächtigt, die entsprechenden Leistungen direkt an A-Cura auszuzahlen.</p>
      <p>Liegt keine Bewilligung oder Kostenübernahme durch die Pflegekasse vor, werden die erbrachten Leistungen dem Kunden privat in Rechnung gestellt. Nicht erstattungsfähige Leistungen werden privat in Rechnung gestellt.</p>

      <div class="ex-h">Datenschutz und Allgemeine Geschäftsbedingungen</div>
      <p>Die Allgemeinen Geschäftsbedingungen (AGB), Datenschutzerklärung sowie die Widerrufsbelehrung wurden dem Kunden separat zur Verfügung gestellt und sind Bestandteil dieser Vereinbarung. Eine erneute gesonderte Aushändigung ist nicht erforderlich.</p>

      <div class="ex-h">Änderungen / Terminabsagen</div>
      <p>Änderungen dieser Vereinbarung sind schriftlich zu bestätigen.</p>
      <p>Vereinbarte Termine sind möglichst frühzeitig abzusagen. Bei einer Absage weniger als 24 Stunden vor dem vereinbarten Termin kann ein pauschaler Ausfallersatz in Höhe von 50,00 € berechnet werden, sofern der Termin nicht anderweitig vergeben werden kann. Dem Kunden bleibt ausdrücklich der Nachweis vorbehalten, dass kein oder ein wesentlich geringerer Schaden entstanden ist. Dem Dienstleister bleibt der Nachweis eines höheren Schadens vorbehalten.</p>

      <div class="ex-h">Kündigung</div>
      <p>Diese Vereinbarung ist <strong>beidseitig schriftlich mit einer Frist von 14 Tagen kündbar</strong>. Das Recht zur außerordentlichen Kündigung bleibt unberührt.</p>

      ${buildSignatureArea(city, opts)}
      ${footer}
    </div>
  `;
}

export function printVerhinderungspflege39(
  client: Client,
  settings: AppSettings | undefined,
  opts: ExtraAgreementSignOptions
): void {
  openPrintableDocument(
    `Verhinderungspflegevereinbarung § 39 - ${client.name}`,
    buildVerhinderungspflege39Html(client, settings, opts)
  );
}

export function buildUmwandlungsanspruch45aHtml(
  client: Client,
  settings: AppSettings | undefined,
  opts: UmwandlungSignOptions
): string {
  const { header, footer, city } = buildHeaderAndFooter(settings);
  const startDateText = opts.startDate?.trim() ? escapeHtml(opts.startDate.trim()) : '______________';
  const isMax = (opts.mode || 'max') === 'max';
  const customAmt = opts.customAmountEuro?.trim() ? escapeHtml(opts.customAmountEuro.trim()) : '__________';

  return `
    <style>
      .ex-page { font-size: 12px; line-height: 1.5; color: #0f172a; }
      .ex-break { page-break-before: always; break-before: page; }
      .ex-table { width: 100%; border-collapse: collapse; margin: 10px 0 14px; }
      .ex-table th, .ex-table td { border-bottom: 1px solid #cbd5e1; padding: 6px 8px; text-align: left; }
      .ex-table th { font-weight: 700; border-bottom: 2px solid #0f172a; }
      .ex-h { font-size: 13px; font-weight: 700; margin: 14px 0 6px; }
    </style>

    <!-- Seite 1 -->
    <div class="ex-page">
      ${header}
      <h1 style="font-size:16px;text-decoration:underline;margin:0 0 14px;">Zusatzvereinbarung zum Umwandlungsanspruch gemäß § 45a SGB XI (bis zu 40%)</h1>
      ${buildClientBlock(client)}

      <div class="ex-h">1. Gegenstand der Vereinbarung</div>
      <p>Der Kunde erklärt sich damit einverstanden, Leistungen von A-CURA im Rahmen des gesetzlichen Umwandlungsanspruchs gemäß § 45a SGB XI in Anspruch zu nehmen.</p>
      <p>Pflegebedürftige der Pflegegrade 2 bis 5 können bis zu 40 % ihrer monatlichen Pflegesachleistungen für anerkannte Angebote zur Unterstützung im Alltag verwenden, sofern das entsprechende Sachleistungsbudget noch verfügbar ist.</p>

      <div class="ex-h">2. Monatliche Höchstbeträge</div>
      <table class="ex-table" style="max-width:480px;">
        <thead>
          <tr>
            <th>Pflegegrad</th>
            <th style="text-align:right;">Pflegesachleistung</th>
            <th style="text-align:right;">Umwandlungsanspruch bis zu 40 %</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>2</td><td style="text-align:right;">796,00 €</td><td style="text-align:right;"><strong>318,40 €</strong></td></tr>
          <tr><td>3</td><td style="text-align:right;">1.497,00 €</td><td style="text-align:right;"><strong>598,80 €</strong></td></tr>
          <tr><td>4</td><td style="text-align:right;">1.859,00 €</td><td style="text-align:right;"><strong>743,60 €</strong></td></tr>
          <tr><td>5</td><td style="text-align:right;">2.299,00 €</td><td style="text-align:right;"><strong>919,60 €</strong></td></tr>
        </tbody>
      </table>
      <p>Bei gesetzlichen Änderungen gelten die jeweils aktuellen Leistungsbeträge.</p>

      <div class="ex-h">3. Gewünschter Leistungsumfang</div>
      <p>Der Kunde wünscht ab dem: <strong>${startDateText}</strong></p>
      <p><span style="font-size:14px;margin-right:6px;">${isMax ? '☑' : '☐'}</span>Nutzung des verfügbaren Umwandlungsanspruchs bis zur gesetzlichen Höchstgrenze entsprechend dem tatsächlichen Leistungsbedarf.</p>
      <p><span style="font-size:14px;margin-right:6px;">${!isMax ? '☑' : '☐'}</span>Nutzung eines individuellen monatlichen Höchstbetrags von <strong>${customAmt} €</strong>.</p>
      ${footer}
    </div>

    <!-- Seite 2 -->
    <div class="ex-page ex-break">
      <div class="ex-h">4. Auswirkungen auf das Pflegegeld</div>
      <p>Der Kunde wurde darüber informiert, dass die Inanspruchnahme des Umwandlungsanspruchs auf die Pflegesachleistungen angerechnet wird und eine anteilige Kürzung des Pflegegeldes zur Folge haben kann.</p>
      <p>Bei vollständiger Ausschöpfung des 40-prozentigen Umwandlungsanspruchs verbleiben grundsätzlich 60 % des Pflegegeldes, sofern keine weiteren Pflegesachleistungen in Anspruch genommen werden.</p>
      <p>Die endgültige Berechnung erfolgt durch die zuständige Pflegekasse.</p>

      <div class="ex-h">5. Vergütung und Abrechnung</div>
      <p>Vor der erstmaligen Nutzung des Umwandlungsanspruchs wird der Kunde gebeten, die Kostenübernahme und die Abrechnungsmodalitäten mit seiner zuständigen Pflegekasse abzuklären.</p>

      <div class="ex-h">6. Mitteilungspflicht</div>
      <p>Der Kunde verpflichtet sich, A-CURA über anderweitig in Anspruch genommene Pflegesachleistungen, Änderungen des Pflegegrades sowie Änderungen des verfügbaren Leistungsbudgets zu informieren.</p>

      <div class="ex-h">7. Beendigung der Zusatzvereinbarung</div>
      <p>Der Kunde kann die weitere Inanspruchnahme des Umwandlungsanspruchs über A-CURA jederzeit mit Wirkung für die Zukunft beenden. Die bestehende Betreuungsvereinbarung bleibt hiervon unberührt.</p>

      <div class="ex-h">8. Einverständniserklärung</div>
      <p>Mit meiner Unterschrift bestätige ich, dass ich über den Umwandlungsanspruch sowie dessen mögliche Auswirkungen auf mein Pflegegeld informiert wurde und mit der Inanspruchnahme im oben ausgewählten Umfang einverstanden bin.</p>

      ${buildSignatureArea(city, opts)}
      ${footer}
    </div>
  `;
}

export function printUmwandlungsanspruch45a(
  client: Client,
  settings: AppSettings | undefined,
  opts: UmwandlungSignOptions
): void {
  openPrintableDocument(
    `Zusatzvereinbarung Umwandlungsanspruch § 45a - ${client.name}`,
    buildUmwandlungsanspruch45aHtml(client, settings, opts)
  );
}
