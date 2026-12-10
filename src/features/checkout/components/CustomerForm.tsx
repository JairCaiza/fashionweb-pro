import { UserRound, Phone, Mail, LockKeyhole } from "lucide-react";

import type { CustomerData, CheckoutErrors } from "../types/checkout.types";

import { CHECKOUT_LIMITS } from "../utils/checkout-validation.utils";

/* =========================================
   PROPIEDADES
========================================= */

interface CustomerFormProps {
  customer: CustomerData;

  errors: CheckoutErrors;

  onChange: <K extends keyof CustomerData>(
    field: K,
    value: CustomerData[K],
  ) => void;
}

/* =========================================
   ESTILOS DE CAMPOS
========================================= */

function getInputClass(hasError: boolean): string {
  return `w-full rounded-xl border bg-background py-3.5 pl-11 pr-4 text-sm text-text outline-none transition-colors placeholder:text-text-muted/70 focus:ring-2 ${
    hasError
      ? "border-error focus:border-error focus:ring-error/10"
      : "border-border focus:border-primary focus:ring-primary/10"
  }`;
}

/* =========================================
   FORMULARIO DEL CLIENTE
========================================= */

export default function CustomerForm({
  customer,
  errors,
  onChange,
}: CustomerFormProps) {
  return (
    <section
      aria-labelledby="customer-form-title"
      className="rounded-2xl border border-border bg-surface p-5 shadow-soft sm:p-7"
    >
      {/* Encabezado */}

      <div className="mb-6 flex items-start gap-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary-light text-primary">
          <UserRound size={23} aria-hidden="true" />
        </div>

        <div>
          <h2
            id="customer-form-title"
            className="font-heading text-lg font-bold text-text sm:text-xl"
          >
            Datos personales
          </h2>

          <p className="mt-1 text-sm leading-relaxed text-text-muted">
            Necesitamos esta información para coordinar tu pedido.
          </p>
        </div>
      </div>

      {/* Campos */}

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {/* Nombres y apellidos */}

        <div className="sm:col-span-2">
          <label
            htmlFor="checkout-full-name"
            className="mb-2 block text-sm font-semibold text-text"
          >
            Nombres y apellidos
            <span className="ml-1 text-primary">*</span>
          </label>

          <div className="relative">
            <UserRound
              size={19}
              aria-hidden="true"
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-text-muted"
            />

            <input
              id="checkout-full-name"
              name="fullName"
              type="text"
              autoComplete="name"
              required
              maxLength={CHECKOUT_LIMITS.fullNameMax}
              value={customer.fullName}
              onChange={(event) => onChange("fullName", event.target.value)}
              placeholder="Ej. María José Pérez"
              aria-invalid={Boolean(errors["customer.fullName"])}
              aria-describedby={
                errors["customer.fullName"]
                  ? "checkout-full-name-error"
                  : undefined
              }
              className={getInputClass(Boolean(errors["customer.fullName"]))}
            />
          </div>

          {errors["customer.fullName"] && (
            <p
              id="checkout-full-name-error"
              role="alert"
              className="mt-2 text-xs font-medium text-error"
            >
              {errors["customer.fullName"]}
            </p>
          )}
        </div>

        {/* Teléfono */}

        <div>
          <label
            htmlFor="checkout-phone"
            className="mb-2 block text-sm font-semibold text-text"
          >
            Teléfono / WhatsApp
            <span className="ml-1 text-primary">*</span>
          </label>

          <div className="relative">
            <Phone
              size={18}
              aria-hidden="true"
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-text-muted"
            />

            <input
              id="checkout-phone"
              name="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              required
              maxLength={25}
              value={customer.phone}
              onChange={(event) => onChange("phone", event.target.value)}
              placeholder="0991234567"
              aria-invalid={Boolean(errors["customer.phone"])}
              aria-describedby={
                errors["customer.phone"]
                  ? "checkout-phone-error"
                  : "checkout-phone-help"
              }
              className={getInputClass(Boolean(errors["customer.phone"]))}
            />
          </div>

          {errors["customer.phone"] ? (
            <p
              id="checkout-phone-error"
              role="alert"
              className="mt-2 text-xs font-medium text-error"
            >
              {errors["customer.phone"]}
            </p>
          ) : (
            <p
              id="checkout-phone-help"
              className="mt-2 text-xs text-text-muted"
            >
              Utilizaremos este número para contactarte.
            </p>
          )}
        </div>

        {/* Correo electrónico */}

        <div>
          <label
            htmlFor="checkout-email"
            className="mb-2 block text-sm font-semibold text-text"
          >
            Correo electrónico
            <span className="ml-1 text-xs font-normal text-text-muted">
              (Opcional)
            </span>
          </label>

          <div className="relative">
            <Mail
              size={19}
              aria-hidden="true"
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-text-muted"
            />

            <input
              id="checkout-email"
              name="email"
              type="email"
              autoComplete="email"
              maxLength={CHECKOUT_LIMITS.emailMax}
              value={customer.email}
              onChange={(event) => onChange("email", event.target.value)}
              placeholder="correo@ejemplo.com"
              aria-invalid={Boolean(errors["customer.email"])}
              aria-describedby={
                errors["customer.email"] ? "checkout-email-error" : undefined
              }
              className={getInputClass(Boolean(errors["customer.email"]))}
            />
          </div>

          {errors["customer.email"] && (
            <p
              id="checkout-email-error"
              role="alert"
              className="mt-2 text-xs font-medium text-error"
            >
              {errors["customer.email"]}
            </p>
          )}
        </div>
      </div>

      {/* Información de privacidad */}

      <div className="mt-6 flex items-start gap-3 rounded-xl border border-border bg-background p-4">
        <LockKeyhole
          size={18}
          aria-hidden="true"
          className="mt-0.5 shrink-0 text-success"
        />

        <p className="text-xs leading-relaxed text-text-muted">
          Tus datos se incluirán en el mensaje de WhatsApp para coordinar tu
          compra. No se guardarán permanentemente en el almacenamiento local de
          esta página.
        </p>
      </div>
    </section>
  );
}
