import { useState } from "react";

import {
  ArrowDown,
  ArrowLeft,
  Sparkles,
  Layers,
  CheckCircle2,
  ImageOff,
  Tag,
} from "lucide-react";

import { Link } from "react-router-dom";

import { ROUTES } from "../../../config/routes.config";

import type { CollectionSummary } from "../types/collections.types";

import { formatProductPrice } from "../../product/utils/product-detail.utils";

/* =========================================
   PROPIEDADES
========================================= */

interface CollectionDetailHeroProps {
  collection: CollectionSummary;
}

/* =========================================
   HERO DEL DETALLE
========================================= */

export default function CollectionDetailHero({
  collection,
}: CollectionDetailHeroProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      aria-labelledby="collection-detail-title"
      className="overflow-hidden rounded-3xl border border-border bg-surface shadow-soft"
    >
      <div className="grid lg:grid-cols-2">
        {/* =================================
            IMAGEN PRINCIPAL
        ================================= */}

        <div className="relative min-h-80 overflow-hidden bg-surface-alt sm:min-h-110 lg:min-h-140">
          {!imageError && collection.image ? (
            <img
              src={collection.image}
              alt={collection.imageAlt}
              fetchPriority="high"
              decoding="async"
              onError={() => setImageError(true)}
              className="absolute inset-0 h-full w-full object-cover"
            />
          ) : (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-text-muted">
              <ImageOff size={48} strokeWidth={1.5} aria-hidden="true" />

              <span className="text-sm">Imagen no disponible</span>
            </div>
          )}

          {collection.featured && (
            <span className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full bg-surface/95 px-4 py-2.5 text-xs font-bold text-primary shadow-soft">
              <Sparkles size={15} aria-hidden="true" />
              Colección destacada
            </span>
          )}
        </div>

        {/* =================================
            INFORMACIÓN
        ================================= */}

        <div className="flex flex-col justify-center px-6 py-10 sm:px-12 sm:py-14 lg:px-14 lg:py-16">
          <p className="text-xs font-bold uppercase tracking-widest text-primary">
            {collection.subtitle}
          </p>

          <h1
            id="collection-detail-title"
            className="mt-5 font-heading text-4xl font-bold leading-tight text-text sm:text-5xl xl:text-6xl"
          >
            {collection.name}
          </h1>

          <div className="mt-6 h-1 w-20 rounded-full bg-primary" />

          <p className="mt-6 text-base leading-relaxed text-text-muted sm:text-lg">
            {collection.description}
          </p>

          {/* =================================
              INFORMACIÓN COMERCIAL
          ================================= */}

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {/* Cantidad de productos */}

            <div className="rounded-2xl border border-border bg-background p-4">
              <div className="flex items-center gap-3">
                <Layers size={24} className="text-primary" aria-hidden="true" />

                <div>
                  <p className="font-heading text-xl font-bold text-text">
                    {collection.productCount}
                  </p>

                  <p className="text-xs text-text-muted">
                    {collection.productCount === 1 ? "Producto" : "Productos"}
                  </p>
                </div>
              </div>
            </div>

            {/* Precio inicial */}

            <div className="rounded-2xl border border-border bg-background p-4">
              <div className="flex items-center gap-3">
                <Tag size={24} className="text-primary" aria-hidden="true" />

                <div>
                  <p className="font-heading text-xl font-bold text-text">
                    {collection.minimumPrice !== null
                      ? formatProductPrice(collection.minimumPrice)
                      : "Por consultar"}
                  </p>

                  <p className="text-xs text-text-muted">
                    {collection.minimumPrice !== null
                      ? "Precio desde"
                      : "Disponibilidad de precios"}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Disponibilidad */}

          {collection.hasAvailableProducts && (
            <div className="mt-5 flex items-center gap-2 text-sm font-medium text-success">
              <CheckCircle2 size={18} aria-hidden="true" />
              Productos disponibles o bajo pedido
            </div>
          )}

          {/* =================================
              ACCIONES
          ================================= */}

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#collection-products"
              className="inline-flex items-center justify-center gap-3 rounded-xl bg-primary px-6 py-4 text-sm font-bold text-white transition-colors hover:bg-primary/90"
            >
              Explorar productos
              <ArrowDown size={18} aria-hidden="true" />
            </a>

            <Link
              to={ROUTES.COLLECTIONS}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-background px-5 py-4 text-sm font-semibold text-text transition-colors hover:border-primary hover:text-primary"
            >
              <ArrowLeft size={17} aria-hidden="true" />
              Ver colecciones
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
