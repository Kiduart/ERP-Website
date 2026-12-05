# GA4 Key Events Checklist (Phase F1 fix)

GA4 only lets you mark an event as a key event **after that exact event name has been received at least once**.

## Status — completed 2026-12-04 (post-deploy)

- [x] Production includes GA fix (`afterInteractive` + `send_to`)
- [x] Bootstrap fired via `https://www.kiduart.com/?ga_key_events=1`
- [x] Realtime confirmed `cta_click` + `generate_lead`
- [x] Admin → Events: both marked as **key events**

## Optional monitoring

Create a comparison/segment:

- Country exactly matches India
- Event name in (`generate_lead`, `cta_click`)

## Code references

- Loader + bootstrap: `src/components/seo/GoogleAnalytics.tsx`
- Event helpers: `src/hooks/useAnalytics.ts`
- Blog CTAs: `src/pages/blog/[slug].tsx`
