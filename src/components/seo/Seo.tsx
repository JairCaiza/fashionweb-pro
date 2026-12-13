import { useLocation } from "react-router-dom";

import { seoConfig } from "../../config/seo.config";

import type { SeoProps } from "../../types/seo.types";

import {
  buildSeoTitle,
  buildSeoDescription,
  buildAbsoluteUrl,
  buildCanonicalUrl,
} from "../../utils/seo.utils";

export default function Seo({
  title,
  description,
  pathname,
  image,
  imageAlt,
  imageWidth,
  imageHeight,
  type = "website",
  noIndex = false,
  absoluteTitle = false,
}: SeoProps) {
  const location = useLocation();

  const pageTitle = buildSeoTitle(title, absoluteTitle);

  const pageDescription = buildSeoDescription(description);

  const canonicalUrl = buildCanonicalUrl(pathname ?? location.pathname);

  const usesDefaultImage = !image;

  const socialImage = buildAbsoluteUrl(image || seoConfig.defaultImage);

  const socialImageAlt =
    imageAlt || (usesDefaultImage ? seoConfig.defaultImageAlt : pageTitle);

  const socialImageWidth =
    imageWidth ?? (usesDefaultImage ? seoConfig.imageWidth : undefined);

  const socialImageHeight =
    imageHeight ?? (usesDefaultImage ? seoConfig.imageHeight : undefined);

  const robots = noIndex ? seoConfig.robots.noIndex : seoConfig.robots.index;

  return (
    <>
      {/* Basic SEO */}
      <title>{pageTitle}</title>

      <meta name="description" content={pageDescription} />

      <meta name="robots" content={robots} />

      {/* Canonical URL */}
      {canonicalUrl && <link rel="canonical" href={canonicalUrl} />}

      {/* Open Graph */}
      <meta property="og:type" content={type} />

      <meta property="og:site_name" content={seoConfig.siteName} />

      <meta property="og:title" content={pageTitle} />

      <meta property="og:description" content={pageDescription} />

      <meta property="og:locale" content={seoConfig.locale} />

      {canonicalUrl && <meta property="og:url" content={canonicalUrl} />}

      {socialImage && (
        <>
          <meta property="og:image" content={socialImage} />

          <meta property="og:image:alt" content={socialImageAlt} />

          {socialImageWidth && (
            <meta
              property="og:image:width"
              content={String(socialImageWidth)}
            />
          )}

          {socialImageHeight && (
            <meta
              property="og:image:height"
              content={String(socialImageHeight)}
            />
          )}
        </>
      )}

      {/* Twitter / X */}
      <meta
        name="twitter:card"
        content={socialImage ? seoConfig.twitterCard : "summary"}
      />

      <meta name="twitter:title" content={pageTitle} />

      <meta name="twitter:description" content={pageDescription} />

      {socialImage && (
        <>
          <meta name="twitter:image" content={socialImage} />

          <meta name="twitter:image:alt" content={socialImageAlt} />
        </>
      )}
    </>
  );
}



