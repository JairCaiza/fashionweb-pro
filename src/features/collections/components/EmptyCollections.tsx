import { Layers, SearchX, ArrowRight, RotateCcw } from "lucide-react";

import { Link } from "react-router-dom";

import { ROUTES } from "../../../config/routes.config";

/* =========================================
   PROPIEDADES
========================================= */

interface EmptyCollectionsProps {
  variant?: "empty" | "no-results" | "not-found";

  onReset?: () => void;
}

/* =========================================
   CONTENIDO POR ESTADO
========================================= */

const emptyContent = {
  empty: {
    icon: Layers,
    title: "Próximamente nuevas colecciones",
    description:
      "Estamos preparando nuevas propuestas para que encuentres tu próximo estilo.",
  },

  "no-results": {
    icon: SearchX,
    title: "No encontramos coincidencias",
    description:
      "Prueba con otra búsqueda o restablece los filtros para descubrir nuestras colecciones.",
  },

  "not-found": {
    icon: Layers,
    title: "Colección no encontrada",
    description:
      "Esta colección no está disponible o ha dejado de formar parte de nuestro catálogo.",
  },
};

/* =========================================
   ESTADO VACÍO
========================================= */

export default function EmptyCollections({
  variant = "empty",
  onReset,
}: EmptyCollectionsProps) {
  const content = emptyContent[variant];

  const Icon = content.icon;

  return (
    <section className="rounded-3xl border border-border bg-surface px-6 py-16 text-center shadow-soft sm:px-10">
      <div className="mx-auto max-w-lg">
        <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-primary-light text-primary">
          <Icon size={42} strokeWidth={1.5} aria-hidden="true" />
        </div>

        <h2 className="mt-6 font-heading text-2xl font-bold text-text sm:text-3xl">
          {content.title}
        </h2>

        <p className="mt-4 text-sm leading-relaxed text-text-muted sm:text-base">
          {content.description}
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {variant === "no-results" && onReset && (
            <button
              type="button"
              onClick={onReset}
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-primary px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-primary/90"
            >
              <RotateCcw size={17} aria-hidden="true" />
              Restablecer filtros
            </button>
          )}

          {variant === "not-found" && (
            <Link
              to={ROUTES.COLLECTIONS}
              className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3.5 text-sm font-semibold text-white"
            >
              Ver colecciones
            </Link>
          )}

          <Link
            to={ROUTES.CATALOG}
            className="inline-flex items-center gap-2 rounded-xl border border-border bg-background px-6 py-3.5 text-sm font-semibold text-text transition-colors hover:border-primary hover:text-primary"
          >
            Explorar catálogo
            <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
