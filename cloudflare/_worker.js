/* zavro-office.pages.dev: shows the Office page from GitHub Pages at the top of its own address.
   shortcut: every open reads from GitHub Pages, so it needs GitHub up; upload the files to Cloudflare if that ever matters. */
const FROM = 'https://isaac-priyadarshan.github.io/zavro/';
const FILES = { '/': 'office/', '/manifest.webmanifest': 'office/manifest.webmanifest', '/office.js': 'office.js', '/favicon.png': 'favicon.png', '/icon-180.png': 'icon-180.png', '/icon-192.png': 'icon-192.png', '/icon-512.png': 'icon-512.png' };
export default {
  async fetch(req) {
    const u = new URL(req.url), file = Object.hasOwn(FILES, u.pathname) && FILES[u.pathname];
    if (u.pathname === '/index.html' || u.pathname === '/office' || u.pathname === '/office/') return Response.redirect(u.origin + '/' + u.search, 302);
    if (!file) return new Response('Not found', { status: 404 });
    if (req.method !== 'GET' && req.method !== 'HEAD') return new Response('Not allowed', { status: 405 });
    const r = await fetch(FROM + file).catch(() => null);
    if (!r || !r.ok) return new Response('Zavro Office cannot be reached right now. Please try again in a minute.', { status: 502 });
    const h = { 'content-type': r.headers.get('content-type'), 'cache-control': r.headers.get('cache-control') || 'max-age=600' };
    // the page sits one folder deep on GitHub and at the top here
    return new Response(file.startsWith('office/') ? (await r.text()).replaceAll('../', './') : r.body, { headers: h });
  }
};
