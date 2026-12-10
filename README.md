# New Life Church Litein — website

Multi-page static website for **New Life Prayer Center and Church, Litein** (Kericho County, Kenya),
part of the Newlife Prayer Center & Church family.

Live: https://newlife-litein.pages.dev/

## What's here

```
newlife-litein/
├── index.html          # Home page (hero, live status, quick links, invite, latest video)
├── about.html          # Church story, interactive journey timeline, beliefs & Pastor Rop
├── visit.html          # First-visit guide, Sunday picker, map, FAQ filter
├── watch.html          # Latest message, Shine Jesus FM radio, filterable archive + notes
├── ministries.html     # Category-filtered ministries & tabbed Kids / Child Safety guide
├── events.html         # Upcoming / past events tabs, .ics calendar generator, poster lightbox
├── connect.html        # Next steps, prayer focus tags & WhatsApp counselling form
├── give.html           # Interactive M-PESA helper (till 6887385) & receipt request form
├── contact.html        # Live Nairobi office-hours badge, copyable address, WhatsApp form & map
├── privacy.html / terms.html / accessibility.html / filming-notice.html / brand.html / 404.html
├── assets/
│   ├── css/site.css    # Design system & interactive component styles
│   ├── js/site.js      # Progressive interactive enhancements (CSP-compliant, zero cookies)
│   └── logo/           # SVG logo marks
├── images/             # Optimised photography & posters
├── sw.js               # Offline-first Service Worker for core pages & Sunday guide
├── sunday-service.ics  # Recurring Sunday worship calendar file
├── site.webmanifest    # PWA metadata
├── robots.txt / sitemap.xml
└── _headers            # Cloudflare Pages security & caching headers
```

There is **no build step** — it's pure static HTML, CSS and vanilla JS. Serve the folder over HTTP (e.g. `python -m http.server`) to preview cleanly with root-relative paths and Service Worker support.

## Interactive highlights

- **Live schedule & office status (`Africa/Nairobi`)** — updates topbar, service cards, and office hours automatically.
- **Quick Search (`Ctrl+K` / `/`)** — keyboard-navigable sitewide directory with one-click M-PESA till copy.
- **Watch & Radio** — mutual-exclusion playback (YouTube embeds & Shine Jesus FM), sticky mini-player, URL-synced sermon filters, series chips, and `localStorage` personal sermon notes.
- **Events & Visit** — client-side `.ics` calendar generator, Upcoming/Past tabs, poster/photo lightbox, upcoming-Sunday quick pills, and conditional Sunday school age-group selection.
- **Giving & Forms** — interactive M-PESA step checklist, purpose/amount helper, official receipt WhatsApp form, clipboard toast feedback, and WhatsApp form edit/recovery actions.
- **Offline support** — `sw.js` caches core pages and service details without setting cookies.

## Privacy & security

- No cookies are set on load; YouTube and Google Maps are **click-to-load**. Visits are counted with cookie-free **Cloudflare Web Analytics** (enable it in the Pages project; the CSP in `_headers` already allows `static.cloudflareinsights.com` and `cloudflareinsights.com`).
- Forms validate inline and open directly in WhatsApp (`wa.me/254741277938`) — nothing is stored on a server.
- Security headers (strict CSP, HSTS, `X-Frame-Options`, `Permissions-Policy`, `worker-src 'self'`) ship in `_headers`.

## Deploy (Cloudflare Pages)

1. Push to GitHub and connect to Cloudflare Pages.
2. Framework preset: **None**, build command: *(empty)*, output directory: `/`.
3. Visit counts: in the Cloudflare dashboard open **Workers & Pages → this project → Metrics → Web Analytics → Enable**. Cloudflare adds the cookie-free beacon to every page on the next deploy, with no code or token to paste.
