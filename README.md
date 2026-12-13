# JotPM Consulting

Independent business and technology consultancy website. Built with Next.js App Router, TypeScript, and Tailwind CSS.

This repository previously held a personal product-management blog. That static site has been replaced by the consulting website. Older blog posts were not migrated.

Search indexing is disabled. Insights articles remain unpublished. The public contact path is the company inbox, `JotPMConsulting@gmail.com`. The inquiry form is shown only when email delivery is configured.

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
- Contact fields (`email`, `phone`, `address`)
- Social links
- Launch flags (`indexingEnabled`, `insightsPublishingEnabled`)

Navigation is in `src/config/navigation.ts`. Primary nav is Services, Work, About, and Contact. Approach is linked from the homepage and footer. Partnerships lives at `/partnerships` (labeled For Agencies; `/for-agencies` redirects there). Insights is unpublished and omitted from public navigation.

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
3. Capture a real screenshot of the running demonstration into `public/work/<slug>.png`.
4. Keep `kind: "demonstration"` and a synthetic-data disclosure until there is a real, approved client project.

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
2. Set `insightsPublishingEnabled: true` in `src/config/site.ts`.
3. Keep private research and prospect information out of this folder.

Unpublished articles are not listed, not included in the sitemap, and return 404 if requested by URL.

## Configure contact submissions

The company inbox is `JotPMConsulting@gmail.com`. The Discuss Your Business page (`/discuss-your-business`) shows the inquiry form immediately. The Contact page (`/contact`) still uses a `mailto:` link until delivery is configured.

The form posts to `src/app/api/contact/route.ts`. Fields are name, work email, business name, what you would like help with, and an optional website URL. A hidden honeypot field ignores obvious spam. Success is shown only when delivery actually succeeds; otherwise the company email is shown.

To enable delivery (Resend):

1. Set `CONTACT_TO_EMAIL=JotPMConsulting@gmail.com` (or keep the default from site config).
2. Set `CONTACT_FROM_EMAIL` to a sender address verified with Resend.
3. Set `RESEND_API_KEY` in the host environment (never commit it).
4. Set `CONTACT_SUBMISSIONS_ENABLED=true`.

Do not connect a personal Gmail account. Do not enable this path without a verified sender.

## Prepare for production deployment

The app is compatible with Vercel. Do not deploy publicly until identity, factual content, legal pages, and contact handling are approved.

Checklist:

- [x] Company email in `src/config/site.ts` (`JotPMConsulting@gmail.com`)
- [ ] Privacy policy and terms reviewed (`src/app/privacy/page.tsx`, `src/app/terms/page.tsx`)
- [ ] Insights drafts reviewed; publish flags updated
- [ ] Contact provider configured, if the form should be shown
- [ ] `indexingEnabled: true` in `src/config/site.ts` (also updates `src/app/robots.ts`)
- [ ] `NEXT_PUBLIC_SITE_URL` set to the production origin
- [ ] Accessibility review against WCAG 2.2 AA (do not claim compliance before testing)
- [ ] Remove or replace remaining preview-oriented copy on legal pages

## Directory map

```
src/app/            Routes, metadata, robots, sitemap, API
src/components/     Layout, brand, UI, service, demo, and insight components
src/config/         Company, launch flags, navigation
src/data/           Services, methodology, work, assessment, about, synthetic datasets
src/lib/            Metadata, insights loader, contact validation, formatters
content/insights    Unpublished Markdown drafts
public/brand/       Logo SVGs
public/work/        Demonstration screenshots
```
