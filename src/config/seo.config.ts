import { businessConfig } from "./business.config";

export const seoConfig = {
  siteName: businessConfig.name,

  siteUrl: businessConfig.siteUrl,

  defaultTitle: `${businessConfig.name} | Moda, cultura y estilo`,

  titleSeparator: " | ",

  defaultDescription:
    "Descubre moda contemporánea, prendas tradicionales, accesorios y colecciones inspiradas en nuestra identidad cultural.",

  defaultKeywords: [
    "moda",
    "ropa",
    "moda ecuatoriana",
    "vestimenta tradicional",
    "moda Puruhá",
    "ropa artesanal",
    "boutique",
    "accesorios",
  ],

  defaultImage: "/images/branding/og-image.jpg",

  defaultImageAlt: `${businessConfig.name} - Moda, cultura y estilo`,

  imageWidth: 1200,

  imageHeight: 630,

  locale: businessConfig.locale.replace(/-/g, "_"),

  language: businessConfig.locale,

  twitterCard: "summary_large_image",

  robots: {
    index: "index, follow",
    noIndex: "noindex, follow",
  },
} as const;
