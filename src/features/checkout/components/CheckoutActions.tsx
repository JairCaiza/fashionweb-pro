import {
  MessageCircle,
  ShieldCheck,
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  LoaderCircle,
} from "lucide-react";

import { Link } from "react-router-dom";

import { ROUTES } from "../../../config/routes.config";

import type { CheckoutStatus } from "../types/checkout.types";

/* =========================================
   PROPIEDADES
========================================= */

interface CheckoutActionsProps {
  acceptedPolicies: boolean;
  policyError?: string;

  status: CheckoutStatus;
  message: string | null;

  isConfigured: boolean;
  canSubmit: boolean;

  whatsappUrl?: string;

  onAcceptPolicies: (accepted: boolean) => void;
}

/* =========================================
   ACCIONES DEL CHECKOUT
========================================= */

export default function CheckoutActions({
  acceptedPolicies,
  policyError,
  status,
  message,
  isConfigured,
  canSubmit,
  whatsappUrl,
  onAcceptPolicies,
}: CheckoutActionsProps) {
  const isProcessing = status === "validating";

  const isReady = status === "ready";

  const isError = status === "error";

  return (
    <section
      aria-labelledby="checkout-actions-title"
      className="rounded-2xl border border-border bg-surface p-5 shadow-soft sm:p-6"
    >
      <h2
        id="checkout-actions-title"
        className="font-heading text-lg font-bold text-text"
      >
        Finalizar solicitud
      </h2>

      <p className="mt-2 text-sm leading-relaxed text-text-muted">
        Revisa tu información antes de continuar.
      </p>

      {/* Aceptación de políticas */}

      <div
        className={`mt-5 rounded-xl border p-4 ${
          policyError
            ? "border-error bg-error/5"
            : "border-border bg-background"
        }`}
      >
        <div className="flex items-start gap-3">
          <input
            id="checkout-accepted-policies"
            name="acceptedPolicies"
            type="checkbox"
            required
            checked={acceptedPolicies}
            onChange={(event) => onAcceptPolicies(event.target.checked)}
            aria-invalid={Boolean(policyError)}
            aria-describedby={policyError ? "checkout-policy-error" : undefined}
            className="mt-1 h-5 w-5 shrink-0 cursor-pointer accent-primary"
          />

          <div className="text-sm leading-relaxed text-text">
            <label
              htmlFor="checkout-accepted-policies"
              className="cursor-pointer"
            >
              He leído y acepto las políticas comerciales del negocio.
            </label>

            <Link
              to={ROUTES.POLICIES}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center gap-1 font-semibold text-primary underline underline-offset-2"
            >
              Consultar políticas
              <ExternalLink size={13} aria-hidden="true" />
            </Link>
          </div>
        </div>

        {policyError && (
          <p
            id="checkout-policy-error"
            role="alert"
            className="mt-3 text-xs font-medium text-error"
          >
            {policyError}
          </p>
        )}
      </div>

      {/* Información de privacidad */}

      <p className="mt-4 text-xs leading-relaxed text-text-muted">
        Al continuar, los datos de tu solicitud se transferirán a WhatsApp
        mediante un enlace. Podrás revisar el mensaje antes de enviarlo al
        negocio.
      </p>

      {/* WhatsApp sin configurar */}

      {!isConfigured && (
        <div
          role="status"
          className="mt-5 flex items-start gap-3 rounded-xl border border-border bg-surface-alt p-4"
        >
          <AlertCircle
            size={20}
            aria-hidden="true"
            className="mt-0.5 shrink-0 text-primary"
          />

          <div>
            <p className="text-sm font-semibold text-text">
              Canal de pedidos no disponible
            </p>

            <p className="mt-1 text-xs leading-relaxed text-text-muted">
              El número comercial de WhatsApp todavía no está configurado.
            </p>
          </div>
        </div>
      )}

      {/* Mensajes del procesamiento */}

      {message && (
        <div
          role={isError ? "alert" : "status"}
          className={`mt-5 flex items-start gap-3 rounded-xl border p-4 ${
            isError
              ? "border-error/20 bg-error/5"
              : isReady
                ? "border-success/20 bg-success/5"
                : "border-border bg-background"
          }`}
        >
          {isReady ? (
            <CheckCircle2
              size={20}
              aria-hidden="true"
              className="shrink-0 text-success"
            />
          ) : (
            <AlertCircle
              size={20}
              aria-hidden="true"
              className={`shrink-0 ${isError ? "text-error" : "text-primary"}`}
            />
          )}

          <p className="text-xs leading-relaxed text-text">{message}</p>
        </div>
      )}

      {/* Botón principal */}

      <button
        type="submit"
        disabled={!canSubmit || isProcessing}
        className="mt-5 flex min-h-14 w-full cursor-pointer items-center justify-center gap-3 rounded-xl bg-[#287A50] px-4 py-4 text-sm font-bold text-white transition-colors hover:bg-[#216640] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#287A50] disabled:cursor-not-allowed disabled:opacity-50"
      >
        {isProcessing ? (
          <>
            <LoaderCircle
              size={21}
              aria-hidden="true"
              className="animate-spin"
            />
            Preparando solicitud...
          </>
        ) : (
          <>
            <MessageCircle size={22} aria-hidden="true" />
            Continuar por WhatsApp
          </>
        )}
      </button>

      {/* Enlace alternativo */}

      {isReady && whatsappUrl && (
        <div className="mt-4 text-center">
          <p className="text-xs text-text-muted">¿WhatsApp no se abrió?</p>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
          >
            Abrir WhatsApp nuevamente
            <ExternalLink size={14} aria-hidden="true" />
          </a>
        </div>
      )}

      {/* Información final */}

      <div className="mt-5 flex items-start justify-center gap-2 border-t border-border pt-5">
        <ShieldCheck
          size={17}
          aria-hidden="true"
          className="mt-0.5 shrink-0 text-success"
        />

        <p className="text-center text-xs leading-relaxed text-text-muted">
          Sin cobros automáticos. Tu pedido estará pendiente de confirmación
          hasta que el negocio responda.
        </p>
      </div>
    </section>
  );
}
