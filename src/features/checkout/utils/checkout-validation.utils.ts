import type {
  CheckoutFormData,
  CheckoutErrors,
  CheckoutValidationResult,
  DeliveryMethod,
  PaymentMethod,
} from "../types/checkout.types";

/* =========================================
   REGLAS DE VALIDACIÓN
========================================= */

export const CHECKOUT_LIMITS = {
  fullNameMin: 3,
  fullNameMax: 100,
  emailMax: 150,
  provinceMax: 80,
  cityMax: 80,
  addressMin: 5,
  addressMax: 250,
  referenceMax: 200,
  notesMax: 500,
} as const;

/* =========================================
   PROVINCIAS DEL ECUADOR
========================================= */

export const ECUADOR_PROVINCES = [
  "Azuay",
  "Bolívar",
  "Cañar",
  "Carchi",
  "Chimborazo",
  "Cotopaxi",
  "El Oro",
  "Esmeraldas",
  "Galápagos",
  "Guayas",
  "Imbabura",
  "Loja",
  "Los Ríos",
  "Manabí",
  "Morona Santiago",
  "Napo",
  "Orellana",
  "Pastaza",
  "Pichincha",
  "Santa Elena",
  "Santo Domingo de los Tsáchilas",
  "Sucumbíos",
  "Tungurahua",
  "Zamora Chinchipe",
] as const;

/* =========================================
   NORMALIZAR TEXTO
========================================= */

export function normalizeText(value: string): string {
  return value.trim().replace(/\s+/g, " ");
}

/* =========================================
   NORMALIZAR TELÉFONO
========================================= */

export function normalizePhone(phone: string): string {
  const cleaned = phone.trim().replace(/[\s().-]/g, "");

  // Número ecuatoriano: 0991234567

  if (/^09\d{8}$/.test(cleaned)) {
    return `+593${cleaned.slice(1)}`;
  }

  // Número ecuatoriano sin signo +

  if (/^5939\d{8}$/.test(cleaned)) {
    return `+${cleaned}`;
  }

  // Número internacional con prefijo 00

  if (/^00\d+$/.test(cleaned)) {
    return `+${cleaned.slice(2)}`;
  }

  return cleaned;
}

/* =========================================
   VALIDAR TELÉFONO
========================================= */

export function isValidPhone(phone: string): boolean {
  const normalized = normalizePhone(phone);

  // Validación específica para móviles de Ecuador.

  if (normalized.startsWith("+593")) {
    return /^\+5939\d{8}$/.test(normalized);
  }

  // Validación estructural internacional.

  return /^\+[1-9]\d{7,14}$/.test(normalized);
}

/* =========================================
   VALIDAR CORREO ELECTRÓNICO
========================================= */

export function isValidEmail(email: string): boolean {
  const normalized = email.trim();

  if (!normalized) {
    return true;
  }

  return (
    normalized.length <= CHECKOUT_LIMITS.emailMax &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalized)
  );
}

/* =========================================
   VALIDAR NOMBRE
========================================= */

/* =========================================
   VALIDAR NOMBRE
========================================= */

export function isValidFullName(fullName: string): boolean {
  const normalized = normalizeText(fullName);

  return (
    normalized.length >= CHECKOUT_LIMITS.fullNameMin &&
    normalized.length <= CHECKOUT_LIMITS.fullNameMax &&
    /\p{L}/u.test(normalized) &&
    /^[\p{L}\p{M}\s.'’-]+$/u.test(normalized)
  );
}

/* =========================================
   VALIDAR MODALIDAD DE ENTREGA
========================================= */

export function isValidDeliveryMethod(value: unknown): value is DeliveryMethod {
  return value === "delivery" || value === "pickup";
}

/* =========================================
   VALIDAR MÉTODO DE PAGO
========================================= */

export function isValidPaymentMethod(value: unknown): value is PaymentMethod {
  return (
    value === "bank_transfer" || value === "cash" || value === "to_confirm"
  );
}

/* =========================================
   NORMALIZAR FORMULARIO
========================================= */

export function normalizeCheckoutForm(
  form: CheckoutFormData,
): CheckoutFormData {
  const isDelivery = form.delivery.method === "delivery";

  return {
    customer: {
      fullName: normalizeText(form.customer.fullName),
      phone: normalizePhone(form.customer.phone),
      email: form.customer.email.trim(),
    },

    delivery: {
      method: form.delivery.method,

      province: isDelivery ? normalizeText(form.delivery.province) : "",

      city: isDelivery ? normalizeText(form.delivery.city) : "",

      address: isDelivery ? normalizeText(form.delivery.address) : "",

      reference: isDelivery ? normalizeText(form.delivery.reference) : "",
    },

    paymentMethod: form.paymentMethod,

    notes: form.notes.trim(),

    acceptedPolicies: form.acceptedPolicies,
  };
}

/* =========================================
   VALIDACIÓN COMPLETA DEL CHECKOUT
========================================= */

export function validateCheckout(
  form: CheckoutFormData,
  totalItems: number,
): CheckoutValidationResult {
  const errors: CheckoutErrors = {};

  const normalized = normalizeCheckoutForm(form);

  const { customer, delivery, paymentMethod, notes, acceptedPolicies } =
    normalized;

  /* =====================================
     VALIDAR CARRITO
  ===================================== */

  if (!Number.isInteger(totalItems) || totalItems <= 0) {
    errors.cart = "Tu bolsa está vacía. Agrega productos antes de continuar.";
  }

  /* =====================================
     VALIDAR CLIENTE
  ===================================== */

  if (!customer.fullName) {
    errors["customer.fullName"] = "Ingresa tus nombres y apellidos.";
  } else if (!isValidFullName(customer.fullName)) {
    errors["customer.fullName"] =
      "Ingresa un nombre válido de entre 3 y 100 caracteres.";
  }

  if (!customer.phone) {
    errors["customer.phone"] = "Ingresa tu número de teléfono o WhatsApp.";
  } else if (!isValidPhone(customer.phone)) {
    errors["customer.phone"] =
      "Ingresa un número móvil válido, por ejemplo 0991234567.";
  }

  if (!isValidEmail(customer.email)) {
    errors["customer.email"] = "Ingresa un correo electrónico válido.";
  }

  /* =====================================
     VALIDAR MODALIDAD DE ENTREGA
  ===================================== */

  if (!isValidDeliveryMethod(delivery.method)) {
    errors["delivery.method"] = "Selecciona una modalidad de entrega.";
  }

  /* =====================================
     VALIDAR ENVÍO A DOMICILIO
  ===================================== */

  if (delivery.method === "delivery") {
    if (!delivery.province) {
      errors["delivery.province"] = "Selecciona tu provincia.";
    } else if (
      !ECUADOR_PROVINCES.some((province) => province === delivery.province)
    ) {
      errors["delivery.province"] = "Selecciona una provincia válida.";
    }

    if (!delivery.city) {
      errors["delivery.city"] = "Ingresa tu ciudad o cantón.";
    } else if (delivery.city.length > CHECKOUT_LIMITS.cityMax) {
      errors["delivery.city"] = "La ciudad no puede superar los 80 caracteres.";
    }

    if (!delivery.address) {
      errors["delivery.address"] = "Ingresa la dirección de entrega.";
    } else if (
      delivery.address.length < CHECKOUT_LIMITS.addressMin ||
      delivery.address.length > CHECKOUT_LIMITS.addressMax
    ) {
      errors["delivery.address"] =
        "La dirección debe contener entre 5 y 250 caracteres.";
    }

    if (delivery.reference.length > CHECKOUT_LIMITS.referenceMax) {
      errors["delivery.reference"] =
        "La referencia no puede superar los 200 caracteres.";
    }
  }

  /* =====================================
     VALIDAR MÉTODO DE PAGO
  ===================================== */

  if (!isValidPaymentMethod(paymentMethod)) {
    errors.paymentMethod = "Selecciona una preferencia de pago.";
  }

  /* =====================================
     VALIDAR OBSERVACIONES
  ===================================== */

  if (notes.length > CHECKOUT_LIMITS.notesMax) {
    errors.notes = "Las observaciones no pueden superar los 500 caracteres.";
  }

  /* =====================================
     VALIDAR POLÍTICAS
  ===================================== */

  if (!acceptedPolicies) {
    errors.acceptedPolicies =
      "Debes aceptar las políticas comerciales para continuar.";
  }

  /* =====================================
     RESULTADO
  ===================================== */

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}
