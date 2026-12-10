import { FileText, Info } from "lucide-react";

import { CHECKOUT_LIMITS } from "../utils/checkout-validation.utils";

/* =========================================
   PROPIEDADES
========================================= */

interface OrderNotesProps {
  value: string;
  error?: string;
  onChange: (notes: string) => void;
}

/* =========================================
   OBSERVACIONES DEL PEDIDO
========================================= */

export default function OrderNotes({
  value,
  error,
  onChange,
}: OrderNotesProps) {
  const maxLength = CHECKOUT_LIMITS.notesMax;

  const characterCount = value.length;

  const isNearLimit = characterCount >= maxLength * 0.9;

  return (
    <section
      aria-labelledby="order-notes-title"
      className="rounded-2xl border border-border bg-surface p-5 shadow-soft sm:p-7"
    >
      {/* Encabezado */}

      <div className="mb-6 flex items-start gap-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary-light text-primary">
          <FileText size={23} aria-hidden="true" />
        </div>

        <div>
          <h2
            id="order-notes-title"
            className="font-heading text-lg font-bold text-text sm:text-xl"
          >
            Observaciones adicionales
          </h2>

          <p className="mt-1 text-sm leading-relaxed text-text-muted">
            Cuéntanos si necesitas alguna personalización o tienes instrucciones
            especiales.
          </p>
        </div>
      </div>

      {/* Campo de observaciones */}

      <label
        htmlFor="checkout-notes"
        className="mb-2 block text-sm font-semibold text-text"
      >
        Instrucciones del pedido
        <span className="ml-2 text-xs font-normal text-text-muted">
          (Opcional)
        </span>
      </label>

      <textarea
        id="checkout-notes"
        name="notes"
        rows={5}
        maxLength={maxLength}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Ej. Necesito una talla personalizada, bordado especial o una fecha específica de entrega..."
        aria-invalid={Boolean(error)}
        aria-describedby={
          error
            ? "checkout-notes-error checkout-notes-counter"
            : "checkout-notes-counter"
        }
        className={`w-full resize-y rounded-xl border bg-background px-4 py-3.5 text-sm leading-relaxed text-text outline-none transition-colors placeholder:text-text-muted/70 focus:ring-2 ${
          error
            ? "border-error focus:border-error focus:ring-error/10"
            : "border-border focus:border-primary focus:ring-primary/10"
        }`}
      />

      {/* Contador */}

      <div className="mt-2 flex items-start justify-between gap-3">
        <div>
          {error && (
            <p
              id="checkout-notes-error"
              role="alert"
              className="text-xs font-medium text-error"
            >
              {error}
            </p>
          )}
        </div>

        <span
          id="checkout-notes-counter"
          className={`shrink-0 text-xs font-medium ${
            isNearLimit ? "text-primary" : "text-text-muted"
          }`}
        >
          {characterCount} / {maxLength}
        </span>
      </div>

      {/* Información adicional */}

      <div className="mt-5 flex items-start gap-3 rounded-xl bg-surface-alt p-4">
        <Info
          size={19}
          aria-hidden="true"
          className="mt-0.5 shrink-0 text-primary"
        />

        <p className="text-xs leading-relaxed text-text-muted">
          Las solicitudes de personalización están sujetas a confirmación y
          podrían modificar el precio final o el tiempo de elaboración. No
          incluyas contraseñas ni información bancaria.
        </p>
      </div>
    </section>
  );
}
