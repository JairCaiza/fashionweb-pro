import { catalogService } from "../../catalog/services/catalog.service";

import {
  getMaximumQuantity,
  isPurchasableVariant,
} from "../../product/utils/product-detail.utils";

import type {
  AddCartItemInput,
  CartValidationResult,
} from "../types/cart.types";

/* =========================================
   VALIDAR CANTIDAD
========================================= */

export function isValidCartQuantity(quantity: number): boolean {
  return Number.isSafeInteger(quantity) && quantity > 0;
}

/* =========================================
   IDENTIFICADOR ÚNICO DE LÍNEA
========================================= */

export function createCartItemId(productId: string, variantId: string): string {
  return JSON.stringify([productId, variantId]);
}

/* =========================================
   VALIDAR PRODUCTO Y VARIANTE
========================================= */

export function validateCartSelection(
  productId: string,
  variantId: string,
): CartValidationResult {
  const product = catalogService.getProductById(productId);

  if (!product) {
    return {
      valid: false,
      code: "PRODUCT_NOT_FOUND",
      message: "El producto ya no está disponible.",
    };
  }

  const variant = product.variants.find((item) => item.id === variantId);

  if (!variant) {
    return {
      valid: false,
      code: "VARIANT_NOT_FOUND",
      message: "La variante seleccionada no existe.",
    };
  }

  if (!isPurchasableVariant(variant)) {
    return {
      valid: false,
      code: "OUT_OF_STOCK",
      message: "La variante seleccionada está agotada.",
    };
  }

  const maximumQuantity = getMaximumQuantity(variant);

  if (maximumQuantity <= 0) {
    return {
      valid: false,
      code: "OUT_OF_STOCK",
      message: "No hay unidades disponibles.",
    };
  }

  return {
    valid: true,
    product,
    variant,
    maximumQuantity,
  };
}

/* =========================================
   VALIDAR SOLICITUD DE COMPRA
========================================= */

export function validateCartItem(
  input: AddCartItemInput,
  currentQuantity = 0,
): CartValidationResult {
  if (
    !isValidCartQuantity(input.quantity) ||
    !Number.isSafeInteger(currentQuantity) ||
    currentQuantity < 0
  ) {
    return {
      valid: false,
      code: "INVALID_QUANTITY",
      message: "La cantidad ingresada no es válida.",
    };
  }

  const validation = validateCartSelection(input.productId, input.variantId);

  if (!validation.valid) {
    return validation;
  }

  const requestedQuantity = currentQuantity + input.quantity;

  if (requestedQuantity > validation.maximumQuantity) {
    const remainingQuantity = Math.max(
      0,
      validation.maximumQuantity - currentQuantity,
    );

    return {
      valid: false,
      code: "QUANTITY_LIMIT",
      message:
        remainingQuantity === 0
          ? "Ya alcanzaste la cantidad máxima permitida."
          : `Solo puedes agregar ${remainingQuantity} unidades adicionales.`,
    };
  }

  return validation;
}
