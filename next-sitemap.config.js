import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const featureIndexation = JSON.parse(
  readFileSync(
    path.join(__dirname, "src/data/feature-indexation.json"),
    "utf8",
  ),
);
const INDEXABLE_FEATURE_MODULES = new Set(
  featureIndexation.indexableModules ?? [],
);
const REDIRECT_FEATURE_MODULES = new Set(
  featureIndexation.redirectModules ?? [],
);

const BLOG_SLUGS = [
  "ai-in-education-2026",
  "school-erp-benefits",
  "digital-transformation-schools",
  "parent-teacher-communication",
  "student-data-management",
  "kiduorbit-predictive-analytics",
  "top-10-school-erp-india-2026",
  "top-10-school-management-software-india-2026",
  "top-10-school-mobile-apps-india-2026",
  "top-10-elearning-software-schools-india-2026",
  "multi-campus-school-erp-india",
  "attendance-parent-alerts",
  "fee-collection-upi-kiduart",
  "role-based-panels-school-erp",
  "school-software-security-checklist",
  "school-erp-pricing-india-checklist",
  "whatsapp-school-erp-parent-alerts",
  "school-payroll-software-india-checklist",
  "student-self-service-portal-schools",
];

function priorityFor(path) {
  if (path === "/") return 1;
  if (
    path === "/demo" ||
    path === "/pricing" ||
    path === "/features" ||
    path === "/founding-50" ||
    path === "/contact" ||
    path === "/platform" ||
    path === "/blog/multi-campus-school-erp-india" ||
    path === "/blog/top-10-school-management-software-india-2026" ||
    path === "/blog/school-erp-pricing-india-checklist" ||
    path === "/blog/student-self-service-portal-schools" ||
    path === "/integrations/whatsapp-business" ||
    path === "/features/hr-and-staff-management/payroll"
  ) {
    return 0.9;
  }
  if (path.startsWith("/blog/")) return 0.8;
  if (path.startsWith("/features/") || path.startsWith("/solutions/")) return 0.7;
  return 0.6;
}

/** Feature leaf /features/{area}/{module} — exclude thin + redirected modules. */
function shouldOmitFromSitemap(routePath) {
  const match = routePath.match(/^\/features\/([^/]+)\/([^/]+)\/?$/);
  if (!match) return false;
  const key = `${match[1]}/${match[2]}`;
  if (REDIRECT_FEATURE_MODULES.has(key)) return true;
  return !INDEXABLE_FEATURE_MODULES.has(key);
}

/** @type {import('next-sitemap').IConfig} */
export default {
  siteUrl: "https://www.kiduart.com",
  generateRobotsTxt: true,
  // One urlset at /sitemap.xml. An index that only points at sitemap-0.xml
  // is what Search Console was reading, and it looks broken in a browser.
  generateIndexSitemap: false,
  exclude: ["/404", "/not-found", "/login", "/home"],
  additionalPaths: async () =>
    BLOG_SLUGS.map((slug) => ({
      loc: `/blog/${slug}`,
      changefreq: "weekly",
      priority: priorityFor(`/blog/${slug}`),
      lastmod: new Date().toISOString(),
    })),
  transform: async (_config, routePath) => {
    if (shouldOmitFromSitemap(routePath)) {
      return null;
    }
    return {
      loc: routePath,
      changefreq:
        routePath === "/" || routePath.startsWith("/blog")
          ? "weekly"
          : "monthly",
      priority: priorityFor(routePath),
      lastmod: new Date().toISOString(),
    };
  },
  robotsTxtOptions: {
    policies: [
      {
        userAgent: "*",
        allow: "/",
        // Keep /login crawlable so Google can honour its noindex meta (do not
        // stack Disallow + noindex on the same URL).
        disallow: ["/api/"],
      },
    ],
  },
};
