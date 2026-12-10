import { useCallback, useEffect, useState } from "react";

import { useCart } from "../../cart/hooks/useCart";

import type {
  CustomerData,
  DeliveryData,
  DeliveryMethod,
  PaymentMethod,
  CheckoutErrors,
  CheckoutField,
  CheckoutFormData,
  CheckoutResult,
  CheckoutStatus,
} from "../types/checkout.types";

import { createInitialCheckoutForm } from "../types/checkout.types";

import {
  normalizeCheckoutForm,
  validateCheckout,
} from "../utils/checkout-validation.utils";

import {
  restoreCheckoutForm,
  saveCheckoutDraft,
} from "../utils/checkout-storage.utils";

import { checkoutService } from "../services/checkout.service";

/* =========================================
   HOOK PRINCIPAL DEL CHECKOUT
========================================= */

export function useCheckout() {
  /* =====================================
     CARRITO GLOBAL
  ===================================== */

  const { products, summary, totalItems, totalLines, isEmpty } = useCart();

  /* =====================================
     ESTADOS DEL FORMULARIO
  ===================================== */

  const [form, setForm] = useState<CheckoutFormData>(restoreCheckoutForm);

  const [errors, setErrors] = useState<CheckoutErrors>({});

  const [hasSubmitted, setHasSubmitted] = useState(false);

  const [status, setStatus] = useState<CheckoutStatus>("idle");

  const [message, setMessage] = useState<string | null>(null);

  /* =====================================
     PERSISTENCIA TEMPORAL
  ===================================== */

  useEffect(() => {
    saveCheckoutDraft(form);
  }, [form]);

  /* =====================================
     LIMPIAR ESTADO DEL PROCESAMIENTO
  ===================================== */

  const clearSubmissionState = useCallback(() => {
    setStatus("idle");
    setMessage(null);
  }, []);

  /* =====================================
     LIMPIAR ERROR INDIVIDUAL
  ===================================== */

  const clearFieldError = useCallback(
    (field: CheckoutField) => {
      setErrors((previous) => {
        if (!previous[field]) {
          return previous;
        }

        const next = { ...previous };

        delete next[field];

        return next;
      });

      clearSubmissionState();
    },
    [clearSubmissionState],
  );

  /* =====================================
     ACTUALIZAR DATOS DEL CLIENTE
  ===================================== */

  const updateCustomer = useCallback(
    <K extends keyof CustomerData>(field: K, value: CustomerData[K]) => {
      setForm((previous) => ({
        ...previous,

        customer: {
          ...previous.customer,
          [field]: value,
        },
      }));

      clearFieldError(`customer.${field}`);
    },
    [clearFieldError],
  );

  /* =====================================
     ACTUALIZAR DATOS DE ENTREGA
  ===================================== */

  const updateDelivery = useCallback(
    <K extends Exclude<keyof DeliveryData, "method">>(
      field: K,
      value: DeliveryData[K],
    ) => {
      setForm((previous) => ({
        ...previous,

        delivery: {
          ...previous.delivery,
          [field]: value,
        },
      }));

      clearFieldError(`delivery.${field}`);
    },
    [clearFieldError],
  );

  /* =====================================
     CAMBIAR MODALIDAD DE ENTREGA
  ===================================== */

  const setDeliveryMethod = useCallback(
    (method: DeliveryMethod) => {
      setForm((previous) => ({
        ...previous,

        delivery: {
          ...previous.delivery,
          method,
        },
      }));

      setErrors((previous) => {
        const next = { ...previous };

        delete next["delivery.method"];
        delete next["delivery.province"];
        delete next["delivery.city"];
        delete next["delivery.address"];
        delete next["delivery.reference"];

        return next;
      });

      clearSubmissionState();
    },
    [clearSubmissionState],
  );

  /* =====================================
     CAMBIAR PREFERENCIA DE PAGO
  ===================================== */

  const setPaymentMethod = useCallback(
    (paymentMethod: PaymentMethod) => {
      setForm((previous) => ({
        ...previous,
        paymentMethod,
      }));

      clearFieldError("paymentMethod");
    },
    [clearFieldError],
  );

  /* =====================================
     ACTUALIZAR OBSERVACIONES
  ===================================== */

  const setNotes = useCallback(
    (notes: string) => {
      setForm((previous) => ({
        ...previous,
        notes,
      }));

      clearFieldError("notes");
    },
    [clearFieldError],
  );

  /* =====================================
     ACEPTAR POLÍTICAS COMERCIALES
  ===================================== */

  const setAcceptedPolicies = useCallback(
    (acceptedPolicies: boolean) => {
      setForm((previous) => ({
        ...previous,
        acceptedPolicies,
      }));

      clearFieldError("acceptedPolicies");
    },
    [clearFieldError],
  );

  /* =====================================
     VALIDAR FORMULARIO
  ===================================== */

  const validateForm = useCallback(() => {
    setHasSubmitted(true);

    const result = validateCheckout(form, totalItems);

    setErrors(result.errors);

    return result;
  }, [form, totalItems]);

  /* =====================================
     OBTENER FORMULARIO NORMALIZADO
  ===================================== */

  const getNormalizedForm = useCallback(() => {
    return normalizeCheckoutForm(form);
  }, [form]);

  /* =====================================
     PREPARAR PEDIDO
  ===================================== */

  const prepareOrder = useCallback((): CheckoutResult => {
    setHasSubmitted(true);
    setStatus("validating");
    setMessage(null);

    const result = checkoutService.createOrder({
      form,
      products,
    });

    if (!result.success) {
      setErrors(result.errors ?? {});
      setStatus("error");
      setMessage(result.message);

      return result;
    }

    setErrors({});
    setStatus("ready");

    setMessage(
      "Tu solicitud está preparada. Revisa y envía el mensaje desde WhatsApp.",
    );

    return result;
  }, [form, products]);

  /* =====================================
     ABRIR WHATSAPP
  ===================================== */

  const submitOrder = useCallback(() => {
    const result = prepareOrder();

    if (!result.success) {
      return result;
    }

    // Abrir WhatsApp sin permitir acceso
    // a la ventana original.

    window.open(result.whatsappUrl, "_blank", "noopener,noreferrer");

    return result;
  }, [prepareOrder]);

  /* =====================================
     LIMPIAR ERRORES
  ===================================== */

  const clearErrors = useCallback(() => {
    setErrors({});
    clearSubmissionState();
  }, [clearSubmissionState]);

  /* =====================================
     RESTABLECER FORMULARIO
  ===================================== */

  const resetForm = useCallback(() => {
    setForm(createInitialCheckoutForm());

    setErrors({});

    setHasSubmitted(false);

    setStatus("idle");

    setMessage(null);
  }, []);

  /* =====================================
     VALORES DERIVADOS
  ===================================== */

  const isDelivery = form.delivery.method === "delivery";

  const isPickup = form.delivery.method === "pickup";

  const hasErrors = Object.keys(errors).length > 0;

  const isConfigured = checkoutService.isConfigured();

  const canSubmit = !isEmpty && isConfigured && status !== "validating";

  /* =====================================
     INTERFAZ PÚBLICA DEL HOOK
  ===================================== */

  return {
    // Formulario.

    form,
    errors,

    // Carrito.

    products,
    summary,
    totalItems,
    totalLines,
    isEmpty,

    // Estado.

    status,
    message,
    hasSubmitted,
    hasErrors,

    // Valores derivados.

    isDelivery,
    isPickup,
    isConfigured,
    canSubmit,

    // Actualización de campos.

    updateCustomer,
    updateDelivery,

    setDeliveryMethod,
    setPaymentMethod,
    setNotes,
    setAcceptedPolicies,

    // Validación.

    validateForm,
    getNormalizedForm,

    // Procesamiento comercial.

    prepareOrder,
    submitOrder,

    // Limpieza.

    clearFieldError,
    clearErrors,
    resetForm,
  };
}
