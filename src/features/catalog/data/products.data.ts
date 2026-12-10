import type {
  Product,
  ProductImage,
  ProductSize,
  ProductVariant,
  ProductAvailability,
} from "../types/product.types";

import { PRODUCT_COLORS, getProductColors } from "./colors.data";

import type { ProductColorKey } from "./colors.data";

/* =========================================
   CONFIGURACIÓN GENERAL
========================================= */

const IMAGE_BASE_PATH = "/images/products";

const DEFAULT_BRAND = "Fashion";

const STANDARD_SIZES: ProductSize[] = ["S", "M", "L", "XL"];

/* =========================================
   TIPOS AUXILIARES
========================================= */

interface VariantInput {
  size: ProductSize;
  color: ProductColorKey;
  stock: number;
  availability?: ProductAvailability;
  price?: number;
  leadTimeDays?: number;
}

/* =========================================
   GENERADOR DE IMÁGENES
========================================= */

function createImages(slug: string, name: string): ProductImage[] {
  return [
    {
      id: `${slug}-image-01`,
      url: `${IMAGE_BASE_PATH}/${slug}-01.webp`,
      alt: name,
    },
  ];
}

/* =========================================
   GENERADOR DE VARIANTES
========================================= */

function createVariants(
  sku: string,
  variants: VariantInput[],
): ProductVariant[] {
  return variants.map((variant) => {
    const color = PRODUCT_COLORS[variant.color];

    const sizeCode = variant.size
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toUpperCase();

    return {
      id: `${sku}-${color.id}-${sizeCode}`.toLowerCase(),

      sku: `${sku}-${color.id.toUpperCase()}-${sizeCode}`,

      size: variant.size,

      colorId: color.id,

      stock: variant.stock,

      availability:
        variant.availability ??
        (variant.stock > 0 ? "in_stock" : "out_of_stock"),

      ...(variant.price !== undefined ? { price: variant.price } : {}),

      ...(variant.leadTimeDays !== undefined
        ? { leadTimeDays: variant.leadTimeDays }
        : {}),
    };
  });
}

/* =========================================
   GENERADOR DE TALLAS ESTÁNDAR
========================================= */

function createStandardVariants(
  sku: string,
  color: ProductColorKey,
  stocks: number[],
): ProductVariant[] {
  return createVariants(
    sku,
    STANDARD_SIZES.map((size, index) => ({
      size,
      color,
      stock: stocks[index] ?? 0,
    })),
  );
}

/* =========================================
   CATÁLOGO DE PRODUCTOS
========================================= */

export const products: Product[] = [
  /* =====================================
     01. BLUSA ELEGANTE
  ===================================== */

  {
    id: "prod-001",
    sku: "FW-MUJ-001",

    name: "Blusa elegante",
    slug: "blusa-elegante",

    categoryId: "women",

    collectionIds: ["esencia-contemporanea"],

    brand: DEFAULT_BRAND,

    price: 29.99,
    oldPrice: 35.99,

    currency: "USD",

    shortDescription: "Blusa femenina de estilo elegante y contemporáneo.",

    description:
      "Una blusa versátil con un diseño delicado, ideal para combinar con pantalones, faldas y accesorios. Una propuesta pensada para ocasiones especiales y actividades cotidianas.",

    images: createImages("blusa-elegante", "Blusa elegante femenina"),

    colors: getProductColors(["ivory", "white", "pink"]),

    variants: [
      ...createStandardVariants("FW-MUJ-001", "ivory", [5, 8, 6, 3]),

      ...createStandardVariants("FW-MUJ-001", "white", [4, 6, 3, 0]),

      ...createStandardVariants("FW-MUJ-001", "pink", [2, 5, 4, 2]),
    ],

    materials: ["Algodón", "Poliéster"],

    careInstructions: [
      "Lavar con agua fría.",
      "No utilizar blanqueador.",
      "Planchar a temperatura baja.",
    ],

    specifications: [
      {
        label: "Estilo",
        value: "Elegante casual",
      },
      {
        label: "Corte",
        value: "Regular",
      },
      {
        label: "Temporada",
        value: "Todo el año",
      },
    ],

    customizable: false,

    featured: true,
    isNew: true,
    active: true,

    tags: ["blusa", "mujer", "elegante", "moda femenina", "casual"],

    createdAt: "2026-12-01",
  },

  /* =====================================
     02. VESTIDO CASUAL
  ===================================== */

  {
    id: "prod-002",
    sku: "FW-MUJ-002",

    name: "Vestido casual",
    slug: "vestido-casual",

    categoryId: "women",

    collectionIds: ["esencia-contemporanea"],

    brand: DEFAULT_BRAND,

    price: 39.99,
    oldPrice: 49.99,

    currency: "USD",

    shortDescription: "Vestido cómodo y femenino para diferentes ocasiones.",

    description:
      "Vestido de estilo contemporáneo con una silueta cómoda y favorecedora. Ideal para reuniones, paseos y ocasiones informales.",

    images: createImages("vestido-casual", "Vestido casual femenino"),

    colors: getProductColors(["terracotta", "beige", "black"]),

    variants: [
      ...createStandardVariants("FW-MUJ-002", "terracotta", [4, 7, 5, 3]),

      ...createStandardVariants("FW-MUJ-002", "beige", [3, 5, 4, 2]),

      ...createStandardVariants("FW-MUJ-002", "black", [5, 8, 5, 4]),
    ],

    materials: ["Viscosa", "Algodón"],

    careInstructions: [
      "Lavar en ciclo delicado.",
      "Secar a la sombra.",
      "No utilizar secadora.",
    ],

    specifications: [
      {
        label: "Estilo",
        value: "Casual",
      },
      {
        label: "Longitud",
        value: "Midi",
      },
      {
        label: "Corte",
        value: "Holgado",
      },
    ],

    customizable: false,

    featured: true,
    isNew: false,
    active: true,

    tags: ["vestido", "mujer", "casual", "moda"],

    createdAt: "2026-11-25",
  },

  /* =====================================
     03. PANTALÓN DE LINO
  ===================================== */

  {
    id: "prod-003",
    sku: "FW-MUJ-003",

    name: "Pantalón de lino",
    slug: "pantalon-lino",

    categoryId: "women",

    collectionIds: ["esencia-contemporanea"],

    brand: DEFAULT_BRAND,

    price: 34.99,

    currency: "USD",

    shortDescription: "Pantalón ligero de estilo natural y elegante.",

    description:
      "Pantalón de lino diseñado para ofrecer comodidad y libertad de movimiento. Su estilo versátil permite crear combinaciones casuales y elegantes.",

    images: createImages("pantalon-lino", "Pantalón de lino femenino"),

    colors: getProductColors(["beige", "ivory", "black"]),

    variants: [
      ...createStandardVariants("FW-MUJ-003", "beige", [5, 7, 5, 3]),

      ...createStandardVariants("FW-MUJ-003", "ivory", [3, 5, 4, 2]),

      ...createStandardVariants("FW-MUJ-003", "black", [4, 6, 5, 3]),
    ],

    materials: ["Lino", "Algodón"],

    careInstructions: [
      "Lavar con agua fría.",
      "Secar al aire libre.",
      "Planchar a temperatura media.",
    ],

    specifications: [
      {
        label: "Corte",
        value: "Recto",
      },
      {
        label: "Estilo",
        value: "Casual elegante",
      },
      {
        label: "Ajuste",
        value: "Cómodo",
      },
    ],

    customizable: false,

    featured: false,
    isNew: true,
    active: true,

    tags: ["pantalón", "lino", "mujer", "ropa casual"],

    createdAt: "2026-12-01",
  },

  /* =====================================
     04. CAMISA DE LINO
  ===================================== */

  {
    id: "prod-004",
    sku: "FW-HOM-001",

    name: "Camisa de lino",
    slug: "camisa-lino",

    categoryId: "men",

    collectionIds: ["esencia-contemporanea"],

    brand: DEFAULT_BRAND,

    price: 32.99,

    currency: "USD",

    shortDescription: "Camisa masculina de estilo fresco y contemporáneo.",

    description:
      "Camisa de lino con un diseño clásico y versátil. Ideal para combinar con pantalones casuales o prendas de vestir.",

    images: createImages("camisa-lino", "Camisa de lino masculina"),

    colors: getProductColors(["ivory", "white", "sky"]),

    variants: [
      ...createStandardVariants("FW-HOM-001", "ivory", [5, 8, 7, 4]),

      ...createStandardVariants("FW-HOM-001", "white", [4, 6, 5, 3]),

      ...createStandardVariants("FW-HOM-001", "sky", [3, 5, 4, 2]),
    ],

    materials: ["Lino", "Algodón"],

    careInstructions: [
      "Lavar con colores similares.",
      "No utilizar blanqueador.",
      "Planchar a temperatura media.",
    ],

    specifications: [
      {
        label: "Cuello",
        value: "Clásico",
      },
      {
        label: "Corte",
        value: "Regular fit",
      },
      {
        label: "Estilo",
        value: "Casual",
      },
    ],

    customizable: false,

    featured: true,
    isNew: false,
    active: true,

    tags: ["camisa", "hombre", "lino", "casual"],

    createdAt: "2026-11-24",
  },

  /* =====================================
     05. CAMISETA PREMIUM
  ===================================== */

  {
    id: "prod-005",
    sku: "FW-HOM-002",

    name: "Camiseta premium",
    slug: "camiseta-premium",

    categoryId: "men",

    collectionIds: ["esencia-contemporanea"],

    brand: DEFAULT_BRAND,

    price: 19.99,
    oldPrice: 24.99,

    currency: "USD",

    shortDescription: "Camiseta de estilo moderno para uso diario.",

    description:
      "Camiseta de diseño contemporáneo, confeccionada para brindar comodidad y versatilidad. Una prenda esencial para diferentes combinaciones.",

    images: createImages("camiseta-premium", "Camiseta premium masculina"),

    colors: getProductColors(["navy", "black", "white", "gray"]),

    variants: [
      ...createStandardVariants("FW-HOM-002", "navy", [8, 12, 10, 6]),

      ...createStandardVariants("FW-HOM-002", "black", [6, 10, 8, 5]),

      ...createStandardVariants("FW-HOM-002", "white", [5, 8, 7, 4]),

      ...createStandardVariants("FW-HOM-002", "gray", [4, 6, 5, 3]),
    ],

    materials: ["Algodón"],

    careInstructions: [
      "Lavar con agua fría.",
      "Lavar del revés.",
      "No planchar directamente sobre estampados.",
    ],

    specifications: [
      {
        label: "Cuello",
        value: "Redondo",
      },
      {
        label: "Manga",
        value: "Corta",
      },
      {
        label: "Corte",
        value: "Regular fit",
      },
    ],

    customizable: false,

    featured: false,
    isNew: true,
    active: true,

    tags: ["camiseta", "hombre", "algodón", "premium", "casual"],

    createdAt: "2026-12-01",
  },

  /* =====================================
     06. BLUSA BORDADA PURUHÁ
  ===================================== */

  {
    id: "prod-006",
    sku: "FW-PUR-001",

    name: "Blusa bordada Puruhá",
    slug: "blusa-bordada-puruha",

    categoryId: "puruha",

    collectionIds: ["identidad-cultural", "raices-andinas"],

    brand: DEFAULT_BRAND,

    price: 45.0,

    currency: "USD",

    shortDescription:
      "Blusa con bordados inspirados en la identidad cultural Puruhá.",

    description:
      "Prenda inspirada en las expresiones textiles de la cultura Puruhá. Combina detalles florales, colores y elementos decorativos con una propuesta de moda contemporánea.",

    images: createImages(
      "blusa-bordada-puruha",
      "Blusa con bordados inspirados en la cultura Puruhá",
    ),

    colors: getProductColors(["white", "ivory", "black"]),

    variants: [
      ...createStandardVariants("FW-PUR-001", "white", [3, 5, 4, 2]),

      ...createStandardVariants("FW-PUR-001", "ivory", [2, 3, 2, 1]),

      ...createStandardVariants("FW-PUR-001", "black", [2, 3, 2, 0]),

      ...createVariants("FW-PUR-001", [
        {
          size: "Personalizada",
          color: "white",
          stock: 0,
          availability: "made_to_order",
          price: 55,
          leadTimeDays: 7,
        },
      ]),
    ],

    materials: ["Algodón", "Hilos de bordado"],

    careInstructions: [
      "Lavar a mano.",
      "No retorcer la prenda.",
      "Secar a la sombra.",
      "Planchar del revés.",
    ],

    specifications: [
      {
        label: "Diseño",
        value: "Inspiración cultural Puruhá",
      },
      {
        label: "Acabado",
        value: "Bordado decorativo",
      },
      {
        label: "Personalización",
        value: "Disponible bajo pedido",
      },
    ],

    origin: "Inspiración: Chimborazo, Ecuador",

    technique: "Bordado decorativo",

    culturalStory:
      "Una propuesta de diseño inspirada en la identidad Puruhá y en la riqueza de las expresiones textiles andinas.",

    customizable: true,

    featured: true,
    isNew: true,
    active: true,

    tags: [
      "puruha",
      "puruhá",
      "blusa",
      "bordado",
      "cultura",
      "indígena",
      "tradicional",
    ],

    createdAt: "2026-12-01",
  },

  /* =====================================
     07. ANACO TRADICIONAL
  ===================================== */

  {
    id: "prod-007",
    sku: "FW-PUR-002",

    name: "Anaco tradicional",
    slug: "anaco-tradicional",

    categoryId: "puruha",

    collectionIds: ["identidad-cultural", "raices-andinas"],

    brand: DEFAULT_BRAND,

    price: 65.0,

    currency: "USD",

    shortDescription: "Prenda inspirada en la vestimenta tradicional andina.",

    description:
      "Anaco inspirado en la vestimenta tradicional andina, pensado para complementar conjuntos de identidad cultural y propuestas de moda contemporánea.",

    images: createImages(
      "anaco-tradicional",
      "Anaco de inspiración tradicional andina",
    ),

    colors: getProductColors(["black", "navy"]),

    variants: createVariants("FW-PUR-002", [
      {
        size: "Única",
        color: "black",
        stock: 5,
      },
      {
        size: "Única",
        color: "navy",
        stock: 3,
      },
      {
        size: "Personalizada",
        color: "black",
        stock: 0,
        availability: "made_to_order",
        price: 75,
        leadTimeDays: 10,
      },
    ]),

    materials: ["Textil de lana", "Fibras textiles"],

    careInstructions: [
      "Lavar a mano con cuidado.",
      "No utilizar blanqueador.",
      "Secar a la sombra.",
    ],

    specifications: [
      {
        label: "Estilo",
        value: "Tradicional andino",
      },
      {
        label: "Ajuste",
        value: "Adaptable",
      },
      {
        label: "Personalización",
        value: "Disponible",
      },
    ],

    origin: "Inspiración: región andina del Ecuador",

    culturalStory:
      "El anaco forma parte de distintas expresiones de la vestimenta tradicional de comunidades indígenas andinas.",

    customizable: true,

    featured: true,
    isNew: false,
    active: true,

    tags: ["anaco", "puruha", "tradicional", "andino", "vestimenta indígena"],

    createdAt: "2026-11-25",
  },

  /* =====================================
     08. FAJA ARTESANAL
  ===================================== */

  {
    id: "prod-008",
    sku: "FW-PUR-003",

    name: "Faja artesanal",
    slug: "faja-artesanal",

    categoryId: "puruha",

    collectionIds: ["raices-andinas", "detalles-artesanales"],

    brand: DEFAULT_BRAND,

    price: 18.0,

    currency: "USD",

    shortDescription: "Faja de diseño textil con detalles multicolores.",

    description:
      "Accesorio textil inspirado en los tejidos andinos. Sus combinaciones de colores permiten complementar prendas tradicionales y contemporáneas.",

    images: createImages(
      "faja-artesanal",
      "Faja textil multicolor de inspiración andina",
    ),

    colors: getProductColors(["multicolor", "red", "magenta"]),

    variants: createVariants("FW-PUR-003", [
      {
        size: "Única",
        color: "multicolor",
        stock: 12,
      },
      {
        size: "Única",
        color: "red",
        stock: 6,
      },
      {
        size: "Única",
        color: "magenta",
        stock: 5,
      },
      {
        size: "Personalizada",
        color: "multicolor",
        stock: 0,
        availability: "made_to_order",
        price: 24,
        leadTimeDays: 5,
      },
    ]),

    materials: ["Hilos textiles", "Algodón"],

    careInstructions: [
      "Lavar a mano.",
      "No utilizar secadora.",
      "Guardar en un lugar seco.",
    ],

    specifications: [
      {
        label: "Diseño",
        value: "Multicolor",
      },
      {
        label: "Tipo",
        value: "Accesorio textil",
      },
      {
        label: "Personalización",
        value: "Disponible",
      },
    ],

    technique: "Tejido decorativo",

    customizable: true,

    featured: true,
    isNew: false,
    active: true,

    tags: ["faja", "tejido", "artesanía", "puruha", "andino"],

    createdAt: "2026-11-23",
  },

  /* =====================================
     09. BOLSO TEJIDO
  ===================================== */

  {
    id: "prod-009",
    sku: "FW-ACC-001",

    name: "Bolso tejido",
    slug: "bolso-tejido",

    categoryId: "accessories",

    collectionIds: ["detalles-artesanales", "raices-andinas"],

    brand: DEFAULT_BRAND,

    price: 28.0,
    oldPrice: 35.0,

    currency: "USD",

    shortDescription: "Bolso de diseño textil inspirado en motivos andinos.",

    description:
      "Bolso versátil con detalles tejidos y una combinación de colores inspirada en expresiones textiles andinas. Ideal para complementar diferentes estilos.",

    images: createImages(
      "bolso-tejido",
      "Bolso tejido con detalles decorativos",
    ),

    colors: getProductColors(["beige", "multicolor", "brown"]),

    variants: createVariants("FW-ACC-001", [
      {
        size: "Única",
        color: "beige",
        stock: 8,
      },
      {
        size: "Única",
        color: "multicolor",
        stock: 6,
      },
      {
        size: "Única",
        color: "brown",
        stock: 4,
      },
    ]),

    materials: ["Fibras textiles", "Algodón"],

    careInstructions: [
      "Limpiar con un paño suave.",
      "Evitar humedad excesiva.",
      "No utilizar lavadora.",
    ],

    specifications: [
      {
        label: "Tipo",
        value: "Bolso de mano",
      },
      {
        label: "Diseño",
        value: "Textil decorativo",
      },
      {
        label: "Uso",
        value: "Casual",
      },
    ],

    customizable: false,

    featured: true,
    isNew: true,
    active: true,

    tags: ["bolso", "cartera", "tejido", "accesorios", "artesanía"],

    createdAt: "2026-12-01",
  },

  /* =====================================
     10. COLLAR ARTESANAL
  ===================================== */

  {
    id: "prod-010",
    sku: "FW-ART-001",

    name: "Collar artesanal",
    slug: "collar-artesanal",

    categoryId: "crafts",

    collectionIds: ["detalles-artesanales", "identidad-cultural"],

    brand: DEFAULT_BRAND,

    price: 22.0,

    currency: "USD",

    shortDescription:
      "Collar decorativo inspirado en la creatividad artesanal.",

    description:
      "Accesorio de diseño decorativo con detalles de colores y texturas. Pensado para complementar prendas tradicionales, elegantes y contemporáneas.",

    images: createImages(
      "collar-artesanal",
      "Collar decorativo de inspiración artesanal",
    ),

    colors: getProductColors(["gold", "multicolor", "red"]),

    variants: createVariants("FW-ART-001", [
      {
        size: "Única",
        color: "gold",
        stock: 10,
      },
      {
        size: "Única",
        color: "multicolor",
        stock: 8,
      },
      {
        size: "Única",
        color: "red",
        stock: 4,
      },
    ]),

    materials: [
      "Cuentas decorativas",
      "Hilo resistente",
      "Componentes metálicos",
    ],

    careInstructions: [
      "Evitar contacto directo con agua.",
      "Evitar perfumes y productos químicos.",
      "Guardar en un lugar seco.",
    ],

    specifications: [
      {
        label: "Tipo",
        value: "Collar decorativo",
      },
      {
        label: "Estilo",
        value: "Inspiración artesanal",
      },
      {
        label: "Talla",
        value: "Única",
      },
    ],

    customizable: false,

    featured: false,
    isNew: true,
    active: true,

    tags: ["collar", "joyería", "artesanía", "accesorios", "bisutería"],

    createdAt: "2026-12-01",
  },

  /* =====================================
     11. CONJUNTO INFANTIL
  ===================================== */

  {
    id: "prod-011",
    sku: "FW-INF-001",

    name: "Conjunto infantil",
    slug: "conjunto-infantil",

    categoryId: "children",

    collectionIds: ["esencia-contemporanea"],

    brand: DEFAULT_BRAND,

    price: 29.0,

    currency: "USD",

    shortDescription: "Conjunto infantil cómodo y versátil para el día a día.",

    description:
      "Conjunto de prendas infantiles diseñado para brindar comodidad y libertad de movimiento durante las actividades cotidianas.",

    images: createImages("conjunto-infantil", "Conjunto de ropa infantil"),

    colors: getProductColors(["beige", "pink", "sky"]),

    variants: createVariants("FW-INF-001", [
      {
        size: "2",
        color: "beige",
        stock: 4,
      },
      {
        size: "4",
        color: "beige",
        stock: 6,
      },
      {
        size: "6",
        color: "beige",
        stock: 5,
      },
      {
        size: "8",
        color: "beige",
        stock: 3,
      },
      {
        size: "4",
        color: "pink",
        stock: 4,
      },
      {
        size: "6",
        color: "pink",
        stock: 3,
      },
      {
        size: "4",
        color: "sky",
        stock: 5,
      },
      {
        size: "6",
        color: "sky",
        stock: 4,
      },
    ]),

    materials: ["Algodón", "Fibras textiles"],

    careInstructions: [
      "Lavar con detergente suave.",
      "No utilizar blanqueador.",
      "Secar a temperatura moderada.",
    ],

    specifications: [
      {
        label: "Categoría",
        value: "Moda infantil",
      },
      {
        label: "Presentación",
        value: "Conjunto de dos piezas",
      },
      {
        label: "Estilo",
        value: "Casual",
      },
    ],

    customizable: false,

    featured: false,
    isNew: true,
    active: true,

    tags: ["infantil", "niños", "niñas", "conjunto", "ropa infantil"],

    createdAt: "2026-12-01",
  },

  /* =====================================
     12. SANDALIAS CASUALES
  ===================================== */

  {
    id: "prod-012",
    sku: "FW-CAL-001",

    name: "Sandalias casuales",
    slug: "sandalias-casuales",

    categoryId: "footwear",

    collectionIds: ["esencia-contemporanea", "detalles-artesanales"],

    brand: DEFAULT_BRAND,

    price: 35.0,
    oldPrice: 42.0,

    currency: "USD",

    shortDescription: "Sandalias cómodas con un diseño casual y decorativo.",

    description:
      "Calzado de estilo casual con detalles decorativos, pensado para complementar diferentes prendas y conjuntos de uso cotidiano.",

    images: createImages(
      "sandalias-casuales",
      "Sandalias casuales con detalles decorativos",
    ),

    colors: getProductColors(["brown", "beige", "black"]),

    variants: createVariants("FW-CAL-001", [
      {
        size: "35",
        color: "brown",
        stock: 3,
      },
      {
        size: "36",
        color: "brown",
        stock: 5,
      },
      {
        size: "37",
        color: "brown",
        stock: 6,
      },
      {
        size: "38",
        color: "brown",
        stock: 5,
      },
      {
        size: "39",
        color: "brown",
        stock: 3,
      },
      {
        size: "40",
        color: "brown",
        stock: 2,
      },
      {
        size: "36",
        color: "beige",
        stock: 3,
      },
      {
        size: "37",
        color: "beige",
        stock: 4,
      },
      {
        size: "38",
        color: "beige",
        stock: 3,
      },
      {
        size: "37",
        color: "black",
        stock: 4,
      },
      {
        size: "38",
        color: "black",
        stock: 3,
      },
      {
        size: "39",
        color: "black",
        stock: 0,
      },
    ]),

    materials: ["Material sintético", "Textil decorativo", "Suela de caucho"],

    careInstructions: [
      "Limpiar con un paño húmedo.",
      "No sumergir en agua.",
      "Secar a temperatura ambiente.",
    ],

    specifications: [
      {
        label: "Tipo",
        value: "Sandalia",
      },
      {
        label: "Estilo",
        value: "Casual",
      },
      {
        label: "Suela",
        value: "Caucho",
      },
    ],

    customizable: false,

    featured: false,
    isNew: false,
    active: true,

    tags: ["sandalias", "calzado", "mujer", "casual", "zapatos"],

    createdAt: "2026-11-22",
  },
];
