# GA4 + GSC Full Recheck — 2026-12-04

Compared against Dec 1 post-deploy baseline. Live property: `https://www.kiduart.com/`.

Canvas: `ga4-gsc-recheck-2026-12-04.canvas.tsx`

## Verdict

Indexation keeps improving. Clicks, CTR, leads, and backlinks have **not**. Highest ROI now is capturing **near page-1 queries with 0 CTR** + finishing GA key-event bootstrap + F4 outreach.

## Scorecard

| Metric | Dec 1 | Dec 4 | Delta |
|---|---:|---:|---|
| GSC clicks (3 mo) | 29 | 27 | −2 |
| GSC impressions (3 mo) | 1.68K | 1.66K | flat |
| GSC CTR (3 mo) | 1.7% | 1.6% | −0.1pp |
| Avg position (3 mo) | 15.4 | 15.3 | slight better |
| GSC clicks (28d) | 2 | 2 | flat |
| GSC impressions (28d) | 490 | 548 | +58 |
| Indexed | 83 | 86 | +3 |
| Discovered–not indexed | 93 | 84 | −9 |
| Crawled–not indexed | 15 | 22 | +7 |
| External links | 21 | 21 | 0 |
| GA key events | 0 | 0 | stuck |

## GA4 quality signal (critical)

Last ~28d demographics:
- Singapore 80 users, **0% engagement / 0s** → noise
- India 15 users, **58.6% engagement / 57s** → real buyers
- Last 7d volume up hard (40 users, +208%) but still **0 key events**

Do not optimize for Singapore session volume.

## Best keyword plays (implemented)

1. `student self-service portal software` — pos **2.2**, 16 impr, 0 clicks  
   → `/platform/student` SEO + new blog `/blog/student-self-service-portal-schools`
2. `fees collection software` — pos **2.0**  
   → finance area title rewrite
3. High-imp 0-CTR blogs → CTR wave-3 titles matching exact GSC wording
4. `school erp dashboard` / payroll system keywords reinforced

## Post-deploy ops (done 2026-12-04 evening)

1. GA key events: bootstrap + `cta_click` / `generate_lead` marked
2. GSC: indexing requested for F3/updated URLs; sitemap resubmitted
3. F4 outreach: EdTechReview, SoftwareWorld, Entab emailed; SchoolReformer contact form submitted; GoodFirms vendor signup pending email verify on `support@kiduart.com`; TechSuggest unreachable
4. Extra SEO ship-ready: sitemap BLOG_SLUGS + CommercialPaths + relatedSlugs + llms-full student guide (needs redeploy)
