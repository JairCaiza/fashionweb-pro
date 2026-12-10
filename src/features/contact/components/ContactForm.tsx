import type { FormEvent } from "react";

import {
  MessageCircle,
  Send,
  AlertCircle,
  CheckCircle,
  RotateCcw,
  ShieldCheck,
} from "lucide-react";

import { Link } from "react-router-dom";

import { ROUTES } from "../../../config/routes.config";

import { contactSubjects } from "../data/contact.data";

import type { ContactFormData } from "../types/contact.types";

import { useContact } from "../hooks/useContact";

/* =========================================
   ESTILOS REUTILIZABLES
========================================= */

function getInputClass(hasError: boolean) {
  return [
    "w-full rounded-xl border bg-background px-4 py-3",
    "text-sm text-text outline-none transition-colors",
    "placeholder:text-text-muted/70",
    "focus:border-primary focus:ring-2 focus:ring-primary/10",
    hasError ? "border-red-500" : "border-border",
  ].join(" ");
}

const labelClass = "mb-2 block text-sm font-semibold text-text";

/* =========================================
   MENSAJE DE ERROR
========================================= */

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;

  return (
    <p
      id={id}
      className="mt-2 flex items-start gap-2 text-xs font-medium text-red-600"
    >
      <AlertCircle size={14} className="shrink-0" aria-hidden="true" />

      {message}
    </p>
  );
}

/* =========================================
   FORMULARIO
========================================= */

export default function ContactForm() {
  const {
    form,
    errors,
    feedback,
    status,
    isConfigured,
    updateField,
    resetForm,
    submitContact,
  } = useContact();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    submitContact();
  }

  return (
    <section
      aria-labelledby="contact-form-title"
      className="rounded-3xl border border-border bg-surface p-6 shadow-soft sm:p-8 lg:p-10"
    >
      {/* ENCABEZADO */}

      <div className="mb-8">
        <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-light text-primary">
          <MessageCircle size={28} aria-hidden="true" />
        </div>

        <h2
          id="contact-form-title"
          className="font-heading text-2xl font-bold text-text sm:text-3xl"
        >
          Envíanos un mensaje
        </h2>

        <p className="mt-3 text-sm leading-relaxed text-text-muted">
          Completa el formulario y continúa tu consulta directamente mediante
          WhatsApp.
        </p>

        <p className="mt-3 text-xs text-text-muted">
          Los campos marcados con * son obligatorios.
        </p>
      </div>

      {/* FORMULARIO */}

      <form noValidate onSubmit={handleSubmit} className="space-y-6">
        <div className="grid gap-6 sm:grid-cols-2">
          {/* NOMBRE */}

          <div>
            <label htmlFor="contact-name" className={labelClass}>
              Nombre completo *
            </label>

            <input
              id="contact-name"
              name="fullName"
              type="text"
              autoComplete="name"
              required
              maxLength={100}
              value={form.fullName}
              onChange={(event) => updateField("fullName", event.target.value)}
              placeholder="Tu nombre completo"
              aria-invalid={Boolean(errors.fullName)}
              aria-describedby={
                errors.fullName ? "contact-name-error" : undefined
              }
              className={getInputClass(Boolean(errors.fullName))}
            />

            <FieldError id="contact-name-error" message={errors.fullName} />
          </div>

          {/* TELÉFONO */}

          <div>
            <label htmlFor="contact-phone" className={labelClass}>
              Teléfono *
            </label>

            <input
              id="contact-phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              required
              maxLength={25}
              value={form.phone}
              onChange={(event) => updateField("phone", event.target.value)}
              placeholder="0991234567"
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={
                errors.phone ? "contact-phone-error" : undefined
              }
              className={getInputClass(Boolean(errors.phone))}
            />

            <FieldError id="contact-phone-error" message={errors.phone} />
          </div>
        </div>

        {/* CORREO */}

        <div>
          <label htmlFor="contact-email" className={labelClass}>
            Correo electrónico (opcional)
          </label>

          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            maxLength={254}
            value={form.email}
            onChange={(event) => updateField("email", event.target.value)}
            placeholder="correo@ejemplo.com"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
            className={getInputClass(Boolean(errors.email))}
          />

          <FieldError id="contact-email-error" message={errors.email} />
        </div>

        {/* MOTIVO */}

        <div>
          <label htmlFor="contact-subject" className={labelClass}>
            Motivo de consulta *
          </label>

          <select
            id="contact-subject"
            name="subject"
            required
            value={form.subject}
            onChange={(event) =>
              updateField(
                "subject",
                event.target.value as ContactFormData["subject"],
              )
            }
            aria-invalid={Boolean(errors.subject)}
            aria-describedby={
              errors.subject ? "contact-subject-error" : undefined
            }
            className={getInputClass(Boolean(errors.subject))}
          >
            <option value="">Selecciona una opción</option>

            {contactSubjects.map((subject) => (
              <option key={subject.value} value={subject.value}>
                {subject.label}
              </option>
            ))}
          </select>

          <FieldError id="contact-subject-error" message={errors.subject} />
        </div>

        {/* MENSAJE */}

        <div>
          <label htmlFor="contact-message" className={labelClass}>
            Mensaje *
          </label>

          <textarea
            id="contact-message"
            name="message"
            required
            rows={6}
            maxLength={1000}
            value={form.message}
            onChange={(event) => updateField("message", event.target.value)}
            placeholder="Cuéntanos en qué podemos ayudarte..."
            aria-invalid={Boolean(errors.message)}
            aria-describedby={
              errors.message
                ? "contact-message-error contact-counter"
                : "contact-counter"
            }
            className={`${getInputClass(Boolean(errors.message))} resize-y`}
          />

          <div className="mt-2 flex justify-between gap-3">
            <FieldError id="contact-message-error" message={errors.message} />

            <span
              id="contact-counter"
              className="ml-auto text-xs text-text-muted"
            >
              {form.message.length}/1000
            </span>
          </div>
        </div>

        {/* PRIVACIDAD */}

        <div className="rounded-xl border border-border bg-background p-4">
          <div className="flex items-start gap-3">
            <input
              id="contact-privacy"
              name="acceptedPrivacy"
              type="checkbox"
              required
              checked={form.acceptedPrivacy}
              onChange={(event) =>
                updateField("acceptedPrivacy", event.target.checked)
              }
              aria-invalid={Boolean(errors.acceptedPrivacy)}
              aria-describedby={
                errors.acceptedPrivacy ? "contact-privacy-error" : undefined
              }
              className="mt-1 h-4 w-4 shrink-0 accent-primary"
            />

            <div className="text-sm leading-relaxed text-text-muted">
              <label htmlFor="contact-privacy">
                He leído y acepto la política de privacidad.
              </label>{" "}
              <Link
                to={ROUTES.POLICIES}
                className="font-semibold text-primary hover:underline"
              >
                Consultar políticas
              </Link>
            </div>
          </div>

          <FieldError
            id="contact-privacy-error"
            message={errors.acceptedPrivacy}
          />
        </div>

        {/* ESTADO DE CONFIGURACIÓN */}

        {!isConfigured && (
          <div className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
            <AlertCircle size={20} className="shrink-0" aria-hidden="true" />
            El canal de WhatsApp todavía no está configurado.
          </div>
        )}

        {/* RESPUESTA */}

        {feedback && (
          <div
            role={status === "error" ? "alert" : "status"}
            className={`flex items-start gap-3 rounded-xl border p-4 text-sm ${
              status === "success"
                ? "border-green-200 bg-green-50 text-green-800"
                : "border-red-200 bg-red-50 text-red-700"
            }`}
          >
            {status === "success" ? (
              <CheckCircle size={20} className="shrink-0" aria-hidden="true" />
            ) : (
              <AlertCircle size={20} className="shrink-0" aria-hidden="true" />
            )}

            {feedback}
          </div>
        )}

        {/* BOTONES */}

        <div className="flex flex-col gap-3 sm:flex-row">
          <button
            type="submit"
            disabled={!isConfigured}
            className="inline-flex flex-1 items-center justify-center gap-3 rounded-xl bg-primary px-6 py-4 text-sm font-bold text-white transition-colors hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Send size={19} aria-hidden="true" />
            Enviar consulta por WhatsApp
          </button>

          <button
            type="button"
            onClick={resetForm}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-border px-5 py-4 text-sm font-semibold text-text-muted transition-colors hover:border-primary hover:text-primary"
          >
            <RotateCcw size={17} aria-hidden="true" />
            Limpiar
          </button>
        </div>

        {/* INFORMACIÓN DE PRIVACIDAD */}

        <div className="flex items-start gap-2 text-xs leading-relaxed text-text-muted">
          <ShieldCheck
            size={17}
            className="shrink-0 text-primary"
            aria-hidden="true"
          />
          Tus datos se utilizan para preparar la consulta que podrás enviar
          mediante WhatsApp.
        </div>
      </form>
    </section>
  );
}
