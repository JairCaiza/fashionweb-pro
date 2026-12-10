import { ShoppingBag, ArrowRight, Heart } from "lucide-react";

import { Link } from "react-router-dom";

import { ROUTES } from "../../../config/routes.config";

/* =========================================
   CHECKOUT VACÍO
========================================= */

export default function EmptyCheckout() {
  return (
    <section
      aria-labelledby="empty-checkout-title"
      className="relative overflow-hidden rounded-3xl border border-border bg-surface px-6 py-16 text-center shadow-soft sm:px-10 lg:py-24"
    >
      {/* Decoración */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-20 -top-20 h-56 w-56 rounded-full bg-primary/5"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -right-20 h-64 w-64 rounded-full bg-primary/5"
      />

      <div className="relative mx-auto max-w-lg">
        {/* Icono */}

        <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-primary-light text-primary">
          <ShoppingBag size={43} strokeWidth={1.5} aria-hidden="true" />
        </div>

        {/* Contenido */}

        <p className="mt-7 text-xs font-bold uppercase tracking-[0.2em] text-primary">
          Descubre tu próximo estilo
        </p>

        <h2
          id="empty-checkout-title"
          className="mt-3 font-heading text-2xl font-bold text-text sm:text-3xl"
        >
          Tu bolsa todavía está vacía
        </h2>

        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-text-muted sm:text-base">
          Agrega tus prendas, accesorios o productos favoritos antes de
          finalizar una solicitud de compra.
        </p>

        {/* Acciones */}

        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            to={ROUTES.CATALOG}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-4 text-sm font-bold text-white transition-colors hover:bg-primary/90"
          >
            Explorar catálogo
            <ArrowRight size={18} aria-hidden="true" />
          </Link>

          <Link
            to={ROUTES.WISHLIST}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-background px-6 py-4 text-sm font-semibold text-text transition-colors hover:border-primary hover:text-primary"
          >
            <Heart size={18} aria-hidden="true" />
            Ver favoritos
          </Link>
        </div>
      </div>
    </section>
  );
}
