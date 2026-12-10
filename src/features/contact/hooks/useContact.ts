import { useState } from "react";

import { initialContactForm } from "../data/contact.data";

import type {
  ContactFormData,
  ContactFormErrors,
} from "../types/contact.types";

import {
  isContactConfigured,
  prepareContactRequest,
} from "../services/contact.service";

/* =========================================
   HOOK DE CONTACTO
========================================= */

export function useContact() {
  const [form, setForm] = useState<ContactFormData>({
    ...initialContactForm,
  });

  const [errors, setErrors] = useState<ContactFormErrors>({});

  const [feedback, setFeedback] = useState("");

  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  const isConfigured = isContactConfigured();

  /* =====================================
     ACTUALIZAR CAMPO
  ===================================== */

  function updateField<K extends keyof ContactFormData>(
    field: K,
    value: ContactFormData[K],
  ) {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));

    setErrors((previous) => {
      const next = { ...previous };

      delete next[field];

      return next;
    });

    setFeedback("");
    setStatus("idle");
  }

  /* =====================================
     LIMPIAR FORMULARIO
  ===================================== */

  function resetForm() {
    setForm({ ...initialContactForm });
    setErrors({});
    setFeedback("");
    setStatus("idle");
  }

  /* =====================================
     PREPARAR ENVÍO
  ===================================== */

  function submitContact() {
    const result = prepareContactRequest(form);

    if (!result.success) {
      setErrors(result.errors ?? {});
      setFeedback(result.message);
      setStatus("error");

      return;
    }

    setErrors({});

    window.open(result.whatsappUrl, "_blank", "noopener,noreferrer");

    setFeedback(result.message);
    setStatus("success");
  }

  return {
    form,
    errors,
    feedback,
    status,
    isConfigured,
    updateField,
    resetForm,
    submitContact,
  };
}
