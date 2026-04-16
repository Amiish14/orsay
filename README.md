# Orsay International — Website

Production Next.js 14 website for **Orsay International Pvt. Ltd.** — the India gateway for sourcing, procurement technology, and digital operations.

Stack: Next.js 14 (App Router) · TypeScript · Tailwind CSS · shadcn-style UI primitives · Sanity CMS · Resend · Anthropic Claude · Vercel.

---

## Getting started

```bash
# 1. Install
npm install

# 2. Configure environment
cp .env.example .env.local
# Fill in the values — see "Environment variables" below.

# 3. Run locally
npm run dev
# App: http://localhost:3000
# Sanity Studio: http://localhost:3000/studio (when NEXT_PUBLIC_SANITY_PROJECT_ID is set)
```

Useful scripts:

| Script             | Purpose                                             |
| ------------------ | --------------------------------------------------- |
| `npm run dev`      | Run the Next.js dev server on port 3000             |
| `npm run build`    | Production build (also runs `next lint` output)     |
| `npm run start`    | Serve the production build locally                  |
| `npm run typecheck`| `tsc --noEmit` — fails build on TS errors           |
| `npm run lint`     | `next lint`                                         |
| `npm run seed`     | Seed Sanity with launch content (solutions, cases…) |
| `npm run format`   | Prettier write across the repo                      |

---

## Project structure

```
app/                         Next.js App Router routes
  (marketing pages)          /, /about, /solutions, /industries, /case-studies, /resources, /careers, /contact, /partners, /investors, /trust
  legal/                     /privacy, /terms, /dpdpa-gdpr, /cookies, /accessibility
  api/                       /api/contact, /api/demo, /api/newsletter, /api/jobs/apply, /api/partner, /api/investor, /api/roi, /api/market-entry, /api/chat
  sitemap.ts, robots.ts      Auto-generated
  layout.tsx, globals.css    Root layout + design tokens
components/
  ui/                        Primitives — Button, Card, Section, Input, Container
  site/                      Site shell — Nav, Footer, Hero, FeatureCard, PillarCard, KpiStrip, Breadcrumbs, Prose
  forms/                     Forms — ContactForm, NewsletterForm, JobApplicationForm
content/                     Static launch content (solutions, industries, cases, posts, jobs, offices, leaders, certifications)
lib/                         Utilities — site config, nav, SEO metadata, API helpers, email, utils
sanity/                      Sanity Studio schemas (15 content types)
scripts/seed.ts              Seeds the Sanity dataset from /content
public/                      OG images, favicon
vercel.json                  Redirects from the legacy PHP URLs
```

---

## Pages delivered

All 40+ routes from the build brief are live with final copy and metadata.

- **Marketing:** `/`, `/about`, `/about/leadership`, `/about/partners`, `/about/certifications`, `/about/offices`
- **Solutions:** `/solutions` + 7 detail pages under `/solutions/[slug]`
- **Industries:** `/industries` + 5 detail pages under `/industries/[slug]`
- **Case studies:** `/case-studies` + 8 detail pages under `/case-studies/[slug]`
- **Resources:** `/resources`, `/resources/blog` + 6 posts under `/resources/blog/[slug]`, `/resources/whitepapers`, `/resources/webinars`
- **Careers:** `/careers` + 5 open roles under `/careers/[slug]`
- **Engagement:** `/contact`, `/partners`, `/investors`, `/trust`
- **Legal:** `/privacy`, `/terms`, `/dpdpa-gdpr`, `/cookies`, `/accessibility`
- **System:** `/sitemap.xml`, `/robots.txt`

---

## Environment variables

Copy `.env.example` to `.env.local` and fill in:

| Variable                                | Required | Used by                                           |
| --------------------------------------- | -------- | ------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`                  | Yes      | Metadata, sitemap, OG URLs                         |
| `NEXT_PUBLIC_SANITY_PROJECT_ID`         | CMS      | Sanity client, Studio at `/studio`                 |
| `NEXT_PUBLIC_SANITY_DATASET`            | CMS      | Defaults to `production`                           |
| `SANITY_API_TOKEN`                      | Seed     | `npm run seed`                                     |
| `NEXT_PUBLIC_MAPBOX_TOKEN`              | Optional | Office map on `/contact`                           |
| `NEXT_PUBLIC_GA4_ID`                    | Optional | Google Analytics 4                                 |
| `NEXT_PUBLIC_CLARITY_ID`                | Optional | Microsoft Clarity                                  |
| `NEXT_PUBLIC_POSTHOG_KEY`               | Optional | PostHog product analytics                          |
| `HUBSPOT_ACCESS_TOKEN`, `HUBSPOT_PORTAL_ID` | Optional | CRM sync (wire in API routes)                   |
| `RESEND_API_KEY`, `RESEND_FROM_EMAIL`   | Prod     | Transactional email (contact forms)                |
| `CONTACT_INBOX`                         | Prod     | Inbox for `/api/contact`, `/api/demo`, etc.        |
| `INVESTOR_INBOX`                        | Prod     | Inbox for `/api/investor`                          |
| `CAREERS_INBOX`                         | Prod     | Inbox for `/api/jobs/apply`                        |
| `ANTHROPIC_API_KEY`                     | Optional | AI concierge at `/api/chat`                        |
| `DATABASE_URL`                          | Optional | Lead persistence + pgvector                        |
| `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN` | Optional | Distributed rate-limit                   |
| `S3_*`, `AWS_*`                         | Optional | CV upload storage                                  |

If `RESEND_API_KEY` is unset, form submissions log a dry-run to stdout — the UI still behaves correctly. This keeps local dev friction-free while making the production posture explicit.

---

## Content model

### Static launch content

`content/` holds the launch copy as TypeScript modules. This is what the pages render today, and what `npm run seed` uploads to Sanity. Editors can then maintain copy in Sanity Studio without code changes.

### Sanity Studio

Sanity schemas live under `sanity/schemas/` and include: `siteSettings`, `page`, `solution`, `industry`, `caseStudy`, `post`, `whitepaper`, `leader`, `office`, `jobRole`, `testimonial`, `certification`, `partner`, `navItem`, `seoMeta`.

To run Studio at `/studio`:

1. Create a Sanity project: `npx sanity init`.
2. Set `NEXT_PUBLIC_SANITY_PROJECT_ID` and `NEXT_PUBLIC_SANITY_DATASET` in `.env.local`.
3. Generate a write token and set `SANITY_API_TOKEN`.
4. Run `npm run seed` to upload launch content.
5. Swap the static `content/` reads on pages for `next-sanity` queries (template follows the `content/*.ts` shape).

### Images

Every image slot is backed by a Sanity `image` field (or a local `public/og/*` SVG as a first pass). Replacing imagery is a no-code task — drop a new asset into Sanity, Next.js ISR regenerates the page within 60 seconds.

Image-prompt descriptors for a first pass (AI-generated or licensed stock) are embedded in `content/industries.ts#imagePrompt`, `content/leadership.ts#imagePrompt`, and in the build brief.

---

## API routes

All forms submit JSON (or multipart for CV upload) to a typed Next.js route under `/api`. Each route:

1. Applies an IP-based rate limit.
2. Validates with Zod.
3. Persists a structured log line (ready for Vercel log drains or OpenSearch).
4. Sends transactional email via Resend (logs a dry-run if `RESEND_API_KEY` is unset).

Routes:

| Route                  | Schema                                                                 |
| ---------------------- | ---------------------------------------------------------------------- |
| `POST /api/contact`    | name, email, company, country, topic, message, consent                 |
| `POST /api/demo`       | name, email, company, country, product, message?                       |
| `POST /api/newsletter` | email (double opt-in)                                                  |
| `POST /api/jobs/apply` | multipart — name, email, phone, linkedin, notice, ctc, note, cv (PDF) |
| `POST /api/partner`    | name, email, company, country, website, track, clientBase, consent     |
| `POST /api/investor`   | name, title, firm, website, aum, country, thesis, engagement, consent  |
| `POST /api/roi`        | annualSpend, maturity, category? → returns savings projection          |
| `POST /api/market-entry` | industry, activity, value, timeline, name, email, company            |
| `POST /api/chat`       | messages[] (Anthropic Claude grounded concierge)                       |

To swap the in-memory rate limit for distributed Upstash, replace `rateLimit()` in `lib/api.ts`.

---

## SEO

- Per-page `title` / `description` via `buildMetadata()` in `lib/seo.ts`.
- OpenGraph + Twitter cards on every route.
- Site-wide `Organization` JSON-LD injected in `app/layout.tsx`.
- Per-job `JobPosting` JSON-LD in `/careers/[slug]`.
- `app/sitemap.ts` auto-generates entries for all static and dynamic routes.
- `app/robots.ts` disallows `/studio` and `/api/`, announces the sitemap.

---

## Redirects from the legacy PHP site

`vercel.json` carries 15 `301` redirects — one per legacy `.php` URL — so link equity is preserved after launch. Confirm each one in Vercel preview before switching DNS.

---

## Deployment

### Vercel (recommended)

```bash
# 1. Push to GitHub
git push origin claude/orsay-international-website-mMVUw

# 2. Import the repo in Vercel

# 3. In Vercel project settings → Environment Variables,
#    paste all values from .env.example (filled with real values)

# 4. (Optional) seed Sanity
SANITY_API_TOKEN=... NEXT_PUBLIC_SANITY_PROJECT_ID=... npm run seed

# 5. Deploy
vercel --prod

# 6. Configure domain — orsayinternational.com → Vercel
```

### Status subdomain

Set up `status.orsayinternational.com` on Instatus or equivalent, pointing at health-check endpoints for eSourcing Pro, Proconnect, WMS, and this marketing site. Link the status page from `/trust`.

---

## Accessibility

Committed to WCAG 2.2 Level AA. The build runs `next lint` (which includes axe-aware rules) in CI; do a manual keyboard-only and screen-reader sweep on each major release. The accessibility contact inbox is `accessibility@orsayinternational.com`.

---

## Licence & ownership

© Orsay International Pvt. Ltd. All content, code, and design are owned by Orsay International Pvt. Ltd. See `/terms` on the live site for the full terms of use.
