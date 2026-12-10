import type { Collection } from "../types/collection.types";

export const collections: Collection[] = [
  {
    id: "identidad-cultural",
    name: "Identidad cultural",
    slug: "identidad-cultural",

    subtitle: "Viste tu historia",

    description:
      "Una colección inspirada en la identidad cultural Puruhá, que combina tradición, expresión personal y diseño contemporáneo.",

    image: "/images/collections/identidad-cultural.webp",

    imageAlt: "Colección de moda inspirada en la identidad cultural Puruhá",

    featured: true,
    active: true,

    displayOrder: 1,
  },

  {
    id: "esencia-contemporanea",
    name: "Esencia contemporánea",
    slug: "esencia-contemporanea",

    subtitle: "Estilo para cada momento",

    description:
      "Prendas versátiles y contemporáneas diseñadas para combinar comodidad, elegancia y personalidad en cada ocasión.",

    image: "/images/collections/esencia-contemporanea.webp",

    imageAlt: "Colección de prendas de moda contemporánea",

    featured: true,
    active: true,

    displayOrder: 2,
  },

  {
    id: "raices-andinas",
    name: "Raíces andinas",
    slug: "raices-andinas",

    subtitle: "Tradición que inspira",

    description:
      "Una propuesta de moda inspirada en los textiles, colores y expresiones culturales de la región andina.",

    image: "/images/collections/raices-andinas.webp",

    imageAlt: "Colección de moda inspirada en la cultura andina",

    featured: true,
    active: true,

    displayOrder: 3,
  },

  {
    id: "detalles-artesanales",
    name: "Detalles artesanales",
    slug: "detalles-artesanales",

    subtitle: "Cada detalle cuenta una historia",

    description:
      "Accesorios y piezas inspiradas en el trabajo artesanal, pensadas para complementar tu estilo y expresar tu identidad.",

    image: "/images/collections/detalles-artesanales.webp",

    imageAlt: "Colección de accesorios y detalles artesanales",

    featured: true,
    active: true,

    displayOrder: 4,
  },
];
