# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: people in and around Litein (Kericho County, Kenya) who have not yet visited New Life Church and are deciding whether to come. Most arrive on a phone from a link shared in a WhatsApp group or on Facebook; some on laptops.

Secondary: current members who use the site for sermons, nightly prayer, events, M-PESA giving and prayer requests, and the wider Newlife Prayer Center & Church family who follow online.

## Product Purpose

The public website of New Life Prayer Center and Church – Litein. It tells a newcomer what the church is, when and where to come, and what to expect, and gives everyone a way to keep up between Sundays.

Primary success: a visitor watches or listens: a sermon on YouTube (@pastorrop), live nightly prayer at 8:00 PM, or Shine Jesus FM online radio. Watching is the low-commitment first step that leads newcomers toward a Sunday visit.

## Positioning

A praying church at the heart of Litein: nightly 8:00 PM online prayer, Holy Communion seasons, healing and deliverance ministry, its own media department (Shine Jesus Media) and online radio (Shine Jesus FM), as the Litein branch of the Newlife Prayer Center & Church family whose main church is at Mavueni, Kilifi County.

## Operating Context

- Visitors usually land from a shared link on mobile data, often on budget Android phones; laptops also matter. Page weight and offline resilience matter (an offline Service Worker caches core pages).
- English and Kiswahili are both used. Kiswahili matters to many readers; key lines appear in both.
- Sunday service 9:00 AM – 1:00 PM, opposite Koiwa Road junction near Litein Shopping Centre. Nightly prayer online at 8:00 PM.
- Contact, counselling, prayer requests and receipts go through WhatsApp / phone 0741 277 938. Giving uses M-PESA Buy Goods till 6887385.
- Content is edited by hand in static HTML; there is no CMS.

## Capabilities and Constraints

- Static multi-page site (HTML, one CSS file, one vanilla JS file), no build step, hosted on Cloudflare Pages with a strict CSP in `_headers`.
- No cookies; YouTube, Google Maps and the radio load only on a click. Analytics: cookie-free Cloudflare Web Analytics only.
- Forms validate in the browser and hand off to WhatsApp; nothing is stored on a server.
- Features: live service/prayer status (Africa/Nairobi time), quick search, sermon archive with filters and personal notes, radio player, events with .ics calendar files and poster lightbox, Sunday visit planner, FAQ, ministries filter, M-PESA giving helper.
- Undecided: exact map coordinates for structured data.

## Brand Commitments

- Name: New Life Prayer Center and Church – Litein (short: New Life Church Litein).
- Slogan: “Raising disciples · Transforming lives · Impacting our world”.
- Logo: a cross (kept from the church's original logo) on a tea-green hill at dawn, in a night-navy disc (`assets/logo/`).
- Voice: warm and welcoming (“Karibu”, “Come as you are”), plain, bilingual.
- Lead pastor: Pastor Rop. Media: Shine Jesus Media Department.

## Evidence on Hand

- Real photos in `images/`: congregation, worship, choir, church hall, garden, Pastor Rop (several), Holy Communion 15 Nov 2026, Mavueni Holy Communion poster (Dec 2026).
- Sermons, live streams and nightly prayer on YouTube @pastorrop. Facebook links removed until the church confirms its real Page address.
- History: first service 20 November 2025; first anniversary 29 November 2026.
- Absent, never fabricate: written testimonies, reviews or ratings, attendance numbers, a leadership-team photo. Testimonies are published only with the member's permission, using first name and town.

## Product Principles

1. Make the first step easy: watching or listening should be one tap from anywhere, with no sign-up.
2. Light enough for mobile data: every page must work well on a budget phone and a shared link.
3. Bilingual by default: English with Kiswahili alongside where it helps a newcomer feel at home.
4. Private by default: no cookies, no tracking that identifies people, third-party media only on a click.
5. Always truthful: times, places and claims come from the church, never invented.

## Accessibility & Inclusion

WCAG 2.1 AA (contrast checked on every page), keyboard support with visible focus, skip link, `prefers-reduced-motion` respected, body text at least 17 px.
