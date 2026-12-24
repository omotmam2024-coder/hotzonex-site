# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Four audiences, all equally important:
- Operations, logistics and IT staff at NGOs and UN agencies, setting up or fixing connectivity for compounds and field offices.
- Owners and managers of hotels, lodges, schools, shops and other businesses who need internet, Wi-Fi hotspots or CCTV.
- Staff at government offices: ministries, commissions and other public institutions.
- Households wanting home internet or Starlink.

Most arrive on a phone, often on a slow or metered connection, and want to know quickly whether Hotzonex does the job and how to reach someone.

## Product Purpose
The marketing site for Hotzonex IT Solutions, an IT company in Juba, South Sudan. It explains the services and turns visitors into quote requests, sent through the form (emailed to Hotzonex), WhatsApp or a phone call. Success means more qualified quote requests and calls.

## Positioning
A local team with a real walk-in office in Juba that installs and then stays on call: internet and Starlink, office networks and cabling, MikroTik Wi-Fi hotspots, CCTV, IT support, and websites and software. Hotzonex also makes its own hotspot software, Hotzonex Cloud (hotzonex.net). Every job is priced after a site visit and gets a written quote.

## Operating Context
Visitors compare providers on WhatsApp and by phone. Organizations need a written quote listing equipment, work and timeline for procurement. Office hours: every day, 8 AM to 5 PM.

## Capabilities and Constraints
- Next.js 16 App Router, Tailwind CSS 4. Content lives in `src/config/site.ts` (services, industries, process, reasons, contact) and `src/lib/guides.ts`.
- Quote form: server action `src/app/actions/quote.ts`, works without JavaScript, falls back to WhatsApp if sending fails.
- Must stay light on slow connections: few font files, optimized images.
- Pages: home, services, 8 service pages, industries, about, contact (quote), FAQ, guides, privacy, terms. A projects page exists but stays hidden while `siteConfig.projects` is empty.
- No prices are published; every job is quoted.

## Brand Commitments
- Name: Hotzonex IT Solutions (short: Hotzonex).
- Keep the HX logo mark (`public/brand/hotzonex-mark.png`, built from `img/logo.png`). Colours, fonts and layout are free to change.
- Voice: plain, practical English; no hype.

## Evidence on Hand
- Real photos of the Juba office, reception, signage, workstations and equipment in `src/assets/office/`.
- Generated illustrative images in `src/assets/photos/`: not real Hotzonex sites, staff or customers, and must never be presented as such.
- No named clients, project write-ups or testimonials yet. Do not invent any; leave room to add them later.

## Product Principles
1. Contact first: WhatsApp, phone and the quote form are always one tap away.
2. Show the real local company: the office and the people you can walk in and talk to.
3. Say what is included and how the work happens; never promise prices or timelines before a site visit.
4. Fast and readable on a cheap phone over a weak connection.

## Accessibility & Inclusion
WCAG 2.2 AA. Readable in bright sunlight on low-end Android phones.
