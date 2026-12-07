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
  'Access-Control-Allow-Headers': 'Content-Type, Authorization'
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
          const body = (await request.json()) as { data?: unknown };
          if (body && body.data !== undefined) {
            await env.ACURA_DB.put(collection, JSON.stringify(body.data));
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
