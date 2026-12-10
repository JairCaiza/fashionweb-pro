import {
  Search,
  X,
  SlidersHorizontal,
  RotateCcw,
  LayoutGrid,
} from "lucide-react";

import type {
  CollectionProductFilters,
  CollectionProductSort,
} from "../types/collections.types";

import { COLLECTION_PRODUCT_SORT_OPTIONS } from "../types/collections.types";

/* =========================================
   OPCIÓN DE CATEGORÍA
========================================= */

interface CategoryOption {
  id: string;
  name: string;
}

/* =========================================
   PROPIEDADES
========================================= */

interface CollectionFiltersProps {
  filters: CollectionProductFilters;

  categories: CategoryOption[];

  totalProducts: number;

  totalResults: number;

  hasActiveFilters: boolean;

  onSearchChange: (search: string) => void;

  onCategoryChange: (categoryId: string) => void;

  onAvailabilityChange: (availableOnly: boolean) => void;

  onSortChange: (sort: CollectionProductSort) => void;

  onReset: () => void;
}

/* =========================================
   ESTILOS REUTILIZABLES
========================================= */

const selectClassName =
  "h-12 w-full min-w-0 cursor-pointer rounded-xl border border-border bg-background px-4 text-sm text-text outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/10";

/* =========================================
   FILTROS DE COLECCIÓN
========================================= */

export default function CollectionFilters({
  filters,
  categories,
  totalProducts,
  totalResults,
  hasActiveFilters,
  onSearchChange,
  onCategoryChange,
  onAvailabilityChange,
  onSortChange,
  onReset,
}: CollectionFiltersProps) {
  return (
    <div className="mb-8">
      <div className="rounded-2xl border border-border bg-surface p-4 shadow-soft sm:p-6">
        {/* =================================
            ENCABEZADO
        ================================= */}

        <div className="mb-5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-light text-primary">
              <SlidersHorizontal size={20} aria-hidden="true" />
            </div>

            <div>
              <h3 className="font-heading text-sm font-bold text-text">
                Filtrar productos
              </h3>

              <p className="text-xs text-text-muted">
                Encuentra lo que estás buscando
              </p>
            </div>
          </div>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={onReset}
              className="inline-flex cursor-pointer items-center gap-2 rounded-lg px-3 py-2 text-xs font-semibold text-primary transition-colors hover:bg-primary-light"
            >
              <RotateCcw size={15} aria-hidden="true" />
              Limpiar
            </button>
          )}
        </div>

        {/* =================================
            CONTROLES
        ================================= */}

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-[2fr_1fr_1fr]">
          {/* Buscador */}

          <div>
            <label
              htmlFor="collection-product-search"
              className="mb-2 block text-xs font-semibold text-text"
            >
              Buscar producto
            </label>

            <div className="relative">
              <Search
                size={19}
                aria-hidden="true"
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-text-muted"
              />

              <input
                id="collection-product-search"
                type="search"
                value={filters.search}
                onChange={(event) => onSearchChange(event.target.value)}
                placeholder="Nombre, color, material..."
                className="h-12 w-full rounded-xl border border-border bg-background pl-12 pr-12 text-sm text-text outline-none transition-colors placeholder:text-text-muted focus:border-primary focus:ring-2 focus:ring-primary/10 [&::-webkit-search-cancel-button]:hidden"
              />

              {filters.search && (
                <button
                  type="button"
                  onClick={() => onSearchChange("")}
                  aria-label="Limpiar búsqueda"
                  className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer rounded-lg p-2 text-text-muted hover:bg-primary-light hover:text-primary"
                >
                  <X size={16} aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          {/* Categorías */}

          <div>
            <label
              htmlFor="collection-product-category"
              className="mb-2 block text-xs font-semibold text-text"
            >
              Categoría
            </label>

            <select
              id="collection-product-category"
              value={filters.categoryId}
              onChange={(event) => onCategoryChange(event.target.value)}
              className={selectClassName}
            >
              <option value="">Todas las categorías</option>

              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
          </div>

          {/* Ordenamiento */}

          <div>
            <label
              htmlFor="collection-product-sort"
              className="mb-2 block text-xs font-semibold text-text"
            >
              Ordenar por
            </label>

            <select
              id="collection-product-sort"
              value={filters.sort}
              onChange={(event) =>
                onSortChange(event.target.value as CollectionProductSort)
              }
              className={selectClassName}
            >
              {COLLECTION_PRODUCT_SORT_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* =================================
            DISPONIBILIDAD
        ================================= */}

        <div className="mt-5 border-t border-border pt-5">
          <label className="inline-flex cursor-pointer items-start gap-3">
            <input
              type="checkbox"
              checked={filters.availableOnly}
              onChange={(event) => onAvailabilityChange(event.target.checked)}
              className="mt-0.5 h-4 w-4 shrink-0 accent-primary"
            />

            <span>
              <span className="block text-sm font-semibold text-text">
                Solo productos disponibles
              </span>

              <span className="mt-1 block text-xs text-text-muted">
                Incluye productos disponibles bajo pedido.
              </span>
            </span>
          </label>
        </div>
      </div>

      {/* =================================
          CONTADOR DE RESULTADOS
      ================================= */}

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <div
          role="status"
          className="flex items-center gap-2 text-sm text-text-muted"
        >
          <LayoutGrid size={18} className="text-primary" aria-hidden="true" />

          <span>
            Mostrando <strong className="text-text">{totalResults}</strong> de{" "}
            {totalProducts} productos
          </span>
        </div>

        {hasActiveFilters && (
          <span className="rounded-full bg-primary-light px-3 py-1.5 text-xs font-semibold text-primary">
            Filtros activos
          </span>
        )}
      </div>
    </div>
  );
}
