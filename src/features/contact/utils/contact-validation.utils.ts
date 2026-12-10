import type {
  ContactFormData,
  ContactFormErrors,
} from "../types/contact.types";

import { contactSubjects } from "../data/contact.data";

/* =========================================
   NORMALIZACIÓN DE TEXTO
========================================= */

export function normalizeContactText(value: string): string {
  return value.trim().replace(/\s+/g, " ");
}

/* =========================================
   NORMALIZACIÓN DE TELÉFONO
========================================= */

export function normalizeContactPhone(value: string): string {
  let phone = value.trim().replace(/[\s().-]/g, "");

  if (phone.startsWith("00")) {
    phone = `+${phone.slice(2)}`;
  }

  if (/^09\d{8}$/.test(phone)) {
    return `+593${phone.slice(1)}`;
  }

  if (/^5939\d{8}$/.test(phone)) {
    return `+${phone}`;
  }

  return phone;
}

/* =========================================
   VALIDACIÓN DE NOMBRE
========================================= */

export function isValidContactName(value: string): boolean {
  const name = normalizeContactText(value);

  return (
    name.length >= 3 &&
    name.length <= 100 &&
    /^[\p{L}\p{M}\s.'’-]+$/u.test(name)
  );
}

/* =========================================
   VALIDACIÓN DE CORREO
========================================= */

export function isValidContactEmail(value: string): boolean {
  const email = value.trim();

  return email.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/* =========================================
   VALIDACIÓN DE TELÉFONO
========================================= */

export function isValidContactPhone(value: string): boolean {
  const phone = normalizeContactPhone(value);

  if (phone.startsWith("+593")) {
    return /^\+5939\d{8}$/.test(phone);
  }

  return /^\+[1-9]\d{7,14}$/.test(phone);
}

/* =========================================
   VALIDACIÓN COMPLETA DEL FORMULARIO
========================================= */

export function validateContactForm(form: ContactFormData): ContactFormErrors {
  const errors: ContactFormErrors = {};

  const fullName = normalizeContactText(form.fullName);

  const phone = form.phone.trim();

  const email = form.email.trim();

  const message = form.message.trim();

  // NOMBRE

  if (!fullName) {
    errors.fullName = "Ingresa tu nombre completo.";
  } else if (!isValidContactName(fullName)) {
    errors.fullName = "Ingresa un nombre válido.";
  }

  // TELÉFONO

  if (!phone) {
    errors.phone = "Ingresa tu número de teléfono.";
  } else if (!isValidContactPhone(phone)) {
    errors.phone = "Ingresa un número válido. Ejemplo: 0991234567.";
  }

  // CORREO OPCIONAL

  if (email && !isValidContactEmail(email)) {
    errors.email = "Ingresa un correo electrónico válido.";
  }

  // MOTIVO

  const validSubject = contactSubjects.some(
    (subject) => subject.value === form.subject,
  );

  if (!validSubject) {
    errors.subject = "Selecciona un motivo de consulta.";
  }

  // MENSAJE

  if (!message) {
    errors.message = "Escribe tu consulta.";
  } else if (message.length < 10) {
    errors.message = "El mensaje debe contener al menos 10 caracteres.";
  } else if (message.length > 1000) {
    errors.message = "El mensaje no puede superar los 1000 caracteres.";
  }

  // PRIVACIDAD

  if (!form.acceptedPrivacy) {
    errors.acceptedPrivacy = "Debes aceptar la política de privacidad.";
  }

  return errors;
}

/* =========================================
   COMPROBAR EXISTENCIA DE ERRORES
========================================= */

export function hasContactErrors(errors: ContactFormErrors): boolean {
  return Object.keys(errors).length > 0;
}
