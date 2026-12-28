import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';

export interface GeneratedPdf {
  blob: Blob;
  base64: string;
  sizeBytes: number;
  filename: string;
}

export function sanitizePdfFilename(raw: string): string {
  const cleaned = raw
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/ß/g, 'ss')
    .replace(/[^a-zA-Z0-9._-]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
  return cleaned.endsWith('.pdf') ? cleaned : `${cleaned || 'Dokument'}.pdf`;
}

export async function generatePdfFromHtml(html: string, filename: string): Promise<GeneratedPdf> {
  const safeName = sanitizePdfFilename(filename);

  const wrapper = document.createElement('div');
  wrapper.style.position = 'fixed';
  wrapper.style.left = '-10000px';
  wrapper.style.top = '0';
  wrapper.style.width = '794px';
  wrapper.style.background = '#ffffff';
  wrapper.style.color = '#0f172a';
  wrapper.style.fontFamily =
    '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif';
  wrapper.style.padding = '36px 46px';
  wrapper.style.boxSizing = 'border-box';
  wrapper.innerHTML = `
    <style>
      .header { display: flex; justify-content: space-between; align-items: flex-start; border-bottom: 2px solid #cbd5e1; padding-bottom: 12px; margin-bottom: 18px; font-size: 11px; color: #334155; }
      .brand { font-size: 18px; font-weight: 800; color: #1d4ed8; }
      .muted { color: #475569; font-size: 11px; }
      .box { border: 1px solid #cbd5e1; border-radius: 8px; padding: 12px 14px; margin: 12px 0; background: #f8fafc; font-size: 12px; }
      .box h3 { margin: 0 0 8px; font-size: 13px; color: #0f172a; }
      table { width: 100%; border-collapse: collapse; font-size: 12px; }
      th, td { padding: 6px 8px; text-align: left; border-bottom: 1px solid #e2e8f0; vertical-align: top; }
      .sig-box { border: 1px solid #cbd5e1; border-radius: 8px; padding: 14px; margin-top: 18px; background: #fff; font-size: 12px; }
      .sig-img { display: block; max-height: 76px; max-width: 300px; margin-top: 8px; background: #fff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 4px; }
      .pa-page, .ex-page { background: #ffffff; padding: 4px 0; width: 100%; box-sizing: border-box; }
      img { max-width: 100%; }
      p { margin: 8px 0; }
    </style>
    ${html}
  `;

  document.body.appendChild(wrapper);

  try {
    // Wait for embedded images (signatures) to finish decoding
    const imgs = Array.from(wrapper.querySelectorAll('img'));
    await Promise.all(
      imgs.map(img =>
        img.complete
          ? Promise.resolve()
          : new Promise<void>(resolve => {
              img.onload = () => resolve();
              img.onerror = () => resolve();
            })
      )
    );

    const pageNodes = Array.from(wrapper.querySelectorAll<HTMLElement>('.pa-page, .ex-page'));
    const targets = pageNodes.length > 0 ? pageNodes : [wrapper];

    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
      compress: true
    });

    const pageWidthMm = 210;
    const pageHeightMm = 297;
    const marginMm = 12;
    const usableWidthMm = pageWidthMm - marginMm * 2;
    const usableHeightMm = pageHeightMm - marginMm * 2;

    let addedFirst = false;

    for (const node of targets) {
      // Ensure each logical page gets full clean padding inside its own snapshot
      const canvas = await html2canvas(node, {
        scale: 1.75,
        backgroundColor: '#ffffff',
        useCORS: true,
        logging: false,
        windowWidth: 794
      });

      const imgData = canvas.toDataURL('image/jpeg', 0.86);
      const ratio = usableWidthMm / canvas.width;
      const renderedHeightMm = canvas.height * ratio;

      if (addedFirst) pdf.addPage();
      addedFirst = true;

      if (renderedHeightMm <= usableHeightMm) {
        pdf.addImage(imgData, 'JPEG', marginMm, marginMm, usableWidthMm, renderedHeightMm);
      } else {
        // Scale down slightly to fit single A4 page cleanly without ugly cut-offs
        const fitScale = usableHeightMm / renderedHeightMm;
        const fitW = usableWidthMm * fitScale;
        const offsetX = marginMm + (usableWidthMm - fitW) / 2;
        pdf.addImage(imgData, 'JPEG', offsetX, marginMm, fitW, usableHeightMm);
      }
    }

    const blob = pdf.output('blob');
    const dataUri = pdf.output('datauristring');
    const base64 = dataUri.includes(',') ? dataUri.split(',')[1] : dataUri;

    return {
      blob,
      base64,
      sizeBytes: blob.size,
      filename: safeName
    };
  } finally {
    document.body.removeChild(wrapper);
  }
}

export function downloadPdfBlob(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = sanitizePdfFilename(filename);
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  window.setTimeout(() => URL.revokeObjectURL(url), 5000);
}
