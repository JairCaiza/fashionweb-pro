import { seoConfig } from "../config/seo.config";

export function buildSeoTitle(title?: string, absoluteTitle = false): string {
  const normalizedTitle = title?.trim();

  if (!normalizedTitle) {
    return seoConfig.defaultTitle;
  }

  if (absoluteTitle) {
    return normalizedTitle;
  }

  return [normalizedTitle, seoConfig.siteName].join(seoConfig.titleSeparator);
}

export function buildSeoDescription(description?: string): string {
  const normalizedDescription = description?.replace(/\s+/g, " ").trim();

  return normalizedDescription || seoConfig.defaultDescription;
}

export function getSiteUrl(): string | undefined {
  const configuredUrl = seoConfig.siteUrl.trim();

  if (!configuredUrl) {
    return undefined;
  }

  try {
    const url = new URL(configuredUrl);

    if (url.protocol !== "https:" && url.protocol !== "http:") {
      return undefined;
    }

    return url.origin;
  } catch {
    return undefined;
  }
}

export function buildAbsoluteUrl(path: string): string | undefined {
  try {
    const baseUrl = getSiteUrl();

    const url = baseUrl ? new URL(path, baseUrl) : new URL(path);

    if (url.protocol !== "https:" && url.protocol !== "http:") {
      return undefined;
    }

    return url.href;
  } catch {
    return undefined;
  }
}

export function buildCanonicalUrl(pathname: string): string | undefined {
  const baseUrl = getSiteUrl();

  if (!baseUrl) {
    return undefined;
  }

  try {
    const url = new URL(pathname, baseUrl);

    if (url.origin !== baseUrl) {
      return undefined;
    }

    url.search = "";
    url.hash = "";

    return url.href;
  } catch {
    return undefined;
  }
}
