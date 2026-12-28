import React, { useEffect, useState } from 'react';
import {
  Mail,
  Paperclip,
  Download,
  Send,
  X,
  CheckCircle2,
  AlertCircle,
  Loader2
} from 'lucide-react';
import { AppSettings, Client } from '../types';
import { downloadPdfBlob, GeneratedPdf, generatePdfFromHtml } from '../lib/pdfGenerator';

export interface EmailDocumentPayload {
  client: Client;
  defaultTo?: string;
  subject: string;
  text: string;
  pdfHtml: string;
  pdfFilename: string;
  docLabel: string;
}

interface EmailDocumentModalProps {
  payload: EmailDocumentPayload | null;
  settings?: AppSettings;
  onClose: () => void;
  onSaveClientEmail?: (client: Client, email: string) => void;
}

interface EmailStatus {
  configured: boolean;
  user: string;
  fromName: string;
  source?: string;
}

export const EmailDocumentModal: React.FC<EmailDocumentModalProps> = ({
  payload,
  settings,
  onClose,
  onSaveClientEmail
}) => {
  const [to, setTo] = useState('');
  const [saveEmailToClient, setSaveEmailToClient] = useState(true);
  const [subject, setSubject] = useState('');
  const [text, setText] = useState('');
  const [status, setStatus] = useState<EmailStatus | null>(null);
  const [pdf, setPdf] = useState<GeneratedPdf | null>(null);
  const [pdfError, setPdfError] = useState('');
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState('');
  const [sentSuccess, setSentSuccess] = useState('');

  useEffect(() => {
    if (!payload) return;
    let cancelled = false;

    setTo((payload.defaultTo || payload.client.email || '').trim());
    setSaveEmailToClient(true);
    setSubject(payload.subject);
    setText(payload.text);
    setPdf(null);
    setPdfError('');
    setSendError('');
    setSentSuccess('');

    fetch('/api/email/status', { cache: 'no-store' })
      .then(r => (r.ok ? r.json() : null))
      .then(data => {
        if (!cancelled && data) setStatus(data as EmailStatus);
      })
      .catch(() => {
        if (!cancelled) {
          setStatus({
            configured: false,
            user: settings?.email || 'sarac@a-cura.de',
            fromName: `A-CURA – ${settings?.ownerName || 'Mehtap Sarac'}`
          });
        }
      });

    generatePdfFromHtml(payload.pdfHtml, payload.pdfFilename)
      .then(generated => {
        if (!cancelled) setPdf(generated);
      })
      .catch(err => {
        if (!cancelled) {
          setPdfError(
            err instanceof Error ? err.message : 'PDF konnte nicht erstellt werden.'
          );
        }
      });

    return () => {
      cancelled = true;
    };
  }, [payload, settings?.email, settings?.ownerName]);

  if (!payload) return null;

  const senderEmail = status?.user || settings?.email || 'sarac@a-cura.de';
  const senderLabel = status?.fromName || `A-CURA – ${settings?.ownerName || 'Mehtap Sarac'}`;
  const isPdfLoading = !pdf && !pdfError;

  const handleSend = async () => {
    const cleanTo = to.trim();
    if (!cleanTo || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanTo)) {
      setSendError('Bitte eine gültige Empfänger-E-Mail-Adresse eingeben.');
      return;
    }
    if (!pdf) {
      setSendError('Bitte kurz warten, bis das PDF-Dokument fertig erstellt wurde.');
      return;
    }

    setSending(true);
    setSendError('');
    setSentSuccess('');

    try {
      if (saveEmailToClient && onSaveClientEmail && cleanTo !== (payload.client.email || '').trim()) {
        onSaveClientEmail(payload.client, cleanTo);
      }

      const res = await fetch('/api/email/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          to: cleanTo,
          subject: subject.trim(),
          text,
          attachment: {
            filename: pdf.filename,
            contentBase64: pdf.base64,
            contentType: 'application/pdf'
          }
        })
      });
      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        from?: string;
        to?: string;
        error?: string;
      };

      if (!res.ok || !data.ok) {
        setSendError(data.error || 'E-Mail konnte nicht versendet werden.');
        return;
      }

      setSentSuccess(
        `✓ Gesendet von ${data.from || senderEmail} an ${data.to || cleanTo} (inkl. PDF-Anhang).`
      );
    } catch {
      setSendError('Verbindungsfehler beim Versenden. Bitte kurz erneut versuchen.');
    } finally {
      setSending(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[70] bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-xl max-h-[92vh] flex flex-col overflow-hidden"
        onClick={e => e.stopPropagation()}
      >
        <div className="px-5 py-3.5 border-b border-slate-200 bg-slate-50 flex items-center justify-between gap-3">
          <div className="min-w-0">
            <h3 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
              <Mail className="w-4 h-4 text-brand-600 shrink-0" />
              <span className="truncate">Per E-Mail senden – {payload.docLabel}</span>
            </h3>
            <div className="text-[11px] text-slate-600 flex items-center gap-2 mt-0.5 flex-wrap">
              <span>
                Von: <strong>{senderLabel}</strong> ({senderEmail})
              </span>
              {status && (
                <span
                  className={`px-1.5 py-0.5 rounded-md text-[10px] font-bold border ${
                    status.configured
                      ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                      : 'bg-amber-50 text-amber-800 border-amber-200'
                  }`}
                >
                  {status.configured ? '✓ Verbunden' : 'App-Passwort fehlt'}
                </span>
              )}
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200/70"
            title="Schließen"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 space-y-3.5 overflow-y-auto text-xs">
          {status && !status.configured && (
            <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 flex items-start gap-2">
              <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <div className="leading-relaxed">
                <strong>Einmalig einrichten:</strong> Bitte unter{' '}
                <strong>Einstellungen → E-Mail-Versand</strong> das 16-stellige Google
                App-Passwort für <strong>{senderEmail}</strong> eintragen. Bis dahin kannst
                du das fertige PDF unten direkt herunterladen.
              </div>
            </div>
          )}

          <div>
            <label className="font-bold text-slate-700 block mb-1">
              Empfänger (An:)
            </label>
            <input
              type="email"
              value={to}
              onChange={e => setTo(e.target.value)}
              autoFocus={!to}
              placeholder="z. B. kunde@beispiel.de"
              className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-brand-500/30 focus:border-brand-500"
            />
            {onSaveClientEmail && (
              <label className="mt-1.5 inline-flex items-center gap-1.5 text-[11px] text-slate-600 cursor-pointer">
                <input
                  type="checkbox"
                  checked={saveEmailToClient}
                  onChange={e => setSaveEmailToClient(e.target.checked)}
                  className="rounded border-slate-300 text-brand-600"
                />
                <span>E-Mail-Adresse bei {payload.client.name} speichern</span>
              </label>
            )}
          </div>

          <div>
            <label className="font-bold text-slate-700 block mb-1">Betreff</label>
            <input
              type="text"
              value={subject}
              onChange={e => setSubject(e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-brand-500/30 focus:border-brand-500"
            />
          </div>

          <div>
            <label className="font-bold text-slate-700 block mb-1">Nachricht</label>
            <textarea
              rows={6}
              value={text}
              onChange={e => setText(e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs leading-relaxed focus:outline-none focus:ring-2 focus:ring-brand-500/30 focus:border-brand-500"
            />
          </div>

          {/* Automatic PDF attachment status */}
          <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <Paperclip className="w-4 h-4 text-brand-600 shrink-0" />
              <div className="min-w-0">
                <div className="font-bold text-slate-900 truncate">
                  {pdf?.filename || payload.pdfFilename}
                </div>
                <div className="text-[10px] text-slate-500">
                  {isPdfLoading && (
                    <span className="inline-flex items-center gap-1 text-brand-700 font-semibold">
                      <Loader2 className="w-3 h-3 animate-spin" />
                      PDF wird automatisch erstellt…
                    </span>
                  )}
                  {pdf && (
                    <span className="text-emerald-700 font-semibold">
                      ✓ Automatisch angehängt ({Math.max(1, Math.round(pdf.sizeBytes / 1024))} KB)
                    </span>
                  )}
                  {pdfError && <span className="text-rose-600 font-semibold">{pdfError}</span>}
                </div>
              </div>
            </div>
            {pdf && (
              <button
                type="button"
                onClick={() => downloadPdfBlob(pdf.blob, pdf.filename)}
                className="px-2.5 py-1.5 rounded-lg bg-white hover:bg-slate-100 border border-slate-300 text-slate-800 font-bold text-[11px] inline-flex items-center gap-1 shrink-0"
              >
                <Download className="w-3.5 h-3.5 text-brand-600" />
                <span>PDF laden</span>
              </button>
            )}
          </div>

          {sendError && (
            <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 font-semibold flex items-start gap-2">
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
              <span>{sendError}</span>
            </div>
          )}

          {sentSuccess && (
            <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 font-bold flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>{sentSuccess}</span>
            </div>
          )}
        </div>

        <div className="px-5 py-3.5 border-t border-slate-200 bg-slate-50 flex flex-wrap items-center justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-700 font-bold text-xs"
          >
            {sentSuccess ? 'Fertig' : 'Abbrechen'}
          </button>
          <button
            type="button"
            disabled={sending || isPdfLoading || !pdf || Boolean(sentSuccess)}
            onClick={handleSend}
            className="px-5 py-2 rounded-xl bg-brand-700 hover:bg-brand-800 disabled:opacity-45 text-white font-bold text-xs inline-flex items-center gap-1.5 shadow-sm transition"
          >
            {sending ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                <span>Wird gesendet…</span>
              </>
            ) : (
              <>
                <Send className="w-3.5 h-3.5" />
                <span>Jetzt senden</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
