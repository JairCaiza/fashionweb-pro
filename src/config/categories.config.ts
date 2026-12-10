export interface CategoryConfig {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
  featured: boolean;
}

export const categories: CategoryConfig[] = [
  {
    id: "women",
    name: "Mujer",
    slug: "mujer",
    description: "Moda femenina para cada ocasión.",
    image: "/images/categories/mujer.webp",
    featured: true,
  },
  {
    id: "men",
    name: "Hombre",
    slug: "hombre",
    description: "Estilo contemporáneo y comodidad.",
    image: "/images/categories/hombre.webp",
    featured: true,
  },
  {
    id: "children",
    name: "Infantil",
    slug: "infantil",
    description: "Moda y comodidad para los más pequeños.",
    image: "/images/categories/infantil.webp",
    featured: false,
  },
  {
    id: "puruha",
    name: "Moda Puruhá",
    slug: "moda-puruha",
    description: "Prendas inspiradas en la identidad y tradición Puruhá.",
    image: "/images/categories/moda-puruha.webp",
    featured: true,
  },
  {
    id: "accessories",
    name: "Accesorios",
    slug: "accesorios",
    description: "Detalles que complementan tu identidad.",
    image: "/images/categories/accesorios.webp",
    featured: true,
  },
  {
    id: "footwear",
    name: "Calzado",
    slug: "calzado",
    description: "Comodidad y estilo en cada paso.",
    image: "/images/categories/calzado.webp",
    featured: false,
  },
  {
    id: "crafts",
    name: "Artesanías",
    slug: "artesanias",
    description: "Creatividad, tradición y trabajo artesanal.",
    image: "/images/categories/artesanias.webp",
    featured: true,
  },
];

export function getCategoryBySlug(slug: string) {
  return categories.find((category) => category.slug === slug);
}

export function getFeaturedCategories() {
  return categories.filter((category) => category.featured);
}
