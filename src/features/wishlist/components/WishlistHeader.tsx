import { Link } from "react-router-dom";

import { Home, ChevronRight, Heart } from "lucide-react";

import { ROUTES } from "../../../config/routes.config";

/* =========================================
   PROPIEDADES
========================================= */

interface WishlistHeaderProps {
  totalItems: number;
}

/* =========================================
   COMPONENTE PRINCIPAL
========================================= */

export default function WishlistHeader({ totalItems }: WishlistHeaderProps) {
  return (
    <section className="relative overflow-hidden border-b border-[#E8DFD2] bg-[#F3E7D5]/50">
      {/* Elementos decorativos */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#AD3658]/5"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-40 h-56 w-56 rounded-full bg-[#78518C]/5"
      />

      <div className="relative mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        {/* Navegación */}

        <nav
          aria-label="Ruta de navegación"
          className="mb-8 flex flex-wrap items-center gap-2 text-xs text-[#756B72] sm:text-sm"
        >
          <Link
            to={ROUTES.HOME}
            className="inline-flex items-center gap-1.5 transition-colors hover:text-[#AD3658]"
          >
            <Home size={15} aria-hidden="true" />
            Inicio
          </Link>

          <ChevronRight size={14} aria-hidden="true" />

          <span aria-current="page" className="font-semibold text-[#AD3658]">
            Mis favoritos
          </span>
        </nav>

        {/* Encabezado */}

        <div className="flex flex-wrap items-center justify-between gap-6">
          <div className="max-w-2xl space-y-4">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#AD3658]">
              Tu selección personal
            </p>

            <h1 className="text-3xl font-extrabold tracking-tight text-[#352B3C] sm:text-4xl lg:text-5xl">
              Mis favoritos
            </h1>

            <p className="text-sm leading-relaxed text-[#756B72] sm:text-base">
              Guarda las prendas y accesorios que reflejan tu estilo, tu esencia
              y tu identidad.
            </p>

            <div
              aria-live="polite"
              className="inline-flex items-center gap-2 rounded-full border border-[#E8DFD2] bg-white px-4 py-2 text-sm font-semibold text-[#AD3658]"
            >
              <Heart size={17} aria-hidden="true" />
              {totalItems}{" "}
              {totalItems === 1 ? "producto guardado" : "productos guardados"}
            </div>
          </div>

          {/* Icono decorativo */}

          <div
            aria-hidden="true"
            className="hidden h-32 w-32 items-center justify-center rounded-full border border-[#AD3658]/10 bg-white/60 text-[#AD3658] md:flex"
          >
            <Heart size={64} strokeWidth={1.2} />
          </div>
        </div>
      </div>
    </section>
  );
}
