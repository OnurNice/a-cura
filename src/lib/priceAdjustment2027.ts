import { AppSettings, Client } from '../types';
import { escapeHtml, openPrintableDocument } from './imageUtils';

export interface PriceAdjustmentPrintOptions {
  offerDate: string;
  contractDate?: string;
  signedBy?: string;
  representativeRole?: string;
  earlyStartRequested?: boolean;
  signatureDataUrl?: string;
  signedAt?: string;
}

export function buildPriceAdjustment2027Html(
  client: Client,
  settings: AppSettings | undefined,
  opts: PriceAdjustmentPrintOptions
): string {
  const owner = escapeHtml(settings?.ownerName || 'Mehtap Sarac');
  const street = escapeHtml(settings?.address || 'Lahnstraße 45');
  const zip = escapeHtml(settings?.zip || '35606');
  const city = escapeHtml(settings?.city || 'Solms');
  const phone = escapeHtml(settings?.mobile || settings?.phone || '01575 4150233');
  const email = escapeHtml(settings?.email || 'sarac@a-cura.de');

  const clientName = escapeHtml(client.name);
  const clientAddr = escapeHtml(client.address || '');
  const clientZipCity = escapeHtml(`${client.zip || ''} ${client.city || ''}`.trim());
  const offerDate = escapeHtml(opts.offerDate || new Date().toLocaleDateString('de-DE'));
  const contractDate = escapeHtml(opts.contractDate?.trim() || '__________________');
  const signedBy = escapeHtml(opts.signedBy?.trim() || client.name);
  const repRole = escapeHtml(opts.representativeRole?.trim() || '');
  const earlyChecked = Boolean(opts.earlyStartRequested);
  const signedDatePlace = opts.signedAt
    ? `${city}, ${new Date(opts.signedAt).toLocaleDateString('de-DE')}`
    : `${city}, ${offerDate}`;

  const signatureBlock = opts.signatureDataUrl
    ? `<div style="margin:12px 0 4px;">
         <img src="${opts.signatureDataUrl}" alt="Unterschrift" style="max-height:76px;max-width:320px;border:1px solid #cbd5e1;border-radius:6px;background:#fff;padding:4px;" />
       </div>`
    : `<div style="height:56px;border-bottom:1px solid #0f172a;margin:16px 0 4px;max-width:380px;"></div>`;

  return `
    <style>
      .pa-page { font-size: 12px; line-height: 1.5; color: #0f172a; }
      .pa-break { page-break-before: always; break-before: page; }
      .pa-table { width: 100%; border-collapse: collapse; margin: 14px 0; }
      .pa-table th, .pa-table td { border: 1px solid #cbd5e1; padding: 8px 10px; text-align: left; }
      .pa-table th { background: #f1f5f9; font-weight: 700; }
      .pa-box { border: 1px solid #cbd5e1; border-radius: 8px; padding: 12px 14px; background: #f8fafc; margin: 12px 0; }
      .pa-line { border-bottom: 1px solid #334155; display: inline-block; min-width: 240px; }
    </style>

    <!-- Seite 1: Angebot zur Preisanpassung -->
    <div class="pa-page">
      <div style="margin-bottom:24px;">
        <div style="font-size:15px;font-weight:800;color:#1d4ed8;">A-Cura – ${owner}</div>
        <div style="font-size:11px;color:#475569;">${street}, ${zip} ${city}</div>
        <div style="font-size:11px;color:#475569;">Telefon: ${phone} · E-Mail: ${email}</div>
      </div>

      <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:24px;">
        <div>
          <div style="font-weight:700;">${clientName}</div>
          ${clientAddr ? `<div>${clientAddr}</div>` : ''}
          ${clientZipCity ? `<div>${clientZipCity}</div>` : ''}
        </div>
        <div style="text-align:right;font-size:11px;color:#334155;">${offerDate}</div>
      </div>

      <h1 style="font-size:18px;margin:0 0 4px;">Angebot zur Preisanpassung</h1>
      <div style="font-size:12px;color:#475569;margin-bottom:16px;">Zu Ihrer Betreuungsvereinbarung vom ${contractDate}</div>

      <p>Sehr geehrte Kundin, sehr geehrter Kunde,</p>
      <p>wir möchten die Preise für die nachstehend aufgeführten Leistungen anpassen. Hierzu bieten wir Ihnen folgende Änderung Ihrer bestehenden Betreuungsvereinbarung an:</p>

      <table class="pa-table">
        <thead>
          <tr>
            <th>Leistung</th>
            <th>Abrechnungseinheit</th>
            <th>Bisheriger Endpreis</th>
            <th>Neuer Endpreis</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Betreuungs- und Entlastungsleistungen</td>
            <td>Pro Stunde</td>
            <td>25,00 EUR</td>
            <td><strong>37,50 EUR</strong></td>
          </tr>
          <tr>
            <td>Hausbesuchspauschale</td>
            <td>Je Einsatz</td>
            <td>8,50 EUR</td>
            <td><strong>8,50 EUR</strong></td>
          </tr>
        </tbody>
      </table>

      <p>Alle Beträge sind Endpreise einschließlich einer gegebenenfalls anfallenden Umsatzsteuer. Nicht aufgeführte Preise und die übrigen Vertragsbedingungen bleiben unverändert.</p>
      <p>Die neuen Preise sollen ab dem <strong>01.01.2027</strong> gelten. Sie setzen Ihre ausdrückliche Zustimmung voraus und gelten grundsätzlich erst nach Ablauf der Widerrufsfrist. Auf Seite 2 können Sie einen früheren Beginn wünschen.</p>
      <p>Bitte senden Sie uns die Zustimmungserklärung zurück oder stimmen Sie per E-Mail zu.</p>
      <p>Die Widerrufsbelehrung und das Widerrufsformular finden Sie auf den Seiten 3 und 4. Ein Widerruf der Preisänderung beendet Ihren bisherigen Betreuungsvertrag nicht.</p>

      <p style="margin-top:20px;">Vielen Dank für Ihr Vertrauen.</p>
      <p style="margin-top:16px;">Mit freundlichen Grüßen<br/><strong>${owner}</strong></p>
    </div>

    <!-- Seite 2: Zustimmung zur Preisänderung -->
    <div class="pa-page pa-break">
      <h1 style="font-size:18px;margin:0 0 8px;">Zustimmung zur Preisänderung</h1>
      <div class="pa-box">
        <div><strong>Kundin / Kunde:</strong> ${clientName}</div>
        <div><strong>Betreuungsvereinbarung vom:</strong> ${contractDate}</div>
        <div><strong>Preisänderungsangebot vom:</strong> ${offerDate}</div>
      </div>

      <h3 style="margin:16px 0 6px;">1. Zustimmung</h3>
      <p>Ich stimme den neuen Preisen zu, die im oben bezeichneten Angebot von A-Cura – ${owner} auf Seite 1 aufgeführt sind.</p>
      <p>Die Preisänderungsvereinbarung kommt mit Eingang meiner Zustimmung bei A-Cura zustande. Die neuen Preise gelten ab dem 01.01.2027, jedoch frühestens nach Ablauf der Widerrufsfrist. Bis dahin gelten die bisherigen Preise. Die übrigen Vertragsbedingungen bleiben unverändert.</p>

      <h3 style="margin:16px 0 6px;">2. Freiwilliger früherer Beginn</h3>
      <p style="color:#475569;">Bitte nur ankreuzen, wenn die neuen Preise bereits vor Ablauf der Widerrufsfrist gelten sollen:</p>
      <div class="pa-box" style="background:#fff;">
        <span style="font-size:14px;margin-right:6px;">${earlyChecked ? '☑' : '☐'}</span>
        Ich verlange ausdrücklich, dass A-Cura bereits vor Ablauf der Widerrufsfrist Leistungen zu den neuen Preisen erbringt. Die neuen Preise sollen ab dem 01.01.2027 gelten, frühestens jedoch ab Eingang meiner Zustimmung bei A-Cura. Mein Widerrufsrecht bleibt bestehen.
      </div>
      <p style="font-size:11px;color:#334155;">Bei einem Widerruf gelten auch für diese Leistungen die bisherigen Preise; bereits gezahlte Mehrbeträge werden erstattet.</p>

      <div style="margin-top:20px;">
        ${signatureBlock}
        <div style="font-size:10px;color:#475569;">Unterschrift der Kundin / des Kunden oder der vertretungsberechtigten Person</div>
        <div style="margin-top:10px;"><strong>Name:</strong> ${signedBy}</div>
        <div style="margin-top:4px;"><strong>Bei Vertretung – Vertretungsbefugnis:</strong> ${repRole || '______________________________'}</div>
        <div style="margin-top:4px;"><strong>Ort, Datum:</strong> ${escapeHtml(signedDatePlace)}</div>
      </div>

      <h3 style="margin:22px 0 6px;">Alternativ: Zustimmung per E-Mail</h3>
      <div class="pa-box" style="font-size:11px;">
        <p style="margin:0 0 6px;">Für dieses Angebot genügt auch eine E-Mail an <strong>${email}</strong>. Bitte nennen Sie Ihren vollständigen Namen und schreiben Sie:</p>
        <p style="margin:0 0 6px;font-style:italic;">„Ich stimme Ihrem Preisänderungsangebot vom ${offerDate} zu meiner Betreuungsvereinbarung vom ${contractDate} zu.“</p>
        <p style="margin:0 0 4px;">Wenn Sie den früheren Beginn wünschen, ergänzen Sie ausdrücklich:</p>
        <p style="margin:0;font-style:italic;">„Ich verlange den in Abschnitt 2 beschriebenen früheren Beginn der Preisänderung. Mein Widerrufsrecht bleibt bestehen.“</p>
      </div>
    </div>

    <!-- Seite 3: Widerrufsbelehrung -->
    <div class="pa-page pa-break">
      <h1 style="font-size:18px;margin:0 0 8px;">Widerrufsbelehrung</h1>
      <p><strong>Diese Belehrung betrifft nur die Preisänderungsvereinbarung. Bei ihrem Widerruf bleibt Ihr bisheriger Betreuungsvertrag bestehen.</strong></p>

      <h3 style="margin:16px 0 6px;">Widerrufsrecht</h3>
      <p>Sie haben das Recht, binnen vierzehn Tagen ohne Angabe von Gründen diese Preisänderungsvereinbarung zu widerrufen.</p>
      <p>Die Widerrufsfrist beträgt vierzehn Tage ab Abschluss der Preisänderungsvereinbarung, also ab Eingang Ihrer Zustimmung bei uns. Sie beginnt nicht vor Erhalt dieser Belehrung und des Muster-Widerrufsformulars.</p>
      <p>Um Ihr Widerrufsrecht auszuüben, müssen Sie uns</p>
      <div class="pa-box">
        <strong>A-Cura – ${owner}</strong>, ${street}, ${zip} ${city}<br/>
        Telefon: ${phone} · E-Mail: ${email}
      </div>
      <p>mittels einer eindeutigen Erklärung (z. B. eines mit der Post versandten Briefes oder einer E-Mail) über Ihren Entschluss, diese Preisänderungsvereinbarung zu widerrufen, informieren. Sie können dafür das beigefügte Muster-Widerrufsformular verwenden, das jedoch nicht vorgeschrieben ist.</p>
      <p>Zur Wahrung der Widerrufsfrist reicht es aus, dass Sie die Mitteilung über die Ausübung des Widerrufsrechts vor Ablauf der Widerrufsfrist absenden.</p>

      <h3 style="margin:16px 0 6px;">Folgen des Widerrufs</h3>
      <p>Wenn Sie diese Preisänderungsvereinbarung widerrufen, gelten die bisherigen Preise auch für die seit Beginn der Preisänderung erbrachten Leistungen. Wir erstatten Ihnen alle aufgrund dieser Vereinbarung bereits gezahlten Mehrbeträge unverzüglich und spätestens binnen vierzehn Tagen ab Eingang Ihres Widerrufs.</p>
      <p>Die Rückzahlung erfolgt mit demselben Zahlungsmittel wie Ihre ursprüngliche Zahlung, sofern mit Ihnen nicht ausdrücklich etwas anderes vereinbart wurde. Für die Rückzahlung berechnen wir keine Entgelte.</p>
      <p>Auf einen etwaigen Wertersatzanspruch aus dieser Preisänderungsvereinbarung verzichten wir. Unberührt bleibt die nach dem bisherigen Betreuungsvertrag geschuldete Vergütung für erbrachte Leistungen.</p>

      <h3 style="margin:16px 0 6px;">Ergänzende Zusage</h3>
      <p>Auch bei einem ausdrücklich gewünschten früheren Beginn bleibt das vorstehend beschriebene Widerrufsrecht bestehen. Soweit Ihnen kein gesetzliches Widerrufsrecht zusteht, räumen wir Ihnen dieses Recht vertraglich ein. Gesetzliche Widerrufs- und Kündigungsrechte werden hierdurch nicht eingeschränkt.</p>
    </div>

    <!-- Seite 4: Muster-Widerrufsformular -->
    <div class="pa-page pa-break">
      <h1 style="font-size:18px;margin:0 0 4px;">Muster-Widerrufsformular</h1>
      <div style="color:#475569;margin-bottom:12px;">Für den Widerruf der Preisänderungsvereinbarung</div>
      <p>Wenn Sie die Preisänderungsvereinbarung widerrufen wollen, können Sie dieses Formular ausfüllen und an uns zurücksenden. Die Verwendung des Formulars ist freiwillig.</p>

      <div class="pa-box">
        An:<br/>
        <strong>A-Cura – ${owner}</strong><br/>
        ${street}, ${zip} ${city}<br/>
        E-Mail: ${email}
      </div>

      <p style="margin-top:16px;">Hiermit widerrufe(n) ich/wir (*) die von mir/uns (*) geschlossene Preisänderungsvereinbarung aufgrund Ihres Angebots vom:</p>
      <div style="border-bottom:1px solid #334155;height:22px;margin-bottom:12px;"></div>

      <p>Zu meiner/unserer (*) Betreuungsvereinbarung vom:</p>
      <div style="border-bottom:1px solid #334155;height:22px;margin-bottom:12px;"></div>

      <p>Zustimmung zur Preisänderung erklärt am:</p>
      <div style="border-bottom:1px solid #334155;height:22px;margin-bottom:12px;"></div>

      <p>Name der Kundin / des Kunden:</p>
      <div style="border-bottom:1px solid #334155;height:22px;margin-bottom:12px;"></div>

      <p>Anschrift der Kundin / des Kunden:</p>
      <div style="border-bottom:1px solid #334155;height:22px;margin-bottom:10px;"></div>
      <div style="border-bottom:1px solid #334155;height:22px;margin-bottom:14px;"></div>

      <p>Mein/unser (*) bisheriger Betreuungsvertrag bleibt bestehen. Dieser Widerruf betrifft ausschließlich die Preisänderung.</p>

      <div style="margin-top:34px;border-bottom:1px solid #334155;max-width:380px;"></div>
      <div style="font-size:10px;color:#475569;margin-top:4px;">Unterschrift der Kundin / des Kunden oder der vertretungsberechtigten Person</div>
      <div style="margin-top:14px;">Name: <span class="pa-line"></span></div>
      <div style="margin-top:10px;">Ort, Datum: <span class="pa-line"></span></div>

      <p style="font-size:10px;color:#475569;margin-top:20px;">Für den Widerruf genügt eine eindeutige Erklärung; eine Unterschrift ist nicht erforderlich.<br/>(*) Unzutreffendes streichen.</p>
    </div>
  `;
}

export function printPriceAdjustment2027(
  client: Client,
  settings: AppSettings | undefined,
  opts: PriceAdjustmentPrintOptions
): void {
  openPrintableDocument(
    `Preisanpassung 2027 - ${client.name}`,
    buildPriceAdjustment2027Html(client, settings, opts)
  );
}
