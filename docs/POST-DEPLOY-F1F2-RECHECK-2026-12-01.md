# Post-Deploy Recheck — Phase F1/F2 (2026-12-01)

Live validation against `https://www.kiduart.com` after F1 measurement + F2 CTR wave-2 deploy.

## Score: 12/12 (pass)

| Check | Result |
|---|---|
| Blog SMS title rewrite | Best School Management Software in India 2026 \| Compared \| KIDUART |
| Blog ERP title rewrite | Best School ERP in India 2026: Top Systems Compared \| KIDUART |
| Blog apps / eLearn / multi-campus titles | Live (Best… / Multi Campus…) |
| Payroll title | Payroll Software for Schools in India \| Salary + Payslips \| KIDUART |
| WhatsApp title | School ERP with WhatsApp Integration for Parent Alerts \| KIDUART |
| Transport title | School Bus Tracking Software for Indian Schools \| KIDUART |
| Meta descriptions (India intent) | Live on blogs + payroll + WhatsApp + transport |
| Blog hero Demo + Pricing CTA | Present in SSR HTML |
| `/llms.txt` + `/llms-full.txt` | 200 |
| robots + sitemap | 200 |
| FoundingFiftyPopup | Absent (only `/founding-50` nav link remains — expected) |
| Feature/integration URLs resolve | 200 on www |

## Operator next (manual)

1. **GA4 Admin** → mark key events: `generate_lead`, `cta_click`  
   See `docs/GA4-KEY-EVENTS-CHECKLIST.md`
2. **GSC** → Request indexing for:
   - `/blog/top-10-school-management-software-india-2026`
   - `/blog/top-10-school-erp-india-2026`
   - `/blog/top-10-school-mobile-apps-india-2026`
   - `/blog/top-10-elearning-software-schools-india-2026`
   - `/blog/multi-campus-school-erp-india`
   - `/features/hr-and-staff-management/payroll`
   - `/integrations/whatsapp-business`
   - `/features/transport-management/tracking`
3. Watch **India CTR + cta_click / generate_lead** for 14 days (F3/F4 stay in parallel)
