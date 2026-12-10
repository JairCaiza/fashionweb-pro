import { businessConfig } from "../../../config/business.config";

import { contactSubjects } from "../data/contact.data";

import type { ContactFormData, ContactResult } from "../types/contact.types";

import {
  normalizeContactText,
  normalizeContactPhone,
  validateContactForm,
  hasContactErrors,
} from "../utils/contact-validation.utils";

/* =========================================
   SERVICIO DE CONTACTO
========================================= */

export function getBusinessWhatsApp(): string {
  const phone = normalizeContactPhone(businessConfig.contact.whatsapp);

  if (!/^\+?[1-9]\d{7,14}$/.test(phone)) {
    return "";
  }

  return phone.replace(/^\+/, "");
}

/* =========================================
   VERIFICAR CONFIGURACIÓN
========================================= */

export function isContactConfigured(): boolean {
  return Boolean(getBusinessWhatsApp());
}

/* =========================================
   GENERAR ENLACE DE WHATSAPP
========================================= */

export function buildWhatsAppUrl(message: string): string | null {
  const phone = getBusinessWhatsApp();

  if (!phone) {
    return null;
  }

  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

/* =========================================
   CONSTRUIR MENSAJE DE CONTACTO
========================================= */

export function buildContactMessage(form: ContactFormData): string {
  const subject = contactSubjects.find((item) => item.value === form.subject);

  const fullName = normalizeContactText(form.fullName);

  const phone = normalizeContactPhone(form.phone);

  const email = form.email.trim();

  const lines = [
    `Hola, ${businessConfig.name}.`,
    "",
    "Me gustaría realizar una consulta.",
    "",
    "*DATOS DE CONTACTO*",
    `Nombre: ${fullName}`,
    `Teléfono: ${phone}`,
  ];

  if (email) {
    lines.push(`Correo: ${email}`);
  }

  lines.push(
    "",
    "*MOTIVO DE CONSULTA*",
    subject?.label ?? "Información general",
    "",
    "*MENSAJE*",
    form.message.trim(),
    "",
    "Consulta generada desde la página web.",
  );

  return lines.join("\n");
}

/* =========================================
   PREPARAR CONSULTA
========================================= */

export function prepareContactRequest(form: ContactFormData): ContactResult {
  const errors = validateContactForm(form);

  if (hasContactErrors(errors)) {
    return {
      success: false,
      message: "Revisa los campos del formulario.",
      errors,
    };
  }

  const message = buildContactMessage(form);

  const whatsappUrl = buildWhatsAppUrl(message);

  if (!whatsappUrl) {
    return {
      success: false,
      message: "El canal de WhatsApp todavía no está configurado.",
    };
  }

  return {
    success: true,
    whatsappUrl,
    message: "Tu consulta está preparada. Confirma el envío desde WhatsApp.",
  };
}
