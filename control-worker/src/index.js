/**
 * Estudio Silva Arquitectos — Control Externo de Estado (Cloudflare Worker + KV)
 *
 * Permite pausar y reactivar la web desde un panel protegido por contraseña,
 * de forma totalmente independiente del servidor donde esté alojado el sitio.
 *
 * Bindings requeridos en Cloudflare:
 *  - KV Namespace: SITE_STATUS
 *  - Secret:       ADMIN_PASSWORD
 *  - Var opcional: SITE_URL (ej. "https://estudiosilvarq.cl")
 */

const STATUS_KEY = 'site:status';
const SESSION_COOKIE = 'esa_control_session';
const SESSION_TTL_SECONDS = 60 * 60 * 24; // 24 horas
const RATE_LIMIT_MAX_ATTEMPTS = 10;
const RATE_LIMIT_WINDOW_SECONDS = 60 * 15; // 15 minutos

const DEFAULT_STATUS = {
  paused: false,
  title: 'Sitio en mantenimiento',
  message:
    'Estamos realizando trabajos de mantenimiento y actualización. Volveremos a estar disponibles a la brevedad.',
  updatedAt: null,
};

const encoder = new TextEncoder();

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const { pathname } = url;
    const method = request.method.toUpperCase();

    // 1. Endpoint público de estado consumido por la web (desde cualquier servidor)
    if (pathname === '/status') {
      if (method === 'OPTIONS') {
        return new Response(null, { status: 204, headers: corsHeaders() });
      }
      if (method !== 'GET') {
        return jsonResponse({ error: 'Método no permitido' }, 405, corsHeaders());
      }
      const status = await readStatus(env);
      return jsonResponse(status, 200, corsHeaders());
    }

    // 2. Autenticación del panel
    if (pathname === '/api/login' && method === 'POST') {
      return handleLogin(request, env);
    }

    if (pathname === '/api/logout' && method === 'POST') {
      const isHttps = url.protocol === 'https:';
      return jsonResponse(
        { ok: true },
        200,
        {
          ...securityHeaders(),
          'Set-Cookie': buildCookie('', 0, isHttps),
        }
      );
    }

    // 3. Actualización de estado (solo administradores autenticados)
    if (pathname === '/api/status') {
      const authenticated = await isAuthenticated(request, env);
      if (!authenticated) {
        return jsonResponse(
          { error: 'Sesión no autorizada. Vuelve a iniciar sesión.' },
          401,
          securityHeaders()
        );
      }

      if (method === 'GET') {
        const status = await readStatus(env);
        return jsonResponse(status, 200, securityHeaders());
      }

      if (method === 'POST') {
        return handleUpdateStatus(request, env);
      }

      return jsonResponse({ error: 'Método no permitido' }, 405, securityHeaders());
    }

    // 4. Panel web de administración (/ o /panel)
    if ((pathname === '/' || pathname === '/panel') && method === 'GET') {
      const configured = Boolean(env.ADMIN_PASSWORD && env.SITE_STATUS);
      const authenticated = configured ? await isAuthenticated(request, env) : false;
      const status = configured ? await readStatus(env) : DEFAULT_STATUS;
      const siteUrl = sanitizeSiteUrl(env.SITE_URL);

      return new Response(
        renderPanelHtml({
          configured,
          missingPassword: !env.ADMIN_PASSWORD,
          missingKv: !env.SITE_STATUS,
          authenticated,
          status,
          siteUrl,
        }),
        {
          status: 200,
          headers: {
            'Content-Type': 'text/html; charset=utf-8',
            ...securityHeaders(),
          },
        }
      );
    }

    return new Response('No encontrado', {
      status: 404,
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        ...securityHeaders(),
      },
    });
  },
};

function corsHeaders() {
  return {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Cache-Control': 'no-store, no-cache, must-revalidate, max-age=0',
    Pragma: 'no-cache',
    Expires: '0',
  };
}

function securityHeaders() {
  return {
    'Cache-Control': 'no-store, no-cache, must-revalidate, max-age=0',
    Pragma: 'no-cache',
    'X-Robots-Tag': 'noindex, nofollow, noarchive',
    'X-Frame-Options': 'DENY',
    'X-Content-Type-Options': 'nosniff',
    'Referrer-Policy': 'no-referrer',
    'Content-Security-Policy':
      "default-src 'self'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; img-src 'self' data:; frame-ancestors 'none'; base-uri 'none'; form-action 'self'",
  };
}

function jsonResponse(payload, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      ...extraHeaders,
    },
  });
}

async function readStatus(env) {
  if (!env.SITE_STATUS) {
    return { ...DEFAULT_STATUS };
  }

  try {
    const raw = await env.SITE_STATUS.get(STATUS_KEY, 'json');
    if (!raw || typeof raw !== 'object') {
      return { ...DEFAULT_STATUS };
    }
    return {
      paused: Boolean(raw.paused),
      title:
        typeof raw.title === 'string' && raw.title.trim()
          ? raw.title.trim().slice(0, 120)
          : DEFAULT_STATUS.title,
      message:
        typeof raw.message === 'string' && raw.message.trim()
          ? raw.message.trim().slice(0, 500)
          : DEFAULT_STATUS.message,
      updatedAt: typeof raw.updatedAt === 'string' ? raw.updatedAt : null,
    };
  } catch {
    return { ...DEFAULT_STATUS };
  }
}

async function handleLogin(request, env) {
  if (!env.ADMIN_PASSWORD || !env.SITE_STATUS) {
    return jsonResponse(
      { error: 'Falta configurar ADMIN_PASSWORD o el KV SITE_STATUS en Cloudflare.' },
      503,
      securityHeaders()
    );
  }

  const clientIp = request.headers.get('CF-Connecting-IP') || 'unknown';
  const rateKey = `rl:${clientIp}`;
  const attemptsRaw = await env.SITE_STATUS.get(rateKey);
  const attempts = attemptsRaw ? Number.parseInt(attemptsRaw, 10) || 0 : 0;

  if (attempts >= RATE_LIMIT_MAX_ATTEMPTS) {
    return jsonResponse(
      { error: 'Demasiados intentos fallidos. Espera 15 minutos e inténtalo nuevamente.' },
      429,
      securityHeaders()
    );
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return jsonResponse({ error: 'Solicitud inválida.' }, 400, securityHeaders());
  }

  const password = typeof body?.password === 'string' ? body.password : '';
  const valid = await timingSafeEqualString(password, env.ADMIN_PASSWORD);

  if (!valid) {
    await env.SITE_STATUS.put(rateKey, String(attempts + 1), {
      expirationTtl: RATE_LIMIT_WINDOW_SECONDS,
    });
    return jsonResponse({ error: 'Contraseña incorrecta.' }, 401, securityHeaders());
  }

  if (attempts > 0) {
    await env.SITE_STATUS.delete(rateKey);
  }

  const token = await createSessionToken(env.ADMIN_PASSWORD);
  const isHttps = new URL(request.url).protocol === 'https:';
  return jsonResponse(
    { ok: true },
    200,
    {
      ...securityHeaders(),
      'Set-Cookie': buildCookie(token, SESSION_TTL_SECONDS, isHttps),
    }
  );
}

async function handleUpdateStatus(request, env) {
  let body;
  try {
    body = await request.json();
  } catch {
    return jsonResponse({ error: 'Cuerpo JSON inválido.' }, 400, securityHeaders());
  }

  if (typeof body?.paused !== 'boolean') {
    return jsonResponse(
      { error: 'El campo "paused" debe ser booleano.' },
      400,
      securityHeaders()
    );
  }

  const current = await readStatus(env);
  const title =
    typeof body.title === 'string' && body.title.trim()
      ? body.title.trim().slice(0, 120)
      : current.title;
  const message =
    typeof body.message === 'string' && body.message.trim()
      ? body.message.trim().slice(0, 500)
      : current.message;

  const nextStatus = {
    paused: body.paused,
    title,
    message,
    updatedAt: new Date().toISOString(),
  };

  await env.SITE_STATUS.put(STATUS_KEY, JSON.stringify(nextStatus));
  return jsonResponse(nextStatus, 200, securityHeaders());
}

function buildCookie(value, maxAgeSeconds, isHttps = true) {
  const parts = [
    `${SESSION_COOKIE}=${value}`,
    'Path=/',
    'HttpOnly',
    ...(isHttps ? ['Secure'] : []),
    'SameSite=Strict',
    `Max-Age=${maxAgeSeconds}`,
  ];
  return parts.join('; ');
}

function getCookie(request, name) {
  const cookieHeader = request.headers.get('Cookie') || '';
  const pairs = cookieHeader.split(';');
  for (const pair of pairs) {
    const idx = pair.indexOf('=');
    if (idx === -1) continue;
    const key = pair.slice(0, idx).trim();
    if (key === name) {
      return pair.slice(idx + 1).trim();
    }
  }
  return null;
}

async function signValue(payload, secret) {
  const key = await crypto.subtle.importKey(
    'raw',
    encoder.encode(`esa-control-v1:${secret}`),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  const signature = await crypto.subtle.sign('HMAC', key, encoder.encode(payload));
  return toBase64Url(new Uint8Array(signature));
}

async function createSessionToken(secret) {
  const exp = Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS;
  const nonceBytes = new Uint8Array(12);
  crypto.getRandomValues(nonceBytes);
  const payload = `${exp}.${toBase64Url(nonceBytes)}`;
  const sig = await signValue(payload, secret);
  return `${payload}.${sig}`;
}

async function isAuthenticated(request, env) {
  if (!env.ADMIN_PASSWORD) return false;
  const token = getCookie(request, SESSION_COOKIE);
  if (!token) return false;

  const parts = token.split('.');
  if (parts.length !== 3) return false;

  const [expStr, nonce, sig] = parts;
  const exp = Number.parseInt(expStr, 10);
  if (!Number.isFinite(exp) || exp < Math.floor(Date.now() / 1000)) {
    return false;
  }

  const expectedSig = await signValue(`${expStr}.${nonce}`, env.ADMIN_PASSWORD);
  return timingSafeEqualString(sig, expectedSig);
}

async function timingSafeEqualString(a, b) {
  const key = await crypto.subtle.importKey(
    'raw',
    encoder.encode('esa-constant-time-compare-key'),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  const [hashA, hashB] = await Promise.all([
    crypto.subtle.sign('HMAC', key, encoder.encode(String(a))),
    crypto.subtle.sign('HMAC', key, encoder.encode(String(b))),
  ]);
  const bytesA = new Uint8Array(hashA);
  const bytesB = new Uint8Array(hashB);
  if (bytesA.length !== bytesB.length) return false;

  let diff = 0;
  for (let i = 0; i < bytesA.length; i += 1) {
    diff |= bytesA[i] ^ bytesB[i];
  }
  return diff === 0;
}

function toBase64Url(bytes) {
  let binary = '';
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

function sanitizeSiteUrl(raw) {
  if (typeof raw !== 'string' || !raw.trim()) return 'https://estudiosilvarq.cl';
  try {
    const parsed = new URL(raw.trim());
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
  } catch {
    // ignore invalid URL
  }
  return 'https://estudiosilvarq.cl';
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function renderPanelHtml({
  configured,
  missingPassword,
  missingKv,
  authenticated,
  status,
  siteUrl,
}) {
  const safeTitle = escapeHtml(status.title);
  const safeMessage = escapeHtml(status.message);
  const safeSiteUrl = escapeHtml(siteUrl);

  const initialStateJson = JSON.stringify({
    paused: status.paused,
    title: status.title,
    message: status.message,
    updatedAt: status.updatedAt,
  }).replace(/</g, '\\u003c');

  return `<!doctype html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="robots" content="noindex, nofollow" />
  <title>Control de Estado — Estudio Silva Arquitectos</title>
  <style>
    :root {
      --bg: #0b0b0a;
      --surface: #141413;
      --surface-2: #1c1c1a;
      --border: rgba(234, 230, 222, 0.14);
      --ink: #eae6de;
      --muted: rgba(234, 230, 222, 0.65);
      --brand-red: #dc0d15;
      --ok: #22c55e;
      --ok-bg: rgba(34, 197, 94, 0.12);
      --pause-bg: rgba(220, 13, 21, 0.14);
    }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      min-height: 100vh;
      background: var(--bg);
      color: var(--ink);
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Inter, Roboto, sans-serif;
      display: grid;
      place-items: center;
      padding: 24px;
      line-height: 1.5;
    }
    .card {
      width: 100%;
      max-width: 520px;
      background: var(--surface);
      border: 1px solid var(--border);
      padding: 36px 32px;
    }
    .brand {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      padding-bottom: 24px;
      border-bottom: 1px solid var(--border);
      margin-bottom: 28px;
    }
    .wordmark {
      font-size: 1.05rem;
      letter-spacing: -0.01em;
      font-weight: 500;
    }
    .wordmark strong { color: var(--brand-red); font-weight: 700; }
    .wordmark span { color: var(--muted); font-weight: 400; margin-left: 6px; }
    .eyebrow {
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 0.72rem;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      color: var(--muted);
    }
    h1 {
      font-size: 1.45rem;
      font-weight: 500;
      letter-spacing: -0.02em;
      margin: 8px 0 8px;
    }
    .desc {
      color: var(--muted);
      font-size: 0.92rem;
      margin-bottom: 24px;
    }
    .status-box {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      padding: 18px 20px;
      border: 1px solid var(--border);
      background: var(--surface-2);
      margin-bottom: 22px;
    }
    .badge {
      display: inline-flex;
      align-items: center;
      gap: 9px;
      font-size: 0.85rem;
      font-weight: 600;
      letter-spacing: 0.04em;
      text-transform: uppercase;
      padding: 6px 12px;
    }
    .badge--live { background: var(--ok-bg); color: var(--ok); }
    .badge--paused { background: var(--pause-bg); color: #ff5c62; }
    .dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: currentColor;
    }
    .meta {
      font-size: 0.8rem;
      color: var(--muted);
      text-align: right;
    }
    .btn {
      width: 100%;
      padding: 14px 20px;
      font-size: 0.95rem;
      font-weight: 600;
      cursor: pointer;
      border: 1px solid transparent;
      transition: opacity 0.18s ease, background 0.18s ease, border-color 0.18s ease;
    }
    .btn:disabled { opacity: 0.55; cursor: not-allowed; }
    .btn--pause {
      background: var(--brand-red);
      color: #fff;
    }
    .btn--pause:hover:not(:disabled) { opacity: 0.9; }
    .btn--resume {
      background: var(--ink);
      color: var(--bg);
    }
    .btn--resume:hover:not(:disabled) { opacity: 0.9; }
    .btn--ghost {
      background: transparent;
      color: var(--ink);
      border-color: var(--border);
    }
    .btn--ghost:hover:not(:disabled) { border-color: var(--ink); }
    .btn--small {
      width: auto;
      padding: 8px 14px;
      font-size: 0.8rem;
      font-weight: 500;
    }
    .field {
      margin-bottom: 16px;
    }
    label {
      display: block;
      font-size: 0.8rem;
      color: var(--muted);
      margin-bottom: 6px;
      letter-spacing: 0.02em;
    }
    input[type="password"],
    input[type="text"],
    textarea {
      width: 100%;
      background: var(--bg);
      border: 1px solid var(--border);
      color: var(--ink);
      padding: 12px 14px;
      font: inherit;
      font-size: 0.95rem;
    }
    textarea { resize: vertical; min-height: 92px; }
    input:focus, textarea:focus {
      outline: none;
      border-color: var(--ink);
    }
    details {
      margin-top: 22px;
      border-top: 1px solid var(--border);
      padding-top: 18px;
    }
    summary {
      cursor: pointer;
      font-size: 0.86rem;
      color: var(--muted);
      user-select: none;
      margin-bottom: 14px;
    }
    .feedback {
      margin-top: 14px;
      font-size: 0.86rem;
      min-height: 20px;
    }
    .feedback--err { color: #ff6b70; }
    .feedback--ok { color: #6ee7b7; }
    .footer-actions {
      margin-top: 26px;
      padding-top: 20px;
      border-top: 1px solid var(--border);
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      flex-wrap: wrap;
    }
    a.link {
      color: var(--muted);
      font-size: 0.84rem;
      text-decoration: none;
      border-bottom: 1px solid transparent;
    }
    a.link:hover { color: var(--ink); border-bottom-color: var(--ink); }
    .warn {
      padding: 16px;
      border: 1px solid rgba(220, 13, 21, 0.45);
      background: rgba(220, 13, 21, 0.1);
      font-size: 0.88rem;
    }
    .warn ul { margin: 10px 0 0 18px; }
  </style>
</head>
<body>
  <main class="card">
    <div class="brand">
      <div class="wordmark">estudio<strong>silva</strong><span>| control</span></div>
      <span class="eyebrow">Control externo</span>
    </div>

    ${
      !configured
        ? `<div class="warn">
            <strong>Falta completar la configuración en Cloudflare:</strong>
            <ul>
              ${missingKv ? '<li>Vincular el KV Namespace con nombre <code>SITE_STATUS</code>.</li>' : ''}
              ${missingPassword ? '<li>Crear el secreto <code>ADMIN_PASSWORD</code>.</li>' : ''}
            </ul>
          </div>`
        : !authenticated
          ? `<p class="eyebrow">Acceso restringido</p>
             <h1>Iniciar sesión</h1>
             <p class="desc">Ingresa tu contraseña de administración para pausar o reactivar la web.</p>
             <form id="login-form">
               <div class="field">
                 <label for="password">Contraseña</label>
                 <input id="password" name="password" type="password" autocomplete="current-password" required autofocus />
               </div>
               <button class="btn btn--resume" type="submit" id="login-btn">Entrar al panel</button>
               <p class="feedback" id="login-feedback" aria-live="polite"></p>
             </form>`
          : `<p class="eyebrow">Estado actual de la web</p>
             <h1>Control de disponibilidad</h1>
             <p class="desc">El cambio se aplica al instante en cualquier servidor que mantenga la integración.</p>

             <div class="status-box">
               <span id="status-badge" class="badge ${status.paused ? 'badge--paused' : 'badge--live'}">
                 <span class="dot"></span>
                 <span id="status-label">${status.paused ? 'Pausada (Mantenimiento)' : 'Activa (En línea)'}</span>
               </span>
               <div class="meta" id="status-updated">Sin cambios previos</div>
             </div>

             <button
               id="toggle-btn"
               type="button"
               class="btn ${status.paused ? 'btn--resume' : 'btn--pause'}"
             >
               ${status.paused ? 'Reactivar sitio web' : 'Pausar sitio web'}
             </button>
             <p class="feedback" id="panel-feedback" aria-live="polite"></p>

             <details>
               <summary>Personalizar mensaje de mantenimiento (opcional)</summary>
               <div class="field">
                 <label for="maint-title">Título</label>
                 <input id="maint-title" type="text" maxlength="120" value="${safeTitle}" />
               </div>
               <div class="field">
                 <label for="maint-message">Mensaje</label>
                 <textarea id="maint-message" maxlength="500">${safeMessage}</textarea>
               </div>
               <button id="save-copy-btn" type="button" class="btn btn--ghost">Guardar texto</button>
             </details>

             <div class="footer-actions">
               <a class="link" href="${safeSiteUrl}" target="_blank" rel="noopener noreferrer">Abrir sitio web ↗</a>
               <button id="logout-btn" type="button" class="btn btn--ghost btn--small">Cerrar sesión</button>
             </div>`
    }
  </main>

  <script>
    (function () {
      const loginForm = document.getElementById('login-form');
      if (loginForm) {
        const pwInput = document.getElementById('password');
        const loginBtn = document.getElementById('login-btn');
        const feedback = document.getElementById('login-feedback');

        loginForm.addEventListener('submit', async function (e) {
          e.preventDefault();
          feedback.textContent = '';
          feedback.className = 'feedback';
          loginBtn.disabled = true;
          loginBtn.textContent = 'Verificando...';
          try {
            const res = await fetch('/api/login', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ password: pwInput.value }),
            });
            const data = await res.json().catch(() => ({}));
            if (!res.ok) {
              feedback.textContent = data.error || 'No se pudo iniciar sesión.';
              feedback.className = 'feedback feedback--err';
              loginBtn.disabled = false;
              loginBtn.textContent = 'Entrar al panel';
              pwInput.select();
              return;
            }
            window.location.reload();
          } catch {
            feedback.textContent = 'Error de conexión. Intenta nuevamente.';
            feedback.className = 'feedback feedback--err';
            loginBtn.disabled = false;
            loginBtn.textContent = 'Entrar al panel';
          }
        });
        return;
      }

      const toggleBtn = document.getElementById('toggle-btn');
      if (!toggleBtn) return;

      let state = ${initialStateJson};
      const badge = document.getElementById('status-badge');
      const statusLabel = document.getElementById('status-label');
      const updatedEl = document.getElementById('status-updated');
      const feedback = document.getElementById('panel-feedback');
      const titleInput = document.getElementById('maint-title');
      const messageInput = document.getElementById('maint-message');
      const saveCopyBtn = document.getElementById('save-copy-btn');
      const logoutBtn = document.getElementById('logout-btn');

      function formatDate(iso) {
        if (!iso) return 'Sin cambios registrados';
        try {
          return new Intl.DateTimeFormat('es-CL', {
            dateStyle: 'short',
            timeStyle: 'short',
            timeZone: 'America/Santiago',
          }).format(new Date(iso));
        } catch {
          return iso;
        }
      }

      function renderState() {
        badge.className = 'badge ' + (state.paused ? 'badge--paused' : 'badge--live');
        statusLabel.textContent = state.paused ? 'Pausada (Mantenimiento)' : 'Activa (En línea)';
        toggleBtn.className = 'btn ' + (state.paused ? 'btn--resume' : 'btn--pause');
        toggleBtn.textContent = state.paused ? 'Reactivar sitio web' : 'Pausar sitio web';
        updatedEl.textContent = formatDate(state.updatedAt);
      }

      async function saveStatus(nextPaused, successText) {
        feedback.textContent = '';
        feedback.className = 'feedback';
        toggleBtn.disabled = true;
        saveCopyBtn.disabled = true;
        try {
          const res = await fetch('/api/status', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              paused: nextPaused,
              title: titleInput.value,
              message: messageInput.value,
            }),
          });
          if (res.status === 401) {
            window.location.reload();
            return;
          }
          const data = await res.json().catch(() => ({}));
          if (!res.ok) {
            throw new Error(data.error || 'Error al guardar el estado.');
          }
          state = data;
          renderState();
          feedback.textContent = successText;
          feedback.className = 'feedback feedback--ok';
        } catch (err) {
          feedback.textContent = err.message || 'No se pudo actualizar el estado.';
          feedback.className = 'feedback feedback--err';
        } finally {
          toggleBtn.disabled = false;
          saveCopyBtn.disabled = false;
        }
      }

      renderState();

      toggleBtn.addEventListener('click', function () {
        const nextPaused = !state.paused;
        const msg = nextPaused
          ? 'Sitio pausado. Quienes entren ahora verán la página de mantenimiento.'
          : 'Sitio reactivado. La web ya vuelve a mostrarse normalmente.';
        saveStatus(nextPaused, msg);
      });

      saveCopyBtn.addEventListener('click', function () {
        saveStatus(state.paused, 'Texto de mantenimiento actualizado.');
      });

      logoutBtn.addEventListener('click', async function () {
        await fetch('/api/logout', { method: 'POST' });
        window.location.reload();
      });
    })();
  </script>
</body>
</html>`;
}
