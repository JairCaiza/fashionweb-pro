import { businessConfig } from "../config/business.config";
import { seoConfig } from "../config/seo.config";

import { ROUTES, getProductRoute } from "../config/routes.config";

import { getSiteUrl, buildAbsoluteUrl, buildCanonicalUrl } from "./seo.utils";

import type {
  BreadcrumbItem,
  JsonLdDocument,
  SchemaEntity,
  SchemaListItem,
} from "../types/structured-data.types";

import type { Product } from "../features/catalog/types/product.types";

/* =========================================
   IDENTIFICADORES DE ENTIDADES
========================================= */

function getSchemaId(fragment: string): string | undefined {
  const siteUrl = getSiteUrl();

  if (!siteUrl) {
    return undefined;
  }

  return `${siteUrl}/#${fragment}`;
}

/* =========================================
   DOCUMENTO JSON-LD
========================================= */

export function createJsonLd(
  ...entities: (SchemaEntity | null | undefined)[]
): JsonLdDocument | null {
  const graph = entities.filter(
    (entity): entity is SchemaEntity => entity !== null && entity !== undefined,
  );

  if (graph.length === 0) {
    return null;
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}

/* =========================================
   ORGANIZACIÓN
========================================= */

export function buildOrganizationSchema(): SchemaEntity | null {
  const siteUrl = getSiteUrl();

  if (!siteUrl) {
    return null;
  }

  const { contact, location, social } = businessConfig;

  const socialUrls = Object.values(social)
    .map((value) => value.trim())
    .filter((value) => {
      try {
        return new URL(value).protocol === "https:";
      } catch {
        return false;
      }
    });

  return {
    "@type": "Organization",
    "@id": getSchemaId("organization"),

    name: businessConfig.name,
    url: `${siteUrl}/`,

    description: seoConfig.defaultDescription,
    slogan: businessConfig.slogan,

    ...(contact.email.trim() ? { email: contact.email.trim() } : {}),

    ...(contact.phone.trim() ? { telephone: contact.phone.trim() } : {}),

    ...(location.city.trim() || location.address.trim()
      ? {
          address: {
            "@type": "PostalAddress",

            addressCountry: location.country,

            ...(location.city.trim() ? { addressLocality: location.city } : {}),

            ...(location.address.trim()
              ? { streetAddress: location.address }
              : {}),
          },
        }
      : {}),

    ...(socialUrls.length > 0 ? { sameAs: socialUrls } : {}),
  };
}

/* =========================================
   SITIO WEB
========================================= */

export function buildWebsiteSchema(): SchemaEntity | null {
  const siteUrl = getSiteUrl();

  if (!siteUrl) {
    return null;
  }

  return {
    "@type": "WebSite",
    "@id": getSchemaId("website"),

    name: businessConfig.name,
    url: `${siteUrl}/`,

    description: seoConfig.defaultDescription,
    inLanguage: businessConfig.locale,

    publisher: {
      "@id": getSchemaId("organization"),
    },
  };
}

/* =========================================
   PRODUCTO
========================================= */

export function buildProductSchema(product: Product): SchemaEntity | null {
  if (!product.active) {
    return null;
  }

  const productUrl = buildCanonicalUrl(getProductRoute(product.slug));

  if (!productUrl) {
    return null;
  }

  const images = product.images
    .map((image) => buildAbsoluteUrl(image.url))
    .filter((image): image is string => typeof image === "string");

  return {
    "@type": "Product",
    "@id": `${productUrl}#product`,

    name: product.name,
    sku: product.sku,
    url: productUrl,

    description: product.description || product.shortDescription,

    ...(images.length > 0 ? { image: images } : {}),

    ...(product.brand.trim()
      ? {
          brand: {
            "@type": "Brand",
            name: product.brand,
          },
        }
      : {}),

    ...(product.materials.length > 0
      ? {
          material: product.materials.join(", "),
        }
      : {}),

    ...(product.colors.length > 0
      ? {
          color: product.colors.map((color) => color.name).join(", "),
        }
      : {}),

    ...(product.specifications.length > 0
      ? {
          additionalProperty: product.specifications.map((specification) => ({
            "@type": "PropertyValue",
            name: specification.label,
            value: specification.value,
          })),
        }
      : {}),
  };
}

/* =========================================
   NAVEGACIÓN JERÁRQUICA
========================================= */

export function buildBreadcrumbSchema(
  items: BreadcrumbItem[],
): SchemaEntity | null {
  if (!getSiteUrl() || items.length < 2) {
    return null;
  }

  const entries = items.map((item, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: item.name,
    item: buildCanonicalUrl(item.pathname),
  }));

  if (entries.some((entry) => !entry.item)) {
    return null;
  }

  return {
    "@type": "BreadcrumbList",
    itemListElement: entries,
  };
}

/* =========================================
   LISTADO DE ELEMENTOS
========================================= */

export function buildItemListSchema(
  name: string,
  items: SchemaListItem[],
): SchemaEntity | null {
  if (!getSiteUrl() || items.length === 0) {
    return null;
  }

  const validItems = items
    .map((item) => ({
      name: item.name,
      url: buildCanonicalUrl(item.pathname),
    }))
    .filter((item) => Boolean(item.url));

  if (validItems.length === 0) {
    return null;
  }

  return {
    "@type": "ItemList",

    name,
    numberOfItems: validItems.length,

    itemListElement: validItems.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      url: item.url,
    })),
  };
}

/* =========================================
   PÁGINAS INSTITUCIONALES
========================================= */

export function buildWebPageSchema(
  type: "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage",
  name: string,
  description: string,
  pathname: string,
): SchemaEntity | null {
  const url = buildCanonicalUrl(pathname);

  if (!url) {
    return null;
  }

  return {
    "@type": type,
    "@id": `${url}#webpage`,

    name,
    description,
    url,

    inLanguage: businessConfig.locale,

    isPartOf: {
      "@id": getSchemaId("website"),
    },
  };
}

/* =========================================
   JSON-LD DE LA PÁGINA PRINCIPAL
========================================= */

export function buildHomeJsonLd(): JsonLdDocument | null {
  return createJsonLd(buildOrganizationSchema(), buildWebsiteSchema());
}

/* =========================================
   JSON-LD DE PRODUCTO
========================================= */

export function buildProductJsonLd(product: Product): JsonLdDocument | null {
  return createJsonLd(
    buildProductSchema(product),

    buildBreadcrumbSchema([
      {
        name: "Inicio",
        pathname: ROUTES.HOME,
      },
      {
        name: "Catálogo",
        pathname: ROUTES.CATALOG,
      },
      {
        name: product.name,
        pathname: getProductRoute(product.slug),
      },
    ]),
  );
}
