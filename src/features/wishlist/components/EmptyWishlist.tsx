import { Link } from "react-router-dom";

import { Heart, ArrowRight, ShoppingBag } from "lucide-react";

import { ROUTES } from "../../../config/routes.config";

/* =========================================
   COMPONENTE PRINCIPAL
========================================= */

export default function EmptyWishlist() {
  return (
    <section className="flex min-h-[420px] items-center justify-center rounded-3xl border border-dashed border-[#E8DFD2] bg-white px-5 py-12 sm:py-16">
      <div className="mx-auto max-w-md space-y-6 text-center">
        {/* Icono principal */}

        <div className="relative mx-auto flex h-28 w-28 items-center justify-center rounded-full bg-[#F3E7D5]/70">
          <Heart
            size={52}
            strokeWidth={1.3}
            className="text-[#AD3658]"
            aria-hidden="true"
          />

          <div className="absolute -bottom-1 -right-1 flex h-10 w-10 items-center justify-center rounded-full border-4 border-white bg-[#78518C] text-white">
            <ShoppingBag size={17} aria-hidden="true" />
          </div>
        </div>

        {/* Mensaje */}

        <div className="space-y-3">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#AD3658]">
            Tu estilo comienza aquí
          </p>

          <h2 className="text-2xl font-extrabold text-[#352B3C] sm:text-3xl">
            Todavía no tienes favoritos
          </h2>

          <p className="text-sm leading-relaxed text-[#756B72]">
            Descubre nuestras prendas, accesorios y colecciones. Guarda los
            productos que más te gusten pulsando el corazón.
          </p>
        </div>

        {/* Acción principal */}

        <Link
          to={ROUTES.CATALOG}
          className="inline-flex min-h-12 items-center justify-center gap-3 rounded-xl bg-[#AD3658] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#8E2946]"
        >
          Explorar catálogo
          <ArrowRight size={18} aria-hidden="true" />
        </Link>

        {/* Acción secundaria */}

        <div>
          <Link
            to={ROUTES.HOME}
            className="text-sm font-semibold text-[#756B72] transition-colors hover:text-[#AD3658]"
          >
            Volver al inicio
          </Link>
        </div>
      </div>
    </section>
  );
}
