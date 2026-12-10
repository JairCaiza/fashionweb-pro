import { businessConfig } from "../../../config/business.config";

import { DELIVERY_OPTIONS, PAYMENT_OPTIONS } from "../types/checkout.types";

import type {
  CheckoutOrder,
  DeliveryMethod,
  PaymentMethod,
} from "../types/checkout.types";

import type { CartProduct } from "../../cart/types/cart.types";

/* =========================================
   FORMATEAR MONEDA
========================================= */

export function formatWhatsAppPrice(amount: number): string {
  return new Intl.NumberFormat(businessConfig.locale, {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

/* =========================================
   NORMALIZAR NÚMERO COMERCIAL
========================================= */

export function normalizeWhatsAppNumber(phone: string): string {
  let normalized = phone.trim().replace(/[\s().-]/g, "");

  if (normalized.startsWith("+")) {
    normalized = normalized.slice(1);
  } else if (normalized.startsWith("00")) {
    normalized = normalized.slice(2);
  }

  // Número móvil ecuatoriano.

  if (/^09\d{8}$/.test(normalized)) {
    normalized = `593${normalized.slice(1)}`;
  }

  // Número fijo ecuatoriano.

  if (/^0[2-7]\d{7}$/.test(normalized)) {
    normalized = `593${normalized.slice(1)}`;
  }

  return normalized;
}

/* =========================================
   VALIDAR NÚMERO COMERCIAL
========================================= */

export function isValidWhatsAppNumber(phone: string): boolean {
  const normalized = normalizeWhatsAppNumber(phone);

  if (normalized.startsWith("593")) {
    return /^593(?:[2-7]\d{7}|9\d{8})$/.test(normalized);
  }

  return /^[1-9]\d{7,14}$/.test(normalized);
}

/* =========================================
   GENERAR ENLACE DE WHATSAPP
========================================= */

export function buildWhatsAppUrl(phone: string, message: string): string {
  if (!isValidWhatsAppNumber(phone)) {
    throw new Error(
      "El número comercial de WhatsApp no está configurado correctamente.",
    );
  }

  if (!message.trim()) {
    throw new Error("El mensaje del pedido no puede estar vacío.");
  }

  const normalized = normalizeWhatsAppNumber(phone);

  const encodedMessage = encodeURIComponent(message);

  return `https://wa.me/${normalized}?text=${encodedMessage}`;
}

/* =========================================
   GENERAR REFERENCIA DEL PEDIDO
========================================= */

export function generateOrderReference(): string {
  const date = new Date();

  const year = date.getFullYear();

  const month = String(date.getMonth() + 1).padStart(2, "0");

  const day = String(date.getDate()).padStart(2, "0");

  const randomId = Array.from(
    crypto.getRandomValues(new Uint8Array(4)),
    (byte) => byte.toString(16).padStart(2, "0"),
  )
    .join("")
    .toUpperCase();

  return `FW-${year}${month}${day}-${randomId}`;
}

/* =========================================
   FORMATEAR FECHA DEL PEDIDO
========================================= */

export function formatOrderDate(date: string): string {
  return new Intl.DateTimeFormat(businessConfig.locale, {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(date));
}

/* =========================================
   ETIQUETA DE ENTREGA
========================================= */

export function getDeliveryLabel(method: DeliveryMethod): string {
  return (
    DELIVERY_OPTIONS.find((option) => option.value === method)?.label ??
    "Por confirmar"
  );
}

/* =========================================
   ETIQUETA DE PAGO
========================================= */

export function getPaymentLabel(method: PaymentMethod): string {
  return (
    PAYMENT_OPTIONS.find((option) => option.value === method)?.label ??
    "Por confirmar"
  );
}

/* =========================================
   CONSTRUIR DETALLE DE PRODUCTO
========================================= */

function buildProductMessage(item: CartProduct, index: number): string {
  const lines: string[] = [
    `*${index + 1}. ${item.product.name}*`,
    `SKU: ${item.variant.sku}`,
    `Talla: ${item.variant.size}`,
    `Color: ${item.color?.name ?? "No especificado"}`,
    `Cantidad: ${item.quantity}`,
    `Precio unitario: ${formatWhatsAppPrice(item.unitPrice)}`,
  ];

  if (item.savings > 0) {
    lines.push(`Descuento: ${formatWhatsAppPrice(item.savings)}`);
  }

  lines.push(`Subtotal: ${formatWhatsAppPrice(item.subtotal)}`);

  if (item.isMadeToOrder) {
    lines.push("Disponibilidad: Bajo pedido");

    if (item.leadTimeDays !== undefined && item.leadTimeDays > 0) {
      lines.push(`Tiempo estimado de elaboración: ${item.leadTimeDays} días`);
    }
  } else {
    lines.push("Disponibilidad: Sujeta a confirmación");
  }

  return lines.join("\n");
}

/* =========================================
   CONSTRUIR MENSAJE COMPLETO
========================================= */

export function buildOrderMessage(order: CheckoutOrder): string {
  const { customer, delivery, paymentMethod, products, summary, notes } = order;

  const lines: string[] = [
    "*NUEVA SOLICITUD DE PEDIDO*",
    `*${businessConfig.name}*`,
    businessConfig.slogan,

    "",
    `Referencia: ${order.reference}`,
    `Fecha: ${formatOrderDate(order.createdAt)}`,

    "",
    "*DATOS DEL CLIENTE*",
    `Nombre: ${customer.fullName}`,
    `Teléfono: ${customer.phone}`,
  ];

  /* =====================================
     CORREO ELECTRÓNICO
  ===================================== */

  if (customer.email) {
    lines.push(`Correo: ${customer.email}`);
  }

  /* =====================================
     PRODUCTOS SOLICITADOS
  ===================================== */

  lines.push("", "*PRODUCTOS SOLICITADOS*", "");

  products.forEach((item, index) => {
    lines.push(buildProductMessage(item, index), "");
  });

  /* =====================================
     RESUMEN ECONÓMICO
  ===================================== */

  lines.push(
    "*RESUMEN ECONÓMICO*",
    `Productos diferentes: ${summary.totalLines}`,
    `Total de unidades: ${summary.totalItems}`,
    `Subtotal original: ${formatWhatsAppPrice(summary.originalSubtotal)}`,
  );

  if (summary.discountTotal > 0) {
    lines.push(`Descuentos: -${formatWhatsAppPrice(summary.discountTotal)}`);
  }

  lines.push(`*Total de productos: ${formatWhatsAppPrice(summary.subtotal)}*`);

  if (delivery.method === "delivery") {
    lines.push("Costo de envío: Por confirmar");
  } else {
    lines.push("Envío: No aplica");
  }

  /* =====================================
     INFORMACIÓN DE ENTREGA
  ===================================== */

  lines.push(
    "",
    "*INFORMACIÓN DE ENTREGA*",
    `Modalidad: ${getDeliveryLabel(delivery.method)}`,
  );

  if (delivery.method === "delivery") {
    lines.push(
      `Provincia: ${delivery.province}`,
      `Ciudad o cantón: ${delivery.city}`,
      `Dirección: ${delivery.address}`,
    );

    if (delivery.reference) {
      lines.push(`Referencia: ${delivery.reference}`);
    }
  } else {
    lines.push("Lugar y horario de retiro: Por coordinar");
  }

  /* =====================================
     PREFERENCIA DE PAGO
  ===================================== */

  lines.push(
    "",
    "*PREFERENCIA DE PAGO*",
    getPaymentLabel(paymentMethod),
    "Pago pendiente de coordinación.",
  );

  /* =====================================
     OBSERVACIONES
  ===================================== */

  if (notes.trim()) {
    lines.push("", "*OBSERVACIONES ADICIONALES*", notes.trim());
  }

  /* =====================================
     MENSAJE FINAL
  ===================================== */

  lines.push(
    "",
    "*ESTADO: PENDIENTE DE CONFIRMACIÓN*",
    "",
    "Solicito confirmar la disponibilidad de los productos, las condiciones de entrega y la forma de pago.",
    "",
    "Gracias.",
  );

  return lines.join("\n");
}
