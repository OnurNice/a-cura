import { connect } from 'cloudflare:sockets';

interface Env {
  ACURA_DB: {
    get(key: string): Promise<string | null>;
    put(key: string, value: string): Promise<void>;
  };
  ASSETS: {
    fetch(request: Request): Promise<Response>;
  };
  SMTP_USER?: string;
  SMTP_APP_PASSWORD?: string;
  SMTP_FROM_NAME?: string;
}

interface SmtpConfig {
  user: string;
  appPassword: string;
  fromName: string;
  updatedAt?: string;
}

const DEFAULT_SMTP_USER = 'sarac@a-cura.de';
const DEFAULT_SMTP_FROM_NAME = 'A-CURA – Mehtap Sarac';

function utf8ToBase64(str: string): string {
  const bytes = new TextEncoder().encode(str);
  let bin = '';
  for (let i = 0; i < bytes.length; i += 0x8000) {
    bin += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  }
  return btoa(bin);
}

function encodeMimeHeader(str: string): string {
  if (/^[\x20-\x7E]*$/.test(str)) return str;
  return `=?UTF-8?B?${utf8ToBase64(str)}?=`;
}

function wrapBase64(b64: string): string {
  return b64.replace(/\s+/g, '').replace(/(.{76})/g, '$1\r\n');
}

function sanitizeHeaderValue(val: string): string {
  return val.replace(/[\r\n]+/g, ' ').trim();
}

function dotStuff(content: string): string {
  return content.replace(/\r?\n/g, '\r\n').replace(/^\./gm, '..');
}

async function getSmtpConfig(env: Env): Promise<{ config: SmtpConfig | null; source: 'secret' | 'kv' | 'none' }> {
  if (env.SMTP_APP_PASSWORD?.trim()) {
    return {
      config: {
        user: (env.SMTP_USER || DEFAULT_SMTP_USER).trim(),
        appPassword: env.SMTP_APP_PASSWORD.replace(/\s+/g, ''),
        fromName: (env.SMTP_FROM_NAME || DEFAULT_SMTP_FROM_NAME).trim()
      },
      source: 'secret'
    };
  }
  const raw = await env.ACURA_DB.get('acura_smtp_config');
  if (raw) {
    try {
      const parsed = JSON.parse(raw) as Partial<SmtpConfig>;
      if (parsed.appPassword && parsed.appPassword.trim()) {
        return {
          config: {
            user: (parsed.user || DEFAULT_SMTP_USER).trim(),
            appPassword: parsed.appPassword.replace(/\s+/g, ''),
            fromName: (parsed.fromName || DEFAULT_SMTP_FROM_NAME).trim(),
            updatedAt: parsed.updatedAt
          },
          source: 'kv'
        };
      }
    } catch {
      // ignore corrupted entry
    }
  }
  return { config: null, source: 'none' };
}

async function sendSmtpEmail(params: {
  config: SmtpConfig;
  to?: string;
  subject?: string;
  text?: string;
  attachment?: { filename: string; contentBase64: string; contentType?: string };
  verifyOnly?: boolean;
}): Promise<void> {
  const { config, verifyOnly } = params;
  const host = 'smtp.gmail.com';
  const port = 465;

  const socket = connect({ hostname: host, port }, { secureTransport: 'on', allowHalfOpen: false });
  const reader = socket.readable.getReader();
  const writer = socket.writable.getWriter();
  const encoder = new TextEncoder();
  const decoder = new TextDecoder();
  let buffer = '';

  const readLine = async (): Promise<string> => {
    while (true) {
      const idx = buffer.indexOf('\n');
      if (idx !== -1) {
        const line = buffer.slice(0, idx).replace(/\r$/, '');
        buffer = buffer.slice(idx + 1);
        return line;
      }
      const { value, done } = await reader.read();
      if (done) {
        if (buffer.length > 0) {
          const rest = buffer.replace(/\r$/, '');
          buffer = '';
          return rest;
        }
        throw new Error('SMTP-Verbindung wurde unerwartet geschlossen.');
      }
      buffer += decoder.decode(value, { stream: true });
    }
  };

  const readResponse = async (): Promise<{ code: number; lines: string[] }> => {
    const lines: string[] = [];
    while (true) {
      const line = await readLine();
      lines.push(line);
      if (/^\d{3} /.test(line)) {
        return { code: Number(line.slice(0, 3)), lines };
      }
      if (/^\d{3}$/.test(line)) {
        return { code: Number(line), lines };
      }
    }
  };

  const sendCmd = async (cmd: string, expectedCodes: number[], errorLabel: string) => {
    await writer.write(encoder.encode(`${cmd}\r\n`));
    const res = await readResponse();
    if (!expectedCodes.includes(res.code)) {
      throw new Error(`${errorLabel} (SMTP ${res.code}: ${res.lines.join(' | ')})`);
    }
    return res;
  };

  const run = async () => {
    const greeting = await readResponse();
    if (greeting.code !== 220) {
      throw new Error(`SMTP-Server nicht bereit (${greeting.code}: ${greeting.lines.join(' ')})`);
    }

    await sendCmd('EHLO a-cura.de', [250], 'EHLO fehlgeschlagen');
    await sendCmd('AUTH LOGIN', [334], 'AUTH LOGIN fehlgeschlagen');
    await sendCmd(utf8ToBase64(config.user), [334], 'Benutzername abgelehnt');

    try {
      await sendCmd(utf8ToBase64(config.appPassword.replace(/\s+/g, '')), [235], 'Anmeldung fehlgeschlagen');
    } catch (err) {
      const msg = err instanceof Error ? err.message : '';
      if (msg.includes('535') || msg.includes('534')) {
        throw new Error(
          'Anmeldung bei Google Workspace fehlgeschlagen. Bitte prüfe die E-Mail-Adresse und das 16-stellige Google App-Passwort.'
        );
      }
      throw err;
    }

    if (verifyOnly) {
      await writer.write(encoder.encode('QUIT\r\n'));
      return;
    }

    const to = sanitizeHeaderValue(params.to || '');
    const subject = sanitizeHeaderValue(params.subject || '');
    const fromName = sanitizeHeaderValue(config.fromName || DEFAULT_SMTP_FROM_NAME);
    const fromUser = sanitizeHeaderValue(config.user);

    await sendCmd(`MAIL FROM:<${fromUser}>`, [250], 'Absender abgelehnt');
    await sendCmd(`RCPT TO:<${to}>`, [250, 251], 'Empfänger-Adresse abgelehnt');
    await sendCmd('DATA', [354], 'DATA abgelehnt');

    const boundary = `----ACURA_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
    const dateHeader = new Date().toUTCString();
    const messageId = `<${Date.now()}.${Math.random().toString(36).slice(2, 10)}@a-cura.de>`;

    const headers = [
      `Date: ${dateHeader}`,
      `Message-ID: ${messageId}`,
      `From: ${encodeMimeHeader(fromName)} <${fromUser}>`,
      `Reply-To: <${fromUser}>`,
      `To: <${to}>`,
      `Subject: ${encodeMimeHeader(subject)}`,
      `MIME-Version: 1.0`,
      `Content-Type: multipart/mixed; boundary="${boundary}"`
    ];

    const textBody = wrapBase64(utf8ToBase64((params.text || '').replace(/\r?\n/g, '\r\n')));
    const parts = [
      `--${boundary}`,
      `Content-Type: text/plain; charset="UTF-8"`,
      `Content-Transfer-Encoding: base64`,
      ``,
      textBody
    ];

    if (params.attachment && params.attachment.contentBase64) {
      const safeFileName = sanitizeHeaderValue(params.attachment.filename || 'Dokument.pdf').replace(/"/g, '');
      const contentType = sanitizeHeaderValue(params.attachment.contentType || 'application/pdf');
      const encodedName = encodeMimeHeader(safeFileName);
      parts.push(
        `--${boundary}`,
        `Content-Type: ${contentType}; name="${encodedName}"`,
        `Content-Disposition: attachment; filename="${encodedName}"`,
        `Content-Transfer-Encoding: base64`,
        ``,
        wrapBase64(params.attachment.contentBase64)
      );
    }

    parts.push(`--${boundary}--`, ``);
    const fullMessage = dotStuff(`${headers.join('\r\n')}\r\n\r\n${parts.join('\r\n')}`);

    await writer.write(encoder.encode(`${fullMessage}\r\n.\r\n`));
    const dataRes = await readResponse();
    if (dataRes.code !== 250) {
      throw new Error(`Versand fehlgeschlagen (SMTP ${dataRes.code}: ${dataRes.lines.join(' | ')})`);
    }
    await writer.write(encoder.encode('QUIT\r\n'));
  };

  let timeoutId: ReturnType<typeof setTimeout> | undefined;
  try {
    await Promise.race([
      run(),
      new Promise<never>((_, reject) => {
        timeoutId = setTimeout(
          () => reject(new Error('Zeitüberschreitung beim Verbindungsaufbau zu smtp.gmail.com.')),
          20000
        );
      })
    ]);
  } finally {
    if (timeoutId) clearTimeout(timeoutId);
    try {
      await reader.cancel();
    } catch {
      // ignore
    }
    try {
      await writer.close();
    } catch {
      // ignore
    }
    try {
      await socket.close();
    } catch {
      // ignore
    }
  }
}

declare const __APP_VERSION__: string;

const CORS_HEADERS: Record<string, string> = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization, x-lexware-key'
};

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === '/api/version' || url.pathname === '/version.json') {
      const version = typeof __APP_VERSION__ !== 'undefined' ? __APP_VERSION__ : 'dev';
      return new Response(JSON.stringify({ version }), {
        status: 200,
        headers: {
          ...CORS_HEADERS,
          'Content-Type': 'application/json',
          'Cache-Control': 'no-store, no-cache, must-revalidate'
        }
      });
    }

    if (url.pathname === '/api/email/status') {
      if (request.method === 'OPTIONS') {
        return new Response(null, { status: 204, headers: CORS_HEADERS });
      }
      const { config, source } = await getSmtpConfig(env);
      return new Response(
        JSON.stringify({
          configured: Boolean(config),
          user: config?.user || DEFAULT_SMTP_USER,
          fromName: config?.fromName || DEFAULT_SMTP_FROM_NAME,
          source
        }),
        {
          status: 200,
          headers: { ...CORS_HEADERS, 'Content-Type': 'application/json', 'Cache-Control': 'no-store' }
        }
      );
    }

    if (url.pathname === '/api/email/config') {
      if (request.method === 'OPTIONS') {
        return new Response(null, { status: 204, headers: CORS_HEADERS });
      }
      if (request.method !== 'POST') {
        return new Response(JSON.stringify({ error: 'Method not allowed' }), {
          status: 405,
          headers: { ...CORS_HEADERS, 'Content-Type': 'application/json' }
        });
      }
      try {
        const body = (await request.json()) as {
          user?: string;
          appPassword?: string;
          fromName?: string;
        };
        const user = (body.user || DEFAULT_SMTP_USER).trim();
        const appPassword = (body.appPassword || '').replace(/\s+/g, '');
        const fromName = (body.fromName || DEFAULT_SMTP_FROM_NAME).trim();

        if (!user || !user.includes('@')) {
          return new Response(JSON.stringify({ error: 'Bitte eine gültige Absender-E-Mail eingeben.' }), {
            status: 400,
            headers: { ...CORS_HEADERS, 'Content-Type': 'application/json' }
          });
        }
        if (appPassword.length < 12) {
          return new Response(
            JSON.stringify({ error: 'Bitte das 16-stellige Google App-Passwort vollständig eingeben.' }),
            {
              status: 400,
              headers: { ...CORS_HEADERS, 'Content-Type': 'application/json' }
            }
          );
        }

        const nextConfig: SmtpConfig = {
          user,
          appPassword,
          fromName,
          updatedAt: new Date().toISOString()
        };

        await sendSmtpEmail({ config: nextConfig, verifyOnly: true });
        await env.ACURA_DB.put('acura_smtp_config', JSON.stringify(nextConfig));

        return new Response(
          JSON.stringify({ ok: true, user: nextConfig.user, fromName: nextConfig.fromName }),
          {
            status: 200,
            headers: { ...CORS_HEADERS, 'Content-Type': 'application/json' }
          }
        );
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Verbindungstest fehlgeschlagen.';
        return new Response(JSON.stringify({ error: message }), {
          status: 400,
          headers: { ...CORS_HEADERS, 'Content-Type': 'application/json' }
        });
      }
    }

    if (url.pathname === '/api/email/send') {
      if (request.method === 'OPTIONS') {
        return new Response(null, { status: 204, headers: CORS_HEADERS });
      }
      if (request.method !== 'POST') {
        return new Response(JSON.stringify({ error: 'Method not allowed' }), {
          status: 405,
          headers: { ...CORS_HEADERS, 'Content-Type': 'application/json' }
        });
      }
      try {
        const { config } = await getSmtpConfig(env);
        if (!config) {
          return new Response(
            JSON.stringify({
              error:
                'E-Mail-Versand ist noch nicht eingerichtet. Bitte einmalig das Google App-Passwort in Einstellungen → E-Mail-Versand eintragen.',
              code: 'NOT_CONFIGURED'
            }),
            {
              status: 503,
              headers: { ...CORS_HEADERS, 'Content-Type': 'application/json' }
            }
          );
        }

        const body = (await request.json()) as {
          to?: string;
          subject?: string;
          text?: string;
          attachment?: { filename: string; contentBase64: string; contentType?: string };
        };
        const to = (body.to || '').trim();
        const subject = (body.subject || '').trim();
        const text = body.text || '';

        if (!to || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(to)) {
          return new Response(
            JSON.stringify({ error: 'Bitte eine gültige Empfänger-E-Mail-Adresse eingeben.' }),
            {
              status: 400,
              headers: { ...CORS_HEADERS, 'Content-Type': 'application/json' }
            }
          );
        }
        if (!subject) {
          return new Response(JSON.stringify({ error: 'Betreff fehlt.' }), {
            status: 400,
            headers: { ...CORS_HEADERS, 'Content-Type': 'application/json' }
          });
        }

        await sendSmtpEmail({
          config,
          to,
          subject,
          text,
          attachment: body.attachment
        });

        return new Response(JSON.stringify({ ok: true, from: config.user, to }), {
          status: 200,
          headers: { ...CORS_HEADERS, 'Content-Type': 'application/json' }
        });
      } catch (err) {
        const message = err instanceof Error ? err.message : 'E-Mail konnte nicht versendet werden.';
        return new Response(JSON.stringify({ error: message }), {
          status: 500,
          headers: { ...CORS_HEADERS, 'Content-Type': 'application/json' }
        });
      }
    }

    if (url.pathname.startsWith('/api/data/')) {
      if (request.method === 'OPTIONS') {
        return new Response(null, { status: 204, headers: CORS_HEADERS });
      }

      const collection = url.pathname.replace('/api/data/', '').replace(/[^a-zA-Z0-9_-]/g, '');
      if (!collection) {
        return new Response(JSON.stringify({ error: 'Invalid collection' }), {
          status: 400,
          headers: { ...CORS_HEADERS, 'Content-Type': 'application/json' }
        });
      }

      if (request.method === 'GET') {
        const raw = await env.ACURA_DB.get(collection);
        let parsed = raw ? JSON.parse(raw) : null;
        if (Array.isArray(parsed)) {
          const rawTomb = await env.ACURA_DB.get(`deleted_ids_${collection}`);
          if (rawTomb) {
            const tombSet = new Set<string>((JSON.parse(rawTomb) as string[]).map(String));
            if (tombSet.size > 0) {
              parsed = parsed.filter((item: { id?: string }) => !item?.id || !tombSet.has(String(item.id)));
            }
          }
        }
        return new Response(JSON.stringify({ data: parsed }), {
          status: 200,
          headers: {
            ...CORS_HEADERS,
            'Content-Type': 'application/json',
            'Cache-Control': 'no-store'
          }
        });
      }

      if (request.method === 'POST') {
        try {
          const body = (await request.json()) as {
            data?: unknown;
            mode?: 'merge' | 'replace';
            action?: 'delete';
            ids?: string[];
          };

          if (body.action === 'delete' && Array.isArray(body.ids) && body.ids.length > 0) {
            const rawExisting = await env.ACURA_DB.get(collection);
            const existing = rawExisting ? JSON.parse(rawExisting) : [];
            const delIds = body.ids.map(String);
            if (Array.isArray(existing)) {
              const delSet = new Set(delIds);
              const next = existing.filter(
                (item: { id?: string }) => !item?.id || !delSet.has(String(item.id))
              );
              await env.ACURA_DB.put(collection, JSON.stringify(next));
            }
            // Persist tombstone IDs so stale browser tabs can never resurrect deleted items
            const tombKey = `deleted_ids_${collection}`;
            const rawTomb = await env.ACURA_DB.get(tombKey);
            const prevTomb: string[] = rawTomb ? JSON.parse(rawTomb) : [];
            const mergedTomb = Array.from(new Set([...prevTomb.map(String), ...delIds])).slice(-500);
            await env.ACURA_DB.put(tombKey, JSON.stringify(mergedTomb));
            return new Response(JSON.stringify({ ok: true }), {
              status: 200,
              headers: { ...CORS_HEADERS, 'Content-Type': 'application/json' }
            });
          }

          if (body && body.data !== undefined) {
            const isArrayData = Array.isArray(body.data);
            const rawTomb = isArrayData ? await env.ACURA_DB.get(`deleted_ids_${collection}`) : null;
            const tombSet = new Set<string>(rawTomb ? (JSON.parse(rawTomb) as string[]).map(String) : []);
            const filteredIncoming = isArrayData
              ? (body.data as Array<{ id?: string }>).filter(
                  item => !item?.id || !tombSet.has(String(item.id))
                )
              : body.data;

            const shouldMerge =
              isArrayData &&
              body.mode !== 'replace' &&
              (body.mode === 'merge' || collection === 'acura_shifts');

            if (shouldMerge) {
              const rawExisting = await env.ACURA_DB.get(collection);
              const existing = rawExisting ? JSON.parse(rawExisting) : [];
              if (Array.isArray(existing)) {
                const map = new Map<string, unknown>();
                const noId: unknown[] = [];
                for (const item of existing as Array<{ id?: string }>) {
                  if (item && item.id) {
                    if (!tombSet.has(String(item.id))) map.set(String(item.id), item);
                  } else {
                    noId.push(item);
                  }
                }
                for (const item of filteredIncoming as Array<{ id?: string }>) {
                  if (item && item.id) map.set(String(item.id), item);
                  else noId.push(item);
                }
                await env.ACURA_DB.put(collection, JSON.stringify([...map.values(), ...noId]));
              } else {
                await env.ACURA_DB.put(collection, JSON.stringify(filteredIncoming));
              }
            } else {
              await env.ACURA_DB.put(collection, JSON.stringify(filteredIncoming));
            }
          }
          return new Response(JSON.stringify({ ok: true }), {
            status: 200,
            headers: { ...CORS_HEADERS, 'Content-Type': 'application/json' }
          });
        } catch {
          return new Response(JSON.stringify({ error: 'Invalid JSON' }), {
            status: 400,
            headers: { ...CORS_HEADERS, 'Content-Type': 'application/json' }
          });
        }
      }
    }

    if (url.pathname.startsWith('/api/lexware/')) {
      if (request.method === 'OPTIONS') {
        return new Response(null, { status: 204, headers: CORS_HEADERS });
      }
      const apiKey = request.headers.get('x-lexware-key')?.trim();
      if (!apiKey) {
        return new Response(JSON.stringify({ error: 'Lexware API-Key fehlt.' }), {
          status: 401,
          headers: { ...CORS_HEADERS, 'Content-Type': 'application/json' }
        });
      }
      const subPath = url.pathname.replace('/api/lexware/', '');
      const allowedPaths = ['profile', 'contacts', 'invoices'];
      if (!allowedPaths.includes(subPath)) {
        return new Response(JSON.stringify({ error: 'Nicht unterstützter Lexware-Endpunkt.' }), {
          status: 400,
          headers: { ...CORS_HEADERS, 'Content-Type': 'application/json' }
        });
      }
      const targetUrl = `https://api.lexoffice.io/v1/${subPath}${url.search}`;
      const bodyText = request.method === 'POST' ? await request.text() : undefined;
      const upstream = await fetch(targetUrl, {
        method: request.method,
        headers: {
          Authorization: `Bearer ${apiKey}`,
          Accept: 'application/json',
          ...(bodyText ? { 'Content-Type': 'application/json' } : {})
        },
        body: bodyText
      });
      const respText = await upstream.text();
      return new Response(respText, {
        status: upstream.status,
        headers: { ...CORS_HEADERS, 'Content-Type': 'application/json' }
      });
    }

    const res = await env.ASSETS.fetch(request);
    // HTML, Service Worker und version.json niemals im Handy-/CDN-Cache festhalten
    if (
      url.pathname === '/' ||
      url.pathname.endsWith('.html') ||
      url.pathname === '/version.json' ||
      url.pathname === '/sw.js' ||
      url.pathname === '/manifest.webmanifest'
    ) {
      const headers = new Headers(res.headers);
      headers.set('Cache-Control', 'no-store, no-cache, must-revalidate');
      return new Response(res.body, {
        status: res.status,
        statusText: res.statusText,
        headers
      });
    }
    return res;
  }
};
