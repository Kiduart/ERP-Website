import featureIndexation from "./feature-indexation.json";

const indexable = new Set(featureIndexation.indexableModules);
const redirect = new Set(featureIndexation.redirectModules);
const redirectOverrides = featureIndexation.redirectOverrides as Record<
  string,
  string
>;

export function featureModuleKey(areaSlug: string, moduleSlug: string): string {
  return `${areaSlug}/${moduleSlug}`;
}

/** Money / intent modules that stay in the sitemap and remain indexable. */
export function isFeatureModuleIndexable(
  areaSlug: string,
  moduleSlug: string,
): boolean {
  return indexable.has(featureModuleKey(areaSlug, moduleSlug));
}

/** UI-chrome / tiny modules that 301 to the area hub (or an override). */
export function shouldRedirectFeatureModule(
  areaSlug: string,
  moduleSlug: string,
): boolean {
  return redirect.has(featureModuleKey(areaSlug, moduleSlug));
}

export function featureModuleRedirectTarget(
  areaSlug: string,
  moduleSlug: string,
): string | null {
  const key = featureModuleKey(areaSlug, moduleSlug);
  if (!redirect.has(key)) return null;
  return redirectOverrides[key] ?? `/features/${areaSlug}`;
}

export function listIndexableFeatureModulePaths(): string[] {
  return [...indexable].map((key) => `/features/${key}`);
}

export function listFeatureModuleRedirects(): {
  source: string;
  destination: string;
}[] {
  return [...redirect].map((key) => ({
    source: `/features/${key}`,
    destination: redirectOverrides[key] ?? `/features/${key.split("/")[0]}`,
  }));
}

export const FEATURE_INDEXATION = {
  indexableCount: indexable.size,
  redirectCount: redirect.size,
} as const;
