import { businessConfig } from "../../../config/business.config";

import type { CartProduct } from "../../cart/types/cart.types";

import { calculateCartSummary } from "../../cart/utils/cart.utils";

import type {
  CheckoutFormData,
  CheckoutOrder,
  CheckoutResult,
} from "../types/checkout.types";

import {
  normalizeCheckoutForm,
  validateCheckout,
} from "../utils/checkout-validation.utils";

import {
  buildOrderMessage,
  buildWhatsAppUrl,
  generateOrderReference,
  isValidWhatsAppNumber,
} from "../utils/whatsapp-message.utils";

/* =========================================
   ENTRADA DEL SERVICIO
========================================= */

export interface CreateCheckoutOrderInput {
  form: CheckoutFormData;
  products: CartProduct[];
}

/* =========================================
   VERIFICAR CONFIGURACIÓN COMERCIAL
========================================= */

function isCheckoutConfigured(): boolean {
  return isValidWhatsAppNumber(businessConfig.contact.whatsapp);
}

/* =========================================
   VALIDAR PRODUCTOS DEL PEDIDO
========================================= */

function validateOrderProducts(products: CartProduct[]): string | null {
  if (products.length === 0) {
    return "Tu bolsa está vacía.";
  }

  const itemIds = new Set<string>();

  for (const item of products) {
    if (itemIds.has(item.id)) {
      return "Se encontraron productos duplicados en tu bolsa.";
    }

    itemIds.add(item.id);

    if (!item.product.active) {
      return `El producto ${item.product.name} ya no está disponible.`;
    }

    if (!Number.isInteger(item.quantity) || item.quantity <= 0) {
      return `La cantidad de ${item.product.name} no es válida.`;
    }

    if (
      !Number.isInteger(item.maximumQuantity) ||
      item.maximumQuantity <= 0 ||
      item.quantity > item.maximumQuantity
    ) {
      return `La cantidad solicitada de ${item.product.name} supera la disponibilidad permitida.`;
    }

    if (item.variant.availability === "out_of_stock") {
      return `${item.product.name} no tiene disponibilidad.`;
    }

    if (
      item.variant.availability === "in_stock" &&
      item.quantity > item.variant.stock
    ) {
      return `No existe suficiente disponibilidad para ${item.product.name}.`;
    }

    if (
      !Number.isFinite(item.unitPrice) ||
      item.unitPrice < 0 ||
      !Number.isFinite(item.subtotal) ||
      item.subtotal < 0
    ) {
      return `El precio de ${item.product.name} no es válido.`;
    }

    const expectedSubtotal = Math.round(item.unitPrice * 100) * item.quantity;

    if (Math.round(item.subtotal * 100) !== expectedSubtotal) {
      return `El subtotal de ${item.product.name} no es correcto.`;
    }
  }

  return null;
}

/* =========================================
   CREAR SOLICITUD DE PEDIDO
========================================= */

function createOrder(input: CreateCheckoutOrderInput): CheckoutResult {
  const { form, products } = input;

  /* =====================================
     VALIDAR PRODUCTOS
  ===================================== */

  const productError = validateOrderProducts(products);

  if (productError) {
    return {
      success: false,
      message: productError,

      errors: {
        cart: productError,
      },
    };
  }

  /* =====================================
     CALCULAR RESUMEN ECONÓMICO
  ===================================== */

  const summary = calculateCartSummary(products);

  /* =====================================
     VALIDAR FORMULARIO
  ===================================== */

  const validation = validateCheckout(form, summary.totalItems);

  if (!validation.isValid) {
    return {
      success: false,

      message: "Revisa los datos del formulario antes de continuar.",

      errors: validation.errors,
    };
  }

  /* =====================================
     VALIDAR CONFIGURACIÓN DE WHATSAPP
  ===================================== */

  if (!isCheckoutConfigured()) {
    return {
      success: false,

      message: "El número comercial de WhatsApp todavía no está configurado.",
    };
  }

  /* =====================================
     NORMALIZAR INFORMACIÓN
  ===================================== */

  const normalizedForm = normalizeCheckoutForm(form);

  try {
    /* ===================================
       CONSTRUIR PEDIDO
    =================================== */

    const order: CheckoutOrder = {
      reference: generateOrderReference(),

      createdAt: new Date().toISOString(),

      customer: normalizedForm.customer,

      delivery: normalizedForm.delivery,

      paymentMethod: normalizedForm.paymentMethod,

      notes: normalizedForm.notes,

      products,

      summary,

      currency: "USD",

      status: "pending_confirmation",
    };

    /* ===================================
       GENERAR MENSAJE COMERCIAL
    =================================== */

    const message = buildOrderMessage(order);

    /* ===================================
       GENERAR ENLACE
    =================================== */

    const whatsappUrl = buildWhatsAppUrl(
      businessConfig.contact.whatsapp,
      message,
    );

    /* ===================================
       RESULTADO EXITOSO
    =================================== */

    return {
      success: true,

      order,

      whatsappUrl,

      message,
    };
  } catch {
    return {
      success: false,

      message:
        "No fue posible preparar tu solicitud de pedido. Inténtalo nuevamente.",
    };
  }
}

/* =========================================
   SERVICIO PÚBLICO
========================================= */

export const checkoutService = {
  isConfigured: isCheckoutConfigured,

  validateProducts: validateOrderProducts,

  createOrder,
};
