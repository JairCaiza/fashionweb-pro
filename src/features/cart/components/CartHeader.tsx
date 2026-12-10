import { Link } from "react-router-dom";

import { ArrowLeft, ShoppingBag, ChevronRight, Home } from "lucide-react";

import { ROUTES } from "../../../config/routes.config";

/* =========================================
   PROPIEDADES
========================================= */

interface CartHeaderProps {
  totalItems: number;
  totalLines: number;
}

/* =========================================
   ENCABEZADO
========================================= */

export default function CartHeader({
  totalItems,
  totalLines,
}: CartHeaderProps) {
  return (
    <section className="border-b border-[#E8DFD2] bg-[#F3E7D5]/40">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        {/* Navegación jerárquica */}

        <nav
          aria-label="Ruta de navegación"
          className="mb-7 flex flex-wrap items-center gap-2 text-xs text-[#756B72]"
        >
          <Link
            to={ROUTES.HOME}
            className="inline-flex items-center gap-1.5 hover:text-[#AD3658]"
          >
            <Home size={14} />
            Inicio
          </Link>

          <ChevronRight size={13} />

          <span aria-current="page" className="font-semibold text-[#AD3658]">
            Mi bolsa
          </span>
        </nav>

        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-bold uppercase tracking-widest text-[#AD3658]">
              <ShoppingBag size={15} />
              Tu selección
            </div>

            <h1 className="text-4xl font-extrabold tracking-tight text-[#352B3C] sm:text-5xl">
              Mi bolsa
            </h1>

            <p className="max-w-xl text-sm leading-relaxed text-[#756B72]">
              Revisa tus prendas y accesorios favoritos antes de continuar con
              tu pedido.
            </p>

            <p className="text-sm font-semibold text-[#78518C]">
              {totalItems} {totalItems === 1 ? "unidad" : "unidades"}
              {" · "}
              {totalLines} {totalLines === 1 ? "variante" : "variantes"}
            </p>
          </div>

          <Link
            to={ROUTES.CATALOG}
            className="inline-flex items-center gap-2 self-start text-sm font-bold text-[#AD3658] transition-colors hover:text-[#8E2946]"
          >
            <ArrowLeft size={17} />
            Continuar comprando
          </Link>
        </div>
      </div>
    </section>
  );
}
