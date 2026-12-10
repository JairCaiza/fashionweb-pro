import { Search, X, SlidersHorizontal, ChevronDown } from "lucide-react";

import { CATALOG_SORT_OPTIONS } from "../data/catalog.config";

import type { CatalogSort } from "../types/catalog.types";

interface CatalogToolbarProps {
  search: string;

  sort: CatalogSort;

  totalItems: number;

  activeFiltersCount: number;

  onSearchChange: (search: string) => void;

  onSortChange: (sort: CatalogSort) => void;

  onOpenFilters: () => void;
}

export default function CatalogToolbar({
  search,
  sort,
  totalItems,
  activeFiltersCount,
  onSearchChange,
  onSortChange,
  onOpenFilters,
}: CatalogToolbarProps) {
  return (
    <div className="space-y-4">
      {/* Buscador */}

      <div className="relative">
        <Search
          size={21}
          className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#756B72]"
        />

        <input
          type="search"
          aria-label="Buscar productos"
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Buscar prendas, accesorios, estilos..."
          className="h-14 w-full rounded-xl border border-[#E8DFD2] bg-white pl-12 pr-12 text-sm text-[#352B3C] outline-none transition-all placeholder:text-[#756B72]/70 focus:border-[#AD3658] focus:ring-2 focus:ring-[#AD3658]/10 [&::-webkit-search-cancel-button]:hidden"
        />

        {search && (
          <button
            type="button"
            aria-label="Limpiar búsqueda"
            onClick={() => onSearchChange("")}
            className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full p-1 text-[#756B72] transition-colors hover:bg-[#F3E7D5] hover:text-[#AD3658]"
          >
            <X size={19} />
          </button>
        )}
      </div>

      {/* Controles inferiores */}

      <div className="flex flex-wrap items-center justify-between gap-3">
        {/* Resultados */}

        <p aria-live="polite" className="text-sm text-[#756B72]">
          <span className="font-bold text-[#352B3C]">{totalItems}</span>{" "}
          {totalItems === 1 ? "producto encontrado" : "productos encontrados"}
        </p>

        <div className="flex flex-wrap items-center gap-3">
          {/* Filtros móviles */}

          <button
            type="button"
            onClick={onOpenFilters}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-[#E8DFD2] bg-white px-4 text-sm font-semibold text-[#352B3C] transition-colors hover:border-[#AD3658] lg:hidden"
          >
            <SlidersHorizontal size={17} />
            Filtros
            {activeFiltersCount > 0 && (
              <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-[#AD3658] px-1 text-xs text-white">
                {activeFiltersCount}
              </span>
            )}
          </button>

          {/* Ordenamiento */}

          <div className="relative">
            <select
              aria-label="Ordenar productos"
              value={sort}
              onChange={(event) =>
                onSortChange(event.target.value as CatalogSort)
              }
              className="min-h-11 appearance-none rounded-lg border border-[#E8DFD2] bg-white py-2.5 pl-4 pr-10 text-sm font-medium text-[#352B3C] outline-none transition-colors focus:border-[#AD3658]"
            >
              {CATALOG_SORT_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>

            <ChevronDown
              size={16}
              className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#756B72]"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
