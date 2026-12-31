// Pre-launch password gate (Vercel Routing Middleware, Node.js runtime).
//
// - SITE_PASSWORD unset or empty: every request passes straight through (the site is open).
// - Otherwise every request, static files included, needs a valid access cookie. Without one, a
//   browser navigation gets the "coming soon" page below and any other request a plain 401.
// - The form posts to /__gate. The password is compared server-side in constant time; it is never
//   sent to the browser, logged, or written into the bundle or the repo.
// - A correct password sets hht_access for 30 days: Secure, HttpOnly, SameSite=Lax. Its value is
//   "<expiry>.<HMAC-SHA256 of the expiry>", keyed with PBKDF2(SITE_PASSWORD), so it doesn't contain
//   the password, can't be forged without it, and changing the password signs everyone out.
// - Only the icons the gate page itself shows are outside the matcher.
//
// After launch, remove the SITE_PASSWORD variable (the site opens) or delete this file (no more
// middleware invocations).
// Continue to the deployment's files: the same response @vercel/functions' next() returns (an empty
// 200 with x-middleware-next: 1), inlined so the gate adds no dependency
// Files under /static/ have a content hash in their name, so a visitor's own browser may keep them (30 days,
// as long as a sign-in) instead of re-checking each one on every visit. "private": no shared cache keeps them.
// Refusals below never get this: they stay no-store.
const next = (pathname: string) => new Response(null, {
  headers: {
    'x-middleware-next': '1',
    ...(pathname.startsWith('/static/') ? { 'Cache-Control': 'private, max-age=2592000, immutable' } : {}),
  },
});

export const config = {
  matcher: ['/((?!favicon\\.svg|favicon-16x16\\.png|favicon-32x32\\.png|apple-touch-icon\\.png).*)'],
};

const COOKIE = 'hht_access';
const GATE_PATH = '/__gate';
const MAX_AGE = 30 * 24 * 60 * 60; // seconds
const enc = new TextEncoder();

// Signing key derived from the password, kept per warm instance so PBKDF2 runs once, not per request
let keyCache: { password: string; key: Promise<CryptoKey> } | null = null;
function signingKey(password: string): Promise<CryptoKey> {
  if (keyCache?.password !== password) {
    const key = crypto.subtle
      .importKey('raw', enc.encode(password), 'PBKDF2', false, ['deriveKey'])
      .then(base => crypto.subtle.deriveKey(
        { name: 'PBKDF2', hash: 'SHA-256', salt: enc.encode('hiphoptree-gate-v1'), iterations: 210000 },
        base,
        { name: 'HMAC', hash: 'SHA-256', length: 256 },
        false,
        ['sign'],
      ));
    keyCache = { password, key };
  }
  return keyCache.key;
}

const toHex = (buf: ArrayBuffer) => Array.from(new Uint8Array(buf), b => b.toString(16).padStart(2, '0')).join('');

async function sign(password: string, expiry: number): Promise<string> {
  const mac = await crypto.subtle.sign('HMAC', await signingKey(password), enc.encode(`hht-gate:v1:${expiry}`));
  return toHex(mac);
}

// Constant-time comparison of two equal-length strings
function sameString(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

// Compare digests so the comparison takes the same time whatever the input length
async function passwordMatches(input: string, password: string): Promise<boolean> {
  const [a, b] = await Promise.all([input, password].map(s => crypto.subtle.digest('SHA-256', enc.encode(s))));
  return sameString(toHex(a), toHex(b));
}

function readCookie(request: Request, name: string): string | null {
  const header = request.headers.get('cookie') || '';
  for (const part of header.split(';')) {
    const i = part.indexOf('=');
    if (i > -1 && part.slice(0, i).trim() === name) return part.slice(i + 1).trim();
  }
  return null;
}

async function hasAccess(request: Request, password: string): Promise<boolean> {
  const value = readCookie(request, COOKIE);
  const match = value && /^(\d{10})\.([0-9a-f]{64})$/.exec(value);
  if (!match) return false;
  const expiry = Number(match[1]);
  const now = Math.floor(Date.now() / 1000);
  if (expiry <= now || expiry > now + MAX_AGE + 60) return false;
  return sameString(match[2], await sign(password, expiry));
}

// Where to send the visitor after a correct password: a same-site path only
function safeNext(value: unknown): string {
  return typeof value === 'string' && value.startsWith('/') && !value.startsWith('//') && !value.includes('\\')
    ? value : '/';
}

const escapeHtml = (s: string) => s.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c] as string));

const NO_STORE = { 'Cache-Control': 'private, no-store', 'Vary': 'Cookie' };

function gatePage(nextPath: string, wrong: boolean, status: number): Response {
  return new Response(renderGate(nextPath, wrong), {
    status,
    headers: { ...NO_STORE, 'Content-Type': 'text/html; charset=utf-8', 'X-Frame-Options': 'DENY', 'Referrer-Policy': 'same-origin' },
  });
}

export default async function middleware(request: Request) {
  const password = process.env.SITE_PASSWORD;
  const url = new URL(request.url);
  if (!password) return next(url.pathname);

  if (url.pathname === GATE_PATH) {
    if (request.method !== 'POST') return Response.redirect(new URL('/', url), 303);
    let input = '';
    let nextPath = '/';
    try {
      const form = await request.formData();
      input = String(form.get('password') ?? '');
      nextPath = safeNext(form.get('next'));
    } catch { /* not a form: treated as a wrong password */ }
    if (input && await passwordMatches(input, password)) {
      const expiry = Math.floor(Date.now() / 1000) + MAX_AGE;
      const value = `${expiry}.${await sign(password, expiry)}`;
      return new Response(null, {
        status: 303,
        headers: {
          ...NO_STORE,
          Location: nextPath,
          'Set-Cookie': `${COOKIE}=${value}; Max-Age=${MAX_AGE}; Path=/; Secure; HttpOnly; SameSite=Lax`,
        },
      });
    }
    await new Promise(resolve => setTimeout(resolve, 600)); // slows guessing a little
    return gatePage(nextPath, true, 401);
  }

  if (await hasAccess(request, password)) return next(url.pathname);

  const wantsPage = request.method === 'GET' && (request.headers.get('accept') || '').includes('text/html');
  if (!wantsPage) {
    return new Response('Password required\n', { status: 401, headers: { ...NO_STORE, 'Content-Type': 'text/plain; charset=utf-8' } });
  }
  // 200 for the home page so link previews read its meta tags; 401 for any other path
  return gatePage(url.pathname + url.search, false, url.pathname === '/' ? 200 : 401);
}

// ── Coming-soon page: the site's logo (as in src/Logo.js), tagline, launch date ──
const DESCRIPTION = "HipHopTree is an interactive knowledge graph of hip-hop's mentor, collaboration, and family connections. Launching 11.08.27.";

function renderGate(nextPath: string, wrong: boolean): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<meta name="theme-color" content="#0a0a0a" />
<title>HipHopTree: The Visual Lineage of Hip-Hop</title>
<meta name="description" content="${DESCRIPTION}" />
<meta property="og:title" content="HipHopTree: The Visual Lineage of Hip-Hop" />
<meta property="og:description" content="${DESCRIPTION}" />
<meta property="og:url" content="https://hiphoptree.com" />
<meta property="og:type" content="website" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:site" content="@TheHipHopTree" />
<meta name="twitter:title" content="HipHopTree: The Visual Lineage of Hip-Hop" />
<meta name="twitter:description" content="${DESCRIPTION}" />
<link rel="icon" type="image/svg+xml" href="/favicon.svg" />
<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
<link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
<style>
  * { margin: 0; padding: 0; box-sizing: border-box; }
  html, body { min-height: 100%; }
  body {
    background: #060608; color: #fff;
    font-family: 'Segoe UI', system-ui, -apple-system, sans-serif;
    display: flex; align-items: center; justify-content: center;
    min-height: 100vh; min-height: 100dvh; padding: 32px 16px;
    background-image: radial-gradient(ellipse at 20% 10%, rgba(255,215,0,0.07), transparent 55%),
                      radial-gradient(ellipse at 85% 90%, rgba(168,85,247,0.08), transparent 55%);
  }
  main { width: 100%; max-width: 460px; text-align: center; }
  .logo { display: inline-flex; align-items: center; gap: 12px; margin-bottom: 40px; }
  .wordmark { position: relative; display: inline-flex; }
  .wordmark-text { font-weight: bold; font-size: 20px; color: #ffffff; }
  .wordmark-square { position: absolute; top: -4px; right: -12px; width: 10px; height: 10px; background: #FF8C00; border-radius: 3px; }
  .eyebrow { font-size: 11px; font-weight: 600; letter-spacing: 2.5px; text-transform: uppercase; color: #777; margin-bottom: 18px; }
  h1 { font-size: clamp(30px, 8vw, 48px); font-weight: 800; letter-spacing: -1px; line-height: 1.1; margin-bottom: 28px; color: #ccc; }
  .date { display: block; font-size: clamp(44px, 14vw, 72px); font-weight: 800; letter-spacing: 2px; color: #FFD700; line-height: 1; margin-bottom: 40px; font-variant-numeric: tabular-nums; }
  form { display: flex; gap: 10px; }
  input {
    flex: 1 1 auto; min-width: 0; height: 48px; padding: 0 16px;
    background: rgba(255,255,255,0.04); border: 1.5px solid rgba(255,255,255,0.14); border-radius: 4px;
    color: #fff; font: inherit; font-size: 16px;
  }
  input:focus { outline: none; border-color: #FFD700; }
  button {
    flex: 0 0 auto; height: 48px; padding: 0 22px; cursor: pointer;
    background: transparent; border: 1.5px solid rgba(255,215,0,0.5); border-radius: 4px;
    color: #FFD700; font: inherit; font-size: 14px; font-weight: 700; letter-spacing: 2px; text-transform: uppercase;
  }
  button:hover, button:focus-visible { background: rgba(255,215,0,0.08); border-color: #FFD700; color: #fff; outline: none; }
  .error { color: #f87171; font-size: 14px; margin-top: 14px; min-height: 20px; }
  .sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
  @media (max-width: 420px) { form { flex-direction: column; } button { width: 100%; } }
</style>
</head>
<body>
<main>
  <div class="logo" aria-label="HipHopTree">
    <svg width="32" height="32" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <line x1="100" y1="180" x2="70" y2="130" stroke="#FF8C00" stroke-width="4" stroke-linecap="round"/>
      <line x1="100" y1="180" x2="130" y2="130" stroke="#FF8C00" stroke-width="4" stroke-linecap="round"/>
      <line x1="70" y1="130" x2="45" y2="80" stroke="#FF8C00" stroke-width="4" stroke-linecap="round"/>
      <line x1="70" y1="130" x2="85" y2="80" stroke="#FF8C00" stroke-width="4" stroke-linecap="round"/>
      <line x1="130" y1="130" x2="115" y2="80" stroke="#FF8C00" stroke-width="4" stroke-linecap="round"/>
      <line x1="130" y1="130" x2="155" y2="80" stroke="#FF8C00" stroke-width="4" stroke-linecap="round"/>
      <circle cx="100" cy="180" r="11" fill="#ffffff"/>
      <circle cx="70" cy="130" r="8" fill="#FF8C00"/>
      <circle cx="130" cy="130" r="8" fill="#FF8C00"/>
      <circle cx="45" cy="80" r="6" fill="#FF8C00"/>
      <circle cx="85" cy="80" r="6" fill="#FF8C00"/>
      <circle cx="115" cy="80" r="6" fill="#FF8C00"/>
      <circle cx="155" cy="80" r="6" fill="#FF8C00"/>
    </svg>
    <span class="wordmark"><span class="wordmark-text">HipHopTree</span><span class="wordmark-square"></span></span>
  </div>
  <p class="eyebrow">Coming soon</p>
  <h1>The Visual Lineage of Hip-Hop.</h1>
  <time class="date" datetime="2027-08-11">11.08.27</time>
  <form method="post" action="${GATE_PATH}">
    <input type="hidden" name="next" value="${escapeHtml(nextPath)}" />
    <label class="sr-only" for="password">Password</label>
    <input id="password" name="password" type="password" placeholder="Password" autocomplete="current-password" required autofocus />
    <button type="submit">Enter</button>
  </form>
  <p class="error" role="alert">${wrong ? 'Wrong password. Try again.' : ''}</p>
</main>
</body>
</html>`;
}
