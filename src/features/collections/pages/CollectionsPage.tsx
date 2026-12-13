import { Search, SlidersHorizontal, RotateCcw, X } from "lucide-react";

import Container from "../../../components/ui/Container";

import CollectionsHero from "../components/CollectionsHero";

import FeaturedCollections from "../components/FeaturedCollections";

import CollectionGrid from "../components/CollectionGrid";

import CollectionBenefits from "../components/CollectionBenefits";

import EmptyCollections from "../components/EmptyCollections";

import { useCollections } from "../hooks/useCollections";

import { COLLECTION_SORT_OPTIONS } from "../types/collections.types";

import type { CollectionSort } from "../types/collections.types";
import Seo from "../../../components/seo/Seo";

/* =========================================
   PÁGINA DE COLECCIONES
========================================= */

export default function CollectionsPage() {
  const {
    featuredCollections,
    filteredCollections,
    statistics,
    filters,
    totalCollections,
    totalResults,
    isEmpty,
    hasResults,
    hasActiveFilters,
    setSearch,
    setFeaturedOnly,
    setSort,
    resetFilters,
  } = useCollections();

  return (
    <section className="bg-background py-8 sm:py-10 lg:py-12">
      <Seo
        title="Colecciones"
        description="Descubre nuestras colecciones de moda contemporánea, identidad cultural, raíces andinas y detalles artesanales."
        pathname="/colecciones"
      />
      <Container>
        {/* =================================
            HERO PRINCIPAL
        ================================= */}

        <CollectionsHero
          totalCollections={statistics.totalCollections}
          totalProducts={statistics.totalProducts}
        />

        {isEmpty ? (
          <div className="mt-10">
            <EmptyCollections />
          </div>
        ) : (
          <>
            {/* =============================
                COLECCIONES DESTACADAS
            ============================= */}

            <FeaturedCollections collections={featuredCollections} />

            {/* =============================
                TODAS LAS COLECCIONES
            ============================= */}

            <section
              id="all-collections"
              aria-labelledby="all-collections-title"
              className="scroll-mt-56 pb-12 sm:pb-16"
            >
              {/* Encabezado */}

              <div className="mb-8">
                <p className="text-xs font-bold uppercase tracking-widest text-primary">
                  Descubre tu estilo
                </p>

                <h2
                  id="all-collections-title"
                  className="mt-3 font-heading text-3xl font-bold text-text sm:text-4xl"
                >
                  Todas las colecciones
                </h2>

                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-text-muted sm:text-base">
                  Explora nuestras propuestas de moda, identidad cultural y
                  accesorios. Encuentra la colección que mejor representa tu
                  esencia.
                </p>
              </div>

              {/* ===========================
                  BARRA DE FILTROS
              =========================== */}

              <div className="mb-6 rounded-2xl border border-border bg-surface p-4 shadow-soft sm:p-5">
                <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
                  {/* Buscador */}

                  <div className="relative min-w-0 flex-1">
                    <label htmlFor="collection-search" className="sr-only">
                      Buscar colecciones
                    </label>

                    <Search
                      size={20}
                      aria-hidden="true"
                      className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-text-muted"
                    />

                    <input
                      id="collection-search"
                      type="search"
                      value={filters.search}
                      onChange={(event) => setSearch(event.target.value)}
                      placeholder="Buscar colecciones..."
                      className="h-12 w-full rounded-xl border border-border bg-background pl-12 pr-12 text-sm text-text outline-none transition-colors placeholder:text-text-muted focus:border-primary focus:ring-2 focus:ring-primary/10 [&::-webkit-search-cancel-button]:hidden"
                    />

                    {filters.search && (
                      <button
                        type="button"
                        onClick={() => setSearch("")}
                        aria-label="Limpiar búsqueda"
                        className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer rounded-lg p-2 text-text-muted hover:bg-primary-light hover:text-primary"
                      >
                        <X size={17} aria-hidden="true" />
                      </button>
                    )}
                  </div>

                  {/* Destacadas */}

                  <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-border bg-background px-4 py-3.5 text-sm font-medium text-text">
                    <input
                      type="checkbox"
                      checked={filters.featuredOnly}
                      onChange={(event) =>
                        setFeaturedOnly(event.target.checked)
                      }
                      className="h-4 w-4 accent-primary"
                    />
                    Solo destacadas
                  </label>

                  {/* Ordenamiento */}

                  <div className="flex items-center gap-3 rounded-xl border border-border bg-background px-4">
                    <SlidersHorizontal
                      size={18}
                      aria-hidden="true"
                      className="shrink-0 text-primary"
                    />

                    <label htmlFor="collection-sort" className="sr-only">
                      Ordenar colecciones
                    </label>

                    <select
                      id="collection-sort"
                      value={filters.sort}
                      onChange={(event) =>
                        setSort(event.target.value as CollectionSort)
                      }
                      className="h-12 w-full min-w-0 cursor-pointer bg-background text-sm text-text outline-none"
                    >
                      {COLLECTION_SORT_OPTIONS.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* ===========================
                  CONTADOR DE RESULTADOS
              =========================== */}

              <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                <p role="status" className="text-sm text-text-muted">
                  Mostrando{" "}
                  <span className="font-bold text-text">{totalResults}</span> de{" "}
                  {totalCollections} colecciones
                </p>

                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-lg px-3 py-2 text-xs font-semibold text-primary transition-colors hover:bg-primary-light"
                  >
                    <RotateCcw size={15} aria-hidden="true" />
                    Limpiar filtros
                  </button>
                )}
              </div>

              {/* ===========================
                  RESULTADOS
              =========================== */}

              {hasResults ? (
                <CollectionGrid collections={filteredCollections} columns={4} />
              ) : (
                <EmptyCollections variant="no-results" onReset={resetFilters} />
              )}
            </section>
          </>
        )}

        {/* =================================
            BENEFICIOS
        ================================= */}

        <CollectionBenefits />
      </Container>
    </section>
  );
}
