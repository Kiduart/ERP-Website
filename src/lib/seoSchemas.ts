import type { JsonLd } from "@/components/seo/SchemaMarkup";

const SITE_URL = "https://www.kiduart.com";
const LOGO_URL = `${SITE_URL}/logo.png`;

export const organizationSchema: JsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "KIDUART",
  url: SITE_URL,
  logo: LOGO_URL,
  description:
    "School ERP software and school management system for Indian schools  admissions, online fee management, attendance tracking, and parent communication",
  parentOrganization: {
    "@type": "Organization",
    name: "Trevyk Technologies",
    url: "https://www.trevyk.in",
  },
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "sales",
    availableLanguage: ["English", "Hindi"],
  },
};

export const softwareApplicationSchema: JsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "KIDUART School ERP",
  alternateName: [
    "KIDUART School Management Software",
    "KIDUART School Management System",
  ],
  applicationCategory: "EducationalApplication",
  operatingSystem: "Web",
  description:
    "Cloud-based school ERP software for Indian schools covering admissions, fee management, attendance, exams, and parent portal.",
  offers: {
    "@type": "Offer",
    availability: "https://schema.org/InStock",
  },
  featureList: [
    "School admissions workflow",
    "Online fee management",
    "Attendance tracking",
    "Exam and report cards",
    "Parent portal",
    "Role-based dashboards",
  ],
};

export const localBusinessSchema: JsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "KIDUART",
  url: SITE_URL,
  image: LOGO_URL,
  description:
    "School ERP software provider helping Indian K-12 schools manage admissions, fees, attendance, exams, and parent communication.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Noida",
    addressRegion: "Uttar Pradesh",
    addressCountry: "IN",
  },
  areaServed: {
    "@type": "Country",
    name: "India",
  },
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "sales",
    telephone: "+919217534128",
    email: "support@kiduart.com",
    areaServed: "IN",
    availableLanguage: ["English", "Hindi"],
  },
  sameAs: [
    "https://www.kiduart.com/",
    "https://www.trevyk.in/",
  ],
};

export const websiteSchema: JsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "KIDUART",
  url: SITE_URL,
  inLanguage: ["en-IN", "hi-IN"],
  publisher: {
    "@type": "Organization",
    name: "KIDUART",
    url: SITE_URL,
  },
};

export type BreadcrumbEntry = { name: string; path: string };

export function buildBreadcrumbSchema(entries: BreadcrumbEntry[]): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: entries.map((entry, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: entry.name,
      item: `${SITE_URL}${entry.path}`,
    })),
  };
}

/** Lists modules or features so search engines see the depth of a module area. */
export function buildItemListSchema(
  name: string,
  items: { name: string; path?: string }[],
): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name,
    numberOfItems: items.length,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      ...(item.path ? { url: `${SITE_URL}${item.path}` } : {}),
    })),
  };
}

export type FaqItem = { q: string; a: string };
export type FaqData = Record<string, FaqItem[]>;

export function buildFaqPageSchema(faqData: FaqData): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: Object.values(faqData)
      .flat()
      .map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.a,
        },
      })),
  };
}

const kiduartPublisher = {
  "@type": "Organization",
  name: "KIDUART",
  logo: {
    "@type": "ImageObject",
    url: LOGO_URL,
  },
};

function formatSchemaDate(dateLabel: string): string {
  const parsed = new Date(dateLabel);
  if (!Number.isNaN(parsed.getTime())) {
    return parsed.toISOString().split("T")[0]!;
  }
  return dateLabel;
}

export type ArticleSchemaInput = {
  slug: string;
  title: string;
  excerpt: string;
  author: string;
  date: string;
};

export function buildArticleSchema({
  slug,
  title,
  excerpt,
  author,
  date,
}: ArticleSchemaInput): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description: excerpt,
    author: {
      "@type": "Organization",
      name: author,
    },
    datePublished: formatSchemaDate(date),
    publisher: kiduartPublisher,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${SITE_URL}/blog/${slug}`,
    },
  };
}

export type InternJobPostingInput = {
  title: string;
  description: string;
  applyUrl: string;
};

export function buildInternJobPostingSchema({
  title,
  description,
  applyUrl,
}: InternJobPostingInput): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title,
    description,
    datePosted: new Date().toISOString().split("T")[0],
    hiringOrganization: {
      "@type": "Organization",
      name: "KIDUART",
      sameAs: SITE_URL,
      logo: LOGO_URL,
    },
    jobLocation: {
      "@type": "Place",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Noida",
        addressRegion: "Uttar Pradesh",
        addressCountry: "IN",
      },
    },
    employmentType: "INTERN",
    applicantLocationRequirements: {
      "@type": "Country",
      name: "India",
    },
    directApply: true,
    url: applyUrl,
  };
}

export function buildCareersFaqSchema(
  items: Array<{ q: string; a: string }>,
): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };
}
