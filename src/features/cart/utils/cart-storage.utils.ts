import type { CartItem, CartStorage } from "../types/cart.types";

import { sanitizeCartItems } from "./cart.utils";

import { isValidCartQuantity } from "./cart-validation.utils";

/* =========================================
   CONFIGURACIÓN
========================================= */

const STORAGE_KEY = "fashionweb-pro:cart";

const STORAGE_VERSION = 1;

/* =========================================
   VALIDAR ELEMENTO ALMACENADO
========================================= */

function isStoredCartItem(value: unknown): value is CartItem {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  const item = value as Record<string, unknown>;

  return (
    typeof item.id === "string" &&
    item.id.trim().length > 0 &&
    typeof item.productId === "string" &&
    item.productId.trim().length > 0 &&
    typeof item.variantId === "string" &&
    item.variantId.trim().length > 0 &&
    typeof item.quantity === "number" &&
    isValidCartQuantity(item.quantity) &&
    typeof item.addedAt === "string" &&
    Number.isFinite(Date.parse(item.addedAt))
  );
}

/* =========================================
   CARGAR CARRITO
========================================= */

export function loadCart(): CartItem[] {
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

    const validItems = storage.items.filter(isStoredCartItem);

    return sanitizeCartItems(validItems);
  } catch {
    return [];
  }
}

/* =========================================
   GUARDAR CARRITO
========================================= */

export function saveCart(items: CartItem[]): boolean {
  if (typeof window === "undefined") {
    return false;
  }

  try {
    const storage: CartStorage = {
      version: STORAGE_VERSION,
      items: sanitizeCartItems(items),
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

export function clearCartStorage(): boolean {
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
