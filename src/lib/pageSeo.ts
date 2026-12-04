import { SITE_ORIGIN } from "@/components/seo/PageSeoHead";
import type { PageSeoHeadProps } from "@/components/seo/PageSeoHead";
import { isFeatureModuleIndexable } from "@/data/featureIndexation";
import {
  DEMO_META_KEYWORDS,
  FEATURES_META_KEYWORDS,
  HOME_META_KEYWORDS,
  PLATFORM_META_KEYWORDS,
  PRICING_META_KEYWORDS,
} from "@/data/seoKeywords";

export const pageSeo = {
  home: {
    title:
      "School ERP Software & School Management System for Indian Schools | KIDUART",
    description:
      "Cloud-based school ERP software for Indian schools: admissions, online fee management, attendance tracking, exams, report cards, and parent portal  one school management system. Book a free demo.",
    path: "/",
    ogImage: `${SITE_ORIGIN}/images/banner/home-hero.jpeg`,
    keywords: HOME_META_KEYWORDS,
  },
  pricing: {
    title: "School ERP Pricing India | Transparent Per-Student Plans | KIDUART",
    description:
      "School ERP pricing for Indian schools with per-active-student billing. Teachers, staff, and parent portal access included. Compare KIDUART school management software plans.",
    path: "/pricing",
    ogImage: `${SITE_ORIGIN}/images/banner/home-hero.jpeg`,
    keywords: PRICING_META_KEYWORDS,
  },
  features: {
    title:
      "School ERP Features & Modules for Indian Schools | KIDUART",
    description:
      "Explore school ERP features for Indian schools: fees, attendance alerts, report cards, transport tracking, HR payroll, and parent communication. See modules and book a demo.",
    path: "/features",
    ogImage: `${SITE_ORIGIN}/images/banner/responsive/features-hero-1600.webp`,
    keywords: FEATURES_META_KEYWORDS,
  },
  platform: {
    title:
      "Role-Based School ERP Platform for Admin, Teacher & Parent | KIDUART",
    description:
      "Role-based school ERP platform with dedicated dashboards for admins, teachers, finance, HR, students, and parents. Run daily school operations from one system.",
    path: "/platform",
    ogImage: `${SITE_ORIGIN}/images/banner/responsive/platform-hero-1600.webp`,
    keywords: PLATFORM_META_KEYWORDS,
  },
  blog: {
    title: "School ERP Blog: Guides & Comparisons for Indian Schools | KIDUART",
    description:
      "School ERP and school management software guides for India  fee collection with UPI, attendance alerts, parent communication, security checklists, and KIDUORBIT AI notes for school admins.",
    path: "/blog",
    ogImage: `${SITE_ORIGIN}/images/blog/blog-top10-erp.png`,
    keywords:
      "school ERP blog, school management software guide India, best school ERP software in India, online fee management tips, parent teacher communication school",
  },
  contact: {
    title: "Contact KIDUART for School ERP Demo & Pricing | Noida",
    description:
      "Talk to KIDUART for school ERP demo, pricing, and rollout planning. Discuss admissions, fee management, attendance tracking, and parent communication for your school.",
    path: "/contact",
    ogImage: `${SITE_ORIGIN}/images/banner/responsive/help-center-hero-1-1024.webp`,
    keywords:
      "contact KIDUART, school ERP demo India, school management software support Noida, KIDUART sales, school ERP pricing enquiry, best school ERP in India contact",
  },
  about: {
    title:
      "About KIDUART | School ERP Company Building School Management Software",
    description:
      "KIDUART is a Noida-based school ERP company building role-based school management software for Indian schools  fees, attendance, academics, parent updates, with an honest KIDUORBIT AI roadmap.",
    path: "/about",
    ogImage: `${SITE_ORIGIN}/images/banner/home-hero.jpeg`,
    keywords:
      "about KIDUART, school ERP company India, school management software Noida, KIDUART founding team, Indian school ERP, cloud-based school ERP company",
  },
  demo: {
    title: "Book Free School ERP Demo for Indian Schools | KIDUART",
    description:
      "Book a free school ERP demo with your school workflow: admissions, fees, attendance alerts, payroll, and parent portal. No card required.",
    path: "/demo",
    ogImage: `${SITE_ORIGIN}/images/banner/home-hero.jpeg`,
    keywords: DEMO_META_KEYWORDS,
  },
  login: {
    title: "KIDUART Login | School Admin, Teacher, Parent & Student Portals",
    description:
      "Sign in to your KIDUART school ERP portal. Choose your role  school admin, teacher, finance, HR, parent, student  and continue to your school management dashboard.",
    path: "/login",
    ogImage: `${SITE_ORIGIN}/images/banner/responsive/platform-hero-1600.webp`,
    keywords:
      "KIDUART login, school ERP login India, parent portal login, student portal login, school admin login, teacher login KIDUART, school management system login",
  },
  security: {
    title: "School Data Security & Privacy for School ERP | KIDUART",
    description:
      "School ERP security for Indian schools: encryption controls, role-based access, audit logging, and school-level data isolation to protect student, fee, and staff data.",
    path: "/security",
    ogImage: `${SITE_ORIGIN}/images/banner/responsive/security-hero-640.webp`,
    keywords:
      "school ERP security, school data privacy India, student data protection ERP, role based access school software, KIDUART security",
  },
  kiduorbit: {
    title: "KIDUORBIT AI | Next-Phase School Analytics (Coming Soon) | KIDUART",
    description:
      "KIDUORBIT is KIDUART's next-phase AI layer for Indian schools  predictive review lists on attendance, fees, and academics for staff follow-up. Not launched yet; preview the roadmap.",
    path: "/kiduorbit",
    ogImage: `${SITE_ORIGIN}/images/blog/blog-kiduorbit-soon.png`,
    keywords:
      "KIDUORBIT AI, school ERP AI India, predictive analytics for schools, attendance risk forecast, fee default scoring, AI school management software",
  },
  help: {
    title:
      "School ERP Help Center: Setup, Fees, Attendance & Integrations | KIDUART",
    description:
      "Get school ERP help guides for setup, fee configuration, attendance, and integrations. Find quick answers and support from KIDUART.",
    path: "/help",
    ogImage: `${SITE_ORIGIN}/images/banner/home-hero.jpeg`,
    keywords:
      "school ERP help, school management software support, KIDUART help center, fee setup guide school ERP, attendance tracking guide",
  },
  apiDocs: {
    title: "School ERP API Docs & Webhooks | KIDUART Developer API",
    description:
      "Developer API docs for KIDUART school ERP: REST endpoints, webhooks, auth, and integration patterns for LMS, payments, and internal systems.",
    path: "/integrations/api-docs",
    ogImage: `${SITE_ORIGIN}/images/banner/home-hero.jpeg`,
    keywords:
      "school ERP API, school management REST API, student data API, attendance API integration, school API key scopes",
  },
  careers: {
    title: "KIDUART Internships & Careers | Python, UI/UX & BD Jobs in Noida",
    description:
      "Apply for founding intern roles at KIDUART EdTech in Noida: Python intern, UI/UX design intern, and business development intern. Freshers welcome. Official application form on this page.",
    path: "/careers",
    ogImage: `${SITE_ORIGIN}/images/careers/founding-interns-hiring.png`,
    keywords:
      "KIDUART careers, KIDUART internship, EdTech jobs Noida, Python intern Noida, UI UX internship India, business development intern, school ERP jobs, fresher internship EdTech, startup internship Noida",
  },
  faq: {
    title:
      "School ERP FAQ | Modules, Pricing, Security & Integrations | KIDUART",
    description:
      "FAQ on school ERP software and school management system: modules, per-student pricing, live integrations, student data security, and what KIDUART has not built yet.",
    path: "/faq",
    ogImage: `${SITE_ORIGIN}/images/banner/home-hero.jpeg`,
    keywords:
      "school ERP FAQ, school management software questions, school ERP pricing FAQ India, school data security FAQ, KIDUART FAQ",
  },
  stories: {
    title:
      "School ERP Customer Stories | School Management Scenarios | KIDUART",
    description:
      "How Indian schools plan fees, attendance tracking, and parent communication on school ERP software. Illustrative KIDUART scenarios; verified case studies publish as schools go live.",
    path: "/stories",
    ogImage: `${SITE_ORIGIN}/images/banner/home-hero.jpeg`,
    keywords:
      "school ERP customer stories, school management software case study India, KIDUART school scenarios, multi branch school ERP",
  },
  workplace: {
    title: "Workplace Policy | Hybrid Work at KIDUART Noida",
    description:
      "KIDUART hybrid workplace policy: Noida base, flexible on-site time, remote-friendly roles where possible, and clear expectations for candidates and teammates.",
    path: "/workplace-policy",
    ogImage: `${SITE_ORIGIN}/images/banner/home-hero.jpeg`,
    keywords:
      "KIDUART workplace policy, hybrid work Noida, remote friendly EdTech jobs, KIDUART careers hybrid",
  },
  founding50: {
    title:
      "Founding 50 Schools | Zero Cost School ERP for Current Session | KIDUART",
    description:
      "Join KIDUART Founding 50 Schools: premium school ERP software at zero software cost for the current academic session in India. Book a free demo — limited seats, clear T&Cs.",
    path: "/founding-50",
    ogImage: `${SITE_ORIGIN}/images/campaign/founding-50-poster.png`,
    keywords:
      "Founding 50 Schools, zero cost school ERP, free school ERP India current session, KIDUART founding offer, school management software free trial founding, school ERP demo India",
  },
  privacy: {
    title: "Privacy Policy | KIDUART School ERP Data Protection",
    description:
      "Read the KIDUART Privacy Policy to understand how our school ERP platform collects, uses, stores, shares, and protects school, student, parent, staff, and website data.",
    path: "/privacy-policy",
    ogImage: `${SITE_ORIGIN}/images/banner/home-hero.jpeg`,
    keywords:
      "KIDUART privacy policy, school ERP data protection, student data privacy India",
  },
  terms: {
    title: "Terms & Conditions | KIDUART School ERP Terms of Use",
    description:
      "Read the KIDUART Terms & Conditions for website use, school ERP access, accounts, customer data, payments, acceptable use, intellectual property, liability, and jurisdiction.",
    path: "/terms-conditions",
    ogImage: `${SITE_ORIGIN}/images/banner/home-hero.jpeg`,
    keywords:
      "KIDUART terms and conditions, school ERP terms of use, KIDUART legal",
  },
  refund: {
    title: "Refund / Cancellation Policy | KIDUART School ERP Billing",
    description:
      "Review KIDUART's Refund / Cancellation Policy for school ERP subscriptions, renewals, setup fees, onboarding, implementation, training, and approved refund timelines.",
    path: "/refund-cancellation-policy",
    ogImage: `${SITE_ORIGIN}/images/banner/home-hero.jpeg`,
    keywords:
      "KIDUART refund policy, school ERP cancellation, KIDUART billing refund",
  },
} as const;

export function featurePageSeo(
  slug: string,
  title: string,
  description: string,
): PageSeoHeadProps {
  const trimmed =
    description.length > 155 ? `${description.slice(0, 152)}...` : description;
  return {
    title: `${title} | School ERP Features | KIDUART`,
    description: trimmed,
    path: `/features/${slug}`,
    ogImage: `${SITE_ORIGIN}/images/banner/responsive/features-hero-1600.webp`,
    keywords: `${title.toLowerCase()}, school ERP features, school management software, KIDUART`,
  };
}

function clampDescription(description: string): string {
  return description.length > 155
    ? `${description.slice(0, 152)}...`
    : description;
}

/** Module-area page, e.g. /features/finance-and-fee-management */
export function areaPageSeo(area: {
  slug: string;
  label: string;
  headline: string;
  featureCount: number;
  moduleCount: number;
  summary: string;
}): PageSeoHeadProps {
  const labelLower = area.label.toLowerCase();

  if (area.slug === "finance-and-fee-management") {
    return {
      title: "Fees Collection Software for Schools in India | KIDUART",
      description:
        "Fees collection software inside school ERP: fee book, UPI/online payments, dues, receipts, and parent reminders from one ledger Indian schools can trust.",
      path: "/features/finance-and-fee-management",
      ogImage: `${SITE_ORIGIN}/images/banner/responsive/features-hero-1600.webp`,
      keywords:
        "fees collection software, school fee collection software, online fee management system, school ERP fees India, KIDUART fees",
    };
  }
  if (area.slug === "dashboard-and-insights") {
    return {
      title: "School ERP Dashboard & Insights for Principals | KIDUART",
      description:
        "School ERP dashboard for Indian schools: enrolment, fee collections, attendance, and operational insights without rebuilding spreadsheets every Monday.",
      path: "/features/dashboard-and-insights",
      ogImage: `${SITE_ORIGIN}/images/banner/responsive/features-hero-1600.webp`,
      keywords:
        "school erp dashboard, school management dashboard, school insights software, principal dashboard school ERP, KIDUART",
    };
  }

  return {
    title: `${area.label} Module | School ERP Software India | KIDUART`,
    description: clampDescription(area.summary),
    path: `/features/${area.slug}`,
    ogImage: `${SITE_ORIGIN}/images/banner/responsive/features-hero-1600.webp`,
    keywords: `${labelLower} school ERP, ${labelLower} module, school management software ${labelLower}, school ERP India, KIDUART ${labelLower}`,
  };
}

/** Single module page, e.g. /features/academic/examination */
export function moduleFeaturePageSeo(params: {
  areaSlug: string;
  areaLabel: string;
  moduleSlug: string;
  moduleName: string;
  featureCount: number;
  subModuleCount: number;
}): PageSeoHeadProps {
  const indexable = isFeatureModuleIndexable(
    params.areaSlug,
    params.moduleSlug,
  );
  const robots = indexable ? undefined : "noindex, follow";

  if (
    params.areaSlug === "hr-and-staff-management" &&
    params.moduleSlug === "payroll"
  ) {
    return {
      title: "Payroll Software for Schools in India | Salary + Payslips | KIDUART",
      description:
        "Payroll software for schools in India: salary components, deductions, payslips, and leave already held in HR. Run school staff payroll without a second spreadsheet.",
      path: "/features/hr-and-staff-management/payroll",
      ogImage: `${SITE_ORIGIN}/images/banner/responsive/features-hero-1600.webp`,
      keywords:
        "school payroll system, payroll software for schools, school payroll software, payroll for education, KIDUART payroll",
      ...(robots ? { robots } : {}),
    };
  }
  if (
    params.areaSlug === "academic" &&
    params.moduleSlug === "attendance"
  ) {
    return {
      title:
        "School Attendance Software with Parent Alerts | KIDUART",
      description:
        "School attendance software for Indian schools with teacher mark entry and same-day parent alerts via SMS/WhatsApp/portal. Track daily and class-wise attendance.",
      path: "/features/academic/attendance",
      ogImage: `${SITE_ORIGIN}/images/banner/responsive/features-hero-1600.webp`,
      keywords:
        "school attendance software, attendance tracking for schools, parent absence alerts, school ERP attendance",
      ...(robots ? { robots } : {}),
    };
  }
  if (
    params.areaSlug === "transport-management" &&
    params.moduleSlug === "tracking"
  ) {
    return {
      title: "School Bus Tracking Software for Indian Schools | KIDUART",
      description:
        "School management software with transport tracking: route status, trip visibility, and parent updates from one school ERP transport module. Book a free demo.",
      path: "/features/transport-management/tracking",
      ogImage: `${SITE_ORIGIN}/images/banner/responsive/features-hero-1600.webp`,
      keywords:
        "school management software with transport tracking, school bus tracking software, transport tracking school ERP, KIDUART transport",
      ...(robots ? { robots } : {}),
    };
  }
  if (
    params.areaSlug === "student-management" &&
    params.moduleSlug === "student-directory"
  ) {
    return {
      title:
        "Student Directory Software for Schools | KIDUART",
      description:
        "Student directory software in school ERP: one student profile with records, contacts, class history, and searchable access for school staff.",
      path: "/features/student-management/student-directory",
      ogImage: `${SITE_ORIGIN}/images/banner/responsive/features-hero-1600.webp`,
      keywords:
        "student directory software, student information system, school student records, school ERP student directory",
      ...(robots ? { robots } : {}),
    };
  }
  const nameLower = params.moduleName.toLowerCase();
  const areaLower = params.areaLabel.toLowerCase();
  // Area in the title avoids collisions (e.g. Academic Attendance vs Hostel Attendance).
  return {
    title: `${params.moduleName} (${params.areaLabel}) | School ERP | KIDUART`,
    description: clampDescription(
      `${params.moduleName} in KIDUART ${areaLower}: the workflows Indian schools ask about most in this area, with a full capability sheet on request.`,
    ),
    path: `/features/${params.areaSlug}/${params.moduleSlug}`,
    ogImage: `${SITE_ORIGIN}/images/banner/responsive/features-hero-1600.webp`,
    keywords: `${nameLower} school ERP, ${nameLower} ${areaLower}, ${areaLower} school software, KIDUART ${nameLower}`,
    ...(robots ? { robots } : {}),
  };
}

export function integrationPageSeo(
  slug: string,
  name: string,
  description: string,
  keywords?: string,
): PageSeoHeadProps {
  if (slug === "whatsapp-business") {
    return {
      title: "School ERP with WhatsApp Integration for Parent Alerts | KIDUART",
      description:
        "School ERP with WhatsApp integration for Indian schools: attendance alerts, fee reminders, and notices on your Business number with delivery records. Book a free demo.",
      path: "/integrations/whatsapp-business",
      ogImage: `${SITE_ORIGIN}/images/banner/home-hero.jpeg`,
      keywords:
        "school ERP with WhatsApp integration, WhatsApp Business school software, parent alerts WhatsApp, KIDUART",
    };
  }
  const trimmed =
    description.length > 155 ? `${description.slice(0, 152)}...` : description;
  return {
    title: `${name} Integration for School ERP | KIDUART`,
    description: trimmed,
    path: `/integrations/${slug}`,
    ogImage: `${SITE_ORIGIN}/images/banner/home-hero.jpeg`,
    ...(keywords ? { keywords } : {}),
  };
}

const BLOG_QUERY_SEO: Record<string, { title: string; description: string }> = {
  "top-10-school-mobile-apps-india-2026": {
    title: "Best School Mobile App in India 2026 | Top Picks Compared | KIDUART",
    description:
      "Looking for the best school mobile app in India? Compare parent + admin apps for alerts, fees, attendance, and daily school operations in 2026.",
  },
  "top-10-elearning-software-schools-india-2026": {
    title: "eLearning Software for Schools in India (2026) | Top 10 | KIDUART",
    description:
      "eLearning software for schools in India: classroom delivery, assignments, parent visibility, and rollout checks. Practical 2026 comparison list.",
  },
  "top-10-school-management-software-india-2026": {
    title: "School Management Software in India 2026 | Top 10 Compared | KIDUART",
    description:
      "School management software in India compared for 2026: fees, attendance, payroll, and parent updates. See what principals should verify in a demo.",
  },
  "top-10-school-erp-india-2026": {
    title: "Top 10 School ERP Systems in India 2026 | Compared | KIDUART",
    description:
      "Top school ERP systems in India for 2026: fees, attendance, report cards, parent communication, and rollout support. Buyer comparison checklist.",
  },
  "multi-campus-school-erp-india": {
    title: "Multi Campus School ERP Software | Trust Rollups India | KIDUART",
    description:
      "Multi campus school ERP software for Indian trusts: organisation rollups, campus isolation, and group reporting without merging every student record.",
  },
  "attendance-parent-alerts": {
    title:
      "School Attendance Alerts for Parents: SMS, WhatsApp & Portal | KIDUART",
    description:
      "How Indian schools can send same-day attendance alerts to parents through SMS, WhatsApp, and parent portal workflows.",
  },
  "student-data-management": {
    title:
      "Student Data Management Software for Schools | KIDUART Guide",
    description:
      "Student data management guide for schools: records structure, access control, class history, and operational workflows in a school ERP.",
  },
  "school-erp-pricing-india-checklist": {
    title: "School ERP Pricing in India 2026: Buyer Checklist | KIDUART",
    description:
      "School ERP pricing checklist for Indian schools: per-student quotes, implementation, WhatsApp/SMS costs, multi-campus licences, and demo proof points.",
  },
  "whatsapp-school-erp-parent-alerts": {
    title: "WhatsApp School ERP Parent Alerts Playbook (India) | KIDUART",
    description:
      "Practical WhatsApp parent alerts playbook for Indian schools: Business number ownership, attendance/fee message types, and a 30-day rollout plan.",
  },
  "school-payroll-software-india-checklist": {
    title: "School Payroll Software India Checklist | Leave + Payslips | KIDUART",
    description:
      "Checklist for Indian schools moving staff salary from spreadsheets to school payroll software: components, leave links, payslips, and demo script.",
  },
  "student-self-service-portal-schools": {
    title: "Student Self-Service Portal Software for Schools | KIDUART",
    description:
      "Student self-service portal software for Indian schools: timetable, homework, results, fees dues, and notices in one student login — without office queues.",
  },
};


/** Role panel page, e.g. /platform/student */
export function panelPageSeo(panel: {
  slug: string;
  label: string;
  shortLabel: string;
  summary: string;
}): PageSeoHeadProps {
  if (panel.slug === "student") {
    return {
      title: "Student Self-Service Portal Software for Schools | KIDUART",
      description:
        "Student self-service portal software for Indian schools: timetable, homework, results, fee dues, and notices in one student login. See the KIDUART student panel.",
      path: "/platform/student",
      ogImage: `${SITE_ORIGIN}/images/banner/responsive/platform-hero-1600.webp`,
      keywords:
        "student self-service portal software, student portal school ERP, school student login portal, student self service portal India, KIDUART student panel",
    };
  }
  if (panel.slug === "parent") {
    return {
      title: "Parent Portal for Schools | Fees, Attendance & Notices | KIDUART",
      description:
        "Parent portal for Indian schools: fee dues, attendance alerts, notices, and academic updates in one login connected to your school ERP.",
      path: "/platform/parent",
      ogImage: `${SITE_ORIGIN}/images/banner/responsive/platform-hero-1600.webp`,
      keywords:
        "parent portal for schools, school parent app portal, parent login school ERP, KIDUART parent panel",
    };
  }
  return {
    title: `${panel.label} School ERP Dashboard | KIDUART`,
    description: clampDescription(panel.summary),
    path: `/platform/${panel.slug}`,
    ogImage: `${SITE_ORIGIN}/images/banner/responsive/platform-hero-1600.webp`,
    keywords: `${panel.shortLabel.toLowerCase()} dashboard school ERP, ${panel.label.toLowerCase()}, school management software ${panel.shortLabel.toLowerCase()} panel`,
  };
}

export function blogPostPageSeo(
  slug: string,
  title: string,
  excerpt: string,
): PageSeoHeadProps {
  const aligned = BLOG_QUERY_SEO[slug];
  const trimmed =
    excerpt.length > 155 ? `${excerpt.slice(0, 152)}...` : excerpt;
  return {
    title: aligned?.title ?? `${title} | School ERP Blog | KIDUART`,
    description: aligned?.description ?? trimmed,
    path: `/blog/${slug}`,
    ogImage: `${SITE_ORIGIN}/images/blog/blog-top10-erp.png`,
    ogType: "article",
    keywords: `school ERP, school management software India, ${title.toLowerCase()}, KIDUART blog`,
  };
}
