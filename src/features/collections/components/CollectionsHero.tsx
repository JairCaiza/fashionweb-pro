import { ArrowDown, Sparkles, Layers, ShoppingBag } from "lucide-react";

import { Link } from "react-router-dom";

import { ROUTES } from "../../../config/routes.config";

interface CollectionsHeroProps {
  totalCollections: number;
  totalProducts: number;
}

export default function CollectionsHero({
  totalCollections,
  totalProducts,
}: CollectionsHeroProps) {
  return (
    <section
      aria-labelledby="collections-hero-title"
      className="relative isolate overflow-hidden rounded-3xl bg-surface-alt"
    >
      <div className="grid items-center lg:grid-cols-2">
        {/* Contenido */}

        <div className="relative z-10 px-6 py-12 sm:px-12 sm:py-16 lg:px-16 lg:py-20">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-surface px-4 py-2 text-xs font-bold uppercase tracking-widest text-primary">
            <Sparkles size={15} aria-hidden="true" />
            Moda con identidad
          </div>

          <h1
            id="collections-hero-title"
            className="mt-6 font-heading text-4xl font-bold leading-tight text-text sm:text-5xl xl:text-6xl"
          >
            Historias que
            <span className="block text-primary">se visten.</span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-text-muted sm:text-lg">
            Descubre colecciones que conectan la tradición, la creatividad y el
            estilo contemporáneo. Encuentra prendas y accesorios que expresan
            quién eres.
          </p>

          {/* Acciones */}

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#all-collections"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-4 text-sm font-bold text-white transition-colors hover:bg-primary/90"
            >
              Explorar colecciones
              <ArrowDown size={18} aria-hidden="true" />
            </a>

            <Link
              to={ROUTES.CATALOG}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-surface px-6 py-4 text-sm font-semibold text-text transition-colors hover:border-primary hover:text-primary"
            >
              Ver catálogo
            </Link>
          </div>

          {/* Estadísticas */}

          <div className="mt-10 flex flex-wrap gap-8 border-t border-border pt-7">
            <div className="flex items-center gap-3">
              <Layers size={26} aria-hidden="true" className="text-primary" />

              <div>
                <p className="font-heading text-2xl font-bold text-text">
                  {totalCollections}
                </p>

                <p className="text-xs text-text-muted">Colecciones</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <ShoppingBag
                size={26}
                aria-hidden="true"
                className="text-primary"
              />

              <div>
                <p className="font-heading text-2xl font-bold text-text">
                  {totalProducts}
                </p>

                <p className="text-xs text-text-muted">Productos</p>
              </div>
            </div>
          </div>
        </div>

        {/* Composición fotográfica */}

        <div className="relative grid min-h-80 grid-cols-2 gap-3 p-4 sm:min-h-110 sm:p-6 lg:h-full lg:min-h-140">
          <div className="relative overflow-hidden rounded-2xl">
            <img
              src="/images/collections/identidad-cultural.webp"
              alt="Moda inspirada en la identidad cultural Puruhá"
              fetchPriority="high"
              className="absolute inset-0 h-full w-full object-cover"
            />

            <div className="absolute inset-0 bg-linear-to-t from-black/40 to-transparent" />

            <span className="absolute bottom-5 left-4 right-4 text-sm font-semibold text-white">
              Identidad cultural
            </span>
          </div>

          <div className="grid grid-rows-2 gap-3">
            <div className="relative overflow-hidden rounded-2xl">
              <img
                src="/images/collections/esencia-contemporanea.webp"
                alt="Moda contemporánea"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>

            <div className="relative overflow-hidden rounded-2xl">
              <img
                src="/images/collections/detalles-artesanales.webp"
                alt="Accesorios y detalles artesanales"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
