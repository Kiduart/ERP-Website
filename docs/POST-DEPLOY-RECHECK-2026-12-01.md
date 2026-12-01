# Post-Deploy Recheck — 2026-12-01

**Site:** https://www.kiduart.com  
**Compared against:** Live audit baseline (2026-11-29)  
**Window note:** Deploy ~2 days ago; SEO impact still early.

---

## Verdict

Technical SEO changes are starting to work (indexation improved).  
Organic clicks, CTR, leads, and India buyer reach have **not** moved enough yet.  
Biggest remaining blockers: **weak authority/backlinks**, **CTR on high-impression pages**, and **audience quality (India school buyers under-represented in sessions)**.

---

## Baseline vs Now

### GSC Performance (3 months)
| Metric | Nov 29 | Dec 1 | Delta |
|--------|-------:|------:|------:|
| Clicks | 29 | 29 | 0 |
| Impressions | 1.68K | 1.68K | ~flat |
| CTR | 1.7% | 1.7% | flat |
| Avg position | 15.6 | 15.4 | slight better |

### GSC Performance (last 28 days)
| Metric | Value |
|--------|------:|
| Clicks | 2 |
| Impressions | 490 |
| CTR | 0.4% |
| Avg position | 16 |

### Indexing (clear early win)
| Metric | Nov 29 | Dec 1 | Delta |
|--------|-------:|------:|------:|
| Indexed | 78 | 83 | +5 |
| Not indexed | 124 | 119 | -5 |
| Discovered – not indexed | 95 | 93 | -2 |
| Crawled – not indexed | 17 | 15 | -2 |
| 404 | 4 | 3 | -1 |
| Soft 404 | 2 | 2 | 0 |
| Redirect | 6 | 6 | 0 |

### Links
- External links total: **21** (very weak)
- Top linking sites: `trevyk.in` 19, `nubiapage.com` 1, `xploredomains.com` 1
- Phase E outreach still required

### GA4 (Last 28 days: Nov 3–Nov 30)
- Engagement still weak: **6–7s** avg engagement time; **0.17** engaged sessions/user
- Key events: **0**
- Events seen: page_view 137, session_start 118, first_visit 111, user_engagement 20, nav_click 16, scroll 14, click 4
- Top pages by views: Home 20, **Careers 16**, Terms 6, Demo 3
- Country active users: **Singapore 70, United States 24, India 13** → India buyer share too low

### GA4 (Last 7 days)
- Active users 26 (+116.7% vs prior week)
- Event count 128 (+141.5%)
- New users 25 (+108.3%)
- Key events still 0

### Organic in GA (Search Console linked)
- Organic clicks attributed: **2**
- Impressions: **479**
- CTR: **0.42%**
- Active users from organic: **3**
- Top organic landings: eLearning blog, dashboard-and-insights

---

## Are we reaching targeted clients?

**Partially in search visibility, poorly in session quality.**

Evidence:
1. GSC India: **26 / 29 clicks** (good geographic search click mix)
2. But GA sessions dominated by Singapore/US + careers interest → not school-buyer conversion traffic
3. High-intent queries still stuck with 0 clicks / deep positions:
   - multi campus school erp software (36 imp, pos ~21.5)
   - school erp with whatsapp integration (24 imp, pos ~48)
   - school management software with transport tracking (25 imp, pos ~70)
   - payroll software for schools (8 imp, pos ~40)
4. High-impression blogs have poor CTR:
   - top-10 eLearning (~298 imp, 1% CTR)
   - top-10 school management (~243 imp, 0.4% CTR)
   - top-10 mobile apps (~232 imp, 0.9% CTR)

---

## What is working
1. Indexation surgery beginning to show (+5 indexed)
2. Hardening live (meta/hreflang/twitter/llms files validated earlier)
3. Weekly GA activity rising (last 7 days)

## What is stuck
1. CTR rescue not yet visible in GSC aggregates
2. No measurable lead/key events
3. Authority still near-zero (21 external links)
4. Audience mismatch in sessions (India under-indexed in GA active users)
5. Money pages (`/demo`, `/pricing`) still low organic share

---

## Next changes required (priority order)

### Phase F1 — Audience & conversion quality (this week)
1. Mark GA4 key events: `generate_lead`, CTA click events
2. Add India-only comparison/segment in GA for monitoring
3. Reduce careers prominence in organic SERP dilution if needed (or keep noindex if not hiring-critical for SEO)
4. Strengthen demo CTA above fold on top impression blogs

### Phase F2 — CTR rescue wave 2 (this week)
Rewrite titles/meta again for:
- `/blog/top-10-school-management-software-india-2026`
- `/blog/top-10-elearning-software-schools-india-2026`
- `/blog/top-10-school-mobile-apps-india-2026`
- `/features/hr-and-staff-management/payroll`
- `/integrations/whatsapp-business`
- `/features/transport-management/tracking`

### Phase F3 — Intent content (next 7–14 days)
Publish/refresh:
1. School ERP Pricing India checklist
2. WhatsApp school ERP parent alerts playbook
3. Multi-campus ERP evaluation guide
4. School payroll for India schools checklist

### Phase F4 — Authority sprint (ongoing)
Execute `docs/PHASE-E-BACKLINK-SPRINT.md` with weekly targets; current link profile is insufficient for competitive SERPs.

### Phase F5 — Indexation follow-through
1. Request indexing for top money + CTR pages in GSC
2. Validate remaining soft-404/404 examples and fix
3. Re-check discovered-not-indexed weekly; target ≤70 then ≤50

---

## 14-day checkpoint targets (from deploy date)
- Indexed ≥ 90
- Discovered-not-indexed ≤ 80
- Organic CTR (28d) ≥ 1.0%
- Organic clicks (28d) ≥ 10
- India share of engaged sessions rising
- ≥ 1 key event / lead tracked in GA4
