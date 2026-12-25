// zavrohaven.pages.dev: serves Haven's page from the gh-pages branch, so one push updates both addresses.
// shortcut: 100,000 requests a day on the free plan, link the repository in Cloudflare when Haven outgrows it.
const FROM = 'https://isaac-priyadarshan.github.io/zavro'

export default {
  async fetch(req) {
    if (req.method !== 'GET' && req.method !== 'HEAD') return new Response('Not allowed', { status: 405 })
    const path = new URL(req.url).pathname
    if (/^\/office(\/|$)/.test(path)) return new Response('Not found', { status: 404 }) // Office is a separate site
    const r = await fetch(FROM + path, { method: req.method })
    return new Response(r.body, r)
  },
}
