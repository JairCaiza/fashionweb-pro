import { catalogService } from "../../catalog/services/catalog.service";

import type { Product } from "../../catalog/types/product.types";

import type {
  CollectionSummary,
  CollectionDetail,
  CollectionFilters,
  CollectionProductFilters,
} from "../types/collections.types";

import {
  createInitialCollectionFilters,
  createInitialCollectionProductFilters,
} from "../types/collections.types";

import {
  buildCollectionSummary,
  filterCollections,
  filterCollectionProducts,
  sortCollections,
} from "../utils/collections.utils";

/* =========================================
   OBTENER COLECCIONES ACTIVAS
========================================= */

function getCollections(): CollectionSummary[] {
  const collections = catalogService.getCollections();

  const summaries = collections
    .filter((collection) => collection.active)
    .map((collection) => {
      const products = catalogService.getProductsByCollection(collection.id);

      return buildCollectionSummary(collection, products);
    });

  return sortCollections(summaries, "recommended");
}

/* =========================================
   OBTENER COLECCIÓN POR ID
========================================= */

function getCollectionById(id: string): CollectionSummary | undefined {
  const collection = catalogService.getCollectionById(id);

  if (!collection?.active) {
    return undefined;
  }

  const products = catalogService.getProductsByCollection(id);

  return buildCollectionSummary(collection, products);
}

/* =========================================
   OBTENER COLECCIÓN POR SLUG
========================================= */

function getCollectionBySlug(slug: string): CollectionSummary | undefined {
  const collection = catalogService.getCollectionBySlug(slug);

  if (!collection?.active) {
    return undefined;
  }

  const products = catalogService.getProductsByCollection(collection.id);

  return buildCollectionSummary(collection, products);
}

/* =========================================
   OBTENER COLECCIONES DESTACADAS
========================================= */

function getFeaturedCollections(limit = 4): CollectionSummary[] {
  return getCollections()
    .filter((collection) => collection.featured)
    .slice(0, Math.max(0, limit));
}

/* =========================================
   OBTENER PRODUCTOS DE UNA COLECCIÓN
========================================= */

function getCollectionProducts(collectionId: string): Product[] {
  const collection = catalogService.getCollectionById(collectionId);

  if (!collection?.active) {
    return [];
  }

  return catalogService.getProductsByCollection(collectionId);
}

/* =========================================
   BUSCAR COLECCIONES
========================================= */

function searchCollections(
  filters: CollectionFilters = createInitialCollectionFilters(),
): CollectionSummary[] {
  return filterCollections(getCollections(), filters);
}

/* =========================================
   BUSCAR PRODUCTOS DE UNA COLECCIÓN
========================================= */

function searchCollectionProducts(
  collectionId: string,

  filters: CollectionProductFilters = createInitialCollectionProductFilters(),
): Product[] {
  const products = getCollectionProducts(collectionId);

  return filterCollectionProducts(products, filters);
}

/* =========================================
   OBTENER COLECCIONES RELACIONADAS
========================================= */

function getRelatedCollections(
  collectionId: string,
  limit = 3,
): CollectionSummary[] {
  const current = getCollectionById(collectionId);

  if (!current) {
    return [];
  }

  const currentProducts = getCollectionProducts(collectionId);

  const currentProductIds = new Set(
    currentProducts.map((product) => product.id),
  );

  return getCollections()
    .filter((collection) => collection.id !== collectionId)
    .map((collection) => {
      const products = getCollectionProducts(collection.id);

      const sharedProducts = products.filter((product) =>
        currentProductIds.has(product.id),
      ).length;

      const sharedCategories = collection.categoryIds.filter((categoryId) =>
        current.categoryIds.includes(categoryId),
      ).length;

      const relevance = sharedProducts * 3 + sharedCategories;

      return {
        collection,
        relevance,
      };
    })
    .sort(
      (a, b) =>
        b.relevance - a.relevance ||
        Number(b.collection.featured) - Number(a.collection.featured) ||
        a.collection.displayOrder - b.collection.displayOrder,
    )
    .slice(0, Math.max(0, limit))
    .map((item) => item.collection);
}

/* =========================================
   OBTENER DETALLE COMPLETO
========================================= */

function getCollectionDetail(slug: string): CollectionDetail | undefined {
  const collection = getCollectionBySlug(slug);

  if (!collection) {
    return undefined;
  }

  return {
    ...collection,

    products: getCollectionProducts(collection.id),

    relatedCollections: getRelatedCollections(collection.id),
  };
}

/* =========================================
   ESTADÍSTICAS DE COLECCIONES
========================================= */

function getCollectionStatistics() {
  const collections = getCollections();

  const productIds = new Set<string>();

  collections.forEach((collection) => {
    const products = getCollectionProducts(collection.id);

    products.forEach((product) => {
      productIds.add(product.id);
    });
  });

  return {
    totalCollections: collections.length,

    featuredCollections: collections.filter((collection) => collection.featured)
      .length,

    totalProducts: productIds.size,

    collectionsWithAvailability: collections.filter(
      (collection) => collection.hasAvailableProducts,
    ).length,
  };
}

/* =========================================
   SERVICIO PÚBLICO
========================================= */

export const collectionsService = {
  getCollections,

  getCollectionById,

  getCollectionBySlug,

  getFeaturedCollections,

  getCollectionProducts,

  searchCollections,

  searchCollectionProducts,

  getRelatedCollections,

  getCollectionDetail,

  getCollectionStatistics,
};
