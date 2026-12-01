# GA4 Key Events Checklist (Phase F1 fix)

GA4 only lets you mark an event as a key event **after that exact event name has been received at least once**.

If Admin says `generate_lead` / `cta_click` were not seen in the last 28 days, the deferred loader was dropping events before `gtag('config')`. That race is fixed in code — deploy this build, then bootstrap once.

## 1) Deploy required

Confirm production includes the GA fix (`afterInteractive` init + `send_to` on events).

## 2) Bootstrap both exact event names (once)

Open this URL while logged out / normal browser (not GA DebugView-only):

`https://www.kiduart.com/?ga_key_events=1`

This fires **once per browser session**:

- `cta_click`
- `generate_lead`

Optional real-path checks:

1. Blog article → click **Book a free school ERP demo** (fires `cta_click`)
2. Submit `/demo` successfully (fires `generate_lead`)

## 3) Confirm in GA4 Realtime (wait 30–120 seconds)

1. GA4 → Reports → Realtime
2. Look for Event count by Event name: `cta_click`, `generate_lead`
3. Or Admin → Data display → Events (can take longer to appear in non-realtime lists)

## 4) Mark as key events

1. Admin → Data display → Events
2. Mark `generate_lead` as key event
3. Mark `cta_click` as key event

## 5) India monitoring segment (optional)

Create a comparison/segment:

- Country exactly matches India
- Event name in (`generate_lead`, `cta_click`)

## Code references

- Loader + bootstrap: `src/components/seo/GoogleAnalytics.tsx`
- Event helpers: `src/hooks/useAnalytics.ts`
- Blog CTAs: `src/pages/blog/[slug].tsx`
