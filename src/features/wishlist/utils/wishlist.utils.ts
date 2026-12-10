import { catalogService } from "../../catalog/services/catalog.service";

import type { WishlistItem, WishlistProduct } from "../types/wishlist.types";

/* =========================================
   VALIDAR EXISTENCIA DEL PRODUCTO
========================================= */

export function isValidWishlistProduct(productId: string): boolean {
  return Boolean(catalogService.getProductById(productId));
}

/* =========================================
   COMPROBAR FAVORITO
========================================= */

export function hasWishlistItem(
  items: WishlistItem[],
  productId: string,
): boolean {
  return items.some((item) => item.productId === productId);
}

/* =========================================
   AGREGAR PRODUCTO
========================================= */

export function addWishlistItem(
  items: WishlistItem[],
  productId: string,
): WishlistItem[] {
  if (!isValidWishlistProduct(productId)) {
    return items;
  }

  if (hasWishlistItem(items, productId)) {
    return items;
  }

  const newItem: WishlistItem = {
    productId,
    addedAt: new Date().toISOString(),
  };

  return [newItem, ...items];
}

/* =========================================
   ELIMINAR PRODUCTO
========================================= */

export function removeWishlistItem(
  items: WishlistItem[],
  productId: string,
): WishlistItem[] {
  return items.filter((item) => item.productId !== productId);
}

/* =========================================
   ALTERNAR FAVORITO
========================================= */

export function toggleWishlistItem(
  items: WishlistItem[],
  productId: string,
): WishlistItem[] {
  if (hasWishlistItem(items, productId)) {
    return removeWishlistItem(items, productId);
  }

  return addWishlistItem(items, productId);
}

/* =========================================
   OBTENER PRODUCTOS COMPLETOS
========================================= */

export function resolveWishlistProducts(
  items: WishlistItem[],
): WishlistProduct[] {
  const resolvedProducts: WishlistProduct[] = [];

  for (const item of items) {
    const product = catalogService.getProductById(item.productId);

    if (!product) {
      continue;
    }

    resolvedProducts.push({
      ...item,
      product,
    });
  }

  return resolvedProducts;
}

/* =========================================
   LIMPIAR PRODUCTOS INVÁLIDOS
========================================= */

export function sanitizeWishlistItems(items: WishlistItem[]): WishlistItem[] {
  const uniqueIds = new Set<string>();

  return items.filter((item) => {
    if (uniqueIds.has(item.productId)) {
      return false;
    }

    if (!isValidWishlistProduct(item.productId)) {
      return false;
    }

    uniqueIds.add(item.productId);

    return true;
  });
}
