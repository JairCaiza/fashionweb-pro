import type { HeroSlide } from "../types/hero.types";

import { ROUTES, getCategoryRoute } from "../../../config/routes.config";

export const heroSlides: HeroSlide[] = [
  {
    id: "identity",

    eyebrow: "MODA SIN FRONTERAS",

    title: "Viste tu historia.",

    highlightedTitle: "Expresa tu identidad.",

    description:
      "Descubre una nueva forma de vestir, donde la tradición, la creatividad y la moda contemporánea se encuentran.",

    image: "/images/banners/hero-identidad.webp",

    imageAlt: "Colección de moda inspirada en la identidad cultural andina",

    primaryAction: {
      label: "Explorar colección",
      path: ROUTES.COLLECTIONS,
    },

    secondaryAction: {
      label: "Ver catálogo",
      path: ROUTES.CATALOG,
    },
  },

  {
    id: "modern-fashion",

    eyebrow: "ESTILO CONTEMPORÁNEO",

    title: "Tu personalidad.",

    highlightedTitle: "Tu propio estilo.",

    description:
      "Encuentra prendas versátiles y contemporáneas que te acompañen en cada momento de tu vida.",

    image: "/images/banners/hero-moda.webp",

    imageAlt: "Colección de moda contemporánea para mujer y hombre",

    primaryAction: {
      label: "Moda femenina",
      path: getCategoryRoute("mujer"),
    },

    secondaryAction: {
      label: "Moda masculina",
      path: getCategoryRoute("hombre"),
    },
  },

  {
    id: "puruha-fashion",

    eyebrow: "RAÍCES QUE INSPIRAN",

    title: "Nuestra tradición.",

    highlightedTitle: "Nuestra esencia.",

    description:
      "Celebra la riqueza cultural a través de prendas, bordados, textiles y creaciones inspiradas en nuestras raíces.",

    image: "/images/banners/hero-puruha.webp",

    imageAlt: "Vestimenta y textiles inspirados en la tradición Puruhá",

    primaryAction: {
      label: "Descubrir moda Puruhá",
      path: getCategoryRoute("moda-puruha"),
    },

    secondaryAction: {
      label: "Ver artesanías",
      path: getCategoryRoute("artesanias"),
    },
  },
];
