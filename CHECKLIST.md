# Launch & security checklist — New Life Church Litein

Status of every item against the site. Legend: ✅ done · ⚪ not applicable (and why).

**Context:** this is a **multi-page static website** (15 HTML pages, shared `assets/css/site.css` and `assets/js/site.js`, plus `sw.js`) served by Cloudflare Pages. There is **no server, no database, no user accounts, no build step and no package manager**.

## Security & code hygiene

| Item | Status | Notes |
|---|---|---|
| Remove unused packages | ⚪ | No `node_modules` or build pipeline — external resources are click-to-load embeds (YouTube, Google Maps) and Shine Jesus FM audio stream. |
| Check git for secrets | ✅ | No API keys, tokens or passwords in source. Google Map uses the keyless embed. `.gitignore` excludes `.env*`. |
| Add rate limiting | ⚪ | No server/API to rate-limit. Forms validate client-side and hand off directly to WhatsApp (`wa.me/254741277938`). |
| Check user access / auth | ⚪ | No user accounts, logins or admin routes. |
| Sanitize forms | ✅ | Form inputs are validated inline and URL-encoded into the WhatsApp link; dynamic DOM updates use safe `textContent` / DOM nodes. |
| Protect against XSS | ✅ | Strict CSP in `_headers` allows only `'self'` scripts and the hashed `<head>` class toggle. |
| Debug mode | ✅ | No `console`/debug statements left in production scripts. |
| Security headers | ✅ | `_headers` sets CSP (`worker-src 'self'`), HSTS, `X-Content-Type-Options`, `X-Frame-Options`, `Cross-Origin-Opener-Policy`, `Referrer-Policy`, `Permissions-Policy`. |

## Launch & SEO checklist

| # | Item | Status | Notes |
|---|---|---|---|
| 1 | Legal & notice pages | ✅ | Separate pages: `/privacy`, `/terms`, `/accessibility`, `/filming-notice` (updated for Shine Jesus Media Department). |
| 2 | Force HTTPS | ✅ | HSTS header (`max-age=1y; includeSubDomains; preload`) + Cloudflare Pages HTTPS redirect. |
| 3 | Privacy by default | ✅ | No cookies set on load; YouTube, Google Maps and Shine Jesus FM radio load only on user interaction; notes use `localStorage` only. |
| 4 | Meta & Open Graph | ✅ | Unique `<title>`, description, canonical, and page-specific `og:image` with width/height/alt across main pages; `noindex` on `404.html` and `brand.html`. |
| 5 | Favicons & PWA | ✅ | `favicon.svg`, `favicon.ico`, `apple-touch-icon.png`, 192/512 PNGs, `site.webmanifest`, and offline Service Worker (`sw.js`). |
| 6 | Sitemap + robots.txt | ✅ | `sitemap.xml` (excludes `404` and `brand`) and `robots.txt` updated. |
| 7 | Images & alt text | ✅ | Optimised local images with WebP/AVIF `<picture>` fallbacks, explicit `width`/`height`, `loading="lazy"` below the fold, and descriptive alt text. |
| 8 | Accessibility | ✅ | WCAG 2.1 AA contrast, skip link, keyboard focus traps on modals/menu, polite `aria-live` updates, and `prefers-reduced-motion` support. |
| 9 | Custom 404 page | ✅ | Branded `404.html` with `noindex` and `og:image`. |
| 10 | Forms & spam protection | ✅ | Inline accessible validation, honeypot field, WhatsApp fallback link, and form edit/reset. |
| 11 | Local & Event schema | ✅ | `Church` JSON-LD on Home, `Event` JSON-LD on `events.html` (Mavueni location corrected), `BreadcrumbList` on subpages. |
