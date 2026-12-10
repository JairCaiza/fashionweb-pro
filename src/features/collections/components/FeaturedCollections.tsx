import { ArrowUpRight, Sparkles } from "lucide-react";

import { Link } from "react-router-dom";

import { getCollectionRoute } from "../../../config/routes.config";

import type { CollectionSummary } from "../types/collections.types";

/* =========================================
   PROPIEDADES
========================================= */

interface FeaturedCollectionsProps {
  collections: CollectionSummary[];
}

/* =========================================
   COLECCIONES DESTACADAS
========================================= */

export default function FeaturedCollections({
  collections,
}: FeaturedCollectionsProps) {
  const featured = collections
    .filter((collection) => collection.featured)
    .slice(0, 2);

  if (featured.length === 0) {
    return null;
  }

  return (
    <section
      aria-labelledby="featured-collections-title"
      className="py-12 sm:py-16"
    >
      {/* Encabezado */}

      <div className="mb-8 max-w-2xl">
        <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-primary">
          <Sparkles size={16} aria-hidden="true" />
          Selección especial
        </p>

        <h2
          id="featured-collections-title"
          className="mt-3 font-heading text-3xl font-bold text-text sm:text-4xl"
        >
          Colecciones que inspiran
        </h2>

        <p className="mt-3 text-sm leading-relaxed text-text-muted sm:text-base">
          Descubre propuestas que celebran nuestra identidad y diferentes
          maneras de expresar tu estilo.
        </p>
      </div>

      {/* Colecciones */}

      <div className="grid gap-5 md:grid-cols-2">
        {featured.map((collection) => (
          <Link
            key={collection.id}
            to={getCollectionRoute(collection.slug)}
            className="group relative isolate flex min-h-100 flex-col justify-end overflow-hidden rounded-3xl bg-text p-6 shadow-soft sm:min-h-120 sm:p-8"
          >
            {/* Imagen */}

            <img
              src={collection.image}
              alt={collection.imageAlt}
              loading="lazy"
              decoding="async"
              className="absolute inset-0 -z-20 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />

            {/* Degradado */}

            <div
              aria-hidden="true"
              className="absolute inset-0 -z-10 bg-linear-to-t from-black/85 via-black/30 to-transparent"
            />

            {/* Etiqueta */}

            <span className="absolute left-6 top-6 rounded-full bg-white/90 px-4 py-2 text-xs font-bold text-primary">
              Colección destacada
            </span>

            {/* Información */}

            <p className="text-xs font-semibold uppercase tracking-widest text-white/80">
              {collection.subtitle}
            </p>

            <h3 className="mt-3 font-heading text-3xl font-bold text-white sm:text-4xl">
              {collection.name}
            </h3>

            <p className="mt-3 max-w-lg text-sm leading-relaxed text-white/85">
              {collection.description}
            </p>

            <div className="mt-6 flex items-center justify-between gap-4">
              <span className="text-sm font-semibold text-white">
                Explorar colección
              </span>

              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/50 bg-white/10 text-white backdrop-blur-sm transition-colors group-hover:bg-white group-hover:text-primary">
                <ArrowUpRight size={23} aria-hidden="true" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
