# KIDUART SEO & Traffic Audit Context

**Date:** 2026-11-29  
**Site:** https://www.kiduart.com  
**Data:** GSC exports in repo (`https___www.kiduart.com_-*` folders, 2026-09-16) + live site + codebase  
**Canvas:** open beside chat — `kiduart-seo-traffic-audit.canvas.tsx`

Use this file as the single source of truth for all traffic/SEO implementation work. Do not re-audit from scratch unless fresh GSC/GA data contradicts these findings.

---

## Verdict

Organic traffic is near-zero (~**25 clicks / 90 days**, ~**1,191 impressions**, **2.1% CTR**) primarily because:

1. **~104 pages are “Discovered – currently not indexed”** — Google found them and refused to index (thin/templated feature-module URLs dominate the 185-URL sitemap).
2. **Pages that do rank often get 0 clicks** (e.g. `/features/reports` pos ~2.8, `/features/attendance` pos ~3.7, “top 10 school management software in india” pos ~5.3).
3. **Almost no domain authority / reviews / case studies** vs Entab, Fedena, Teachmint, Fuzen, etc.

This is not a “missing Google Analytics” problem. Measurement helps diagnose funnels; index quality + CTR + content depth grow traffic.

---

## Hard numbers (Jun 14 – Sep 13 2026)

| Metric | Value |
|--------|------:|
| Organic clicks | 25 |
| Impressions | 1,191 |
| CTR | 2.1% |
| Indexed (early Sep) | ~88 |
| Not indexed | ~115 |
| Discovered – not indexed | 104 |
| Sitemap URLs | 185 |
| Feature module leaf URLs | 90 (~49% of sitemap) |
| Blog posts | 15 |

**Devices:** Desktop 17 clicks / 844 imp; Mobile 7 / 338 (mobile avg position better ~7 vs desktop ~20).  
**Geo:** India 22/841; USA 1/187 (mostly noise).

---

## Phase plan (execute in order)

### Phase 0 — Access & baseline (Week 0)
- Invite operator to **GSC** (Full) + **GA4** (Viewer) on www.kiduart.com.
- Fresh exports: Page indexing URL samples, Queries, Pages, External links.
- Verify GA4 Realtime on production.
- Confirm conversion event `generate_lead` fires on demo/contact.

### Phase 1 — Indexation surgery (Weeks 1–2) — HIGHEST IMPACT
**Status: IMPLEMENTED in code (2026-11-29).** Deploy + resubmit sitemap in GSC next.

**Goal:** Stop training Google that the site is thin.

**Source of truth:** `src/data/feature-indexation.json`
- `indexableModules` (~39) — stay in sitemap + indexable
- `redirectModules` (8 chrome/tiny) — 301 to area hub (or `/help`)
- All other feature leaves — `noindex, follow` + omitted from sitemap (pages remain for UX)

**Code touchpoints:**
- `src/data/feature-indexation.json` + `src/data/featureIndexation.ts`
- `src/lib/pageSeo.ts` → `moduleFeaturePageSeo` sets robots
- `src/pages/features/[area]/[module].tsx` — GSP redirect for chrome modules
- `src/pages/features/[area].tsx` — shelf hides redirect modules
- `next-sitemap.config.js` — transform returns null for thin leaves
- `next.config.mjs` — permanent redirects for chrome modules
- `public/sitemap.xml` — regenerated without thin leaves

**After deploy:**
1. GSC → Sitemaps → resubmit `https://www.kiduart.com/sitemap.xml`
2. URL Inspection on a sample redirected URL (confirm 301)
3. URL Inspection on a noindexed leaf (confirm noindex)
4. Request indexing only on money hubs + top blogs
5. Still open: GSC 404/soft-404 URL list needs fresh export (Phase 0) to fix remaining 3+2 issues

**Target:** Not indexed &lt; 40; crawl focus on hubs + blogs + money pages.

### Phase 2 — CTR rescue (Week 2)
Rewrite titles/descriptions for pages already in positions 2–10 with ~0% CTR.

Priority URLs:
- `/features/reports` (pos ~2.8)
- `/features/attendance` (pos ~3.7)
- `/features/student-management/student-directory` (56 imp, pos 6.3)
- `/platform`, `/platform/teacher`
- Blog: `top-10-school-management-software-india-2026` (query pos ~5.3, 0 clicks)

**Files:** `src/lib/pageSeo.ts`, blog post metadata in `src/data/blogPosts/*`.

### Phase 3 — Money-page content depth (Weeks 3–5)
Replace capability-dump bullets with unique intent pages (problem → Indian school workflow → product → FAQ schema → demo CTA).

Priority map:
| URL | Queries |
|-----|---------|
| attendance pages | attendance + parent alerts |
| `/features/.../payroll` | payroll software for schools |
| `/integrations/whatsapp-business` | school erp with whatsapp |
| `/features/transport-management/tracking` | transport tracking |
| `/blog/multi-campus-school-erp-india` | multi campus school erp |
| `/demo`, `/pricing` | free demo / pricing India |

### Phase 4 — Content engine (Weeks 4–8)
Blogs already create most impressions. Publish ~2 high-intent posts/month:
- WhatsApp/MSG91 school ERP
- Bus GPS tracking buyer guide
- School payroll checklist India
- Attendance + parent SMS alerts
- School ERP pricing India comparison

### Phase 5 — Authority (Ongoing)
Use the execution docs created for Phase E:
- `docs/PHASE-E-BACKLINK-SPRINT.md` (30-day sprint, KPIs, weekly cadence)
- `docs/BACKLINK-OUTREACH-TEMPLATES.md` (ready-to-send templates + personalization)
- `docs/phase-e-prospect-tracker.csv` (prospect pipeline + scoring + follow-ups)

Priority:
- Tier A software/listing platforms first
- Then editorial/guest contribution opportunities
- Avoid spam directories and bulk-link offers


### Phase F1/F2 — Measurement + CTR wave-2 (2026-12-01)
- GA loader fallback (2.5s) so bounce before interaction still records events
- Lead event includes INR value=1 for conversion readiness (`generate_lead`)
- Blog article hero now has Demo + Pricing CTAs with `cta_click` tracking
- CTR rewrites: top-10 blogs, payroll, WhatsApp, transport tracking
- Operator checklist: `docs/GA4-KEY-EVENTS-CHECKLIST.md`

### Phase 6 — Conversion / GA funnel (Week 3+)
- Review deferred GA load in `src/components/seo/GoogleAnalytics.tsx` (first-interaction gate may undercount).
- Mark `generate_lead` as key event (`src/hooks/useAnalytics.ts`).
- Weekly: GA4 Traffic acquisition, Landing page, Events; GSC Queries/Pages/Indexing.

### Phase 7 — Technical polish (Month 2+)
CWV on money pages; expand help-center guides; monthly index-ratio check.

---

## Stuck queries (implement against these)

| Query | Imp | Pos | Action |
|-------|----:|----:|--------|
| multi campus school erp software | 46 | 21 | Strengthen multi-campus blog + hub |
| student directory | 33 | 6.6 | Commercial title/meta + copy |
| school management software with transport tracking | 31 | 68 | Tracking page depth |
| top 10 school management software in india | 27 | 5.3 | CTR title rewrite |
| school erp with whatsapp integration | 21 | 48 | WhatsApp integration page |
| payroll software for schools | 10 | 37 | Payroll unique page |
| school erp free demo | 8 | 27 | Demo SERP + FAQ |

---

## Audit follow-ups fixed (2026-11-29)

From deep SEO codebase audit:

- Help article canonical was `/help-center/...` while live URL is `/help/...` (canonical→301 loop) — fixed in `help-center/[slug].tsx`
- Module titles now include area label to avoid Dashboard/Navigation/Attendance collisions
- Removed `Disallow: /login` from robots so `noindex` on login can be read
- Legal pages migrated to `PageSeoHead` (privacy / terms / refund)

## What is NOT the main problem

- robots.txt blocks (only `/api/`)
- Missing canonicals (PageSeoHead sets them)
- Missing GSC verification (`_document.tsx`)
- Lack of schema helpers (seoSchemas exists)
- “Website too new” alone — blogs already get impressions; the leak is index quality + CTR + authority

---

## Access checklist for the operator

1. Google Search Console → Users → add email (Full)
2. GA4 → Admin → Property access → Viewer
3. Export **Page indexing** with examples for “Discovered – not indexed”
4. Export Performance (16 months) Queries + Pages
5. Export Links → Top linking sites
6. Optional: Google Business Profile owner; PageSpeed mobile screenshots; any Ahrefs/Semrush login

Phase 1 is in the repo. After deploy, resubmit sitemap; then continue Phase 2 (CTR).


### Phase F3/F4 — Content + authority (2026-12-01)
- GA4 race fixed: afterInteractive init + send_to; bootstrap via `?ga_key_events=1`
- New guides: pricing checklist, WhatsApp alerts playbook, payroll checklist
- Outreach pack: `docs/PHASE-F4-OUTREACH-WEEK1.md` + updated prospect tracker
