import { ShoppingBag, SearchX, RotateCcw, ArrowRight } from "lucide-react";

import { Link } from "react-router-dom";

import ProductGrid from "../../catalog/components/ProductGrid";

import CollectionFilters from "./CollectionFilters";

import { ROUTES } from "../../../config/routes.config";

import type { Product } from "../../catalog/types/product.types";

import type {
  CollectionProductFilters,
  CollectionProductSort,
} from "../types/collections.types";

/* =========================================
   PROPIEDADES
========================================= */

interface CollectionProductsProps {
  collectionName: string;

  products: Product[];

  categories: {
    id: string;
    name: string;
  }[];

  filters: CollectionProductFilters;

  totalProducts: number;

  hasActiveFilters: boolean;

  onSearchChange: (search: string) => void;

  onCategoryChange: (categoryId: string) => void;

  onAvailabilityChange: (availableOnly: boolean) => void;

  onSortChange: (sort: CollectionProductSort) => void;

  onReset: () => void;
}

/* =========================================
   PRODUCTOS DE LA COLECCIÓN
========================================= */

export default function CollectionProducts({
  collectionName,
  products,
  categories,
  filters,
  totalProducts,
  hasActiveFilters,
  onSearchChange,
  onCategoryChange,
  onAvailabilityChange,
  onSortChange,
  onReset,
}: CollectionProductsProps) {
  const isEmpty = totalProducts === 0;

  const hasResults = products.length > 0;

  return (
    <section
      id="collection-products"
      aria-labelledby="collection-products-title"
      className="scroll-mt-56 pb-12 sm:pb-16"
    >
      {/* =================================
          ENCABEZADO
      ================================= */}

      <div className="mb-8">
        <p className="text-xs font-bold uppercase tracking-widest text-primary">
          Selección de productos
        </p>

        <h2
          id="collection-products-title"
          className="mt-3 font-heading text-3xl font-bold text-text sm:text-4xl"
        >
          Descubre la colección
        </h2>

        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-text-muted sm:text-base">
          Explora los productos de {collectionName}, descubre sus
          características y encuentra las opciones que mejor se adapten a tu
          estilo.
        </p>
      </div>

      {/* =================================
          FILTROS
      ================================= */}

      {!isEmpty && (
        <CollectionFilters
          filters={filters}
          categories={categories}
          totalProducts={totalProducts}
          totalResults={products.length}
          hasActiveFilters={hasActiveFilters}
          onSearchChange={onSearchChange}
          onCategoryChange={onCategoryChange}
          onAvailabilityChange={onAvailabilityChange}
          onSortChange={onSortChange}
          onReset={onReset}
        />
      )}

      {/* =================================
          COLECCIÓN SIN PRODUCTOS
      ================================= */}

      {isEmpty ? (
        <div className="rounded-3xl border border-border bg-surface px-6 py-16 text-center shadow-soft">
          <div className="mx-auto max-w-md">
            <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-primary-light text-primary">
              <ShoppingBag size={42} strokeWidth={1.5} aria-hidden="true" />
            </div>

            <h3 className="mt-6 font-heading text-2xl font-bold text-text">
              Próximamente nuevos productos
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-text-muted">
              Esta colección todavía no tiene productos publicados. Mientras
              tanto, puedes explorar nuestro catálogo general.
            </p>

            <Link
              to={ROUTES.CATALOG}
              className="mt-7 inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-primary/90"
            >
              Explorar catálogo
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>
      ) : hasResults ? (
        /* =================================
           PRODUCTOS DISPONIBLES
        ================================= */

        <ProductGrid products={products} columns={4} />
      ) : (
        /* =================================
           SIN RESULTADOS DE BÚSQUEDA
        ================================= */

        <div className="rounded-3xl border border-border bg-surface px-6 py-16 text-center shadow-soft">
          <div className="mx-auto max-w-md">
            <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-primary-light text-primary">
              <SearchX size={42} strokeWidth={1.5} aria-hidden="true" />
            </div>

            <h3 className="mt-6 font-heading text-2xl font-bold text-text">
              No encontramos productos
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-text-muted">
              No hay productos que coincidan con los filtros seleccionados.
              Intenta cambiar tu búsqueda o restablecer los filtros.
            </p>

            <button
              type="button"
              onClick={onReset}
              className="mt-7 inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-primary/90"
            >
              <RotateCcw size={18} aria-hidden="true" />
              Restablecer filtros
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
