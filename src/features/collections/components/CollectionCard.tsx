import {
  ArrowUpRight,
  ArrowRight,
  Layers,
  Sparkles,
  ImageOff,
} from "lucide-react";

import { useState } from "react";

import { Link } from "react-router-dom";

import { getCollectionRoute } from "../../../config/routes.config";

import type { CollectionSummary } from "../types/collections.types";

import { formatProductPrice } from "../../product/utils/product-detail.utils";

/* =========================================
   PROPIEDADES
========================================= */

interface CollectionCardProps {
  collection: CollectionSummary;

  variant?: "default" | "featured";
}

/* =========================================
   TARJETA DE COLECCIÓN
========================================= */

export default function CollectionCard({
  collection,
  variant = "default",
}: CollectionCardProps) {
  const [imageError, setImageError] = useState(false);

  const isFeatured = variant === "featured";

  const collectionUrl = getCollectionRoute(collection.slug);

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-elevated">
      {/* Imagen */}

      <Link
        to={collectionUrl}
        aria-label={`Explorar ${collection.name}`}
        className={`relative block overflow-hidden bg-surface-alt ${
          isFeatured ? "aspect-16/10" : "aspect-4/3"
        }`}
      >
        {!imageError && collection.image ? (
          <img
            src={collection.image}
            alt={collection.imageAlt}
            loading="lazy"
            decoding="async"
            onError={() => setImageError(true)}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-text-muted">
            <ImageOff size={35} aria-hidden="true" />

            <span className="text-xs">Imagen no disponible</span>
          </div>
        )}

        {/* Etiqueta destacada */}

        {collection.featured && (
          <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-surface/95 px-3 py-2 text-xs font-semibold text-primary shadow-soft">
            <Sparkles size={13} aria-hidden="true" />
            Destacada
          </span>
        )}

        {/* Acceso rápido */}

        <span className="absolute bottom-4 right-4 flex h-11 w-11 items-center justify-center rounded-full bg-surface text-text shadow-soft transition-colors group-hover:bg-primary group-hover:text-white">
          <ArrowUpRight size={21} aria-hidden="true" />
        </span>
      </Link>

      {/* Información */}

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="text-xs font-bold uppercase tracking-widest text-primary">
          {collection.subtitle}
        </p>

        <h3 className="mt-3 font-heading text-xl font-bold text-text sm:text-2xl">
          <Link
            to={collectionUrl}
            className="transition-colors hover:text-primary"
          >
            {collection.name}
          </Link>
        </h3>

        <p className="mt-3 flex-1 text-sm leading-relaxed text-text-muted">
          {collection.description}
        </p>

        {/* Estadísticas */}

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
          <span className="inline-flex items-center gap-2 text-xs font-medium text-text-muted">
            <Layers size={16} aria-hidden="true" className="text-primary" />
            {collection.productCount}{" "}
            {collection.productCount === 1 ? "producto" : "productos"}
          </span>

          {collection.minimumPrice !== null && (
            <span className="text-sm font-bold text-text">
              Desde {formatProductPrice(collection.minimumPrice)}
            </span>
          )}
        </div>

        {/* Acción */}

        <Link
          to={collectionUrl}
          className="mt-5 inline-flex items-center justify-between gap-2 rounded-xl border border-border px-4 py-3 text-sm font-semibold text-primary transition-colors hover:border-primary hover:bg-primary hover:text-white"
        >
          Explorar colección
          <ArrowRight size={18} aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
