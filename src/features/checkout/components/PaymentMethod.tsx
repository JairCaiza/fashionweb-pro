import {
  Wallet,
  Landmark,
  Banknote,
  MessageCircle,
  CheckCircle2,
  ShieldCheck,
} from "lucide-react";

import { PAYMENT_OPTIONS } from "../types/checkout.types";

import type { PaymentMethod as PaymentMethodType } from "../types/checkout.types";

/* =========================================
   PROPIEDADES
========================================= */

interface PaymentMethodProps {
  value: PaymentMethodType;
  error?: string;
  onChange: (method: PaymentMethodType) => void;
}

/* =========================================
   ICONOS DE MÉTODOS DE PAGO
========================================= */

const paymentIcons = {
  bank_transfer: Landmark,
  cash: Banknote,
  to_confirm: MessageCircle,
};

/* =========================================
   COMPONENTE PRINCIPAL
========================================= */

export default function PaymentMethod({
  value,
  error,
  onChange,
}: PaymentMethodProps) {
  return (
    <section
      aria-labelledby="payment-method-title"
      className="rounded-2xl border border-border bg-surface p-5 shadow-soft sm:p-7"
    >
      {/* Encabezado */}

      <div className="mb-6 flex items-start gap-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary-light text-primary">
          <Wallet size={24} aria-hidden="true" />
        </div>

        <div>
          <h2
            id="payment-method-title"
            className="font-heading text-lg font-bold text-text sm:text-xl"
          >
            Preferencia de pago
          </h2>

          <p className="mt-1 text-sm leading-relaxed text-text-muted">
            Selecciona cómo prefieres coordinar el pago de tu pedido.
          </p>
        </div>
      </div>

      {/* Opciones */}

      <fieldset aria-describedby={error ? "checkout-payment-error" : undefined}>
        <legend className="sr-only">Selecciona una preferencia de pago</legend>

        <div className="space-y-3">
          {PAYMENT_OPTIONS.map((option) => {
            const Icon = paymentIcons[option.value];

            const isSelected = value === option.value;

            return (
              <label
                key={option.value}
                className={`flex cursor-pointer items-start gap-4 rounded-xl border-2 p-4 transition-colors focus-within:ring-2 focus-within:ring-primary/30 ${
                  isSelected
                    ? "border-primary bg-primary-light"
                    : "border-border bg-background hover:border-primary/50"
                }`}
              >
                <input
                  type="radio"
                  name="paymentMethod"
                  value={option.value}
                  checked={isSelected}
                  onChange={() => onChange(option.value)}
                  className="sr-only"
                />

                <div
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
                    isSelected
                      ? "bg-primary text-white"
                      : "bg-surface-alt text-text-muted"
                  }`}
                >
                  <Icon size={22} aria-hidden="true" />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-sm font-bold text-text">{option.label}</p>

                  <p className="mt-1 text-xs leading-relaxed text-text-muted">
                    {option.description}
                  </p>
                </div>

                {isSelected ? (
                  <CheckCircle2
                    size={21}
                    aria-hidden="true"
                    className="shrink-0 text-primary"
                  />
                ) : (
                  <span
                    aria-hidden="true"
                    className="h-5 w-5 shrink-0 rounded-full border-2 border-border"
                  />
                )}
              </label>
            );
          })}
        </div>

        {error && (
          <p
            id="checkout-payment-error"
            role="alert"
            className="mt-3 text-xs font-medium text-error"
          >
            {error}
          </p>
        )}
      </fieldset>

      {/* Información comercial */}

      <div className="mt-6 flex items-start gap-3 rounded-xl border border-border bg-background p-4">
        <ShieldCheck
          size={21}
          aria-hidden="true"
          className="mt-0.5 shrink-0 text-success"
        />

        <div>
          <p className="text-sm font-semibold text-text">
            No se realizará ningún cobro ahora
          </p>

          <p className="mt-1 text-xs leading-relaxed text-text-muted">
            El negocio confirmará las formas de pago disponibles y las
            instrucciones necesarias mediante WhatsApp.
          </p>
        </div>
      </div>
    </section>
  );
}
