# CV — Mónica Rocha (PM edition)

Interactive CV for Project & Product Management roles, styled after a project tracker:
React + Vite + Tailwind, served by a Cloudflare Worker at https://monica-rocha-cv-pm.mrocha.io

- `npm run dev`: Vite dev server (no /api)
- Forms (`/api/contact`, `/api/feedback`) are forwarded to the sales CV Worker (`monica-rocha-cv`)
  through a service binding; that Worker holds the Turnstile secret and the email binding.
- Content lives in `src/data/` (`issues.js`, `ui.js`, `recommendations.js`).
