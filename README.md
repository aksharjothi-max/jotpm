# JotPM Consulting

Independent business and technology consultancy website. Built with Next.js App Router, TypeScript, and Tailwind CSS.

This repository previously held a personal product-management blog. That static site has been replaced by the consulting website specified in the project brief. Older blog posts were not migrated.

Search indexing is disabled. The contact form is in a labeled development preview state. Insights articles are unpublished drafts.

## Run locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Useful scripts:

```bash
npm run lint
npm run typecheck
npm run build
npm start
```

## Modify company information

Central configuration lives in `src/config/site.ts`:

- Company name, short name, tagline, description
- Founder name
- Contact fields (`email`, `phone`, `address`) — keep `null` until approved
- Social links
- Launch flags (`indexingEnabled`, `contactSubmissionsEnabled`, `insightsPublishingEnabled`)

Navigation is in `src/config/navigation.ts`.

## Update the visual identity

Brand colors and type are defined in:

- `src/config/site.ts` (`brandColors`)
- `src/app/globals.css` (CSS variables and Tailwind tokens)
- `src/components/brand/Logo.tsx` (monogram and wordmark)
- `public/brand/` (SVG wordmark and monogram)
- `src/app/icon.svg` (favicon)

Fonts: Geist (sans), Instrument Serif (headlines), Geist Mono (metrics).

## Add services

1. Add a record to `src/data/services.ts`.
2. Add unique page copy to `src/data/servicePages.ts`.
3. Add the item to `src/config/navigation.ts` if it should appear in the header or footer.

Service routes are generated from `src/app/services/[slug]/page.tsx`.

## Add portfolio projects

1. Add a record to `src/data/work.ts`.
2. If it is a demonstration, add a component under `src/components/demos/` and wire it in `src/app/work/[slug]/page.tsx`.
3. Keep `kind: "demonstration"` and a synthetic-data disclosure until there is a real, approved client project.

Do not invent commercial results, testimonials, or customer names.

## Publish insights

Articles are Markdown files in `content/insights/` with frontmatter:

```yaml
title: ""
slug: ""
date: "YYYY-MM-DD"
category: "Operations"
excerpt: ""
featured: false
status: draft
author: "Akshar Jothi"
sources: []
```

Categories: Business Strategy, Operations, Business Intelligence, Digital Transformation, Technology, Automation, Small Business Research.

To publish an article after review:

1. Set `status: published`.
2. Set `insightsPublishingEnabled: true` in `src/config/site.ts` if the public catalog should list published pieces.
3. Keep private research and prospect information out of this folder.

Drafts remain visible with a banner and `noindex` while the site is in preview.

## Configure contact submissions

The form posts to `src/app/api/contact/route.ts`. It validates input and currently returns a preview response. Nothing is emailed.

When an approved company inbox and provider are ready:

1. Set `CONTACT_TO_EMAIL` and a provider key in the host environment (never commit secrets).
2. Set `CONTACT_SUBMISSIONS_ENABLED=true`.
3. Set `contactSubmissionsEnabled: true` in `src/config/site.ts`.
4. Implement the provider send path in the route handler.
5. Keep rate limiting and do not connect a personal Gmail account.

Until then, the contact page must remain clearly labeled as a development preview.

## Prepare for production deployment

The app is compatible with Vercel. Do not deploy publicly until identity, factual content, legal pages, and contact handling are approved.

Checklist:

- [ ] Approved company email, and optionally phone/address, in `src/config/site.ts`
- [ ] Privacy policy and terms reviewed (`src/app/privacy/page.tsx`, `src/app/terms/page.tsx`)
- [ ] Insights drafts reviewed; publish flags updated
- [ ] Contact provider configured
- [ ] `indexingEnabled: true` in `src/config/site.ts` (also updates `src/app/robots.ts`)
- [ ] `NEXT_PUBLIC_SITE_URL` set to the production origin
- [ ] Accessibility review against WCAG 2.2 AA (do not claim compliance before testing)
- [ ] Remove or replace this preview-oriented copy

## Directory map

```
src/app/            Routes, metadata, robots, sitemap, API
src/components/     Layout, brand, UI, service, demo, and insight components
src/config/         Company, launch flags, navigation
src/content is not used; articles live in /content/insights
src/data/           Services, methodology, work, synthetic datasets
src/lib/            Metadata, insights loader, contact validation, formatters
public/brand/       Logo SVGs
```
