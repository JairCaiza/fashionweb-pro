import type { Product } from "../../catalog/types/product.types";

import type { Collection } from "../../catalog/types/collection.types";

import type {
  CollectionSummary,
  CollectionFilters,
  CollectionProductFilters,
  CollectionSort,
  CollectionProductSort,
} from "../types/collections.types";

/* =========================================
   NORMALIZAR TEXTO PARA BÚSQUEDA
========================================= */

export function normalizeCollectionSearch(value: string): string {
  return value
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .trim()
    .replace(/\s+/g, " ");
}

/* =========================================
   VALIDAR DISPONIBILIDAD DE PRODUCTO
========================================= */

export function isCollectionProductAvailable(product: Product): boolean {
  if (!product.active) {
    return false;
  }

  return product.variants.some(
    (variant) =>
      variant.availability === "made_to_order" ||
      (variant.availability === "in_stock" && variant.stock > 0),
  );
}

/* =========================================
   OBTENER PRECIOS DISPONIBLES
========================================= */

function getAvailableVariantPrices(product: Product): number[] {
  if (!product.active) {
    return [];
  }

  return product.variants
    .filter(
      (variant) =>
        variant.availability === "made_to_order" ||
        (variant.availability === "in_stock" && variant.stock > 0),
    )
    .map((variant) => variant.price ?? product.price)
    .filter((price) => Number.isFinite(price) && price >= 0);
}

/* =========================================
   OBTENER PRECIO MÍNIMO DEL PRODUCTO
========================================= */

export function getCollectionProductPrice(product: Product): number {
  const prices = getAvailableVariantPrices(product);

  return prices.length > 0 ? Math.min(...prices) : product.price;
}

/* =========================================
   OBTENER RANGO DE PRECIOS
========================================= */

export function getCollectionPriceRange(products: Product[]): {
  minimumPrice: number | null;
  maximumPrice: number | null;
} {
  const prices = products.flatMap(getAvailableVariantPrices);

  if (prices.length === 0) {
    return {
      minimumPrice: null,
      maximumPrice: null,
    };
  }

  return {
    minimumPrice: Math.min(...prices),

    maximumPrice: Math.max(...prices),
  };
}

/* =========================================
   CONSTRUIR RESUMEN DE COLECCIÓN
========================================= */

export function buildCollectionSummary(
  collection: Collection,
  products: Product[],
): CollectionSummary {
  const activeProducts = products.filter((product) => product.active);

  const priceRange = getCollectionPriceRange(activeProducts);

  const categoryIds = [
    ...new Set(activeProducts.map((product) => product.categoryId)),
  ];

  return {
    ...collection,

    productCount: activeProducts.length,

    minimumPrice: priceRange.minimumPrice,

    maximumPrice: priceRange.maximumPrice,

    categoryIds,

    hasAvailableProducts: activeProducts.some(isCollectionProductAvailable),
  };
}

/* =========================================
   ORDENAR COLECCIONES
========================================= */

export function sortCollections(
  collections: CollectionSummary[],
  sort: CollectionSort,
): CollectionSummary[] {
  const result = [...collections];

  switch (sort) {
    case "name_asc":
      return result.sort((a, b) => a.name.localeCompare(b.name, "es"));

    case "name_desc":
      return result.sort((a, b) => b.name.localeCompare(a.name, "es"));

    case "products_desc":
      return result.sort(
        (a, b) =>
          b.productCount - a.productCount || a.displayOrder - b.displayOrder,
      );

    case "recommended":
    default:
      return result.sort(
        (a, b) =>
          Number(b.featured) - Number(a.featured) ||
          a.displayOrder - b.displayOrder,
      );
  }
}

/* =========================================
   FILTRAR COLECCIONES
========================================= */

export function filterCollections(
  collections: CollectionSummary[],
  filters: CollectionFilters,
): CollectionSummary[] {
  const search = normalizeCollectionSearch(filters.search);

  const filtered = collections.filter((collection) => {
    if (!collection.active) {
      return false;
    }

    if (filters.featuredOnly && !collection.featured) {
      return false;
    }

    if (!search) {
      return true;
    }

    const searchableText = normalizeCollectionSearch(
      [collection.name, collection.subtitle, collection.description].join(" "),
    );

    return searchableText.includes(search);
  });

  return sortCollections(filtered, filters.sort);
}

/* =========================================
   ORDENAR PRODUCTOS
========================================= */

export function sortCollectionProducts(
  products: Product[],
  sort: CollectionProductSort,
): Product[] {
  const result = [...products];

  switch (sort) {
    case "price_asc":
      return result.sort(
        (a, b) => getCollectionProductPrice(a) - getCollectionProductPrice(b),
      );

    case "price_desc":
      return result.sort(
        (a, b) => getCollectionProductPrice(b) - getCollectionProductPrice(a),
      );

    case "name_asc":
      return result.sort((a, b) => a.name.localeCompare(b.name, "es"));

    case "newest":
      return result.sort(
        (a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt),
      );

    case "recommended":
    default:
      return result.sort(
        (a, b) =>
          Number(isCollectionProductAvailable(b)) -
            Number(isCollectionProductAvailable(a)) ||
          Number(b.featured) - Number(a.featured),
      );
  }
}

/* =========================================
   FILTRAR PRODUCTOS DE UNA COLECCIÓN
========================================= */

export function filterCollectionProducts(
  products: Product[],
  filters: CollectionProductFilters,
): Product[] {
  const search = normalizeCollectionSearch(filters.search);

  const filtered = products.filter((product) => {
    if (!product.active) {
      return false;
    }

    if (filters.categoryId && product.categoryId !== filters.categoryId) {
      return false;
    }

    if (filters.availableOnly && !isCollectionProductAvailable(product)) {
      return false;
    }

    if (!search) {
      return true;
    }

    const searchableText = normalizeCollectionSearch(
      [
        product.name,
        product.brand,
        product.sku,
        product.shortDescription,
        product.description,
        ...product.tags,
        ...product.materials,
        ...product.colors.map((color) => color.name),
        ...product.variants.map((variant) => variant.sku),
      ].join(" "),
    );

    return searchableText.includes(search);
  });

  return sortCollectionProducts(filtered, filters.sort);
}
