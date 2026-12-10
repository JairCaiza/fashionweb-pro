import type { Product, ProductVariant } from "../types/product.types";

import type {
  CatalogFilters,
  CatalogSort,
  CatalogPriceRange,
  CatalogPagination,
} from "../types/catalog.types";

import {
  getProductDiscount,
  getProductPriceRange,
  getVariantPrice,
  isVariantAvailable,
} from "./product.utils";

/* =========================================
   NORMALIZACIÓN DE TEXTO
========================================= */

export function normalizeText(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

/* =========================================
   BÚSQUEDA DE PRODUCTOS
========================================= */

export function matchesSearch(product: Product, search: string): boolean {
  const normalizedSearch = normalizeText(search);

  if (!normalizedSearch) {
    return true;
  }

  const searchableText = normalizeText(
    [
      product.name,
      product.sku,
      product.brand,
      product.shortDescription,
      product.description,
      product.origin ?? "",
      product.artisan ?? "",
      product.technique ?? "",
      product.culturalStory ?? "",
      ...product.tags,
      ...product.materials,
      ...product.colors.map((color) => color.name),
      ...product.variants.map((variant) => variant.sku),
    ].join(" "),
  );

  const searchTerms = normalizedSearch.split(/\s+/);

  return searchTerms.every((term) => searchableText.includes(term));
}

/* =========================================
   FILTRADO DE VARIANTES
========================================= */

function matchesVariant(
  product: Product,
  variant: ProductVariant,
  filters: CatalogFilters,
): boolean {
  if (filters.sizes.length > 0 && !filters.sizes.includes(variant.size)) {
    return false;
  }

  if (filters.colors.length > 0 && !filters.colors.includes(variant.colorId)) {
    return false;
  }

  const price = getVariantPrice(product, variant);

  if (filters.minPrice !== null && price < filters.minPrice) {
    return false;
  }

  if (filters.maxPrice !== null && price > filters.maxPrice) {
    return false;
  }

  switch (filters.availability) {
    case "in_stock":
      return variant.availability === "in_stock" && variant.stock > 0;

    case "made_to_order":
      return variant.availability === "made_to_order";

    case "out_of_stock":
      return !isVariantAvailable(variant);

    default:
      return true;
  }
}

/* =========================================
   FILTRADO GENERAL
========================================= */

export function filterProducts(
  products: Product[],
  filters: CatalogFilters,
): Product[] {
  return products.filter((product) => {
    if (!product.active) {
      return false;
    }

    if (!matchesSearch(product, filters.search)) {
      return false;
    }

    if (
      filters.categories.length > 0 &&
      !filters.categories.includes(product.categoryId)
    ) {
      return false;
    }

    if (
      filters.collections.length > 0 &&
      !product.collectionIds.some((collectionId) =>
        filters.collections.includes(collectionId),
      )
    ) {
      return false;
    }

    if (filters.brands.length > 0 && !filters.brands.includes(product.brand)) {
      return false;
    }

    if (filters.onlyOffers && getProductDiscount(product) <= 0) {
      return false;
    }

    if (filters.onlyNew && !product.isNew) {
      return false;
    }

    const hasVariantFilters =
      filters.sizes.length > 0 ||
      filters.colors.length > 0 ||
      filters.minPrice !== null ||
      filters.maxPrice !== null ||
      filters.availability !== "all";

    if (
      hasVariantFilters &&
      !product.variants.some((variant) =>
        matchesVariant(product, variant, filters),
      )
    ) {
      return false;
    }

    return true;
  });
}

/* =========================================
   ORDENAMIENTO
========================================= */

export function sortProducts(
  products: Product[],
  sort: CatalogSort,
): Product[] {
  const result = [...products];

  switch (sort) {
    case "recientes":
      return result.sort(
        (a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt),
      );

    case "precio-asc":
      return result.sort(
        (a, b) => getProductPriceRange(a).min - getProductPriceRange(b).min,
      );

    case "precio-desc":
      return result.sort(
        (a, b) => getProductPriceRange(b).min - getProductPriceRange(a).min,
      );

    case "nombre-asc":
      return result.sort((a, b) => a.name.localeCompare(b.name, "es"));

    case "nombre-desc":
      return result.sort((a, b) => b.name.localeCompare(a.name, "es"));

    default:
      return result.sort((a, b) => Number(b.featured) - Number(a.featured));
  }
}

/* =========================================
   RANGO GENERAL DE PRECIOS
========================================= */

export function getCatalogPriceRange(products: Product[]): CatalogPriceRange {
  const prices = products.flatMap((product) =>
    product.variants.length > 0
      ? product.variants.map((variant) => getVariantPrice(product, variant))
      : [product.price],
  );

  if (prices.length === 0) {
    return {
      min: 0,
      max: 0,
    };
  }

  return {
    min: Math.floor(Math.min(...prices)),
    max: Math.ceil(Math.max(...prices)),
  };
}

/* =========================================
   PAGINACIÓN
========================================= */

export function paginateProducts(
  products: Product[],
  page: number,
  pageSize: number,
): {
  items: Product[];
  pagination: CatalogPagination;
} {
  const totalItems = products.length;

  const safePageSize = Number.isFinite(pageSize)
    ? Math.max(1, Math.floor(pageSize))
    : 12;

  const totalPages = Math.ceil(totalItems / safePageSize);

  const requestedPage = Number.isFinite(page) ? Math.floor(page) : 1;

  const currentPage = Math.max(1, Math.min(requestedPage, totalPages || 1));

  const offset = (currentPage - 1) * safePageSize;

  const items = products.slice(offset, offset + safePageSize);

  return {
    items,

    pagination: {
      currentPage,
      pageSize: safePageSize,
      totalItems,
      totalPages,

      startIndex: totalItems === 0 ? 0 : offset + 1,

      endIndex: Math.min(offset + safePageSize, totalItems),
    },
  };
}

/* =========================================
   CONTADOR DE FILTROS ACTIVOS
========================================= */

export function countActiveFilters(filters: CatalogFilters): number {
  return (
    Number(Boolean(filters.search.trim())) +
    filters.categories.length +
    filters.collections.length +
    filters.brands.length +
    filters.sizes.length +
    filters.colors.length +
    Number(filters.minPrice !== null) +
    Number(filters.maxPrice !== null) +
    Number(filters.availability !== "all") +
    Number(filters.onlyOffers) +
    Number(filters.onlyNew)
  );
}
