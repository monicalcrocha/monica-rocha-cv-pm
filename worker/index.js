// Cloudflare Worker for the PM edition: serves the built site and forwards the two forms
// to the sales CV Worker through a service binding, so the Turnstile secret and the
// email binding live in one place only.
const FORMS = new Set(['/api/contact', '/api/feedback']);

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    if (url.pathname.startsWith('/api/')) {
      if (!FORMS.has(url.pathname)) return Response.json({ error: 'Not found' }, { status: 404 });
      const target = new URL(url.pathname, 'https://monica-rocha-cv.mrocha.io');
      return env.CV.fetch(new Request(target, req));
    }
    return env.ASSETS.fetch(req);
  },
};
