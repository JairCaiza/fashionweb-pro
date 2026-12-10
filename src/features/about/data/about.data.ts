import type { AboutContent } from "../types/about.types";

/* =========================================
   CONTENIDO INSTITUCIONAL
========================================= */

export const aboutContent: AboutContent = {
  /* =====================================
     HERO
  ===================================== */

  hero: {
    eyebrow: "Nuestra esencia",

    title: "Moda que conecta con",

    highlightedText: "tus raíces",

    description:
      "Descubre una propuesta de moda que combina identidad cultural, expresión personal y diseño contemporáneo para acompañarte en cada momento.",

    image: {
      src: "/images/about/about-hero.webp",

      alt: "Moda contemporánea inspirada en la identidad cultural andina",
    },
  },

  /* =====================================
     NUESTRA HISTORIA
  ===================================== */

  story: {
    eyebrow: "Conoce nuestra historia",

    title: "Más que moda, identidad",

    paragraphs: [
      "Nuestra propuesta parte de una idea: la moda es una forma de expresar quiénes somos, de dónde venimos y cómo queremos presentarnos ante el mundo.",

      "Buscamos conectar la riqueza de las expresiones culturales andinas con las tendencias contemporáneas, ofreciendo una selección de prendas y accesorios para diferentes estilos y ocasiones.",

      "Creemos que cada persona merece encontrar productos que reflejen su personalidad, respetando la diversidad cultural y valorando la creatividad presente en cada diseño.",
    ],

    image: {
      src: "/images/about/about-story.webp",

      alt: "Prendas, accesorios y textiles inspirados en la moda andina",
    },

    quote: "Tu estilo. Tu cultura. Tu esencia.",
  },

  /* =====================================
     MISIÓN Y VISIÓN
  ===================================== */

  missionVision: {
    mission: {
      title: "Nuestra misión",

      description:
        "Ofrecer una experiencia de moda accesible y personalizada, promoviendo la expresión individual, la identidad cultural y la conexión entre tradición y diseño contemporáneo.",
    },

    vision: {
      title: "Nuestra visión",

      description:
        "Consolidarnos como una propuesta de moda que valore la diversidad cultural y contribuya a conectar las expresiones tradicionales con nuevas generaciones y mercados.",
    },
  },

  /* =====================================
     VALORES
  ===================================== */

  values: [
    {
      id: "identity",

      icon: "heart",

      title: "Identidad",

      description:
        "Valoramos las raíces culturales y la libertad de expresar nuestra personalidad.",
    },

    {
      id: "quality",

      icon: "gem",

      title: "Calidad",

      description:
        "Buscamos ofrecer productos que respondan a las expectativas de nuestros clientes.",
    },

    {
      id: "respect",

      icon: "handshake",

      title: "Respeto",

      description:
        "Reconocemos la diversidad cultural y promovemos relaciones transparentes.",
    },

    {
      id: "innovation",

      icon: "lightbulb",

      title: "Innovación",

      description:
        "Exploramos nuevas formas de conectar la tradición, el diseño y la tecnología.",
    },
  ],

  /* =====================================
     IDENTIDAD CULTURAL
  ===================================== */

  culturalIdentity: {
    eyebrow: "Raíces que inspiran",

    title: "Nuestras raíces, nuestra inspiración",

    description:
      "La riqueza de los textiles, colores y expresiones culturales de la región andina inspira nuestra propuesta. Buscamos acercar estas referencias a diferentes estilos de vida, desde el respeto por su diversidad y significado.",

    image: {
      src: "/images/about/cultural-identity.webp",

      alt: "Textiles y bordados tradicionales de inspiración andina",
    },

    highlights: [
      "Inspiración en la identidad cultural Puruhá.",
      "Moda tradicional y contemporánea.",
      "Valoración de las expresiones artesanales.",
      "Respeto por la diversidad cultural.",
    ],
  },

  /* =====================================
     BENEFICIOS COMERCIALES
  ===================================== */

  benefits: [
    {
      id: "catalog",

      icon: "shopping-bag",

      title: "Catálogo digital",

      description:
        "Explora nuestras prendas, accesorios y colecciones desde cualquier dispositivo.",
    },

    {
      id: "support",

      icon: "message-circle",

      title: "Atención personalizada",

      description:
        "Consulta características, disponibilidad y opciones de compra mediante nuestros canales de contacto.",
    },

    {
      id: "delivery",

      icon: "truck",

      title: "Entrega coordinada",

      description:
        "Consulta las modalidades, condiciones y costos de entrega disponibles para tu pedido.",
    },

    {
      id: "style",

      icon: "sparkles",

      title: "Estilo e identidad",

      description:
        "Descubre propuestas de moda tradicional y contemporánea para diferentes ocasiones.",
    },
  ],

  /* =====================================
     LLAMADA A LA ACCIÓN
  ===================================== */

  cta: {
    title: "Encuentra tu propio estilo",

    description:
      "Explora nuestras colecciones y descubre prendas y accesorios que conecten con tu personalidad.",

    primaryLabel: "Explorar catálogo",

    secondaryLabel: "Contáctanos",
  },
};
