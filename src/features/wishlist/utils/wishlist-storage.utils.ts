import type { WishlistItem, WishlistStorage } from "../types/wishlist.types";

import { sanitizeWishlistItems } from "./wishlist.utils";

/* =========================================
   CONFIGURACIÓN
========================================= */

const STORAGE_KEY = "fashionweb-pro:wishlist";

const STORAGE_VERSION = 1;

/* =========================================
   VALIDAR ELEMENTO
========================================= */

function isWishlistItem(value: unknown): value is WishlistItem {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  const item = value as Record<string, unknown>;

  return (
    typeof item.productId === "string" &&
    item.productId.trim().length > 0 &&
    typeof item.addedAt === "string" &&
    Number.isFinite(Date.parse(item.addedAt))
  );
}

/* =========================================
   CARGAR FAVORITOS
========================================= */

export function loadWishlist(): WishlistItem[] {
  if (typeof window === "undefined") {
    return [];
  }

  try {
    const storedValue = window.localStorage.getItem(STORAGE_KEY);

    if (!storedValue) {
      return [];
    }

    const parsed: unknown = JSON.parse(storedValue);

    if (typeof parsed !== "object" || parsed === null) {
      return [];
    }

    const storage = parsed as Record<string, unknown>;

    if (storage.version !== STORAGE_VERSION || !Array.isArray(storage.items)) {
      return [];
    }

    const validItems = storage.items.filter(isWishlistItem);

    return sanitizeWishlistItems(validItems);
  } catch {
    return [];
  }
}

/* =========================================
   GUARDAR FAVORITOS
========================================= */

export function saveWishlist(items: WishlistItem[]): boolean {
  if (typeof window === "undefined") {
    return false;
  }

  try {
    const storage: WishlistStorage = {
      version: STORAGE_VERSION,
      items: sanitizeWishlistItems(items),
    };

    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(storage));

    return true;
  } catch {
    return false;
  }
}

/* =========================================
   ELIMINAR ALMACENAMIENTO
========================================= */

export function clearWishlistStorage(): boolean {
  if (typeof window === "undefined") {
    return false;
  }

  try {
    window.localStorage.removeItem(STORAGE_KEY);

    return true;
  } catch {
    return false;
  }
}
