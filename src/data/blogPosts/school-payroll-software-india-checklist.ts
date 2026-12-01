import { AUTHOR_EDITORIAL, STYLE, post } from "./_helpers";

export default post("school-payroll-software-india-checklist", {
  title: "School Payroll Software in India: Checklist Before You Leave Spreadsheets",
  author: AUTHOR_EDITORIAL,
  date: "December 1, 2026",
  category: "HR & Payroll",
  readTime: "12 min read",
  excerpt:
    "A practical checklist for Indian schools moving staff salary from spreadsheets to school payroll software inside ERP: components, leave links, payslips, and what to verify in a live demo.",
  ...STYLE.orange,
  tags: ["Payroll", "HR", "School ERP", "Checklist"],
  relatedSlugs: [
    "school-erp-pricing-india-checklist",
    "multi-campus-school-erp-india",
    "role-based-panels-school-erp",
  ],
  content: `## Why school payroll breaks in spreadsheets

School payroll looks simple until it does not: teaching vs non-teaching cadres, session-linked joining dates, unpaid leave adjustments, transport allowances, PF/ESI where applicable, and last-minute arrears before vacation. Spreadsheets can calculate a month. They rarely defend a dispute three months later.

If you are evaluating **payroll software for schools in India**, use this checklist before you migrate off Excel.

## 1) Confirm payroll sits next to HR truth

Ask whether salary reads from the same staff profiles used for:

- Joining / relieving dates
- Designation and department
- Leave balances and approved leave
- Attendance where salary depends on it

Payroll that cannot see leave/attendance forces a second spreadsheet  the problem you were trying to escape.

Product path: [Payroll module](/features/hr-and-staff-management/payroll).

## 2) List salary components you actually use

Before the demo, write your real components:

- Basic / grade pay style fields your school uses
- Allowances (transport, HRA if applicable, special duty)
- Deductions (advances, unpaid leave, statutory where you run them)
- One-time payments / arrears

Then ask the vendor to configure a sample staff member with **your** component names, not only demo defaults.

## 3) Payslip and staff self-service expectations

Decide what "done" means for staff:

- Payslip PDF or portal view each cycle
- Clear earning vs deduction breakdown
- Historical payslips for at least the current session
- Who can unlock corrections after publish

If teachers still WhatsApp accounts for every slip, payroll is not operational yet.

## 4) Cycle controls and maker-checker

Schools need:

- Draft payroll run
- Review by accounts / admin
- Publish / lock
- Correction path with audit trail

"Anyone can overwrite last month's sheet" is not a control model.

## 5) Multi-campus staff reality

Trusts often share some central staff and keep campus-local staff. Ask:

- Can payroll runs be campus-scoped?
- Who sees salary across campuses?
- Are organisation rollups available without exposing every line item to every admin?

Related reading: [multi-campus school ERP](/blog/multi-campus-school-erp-india).

## 6) Demo script (steal this)

In a live tenant, require:

1. Create / open a staff profile with your designation
2. Attach leave that should affect salary
3. Run a draft payroll for a small staff set
4. Show payslip output
5. Show who can edit after publish
6. Export a payroll register for accounts

If any step is "we configure that after purchase," treat it as not proven.

## 7) Migration plan that does not ruin month-end

A sane cutover:

- Month -1: parallel run (ERP draft vs spreadsheet)
- Month 0: ERP is source; spreadsheet is backup only
- Month +1: spreadsheet archived read-only

Never cut over on the same morning salary must leave the bank without a parallel check.

## 8) Cost questions beyond licence

Clarify:

- Is payroll included in core school ERP or an add-on?
- Any per-staff fee?
- Who supports statutory setup if your school uses it?
- Training time for accounts

Then compare with overall [school ERP pricing checks](/blog/school-erp-pricing-india-checklist).

## Bottom line

School payroll software is successful when **salary, leave, and staff records stop living in three files**. Use this checklist in vendor calls, demand a live cycle demo, and only then [book a walkthrough](/demo) with your real component list on the table.
`,
});
