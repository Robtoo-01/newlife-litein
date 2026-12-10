# Launch, security & local-business checklist — New Life Church Litein

Audited 11 December 2026. ✅ done · 🔧 fixed in this pass · ⚪ not applicable (why) · 🟡 needs the church (content or an account only you can provide)

**Context:** a static site (15 HTML pages, one CSS file, one JS file, a Service Worker) on Cloudflare Pages. There is no server, database, login, API or package manager, so most server-side security items don't apply.

## Security

| # | Item | Status | Notes |
|---|---|---|---|
| 1 | Remove unused packages | ✅ | No packages. The old Fraunces and Instrument Sans font files were removed when the site moved to Lato. |
| 2 | Check git for secrets | ✅ | Every file scanned for keys, tokens, passwords and `.env`/`.pem`/`.key` files: none found. |
| 3 | Rate limiting | ⚪ | No server endpoints. Forms open WhatsApp; nothing is sent to a server. |
| 4 | Check user access | ⚪ | No accounts. |
| 5 | Hide API keys | ✅ | None used. Google Maps uses the keyless embed. |
| 6 | Hash passwords | ⚪ | No passwords stored anywhere. |
| 7 | Proper authentication | ⚪ | No login. |
| 8 | Update dependencies | ✅ | No third-party JS libraries; vanilla JS only. |
| 9 | Sanitize forms | ✅ | Inputs validated inline, URL-encoded into the WhatsApp link, written to the page with `textContent`. |
| 10 | Protect against XSS | ✅ | Strict CSP (`script-src 'self'` + one hash, checked to match the inline script on all 15 pages). The 6 `innerHTML` uses in `site.js` are fixed templates with no user input. |
| 11 | Debug mode off | ✅ | No `console.log`/`debugger` in pages or `site.js`. |
| 12 | Exposed files | ✅ | Only `README.md` and this file are public extras; they hold no secrets. |
| 13 | Protect admin routes | ⚪ | No admin area. `brand.html` is public by design (noindex). |
| 14 | Secure API endpoints | ⚪ | None. |
| 15 | CORS settings | ⚪ | No API. CSP `connect-src` allows only this site and Cloudflare's analytics beacon. |
| 16 | Security headers | ✅ | `_headers`: CSP, HSTS (preload), `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, COOP. |
| 17 | Secure database access | ⚪ | No database. |
| 18 | Full security audit | ✅ | This checklist plus an automated scan (links, CSP hashes, secrets, debug code, JSON-LD). |

## Website launch

| # | Item | Status | Notes |
|---|---|---|---|
| 1 | Privacy policy | ✅ | `/privacy` |
| 2 | Terms | ✅ | `/terms` |
| 3 | Secrets off the frontend | ✅ | See security 2 and 5. |
| 4 | Force HTTPS | ✅ | HSTS + Cloudflare HTTPS redirect. |
| 5 | Cookie consent banner | ⚪ | No cookies are set. YouTube and Maps load only after a click, with a notice. A banner would ask consent for nothing. Add one only if analytics with cookies is added. |
| 6 | Meta titles + descriptions | ✅ | Unique title and description on every page (checked automatically). |
| 7 | Social preview image | ✅ | `og:image` + Twitter card on every page. |
| 8 | Favicon | 🔧 | Redrawn from the new logo: `favicon.ico` (16/32/48), `favicon.svg`, Apple touch icon, 192/512 app icons. |
| 9 | Sitemap + robots.txt | ✅ | 13 URLs, all resolve; `brand` and `404` excluded. |
| 10 | Alt text | ✅ | Every `<img>` has alt (decorative ones use `alt=""`). |
| 11 | Compress images | ✅ | AVIF/WebP with JPG fallback and 640 px versions; largest file 215 KB (a poster). |
| 12 | Page load speed | ✅ | Home: 8 requests, ~310 KB, loads in under 0.2 s locally. Fonts `swap`; images below the fold lazy-load. 🔧 Width/height added to 6 images that lacked them (stops layout jumping). |
| 13 | Colour contrast | ✅ | Automated WCAG AA check on all 15 pages: 0 failures. |
| 14 | Mobile friendly | ✅ | Checked at 375 px: no sideways scroll, 44 px+ tap targets. |
| 15 | Custom 404 | ✅ | `404.html`, noindex. |
| 16 | Broken links | 🔧 | All internal links resolve. The Facebook links pointed at a search page, so they were removed. 🟡 Send the church’s real Facebook Page address to add them back. |
| 17 | Form validation | ✅ | Inline, accessible errors. |
| 18 | Spam protection | ✅ | Honeypot field; forms go to WhatsApp, not email. |
| 19 | Analytics | 🔧 | Cloudflare Web Analytics (free, no cookies, so no banner needed). CSP allows its script and beacon; privacy policy updated. 🟡 Switch it on in the Cloudflare dashboard (see README). |
| 20 | One clear call to action | 🔧 | Watching leads: the hero button and sticky mobile bar switch between “Watch latest message”, “Watch Sunday live” and “Join prayer live” by Nairobi time. “Plan your visit” is second. |

## Local business / conversion

| # | Item | Status | Notes |
|---|---|---|---|
| 1 | Unique page titles | ✅ | |
| 2 | Meta descriptions | ✅ | |
| 3 | Custom 404 | ✅ | |
| 4 | CTA above the fold | ✅ | Hero “Watch” button + “Plan your visit” + service-time card. |
| 5 | Sticky mobile CTA | ✅ | `.mobile-cta` on phones. |
| 6 | Internal links | ✅ | Quick links, footer, cross-links between Visit, Watch, Give and Connect. |
| 7 | Breadcrumbs | 🔧 | Visible breadcrumbs added to the 12 inner pages, matching the existing BreadcrumbList schema. |
| 8 | Thank-you page | ⚪ | Forms finish in WhatsApp, and the page shows an inline “sent” message. Add a page only if analytics needs a conversion URL. |
| 9 | Case studies | 🟡 | For a church: real testimonies. The Watch page links video testimonies; written ones need members' words and consent. |
| 10 | FAQs | ✅ | Visit page, with a search filter. |
| 11 | Response-time promise | ✅ | “We usually reply within a day” on Contact and Connect. |
| 12 | Real reviews | 🟡 | Ask members to review the church on Google Maps, then link the profile. Never write reviews for them. |
| 13 | Team photo | 🟡 | Pastor Rop's photos are used. A photo of the leadership or ushers' team needs a real photo. |
| 14 | Maps + directions | ✅ | Click-to-load map + “Directions” links. |
| 15 | Local schema | ✅ | `Church` JSON-LD (address, hours, phone, logo, parent organisation), `Event`, `BreadcrumbList`. 🟡 Add `geo` coordinates once you confirm the exact pin. |
| 16 | Social share image | ✅ | |
| 17 | Alt text | ✅ | |
| 18 | robots.txt | ✅ | |
| 19 | Privacy policy | ✅ | |
| 20 | Google Analytics | 🔧 | Cloudflare Web Analytics used instead (see launch 19). Google Analytics sets cookies and would need a consent banner. |
