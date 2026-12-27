interface Env {
  ACURA_DB: {
    get(key: string): Promise<string | null>;
    put(key: string, value: string): Promise<void>;
  };
  ASSETS: {
    fetch(request: Request): Promise<Response>;
  };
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
        return new Response(JSON.stringify({ data: raw ? JSON.parse(raw) : null }), {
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
            if (Array.isArray(existing)) {
              const delSet = new Set(body.ids.map(String));
              const next = existing.filter(
                (item: { id?: string }) => !item?.id || !delSet.has(String(item.id))
              );
              await env.ACURA_DB.put(collection, JSON.stringify(next));
            }
            return new Response(JSON.stringify({ ok: true }), {
              status: 200,
              headers: { ...CORS_HEADERS, 'Content-Type': 'application/json' }
            });
          }

          if (body && body.data !== undefined) {
            const isArrayData = Array.isArray(body.data);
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
                  if (item && item.id) map.set(String(item.id), item);
                  else noId.push(item);
                }
                for (const item of body.data as Array<{ id?: string }>) {
                  if (item && item.id) map.set(String(item.id), item);
                  else noId.push(item);
                }
                await env.ACURA_DB.put(collection, JSON.stringify([...map.values(), ...noId]));
              } else {
                await env.ACURA_DB.put(collection, JSON.stringify(body.data));
              }
            } else {
              await env.ACURA_DB.put(collection, JSON.stringify(body.data));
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
