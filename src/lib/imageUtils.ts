/**
 * Shared helpers for compressing uploaded photos/documents and opening printable PDF views.
 */

export function readAndCompressFile(
  file: File,
  onDone: (dataUrl: string, fileName: string) => void,
  maxDimension = 1280,
  quality = 0.78
): void {
  const reader = new FileReader();
  reader.onload = () => {
    const raw = typeof reader.result === 'string' ? reader.result : '';
    if (!raw) return;

    // Non-image files (e.g. PDFs) pass through untouched.
    if (!file.type.startsWith('image/')) {
      onDone(raw, file.name);
      return;
    }

    const img = new Image();
    img.onload = () => {
      const scale = Math.min(1, maxDimension / Math.max(img.width, img.height));
      const targetW = Math.max(1, Math.round(img.width * scale));
      const targetH = Math.max(1, Math.round(img.height * scale));
      const canvas = document.createElement('canvas');
      canvas.width = targetW;
      canvas.height = targetH;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        onDone(raw, file.name);
        return;
      }
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, targetW, targetH);
      ctx.drawImage(img, 0, 0, targetW, targetH);
      try {
        const compressed = canvas.toDataURL('image/jpeg', quality);
        onDone(compressed, file.name);
      } catch {
        onDone(raw, file.name);
      }
    };
    img.onerror = () => onDone(raw, file.name);
    img.src = raw;
  };
  reader.readAsDataURL(file);
}

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function openPrintableDocument(title: string, bodyHtml: string): void {
  const win = window.open('', '_blank', 'width=860,height=960');
  if (!win) {
    window.print();
    return;
  }
  win.document.open();
  win.document.write(`<!doctype html>
<html lang="de">
<head>
  <meta charset="utf-8" />
  <title>${escapeHtml(title)}</title>
  <style>
    * { box-sizing: border-box; }
    body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      color: #0f172a;
      margin: 0;
      padding: 28px;
      font-size: 12px;
      line-height: 1.5;
    }
    .header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      border-bottom: 2px solid #1e40af;
      padding-bottom: 14px;
      margin-bottom: 18px;
    }
    .brand { font-size: 16px; font-weight: 800; color: #1e3a8a; }
    .muted { color: #64748b; font-size: 11px; }
    .box {
      border: 1px solid #cbd5e1;
      border-radius: 10px;
      padding: 12px 14px;
      margin-bottom: 14px;
      background: #f8fafc;
    }
    .box h3 { margin: 0 0 8px 0; font-size: 12px; color: #1e293b; text-transform: uppercase; letter-spacing: 0.04em; }
    table { width: 100%; border-collapse: collapse; margin-top: 6px; }
    th, td { text-align: left; padding: 6px 8px; border-bottom: 1px solid #e2e8f0; font-size: 11.5px; }
    th { color: #475569; font-weight: 600; width: 38%; }
    .sig-box {
      margin-top: 18px;
      border: 1px solid #94a3b8;
      border-radius: 10px;
      padding: 14px;
      background: #ffffff;
    }
    .sig-img { max-height: 110px; max-width: 100%; display: block; margin: 8px 0; }
    .actions { margin-top: 18px; display: flex; gap: 10px; }
    .btn {
      padding: 8px 14px;
      border-radius: 8px;
      border: none;
      background: #1d4ed8;
      color: #fff;
      font-weight: 700;
      cursor: pointer;
    }
    @media print {
      body { padding: 14px; }
      .actions { display: none; }
    }
  </style>
</head>
<body>
  ${bodyHtml}
  <div class="actions">
    <button class="btn" onclick="window.print()">Drucken / Als PDF speichern</button>
  </div>
</body>
</html>`);
  win.document.close();
}
