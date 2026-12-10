import { ArrowRight, Layers } from "lucide-react";

import { Link } from "react-router-dom";

import CollectionGrid from "./CollectionGrid";

import { ROUTES } from "../../../config/routes.config";

import type { CollectionSummary } from "../types/collections.types";

/* =========================================
   PROPIEDADES
========================================= */

interface RelatedCollectionsProps {
  collections: CollectionSummary[];
}

/* =========================================
   COLECCIONES RELACIONADAS
========================================= */

export default function RelatedCollections({
  collections,
}: RelatedCollectionsProps) {
  if (collections.length === 0) {
    return null;
  }

  return (
    <section
      aria-labelledby="related-collections-title"
      className="border-t border-border py-12 sm:py-16"
    >
      {/* =================================
          ENCABEZADO
      ================================= */}

      <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-primary">
            <Layers size={16} aria-hidden="true" />
            Sigue explorando
          </p>

          <h2
            id="related-collections-title"
            className="mt-3 font-heading text-3xl font-bold text-text sm:text-4xl"
          >
            También te puede interesar
          </h2>

          <p className="mt-3 text-sm leading-relaxed text-text-muted sm:text-base">
            Descubre otras colecciones y encuentra nuevas formas de combinar tus
            prendas y accesorios favoritos.
          </p>
        </div>

        <Link
          to={ROUTES.COLLECTIONS}
          className="inline-flex shrink-0 items-center gap-2 self-start rounded-xl border border-border bg-surface px-5 py-3 text-sm font-semibold text-primary transition-colors hover:border-primary hover:bg-primary hover:text-white sm:self-auto"
        >
          Todas las colecciones
          <ArrowRight size={18} aria-hidden="true" />
        </Link>
      </div>

      {/* =================================
          CUADRÍCULA
      ================================= */}

      <CollectionGrid collections={collections.slice(0, 3)} columns={3} />
    </section>
  );
}
