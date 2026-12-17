# Hotzonex IT Solutions website

Company site for **Hotzonex IT Solutions**: business and home internet, Starlink installation, network
installation and cabling, MikroTik and Wi-Fi hotspot systems, CCTV, IT support, and
website and software development in Juba, South Sudan. Every page leads visitors to **Request a quote**.

Live at <https://www.hotzonex.dev>. Built with Next.js 16 (App Router), React 19, TypeScript and Tailwind CSS 4.

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
```

### Environment variables

The quote form emails each request through [Resend](https://resend.com). Without these it still works, but offers
the visitor a pre-filled WhatsApp message instead of sending email.

| Variable           | Purpose                                                                          |
| ------------------ | -------------------------------------------------------------------------------- |
| `RESEND_API_KEY`   | Resend API key (set by the Resend integration on Vercel)                          |
| `QUOTE_TO_EMAIL`   | Inbox that receives quote requests. Defaults to `siteConfig.contact.email`        |
| `QUOTE_FROM_EMAIL` | Sender, e.g. `Hotzonex website <quotes@hotzonex.dev>` once the domain is verified in Resend. Defaults to Resend's test sender, which can only deliver to the Resend account's own email |

| Script              | What it does                                                        |
| ------------------- | ------------------------------------------------------------------- |
| `npm run dev`       | Development server                                                  |
| `npm run build`     | Production build                                                    |
| `npm start`         | Serves the production build                                         |
| `npm run brand`     | Regenerates the icons from the logo mark, and the office photo crops |
| `npm run lint`      | ESLint                                                              |
| `npm run typecheck` | TypeScript                                                          |

## Editing content

Almost everything is in `src/config/site.ts`:

| Content | Key |
| --- | --- |
| Contact details and hours | `contact` |
| Services (title, summary, problems, what is included, FAQs, search keywords, picture) | `services` |
| Industries and their related services | `industries` |
| **Projects / case studies** | `projects` (see below) |
| Process steps, "why Hotzonex" reasons, general FAQs, quote-form regions | `process`, `reasons`, `faqs`, `regions` |

### Adding projects

The Projects page, its menu link and the home-page "Recent work" section stay hidden until `projects` has an
entry. Add real, completed jobs only, with the client's permission:

```ts
projects: [
  {
    client: "Example Lodge",
    sector: "Hospitality",
    service: "starlink-installation-activation",
    location: "Juba",
    year: "2026",
    challenge: "Guests had no usable Wi-Fi in the outer rooms.",
    result: "Starlink with MikroTik hotspot vouchers covering all 24 rooms.",
  },
],
```

To add a photo, save it in `src/assets/projects/`, import it in `src/lib/photos.ts` (with alt text), and set
`image` to its name.

### Logo

The logo is the HX mark that Hotzonex Cloud also uses, shown beside the name "Hotzonex IT Solutions"
(`src/components/brand/logo.tsx`). The original artwork is `img/logo.png`; `npm run brand` crops it and writes
`public/brand/hotzonex-mark.png` (header and footer), `public/brand/hotzonex-mark-512.png` (share card and search
engines) and the browser and home-screen icons in `src/app/`. The old round "HOTZONEX WIFI" badge is kept in
`img/logo-wifi-badge.png` for print use only.

`doc/Hotzonex_policy.pdf` (the Wi-Fi Customer Service Guide) is kept for staff. The site no longer reads it: the
voucher rules in `/terms` and the network privacy notes in `/privacy` are summarised from it by hand.

### Photos

Pictures of the office are crops of `img/office.png`; the other illustrations are in `src/lib/photos.ts`, and `src/lib/images.ts` lets config entries name either kind. `npm run brand` writes the crops to
`src/assets/office/` (the crop boxes are listed at the top of `scripts/build-brand-assets.mjs`), and
`src/lib/office-images.ts` pairs each with its alt text. Pages pick a crop by name, e.g. `image: "equipment"` for a
service in `src/config/site.ts`. Next.js serves them resized per screen as WebP or AVIF.

## Deployment

The Vercel project `hotzonex-site` deploys automatically on every push to `master`, running `npm run build`.
The site's address is `siteConfig.url` in `src/config/site.ts` (used by the sitemap, robots.txt, share previews and
search-engine data). `hotzonex.dev` redirects to `https://www.hotzonex.dev` (set in the Vercel project's Domains
settings), and the old `hotzonex-site.vercel.app` redirects there too. Keep the two in agreement: a `www` → apex rule
in `next.config.ts` would loop with Vercel's apex → `www` redirect and take the site down. The `vercel.app` redirect,
the security headers and the redirects from retired URLs (`/pricing`, `/locations/*`, the old service slugs,
`/blog`, `/search`) are set in `next.config.ts`;
`/sitemap.xml`, `/robots.txt` and the social preview image are generated from `src/app/`.

Page visits and lead clicks are counted with Vercel Web Analytics (enable it in the Vercel project's Analytics
tab). Custom events: `quote_submitted`, `whatsapp_click`, `call_click`.

`supabase/schema.sql` is not used by the site today. It is kept as a starting point for a future admin area.
