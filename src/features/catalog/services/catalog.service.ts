import { products } from "../data/products.data";
import { collections } from "../data/collections.data";

import type { Product } from "../types/product.types";

/* =========================================
   SERVICIO CENTRAL DEL CATÁLOGO
========================================= */

export const catalogService = {
  /* Obtener todos los productos activos */

  getProducts(): Product[] {
    return products.filter((product) => product.active);
  },

  /* Obtener producto por ID */

  getProductById(id: string): Product | undefined {
    return this.getProducts().find((product) => product.id === id);
  },

  /* Obtener producto por slug */

  getProductBySlug(slug: string): Product | undefined {
    return this.getProducts().find((product) => product.slug === slug);
  },

  /* Obtener producto por SKU */

  getProductBySku(sku: string): Product | undefined {
    return this.getProducts().find((product) => product.sku === sku);
  },

  /* Obtener productos destacados */

  getFeaturedProducts(limit = 8): Product[] {
    return this.getProducts()
      .filter((product) => product.featured)
      .slice(0, limit);
  },

  /* Obtener nuevos ingresos */

  getNewProducts(limit = 8): Product[] {
    return this.getProducts()
      .filter((product) => product.isNew)
      .sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt))
      .slice(0, limit);
  },

  /* Obtener productos por categoría */

  getProductsByCategory(categoryId: string): Product[] {
    return this.getProducts().filter(
      (product) => product.categoryId === categoryId,
    );
  },

  /* Obtener productos por colección */

  getProductsByCollection(collectionId: string): Product[] {
    return this.getProducts().filter((product) =>
      product.collectionIds.includes(collectionId),
    );
  },

  /* Obtener productos por marca */

  getProductsByBrand(brand: string): Product[] {
    return this.getProducts().filter((product) => product.brand === brand);
  },

  /* Obtener productos relacionados */

  getRelatedProducts(productId: string, limit = 4): Product[] {
    const product = this.getProductById(productId);

    if (!product) {
      return [];
    }

    return this.getProducts()
      .filter(
        (item) =>
          item.id !== product.id && item.categoryId === product.categoryId,
      )
      .slice(0, limit);
  },

  /* Obtener todas las colecciones */

  getCollections() {
    return [...collections];
  },

  /* Obtener colección por ID */

  getCollectionById(id: string) {
    return this.getCollections().find((collection) => collection.id === id);
  },

  /* Obtener colección por slug */

  getCollectionBySlug(slug: string) {
    return this.getCollections().find((collection) => collection.slug === slug);
  },

  /* Obtener marcas disponibles */

  getBrands(): string[] {
    return [
      ...new Set(this.getProducts().map((product) => product.brand)),
    ].sort((a, b) => a.localeCompare(b, "es"));
  },

  /* Obtener cantidad de productos */

  getProductCount(): number {
    return this.getProducts().length;
  },
};
