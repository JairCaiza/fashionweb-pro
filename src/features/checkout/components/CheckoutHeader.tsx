import { ArrowLeft, ChevronRight, ShieldCheck } from "lucide-react";

import { Link } from "react-router-dom";

import { ROUTES } from "../../../config/routes.config";

/* =========================================
   ENCABEZADO DEL CHECKOUT
========================================= */

export default function CheckoutHeader() {
  return (
    <header className="mb-8 lg:mb-10">
      {/* Navegación de contexto */}

      <nav
        aria-label="Ruta de navegación"
        className="mb-6 flex flex-wrap items-center gap-2 text-xs text-text-muted sm:text-sm"
      >
        <Link to={ROUTES.HOME} className="transition-colors hover:text-primary">
          Inicio
        </Link>

        <ChevronRight size={14} aria-hidden="true" />

        <Link to={ROUTES.CART} className="transition-colors hover:text-primary">
          Mi bolsa
        </Link>

        <ChevronRight size={14} aria-hidden="true" />

        <span aria-current="page" className="font-semibold text-primary">
          Finalizar pedido
        </span>
      </nav>

      {/* Contenido principal */}

      <div className="relative overflow-hidden rounded-3xl border border-border bg-surface-alt px-6 py-9 sm:px-9 lg:px-12 lg:py-12">
        {/* Elementos decorativos */}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full border-[40px] border-primary/5"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 right-24 h-52 w-52 rounded-full bg-primary/5"
        />

        <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-primary">
              Tu próxima elección
            </p>

            <h1 className="font-heading text-3xl font-bold leading-tight text-text sm:text-4xl lg:text-5xl">
              Finaliza tu pedido
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-relaxed text-text-muted sm:text-base">
              Completa tus datos, selecciona la modalidad de entrega y coordina
              tu compra directamente con nosotros.
            </p>

            <div className="mt-5 flex items-center gap-2 text-sm font-medium text-success">
              <ShieldCheck size={18} aria-hidden="true" />

              <span>Sin cobros en línea</span>
            </div>
          </div>

          {/* Regresar al carrito */}

          <Link
            to={ROUTES.CART}
            className="inline-flex w-fit shrink-0 items-center justify-center gap-2 rounded-xl border border-border bg-surface px-5 py-3 text-sm font-semibold text-text transition-colors hover:border-primary hover:text-primary"
          >
            <ArrowLeft size={17} aria-hidden="true" />
            Volver a mi bolsa
          </Link>
        </div>
      </div>
    </header>
  );
}
