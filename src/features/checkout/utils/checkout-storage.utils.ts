import { createInitialCheckoutForm } from "../types/checkout.types";

import type {
  CheckoutDraft,
  CheckoutFormData,
  CheckoutStorage,
} from "../types/checkout.types";

import {
  isValidDeliveryMethod,
  isValidPaymentMethod,
} from "./checkout-validation.utils";

/* =========================================
   CONFIGURACIÓN DEL ALMACENAMIENTO
========================================= */

export const CHECKOUT_STORAGE_KEY = "fashionweb-pro:checkout";

export const CHECKOUT_STORAGE_VERSION = 1;

/* =========================================
   VALIDAR BORRADOR ALMACENADO
========================================= */

function isValidCheckoutDraft(value: unknown): value is CheckoutDraft {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  const draft = value as Record<string, unknown>;

  return (
    isValidDeliveryMethod(draft.deliveryMethod) &&
    isValidPaymentMethod(draft.paymentMethod)
  );
}

/* =========================================
   VALIDAR ESTRUCTURA ALMACENADA
========================================= */

function isValidCheckoutStorage(value: unknown): value is CheckoutStorage {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  const storage = value as Record<string, unknown>;

  return (
    storage.version === CHECKOUT_STORAGE_VERSION &&
    isValidCheckoutDraft(storage.draft)
  );
}

/* =========================================
   CARGAR BORRADOR
========================================= */

export function loadCheckoutDraft(): CheckoutDraft | null {
  if (typeof window === "undefined") {
    return null;
  }

  try {
    const storedValue = window.sessionStorage.getItem(CHECKOUT_STORAGE_KEY);

    if (!storedValue) {
      return null;
    }

    const parsed: unknown = JSON.parse(storedValue);

    if (!isValidCheckoutStorage(parsed)) {
      return null;
    }

    return parsed.draft;
  } catch {
    return null;
  }
}

/* =========================================
   GUARDAR BORRADOR
========================================= */

export function saveCheckoutDraft(form: CheckoutFormData): boolean {
  if (typeof window === "undefined") {
    return false;
  }

  if (
    !isValidDeliveryMethod(form.delivery.method) ||
    !isValidPaymentMethod(form.paymentMethod)
  ) {
    return false;
  }

  const storage: CheckoutStorage = {
    version: CHECKOUT_STORAGE_VERSION,

    draft: {
      deliveryMethod: form.delivery.method,
      paymentMethod: form.paymentMethod,
    },
  };

  try {
    window.sessionStorage.setItem(
      CHECKOUT_STORAGE_KEY,
      JSON.stringify(storage),
    );

    return true;
  } catch {
    return false;
  }
}

/* =========================================
   ELIMINAR BORRADOR
========================================= */

export function clearCheckoutDraft(): boolean {
  if (typeof window === "undefined") {
    return false;
  }

  try {
    window.sessionStorage.removeItem(CHECKOUT_STORAGE_KEY);

    return true;
  } catch {
    return false;
  }
}

/* =========================================
   RESTAURAR FORMULARIO INICIAL
========================================= */

export function restoreCheckoutForm(): CheckoutFormData {
  const initialForm = createInitialCheckoutForm();

  const draft = loadCheckoutDraft();

  if (!draft) {
    return initialForm;
  }

  return {
    ...initialForm,

    delivery: {
      ...initialForm.delivery,
      method: draft.deliveryMethod,
    },

    paymentMethod: draft.paymentMethod,
  };
}
