import Head from "next/head";

export const SITE_ORIGIN = "https://www.kiduart.com";
export const DEFAULT_OG_IMAGE = `${SITE_ORIGIN}/images/banner/home-hero.jpeg`;

export type PageSeoHeadProps = {
  title: string;
  description: string;
  /** Path only, e.g. `/pricing` or `/` for homepage */
  path: string;
  ogImage?: string;
  ogType?: "website" | "article";
  keywords?: string;
  robots?: string;
};

function canonicalUrl(path: string): string {
  if (path === "/" || path === "") {
    return `${SITE_ORIGIN}/`;
  }
  return `${SITE_ORIGIN}${path.startsWith("/") ? path : `/${path}`}`;
}

export function PageSeoHead({
  title,
  description,
  path,
  ogImage = DEFAULT_OG_IMAGE,
  ogType = "website",
  keywords,
  robots,
}: PageSeoHeadProps) {
  const canonical = canonicalUrl(path);

  return (
    <Head>
      <title>{title}</title>
      <meta name="description" content={description} />
      {robots ? <meta name="robots" content={robots} /> : null}
      {!robots ? <meta name="robots" content="index,follow,max-image-preview:large" /> : null}
      {keywords ? <meta name="keywords" content={keywords} /> : null}
      <link rel="canonical" href={canonical} />
      <link rel="alternate" hrefLang="en-IN" href={canonical} />
      <link rel="alternate" hrefLang="x-default" href={canonical} />
      <meta property="og:type" content={ogType} />
      <meta property="og:site_name" content="KIDUART" />
      <meta property="og:locale" content="en_IN" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonical} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:image:alt" content={`${title} | KIDUART`} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />
      {/* Google Search Console verification: googlebf20b8df51f2ae53 (global meta in src/pages/_document.tsx) */}
    </Head>
  );
}
