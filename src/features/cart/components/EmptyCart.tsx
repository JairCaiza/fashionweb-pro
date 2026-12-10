import { Link } from "react-router-dom";

import { ShoppingBag, ArrowRight, Heart } from "lucide-react";

import { ROUTES } from "../../../config/routes.config";

/* =========================================
   PROPIEDADES
========================================= */

interface EmptyCartProps {
  compact?: boolean;
  onNavigate?: () => void;
}

/* =========================================
   CARRITO VACÍO
========================================= */

export default function EmptyCart({
  compact = false,
  onNavigate,
}: EmptyCartProps) {
  return (
    <section
      className={`flex flex-col items-center justify-center rounded-3xl border border-[#E8DFD2] bg-white px-6 text-center ${
        compact ? "py-12" : "min-h-[420px] py-16"
      }`}
    >
      {/* Icono principal */}

      <div className="relative mb-7">
        <div className="flex h-28 w-28 items-center justify-center rounded-full bg-[#F3E7D5] text-[#AD3658]">
          <ShoppingBag size={52} strokeWidth={1.3} />
        </div>

        <div className="absolute -bottom-1 -right-1 flex h-10 w-10 items-center justify-center rounded-full border-4 border-white bg-[#78518C] text-white">
          <Heart size={17} />
        </div>
      </div>

      {/* Información */}

      <p className="mb-3 text-xs font-bold uppercase tracking-widest text-[#AD3658]">
        Tu estilo comienza aquí
      </p>

      <h2 className="text-2xl font-extrabold text-[#352B3C] sm:text-3xl">
        Tu bolsa está vacía
      </h2>

      <p className="mt-4 max-w-md text-sm leading-relaxed text-[#756B72]">
        Descubre prendas que expresan tu personalidad, accesorios únicos y
        colecciones inspiradas en nuestra identidad cultural.
      </p>

      {/* Acciones */}

      <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row">
        <Link
          to={ROUTES.CATALOG}
          onClick={onNavigate}
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#AD3658] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#8E2946]"
        >
          Explorar catálogo
          <ArrowRight size={17} />
        </Link>

        <Link
          to={ROUTES.WISHLIST}
          onClick={onNavigate}
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-[#E8DFD2] px-6 py-3 text-sm font-bold text-[#78518C] transition-colors hover:border-[#78518C]"
        >
          <Heart size={17} />
          Mis favoritos
        </Link>
      </div>
    </section>
  );
}
