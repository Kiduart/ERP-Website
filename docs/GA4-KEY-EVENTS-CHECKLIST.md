# GA4 Key Events Checklist (Phase F1)

Do this once in GA4 Admin after deploying Phase F1/F2.

## Events to mark as Key Events

1. `generate_lead` (demo + contact form success)
2. `cta_click` (demo/pricing/contact/WhatsApp/commercial path clicks)

## Steps

1. Open GA4 → Admin → Data display → Events
2. Find `generate_lead` → Mark as key event
3. Find `cta_click` → Mark as key event
4. Optional: create exploration with filters:
   - Country = India
   - Event name in (`generate_lead`, `cta_click`)
5. Optional comparison segment:
   - Country exactly matches India
   - Engaged sessions > 0

## Verify after deploy

1. Open site → click Blog hero “Book a free school ERP demo”
2. Submit demo or contact form once
3. GA4 Realtime → Events should show `cta_click` / `generate_lead`
4. After 24–48h, Reports → Engagement → Events should list both

## Code references

- Event helpers: `src/hooks/useAnalytics.ts`
- GA loader fallback (2.5s): `src/components/seo/GoogleAnalytics.tsx`
- Blog hero CTA tracking: `src/pages/blog/[slug].tsx`
