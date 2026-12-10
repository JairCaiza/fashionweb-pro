import { businessConfig } from "./business.config";

export const seoConfig = {
  siteName: businessConfig.name,

  defaultTitle: `${businessConfig.name} | Moda, cultura y estilo`,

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

  locale: "es_EC",

  siteUrl: businessConfig.siteUrl,
};
