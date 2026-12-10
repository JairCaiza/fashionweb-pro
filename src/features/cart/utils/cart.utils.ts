import type {
  AddCartItemInput,
  CartItem,
  CartProduct,
  CartSummary,
  CartOperationResult,
} from "../types/cart.types";

import {
  createCartItemId,
  validateCartItem,
  validateCartSelection,
  isValidCartQuantity,
} from "./cart-validation.utils";

import {
  getSelectedPrice,
  getProductGalleryImages,
} from "../../product/utils/product-detail.utils";

/* =========================================
   FORMATO MONETARIO
========================================= */

const currencyFormatter = new Intl.NumberFormat("es-EC", {
  style: "currency",
  currency: "USD",
});

export function formatCartPrice(value: number): string {
  return currencyFormatter.format(value);
}

/* =========================================
   OPERACIONES MONETARIAS
========================================= */

function toCents(value: number): number {
  return Math.round(value * 100);
}

function fromCents(value: number): number {
  return value / 100;
}

export function calculateCartSubtotal(price: number, quantity: number): number {
  return fromCents(toCents(price) * quantity);
}

/* =========================================
   BUSCAR ELEMENTO
========================================= */

export function findCartItem(
  items: CartItem[],
  productId: string,
  variantId: string,
): CartItem | undefined {
  return items.find(
    (item) => item.productId === productId && item.variantId === variantId,
  );
}

/* =========================================
   CONSULTAR CANTIDAD
========================================= */

export function getCartItemQuantity(
  items: CartItem[],
  productId: string,
  variantId: string,
): number {
  return findCartItem(items, productId, variantId)?.quantity ?? 0;
}

/* =========================================
   AGREGAR PRODUCTO
========================================= */

export function addCartItem(
  items: CartItem[],
  input: AddCartItemInput,
  addedAt: string,
): CartOperationResult {
  const existingItem = findCartItem(items, input.productId, input.variantId);

  const currentQuantity = existingItem?.quantity ?? 0;

  const validation = validateCartItem(input, currentQuantity);

  if (!validation.valid) {
    return {
      success: false,
      items,
      code: validation.code,
      message: validation.message,
    };
  }

  if (existingItem) {
    const updatedItems = items.map((item) =>
      item.id === existingItem.id
        ? {
            ...item,
            quantity: item.quantity + input.quantity,
          }
        : item,
    );

    return {
      success: true,
      items: updatedItems,
      message: "Cantidad actualizada en tu bolsa.",
    };
  }

  const newItem: CartItem = {
    id: createCartItemId(input.productId, input.variantId),

    productId: input.productId,
    variantId: input.variantId,
    quantity: input.quantity,
    addedAt,
  };

  return {
    success: true,
    items: [newItem, ...items],
    message: "Producto agregado a tu bolsa.",
  };
}

/* =========================================
   ELIMINAR PRODUCTO
========================================= */

export function removeCartItem(
  items: CartItem[],
  itemId: string,
): CartOperationResult {
  const exists = items.some((item) => item.id === itemId);

  if (!exists) {
    return {
      success: false,
      items,
      code: "ITEM_NOT_FOUND",
      message: "El producto no está en tu bolsa.",
    };
  }

  return {
    success: true,
    items: items.filter((item) => item.id !== itemId),
    message: "Producto eliminado de tu bolsa.",
  };
}

/* =========================================
   ACTUALIZAR CANTIDAD
========================================= */

export function updateCartItemQuantity(
  items: CartItem[],
  itemId: string,
  quantity: number,
): CartOperationResult {
  const existingItem = items.find((item) => item.id === itemId);

  if (!existingItem) {
    return {
      success: false,
      items,
      code: "ITEM_NOT_FOUND",
      message: "El producto no está en tu bolsa.",
    };
  }

  if (!isValidCartQuantity(quantity)) {
    return {
      success: false,
      items,
      code: "INVALID_QUANTITY",
      message: "La cantidad ingresada no es válida.",
    };
  }

  const validation = validateCartItem({
    productId: existingItem.productId,
    variantId: existingItem.variantId,
    quantity,
  });

  if (!validation.valid) {
    return {
      success: false,
      items,
      code: validation.code,
      message: validation.message,
    };
  }

  return {
    success: true,
    items: items.map((item) =>
      item.id === itemId ? { ...item, quantity } : item,
    ),
    message: "Cantidad actualizada.",
  };
}

/* =========================================
   RESOLVER PRODUCTOS COMPLETOS
========================================= */

export function resolveCartProducts(items: CartItem[]): CartProduct[] {
  const products: CartProduct[] = [];

  for (const item of items) {
    const validation = validateCartSelection(item.productId, item.variantId);

    if (!validation.valid) {
      continue;
    }

    const { product, variant, maximumQuantity } = validation;

    const quantity = Math.min(item.quantity, maximumQuantity);

    const color = product.colors.find((item) => item.id === variant.colorId);

    const unitPrice = getSelectedPrice(product, variant);

    const originalUnitPrice = Math.max(
      unitPrice,
      product.oldPrice ?? unitPrice,
    );

    const subtotal = calculateCartSubtotal(unitPrice, quantity);

    const originalSubtotal = calculateCartSubtotal(originalUnitPrice, quantity);

    const savings = fromCents(toCents(originalSubtotal) - toCents(subtotal));

    const images = getProductGalleryImages(product, variant.colorId);

    products.push({
      ...item,
      quantity,

      product,
      variant,
      color,

      unitPrice,
      originalUnitPrice,

      subtotal,
      originalSubtotal,
      savings,

      maximumQuantity,

      isMadeToOrder: variant.availability === "made_to_order",

      leadTimeDays: variant.leadTimeDays,

      imageUrl: variant.image ?? images[0]?.url,
    });
  }

  return products;
}

/* =========================================
   CALCULAR RESUMEN DEL CARRITO
========================================= */

export function calculateCartSummary(products: CartProduct[]): CartSummary {
  const totals = products.reduce(
    (summary, item) => ({
      totalItems: summary.totalItems + item.quantity,

      originalSubtotal:
        summary.originalSubtotal + toCents(item.originalSubtotal),

      discountTotal: summary.discountTotal + toCents(item.savings),

      subtotal: summary.subtotal + toCents(item.subtotal),
    }),
    {
      totalItems: 0,
      originalSubtotal: 0,
      discountTotal: 0,
      subtotal: 0,
    },
  );

  return {
    totalItems: totals.totalItems,
    totalLines: products.length,

    originalSubtotal: fromCents(totals.originalSubtotal),

    discountTotal: fromCents(totals.discountTotal),

    subtotal: fromCents(totals.subtotal),

    currency: "USD",
  };
}

/* =========================================
   SANEAR ELEMENTOS DEL CARRITO
========================================= */

export function sanitizeCartItems(items: CartItem[]): CartItem[] {
  const validItems = new Map<string, CartItem>();

  for (const item of items) {
    if (!isValidCartQuantity(item.quantity)) {
      continue;
    }

    const validation = validateCartSelection(item.productId, item.variantId);

    if (!validation.valid) {
      continue;
    }

    const id = createCartItemId(item.productId, item.variantId);

    const existingItem = validItems.get(id);

    const quantity = Math.min(
      (existingItem?.quantity ?? 0) + item.quantity,
      validation.maximumQuantity,
    );

    validItems.set(id, {
      ...item,
      id,
      quantity,
      addedAt: existingItem?.addedAt ?? item.addedAt,
    });
  }

  return [...validItems.values()];
}
