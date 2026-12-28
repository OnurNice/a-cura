import { AppSettings, Client, ClientDocuments } from '../types';
import { escapeHtml, openPrintableDocument } from './imageUtils';

export interface OnboardingContractOptions {
  docs?: (keyof ClientDocuments)[];
  hourlyRate?: number; // 37.50 (Standard ab 01.01.2027) or 25.00
  signedBy?: string;
  signatureDataUrl?: string;
  signedAt?: string;
}

function formatEuro(val: number): string {
  return val.toLocaleString('de-DE', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }) + ' €';
}

function buildHeader(settings?: AppSettings, variant: 'standard' | 'agb' = 'standard') {
  const owner = escapeHtml(settings?.ownerName || 'Mehtap Sarac');
  const street = escapeHtml(settings?.address || 'Lahnstraße 45');
  const zip = escapeHtml(settings?.zip || '35606');
  const city = escapeHtml(settings?.city || 'Solms');
  const mobile = escapeHtml(settings?.mobile || settings?.phone || '0157-54150233');
  const ik = escapeHtml(settings?.ikNumber || '460616286');
  const email = escapeHtml(settings?.email || 'sarac@a-cura.de');

  if (variant === 'agb') {
    return `
      <div style="display:flex;justify-content:space-between;align-items:flex-start;border-bottom:2px solid #cbd5e1;padding-bottom:10px;margin-bottom:16px;font-size:11px;color:#334155;">
        <div>
          <div style="font-size:18px;font-weight:900;color:#be185d;letter-spacing:0.04em;">A-CURA</div>
          <div style="font-size:10px;color:#64748b;">Ambulanter Betreuungsdienst</div>
        </div>
        <div style="text-align:right;line-height:1.45;">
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
    <div style="display:flex;justify-content:space-between;align-items:flex-start;border-bottom:2px solid #cbd5e1;padding-bottom:10px;margin-bottom:16px;font-size:11px;color:#334155;">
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
      <div style="text-align:right;line-height:1.45;">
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
    <div style="margin-top:22px;padding-top:8px;border-top:1px solid #cbd5e1;text-align:center;font-size:10px;color:#475569;line-height:1.4;">
      ${street}, ${zip} ${city} • Mobil ${mobile}<br/>
      ${email} • Finanzamt Wetzlar Steuernummer ${tax}
    </div>
  `;
}

function buildSignatureBlock(
  city: string,
  opts: OnboardingContractOptions,
  label = 'Unterschrift des Versicherten / gesetzl. Vertreter'
) {
  const dateStr = opts.signedAt
    ? new Date(opts.signedAt).toLocaleDateString('de-DE')
    : new Date().toLocaleDateString('de-DE');
  const placeDate = `${escapeHtml(city)}, ${dateStr}`;
  const sigImg = opts.signatureDataUrl
    ? `<img src="${opts.signatureDataUrl}" alt="Unterschrift" style="max-height:60px;max-width:280px;background:#fff;padding:2px;display:block;" />`
    : `<div style="height:44px;"></div>`;

  return `
    <div style="display:flex;justify-content:space-between;align-items:flex-end;gap:28px;margin-top:26px;">
      <div style="min-width:190px;">
        <div style="padding-bottom:6px;font-size:12px;border-bottom:1px solid #0f172a;min-height:24px;">${placeDate}</div>
        <div style="font-size:10px;color:#475569;margin-top:4px;">Ort, Datum</div>
      </div>
      <div style="flex:1;max-width:340px;">
        <div style="padding-bottom:3px;border-bottom:1px solid #0f172a;min-height:46px;display:flex;align-items:flex-end;">${sigImg}</div>
        <div style="font-size:10px;color:#475569;margin-top:4px;">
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
  const addr = [client.address, [client.zip, client.city].filter(Boolean).join(' ')]
    .filter(Boolean)
    .join(', ') || '—';

  return `
    <div style="margin:12px 0 14px;font-size:11.5px;line-height:1.5;border:1px solid #cbd5e1;border-radius:8px;padding:10px 12px;background:#f8fafc;">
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
  const docs = opts.docs && opts.docs.length > 0
    ? opts.docs
    : ['betreuungsvereinbarung', 'abtretungserklaerung', 'agb'];

  const includeBetreuung =
    docs.includes('betreuungsvereinbarung') ||
    docs.includes('leistungsvereinbarung') ||
    docs.includes('kundenfragebogen');
  const includeAbtretung = docs.includes('abtretungserklaerung');
  const includeAgb = docs.includes('agb');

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

  const pages: string[] = [];

  if (includeBetreuung) {
    // Seite 1: Betreuungs- und Entlastungsvereinbarung gem. § 45b SGB XI
    pages.push(`
      <div class="ex-page">
        ${buildHeader(settings, 'standard')}
        <h1 style="font-size:15px;text-decoration:underline;margin:0 0 10px;">Betreuungs- und Entlastungsvereinbarung gem. §45b SGB XI</h1>
        ${buildClientSummaryBlock(client)}

        <div style="font-size:12px;font-weight:700;text-decoration:underline;margin:10px 0 4px;">Gegenstand der Vereinbarung</div>
        <p>A-Cura erbringt für die oben genannte Person Betreuungs- und Entlastungsleistungen gem. §45b SGB XI im häuslichen Umfeld.</p>
        <p>Die Leistungen dienen insbesondere der Unterstützung im Alltag, der sozialen Betreuung sowie der Entlastung pflegender Angehöriger.</p>
        <p>Medizinische Behandlungspflege sowie körperbezogene Pflegemaßnahmen sind nicht Bestandteil dieser Vereinbarung.</p>

        <div style="font-size:12px;font-weight:700;text-decoration:underline;margin:10px 0 4px;">Leistungsübersicht</div>
        <ul style="margin:4px 0 8px 18px;padding:0;">
          <li>Betreuung und soziale Begleitung</li>
          <li>Unterstützung im Alltag</li>
          <li>Begleitung bei Einkäufen oder Terminen</li>
          <li>Gespräche und Aktivierung</li>
          <li>Hauswirtschaftliche Tätigkeiten</li>
        </ul>

        <p style="margin:8px 0 4px;">Hierfür stellen wir in Rechnung:</p>
        <table style="width:100%;max-width:430px;border-collapse:collapse;margin:6px 0 10px;font-size:12px;">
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

        <div style="font-size:12px;font-weight:700;text-decoration:underline;margin:10px 0 4px;">Erstaufnahme / Leistungsbeginn</div>
        <p>Vor Beginn der laufenden Betreuungs- und Entlastungsleistungen erfolgt ein Ersttermin zur Feststellung des individuellen Unterstützungsbedarfs, zur Besprechung des Leistungsumfangs und zur Erstellung der Leistungsvereinbarung.</p>
        <p>Der Ersttermin wird nach dem tatsächlich erforderlichen Zeitaufwand abgerechnet. Rein interne Verwaltungs-, Vorbereitungs- und Dokumentations-Tätigkeiten, die ohne Anwesenheit des Kunden erfolgen, werden nicht als Leistungszeit gegenüber der Pflegekasse abgerechnet. Soweit Kosten des Ersttermins nicht von der Pflegekasse übernommen werden, erfolgt eine private Abrechnung nur nach gesonderter Vereinbarung.</p>
        ${buildFooter(settings)}
      </div>
    `);

    // Seite 2: Betreuungs- und Entlastungsvereinbarung (Teil 2 + Unterschrift)
    pages.push(`
      <div class="ex-page ex-break">
        ${buildHeader(settings, 'standard')}
        <div style="font-size:12px;font-weight:700;text-decoration:underline;margin:6px 0 4px;">Abrechnung</div>
        <p>Die Abrechnung erfolgt monatlich auf Grundlage der tatsächlich erbrachten Leistungen. Die erbrachten Leistungen sowie Einsatzzeiten werden in einem Leistungsnachweis dokumentiert und vom Kunden bzw. dessen gesetzlichen Vertreter durch Unterschrift bestätigt.</p>
        <p>Sofern eine Kostenübernahme durch die zuständige Pflegekasse erfolgt und eine entsprechende Abtretungserklärung vorliegt, kann die Abrechnung direkt mit der Pflegekasse erfolgen.</p>
        <p>Nicht erstattungsfähige Leistungen werden dem Kunden privat in Rechnung gestellt.</p>

        <div style="font-size:12px;font-weight:700;text-decoration:underline;margin:12px 0 4px;">Datenschutz und Vertragsunterlagen</div>
        <p>Die Allgemeinen Geschäftsbedingungen sowie die Datenschutzerklärung wurden dem Kunden separat zur Verfügung gestellt und sind Bestandteil dieser Vereinbarung.</p>
        <p>Die Widerrufsbelehrung sowie das Widerrufsformular wurden dem Kunden ebenfalls separat zur Verfügung gestellt.</p>
        <p>Änderungen und Ergänzungen dieser Vereinbarung bedürfen der Schriftform.</p>

        <div style="font-size:12px;font-weight:700;text-decoration:underline;margin:12px 0 4px;">Terminabsagen</div>
        <p>Vereinbarte Termine sind möglichst frühzeitig abzusagen. Bei einer Absage weniger als 24 Stunden vor dem vereinbarten Termin kann ein pauschaler Ausfallersatz in Höhe von 50,00 € berechnet werden, sofern der Termin nicht anderweitig vergeben werden kann. Dem Kunden bleibt ausdrücklich der Nachweis vorbehalten, dass kein oder ein wesentlich geringerer Schaden entstanden ist. Dem Dienstleister bleibt der Nachweis eines höheren Schadens vorbehalten.</p>

        <div style="font-size:12px;font-weight:700;text-decoration:underline;margin:12px 0 4px;">Kündigung</div>
        <p><strong>Diese Vereinbarung kann von beiden Seiten schriftlich mit einer Frist von 14 Tagen gekündigt werden.</strong><br/>Das Recht zur außerordentlichen Kündigung bleibt unberührt.</p>

        <p style="margin-top:20px;">Mit freundlichem Gruß</p>
        <p style="font-weight:700;margin-top:4px;">A-Cura – ${owner}</p>

        ${buildSignatureBlock(city, opts)}
        ${buildFooter(settings)}
      </div>
    `);
  }

  if (includeAbtretung) {
    // Seite 3: Abtretungserklärung (§ 45b SGB XI)
    pages.push(`
      <div class="ex-page ex-break">
        <div style="border-bottom:1px solid #0f172a;padding-bottom:8px;margin-bottom:20px;text-align:right;">
          <div style="font-size:18px;font-weight:800;color:#0f172a;">${escapeHtml(client.name)}</div>
          <div style="font-size:11px;color:#475569;">${escapeHtml(clientAddr || '—')}</div>
        </div>

        <div style="text-align:right;font-size:12px;margin-bottom:26px;">${dateStr}</div>

        <div style="font-size:12px;margin-bottom:26px;line-height:1.5;">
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

        <p style="font-size:12px;margin-bottom:34px;">
          Die Abtretungserklärung gilt fort, bis ich diese schriftlich widerrufe.
        </p>

        ${buildSignatureBlock(city, opts)}
      </div>
    `);
  }

  if (includeAgb) {
    // Seite 4: AGB Seite 1
    pages.push(`
      <div class="ex-page ex-break">
        ${buildHeader(settings, 'agb')}
        <div style="text-align:center;margin-bottom:12px;">
          <div style="font-size:14px;font-weight:800;letter-spacing:0.02em;">ALLGEMEINE GESCHÄFTSBEDINGUNGEN</div>
          <div style="font-size:11.5px;color:#334155;">für Dienstleistungen der Firma A-Cura, gültig ab 04/2023</div>
        </div>

        <div style="font-size:10.5px;line-height:1.42;color:#0f172a;">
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

    // Seite 5: AGB Seite 2 + Unterschrift
    pages.push(`
      <div class="ex-page ex-break">
        ${buildHeader(settings, 'agb')}
        <div style="font-size:10.5px;line-height:1.45;color:#0f172a;">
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

  // Seite 6: Datenschutzinformation für Kundinnen und Kunden (Art. 13 DSGVO)
  pages.push(`
    <div class="ex-page ex-break">
      ${buildHeader(settings, 'standard')}
      <h1 style="font-size:15px;text-decoration:underline;margin:0 0 10px;">Datenschutzinformation für Kundinnen und Kunden (Art. 13 DSGVO)</h1>
      <div style="font-size:11px;line-height:1.48;color:#0f172a;">
        <p>Mit den nachfolgenden Hinweisen informieren wir Sie über die Verarbeitung Ihrer personenbezogenen Daten durch uns sowie über Ihre Rechte nach der Datenschutz-Grundverordnung (DSGVO).</p>

        <p><strong>1. Verantwortliche Stelle</strong><br/>
        A-CURA Ambulanter Betreuungsdienst – ${owner}<br/>
        ${street}, ${zip} ${cityEsc}<br/>
        Telefon / Mobil: ${mobile} · E-Mail: ${email}</p>

        <p><strong>2. Zwecke und Rechtsgrundlagen der Datenverarbeitung</strong><br/>
        Wir verarbeiten Ihre Stammdaten, Kontaktdaten, Pflegegrad-, Kassen- und Versichertenangaben sowie Einsatz- und Leistungsnachweise ausschließlich zur:<br/>
        • Planung, Durchführung und Dokumentation der vereinbarten Betreuungs- und Entlastungsleistungen (§ 45b SGB XI) (Art. 6 Abs. 1 lit. b, Art. 9 Abs. 2 lit. h DSGVO),<br/>
        • Abrechnung mit Ihrer zuständigen Pflegekasse bzw. Ihnen privat sowie zur Erfüllung gesetzlicher Aufbewahrungs- und Nachweispflichten (Art. 6 Abs. 1 lit. c DSGVO).</p>

        <p><strong>3. Empfänger Ihrer Daten</strong><br/>
        Eine Weitergabe erfolgt nur, soweit dies für die Vertragsdurchführung, Abrechnung oder aufgrund gesetzlicher Vorschriften erforderlich ist – insbesondere an Ihre zuständige Pflegekasse, unsere eingesetzten Betreuungskräfte (zur Einsatzplanung), unsere Steuerberatung sowie erforderlichenfalls Abrechnungs- und IT-Dienstleister (im Rahmen der Auftragsverarbeitung). Eine Übermittlung an unbeteiligte Dritte oder zu Werbezwecken findet nicht statt.</p>

        <p><strong>4. Speicherdauer</strong><br/>
        Wir speichern Ihre personenbezogenen Daten nur so lange, wie dies für die Vertragsabwicklung und gesetzliche Aufbewahrungsfristen (in der Regel bis zu 10 Jahre für abrechnungs- und steuerrelevante Unterlagen) erforderlich ist.</p>

        <p><strong>5. Ihre Rechte</strong><br/>
        Sie haben jederzeit das Recht auf Auskunft (Art. 15 DSGVO), Berichtigung (Art. 16 DSGVO), Löschung (Art. 17 DSGVO), Einschränkung der Verarbeitung (Art. 18 DSGVO), Datenübertragbarkeit (Art. 20 DSGVO) sowie Widerspruch gegen die Verarbeitung (Art. 21 DSGVO). Zudem steht Ihnen ein Beschwerderecht bei der zuständigen Aufsichtsbehörde zu:<br/>
        <em>Der Hessische Beauftragte für Datenschutz und Informationsfreiheit (HBDI), Postfach 3163, 65021 Wiesbaden.</em></p>

        <p><strong>6. Empfangsbestätigung</strong><br/>
        Ich bestätige hiermit, dass ich diese Datenschutzinformation zur Kenntnis genommen und erhalten habe.</p>
      </div>

      ${buildSignatureBlock(city, opts, 'Unterschrift (Datenschutzinformation erhalten)')}
      ${buildFooter(settings)}
    </div>
  `);

  return `
    <style>
      .ex-page { font-size: 11.5px; line-height: 1.46; color: #0f172a; }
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
