import { useRef, useState } from "react";

import CatalogHeader from "../components/CatalogHeader";
import CatalogFilters from "../components/CatalogFilters";
import CatalogToolbar from "../components/CatalogToolbar";
import ActiveFilters from "../components/ActiveFilters";
import MobileFilters from "../components/MobileFilters";
import CatalogPagination from "../components/CatalogPagination";
import EmptyCatalog from "../components/EmptyCatalog";
import ProductGrid from "../components/ProductGrid";
import Seo from "../../../components/seo/Seo";

import { useCatalog } from "../hooks/useCatalog";

export default function CatalogPage() {
  /* =====================================
     ESTADO LOCAL
  ===================================== */

  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const resultsRef = useRef<HTMLDivElement>(null);

  /* =====================================
     LÓGICA DEL CATÁLOGO
  ===================================== */

  const {
    products,
    filters,
    pagination,
    priceRange,
    availableBrands,
    availableSizes,
    availableColors,
    activeFiltersCount,
    updateFilters,
    setSearch,
    setSort,
    setPage,
    clearFilters,
  } = useCatalog();

  /* =====================================
     PROPIEDADES COMPARTIDAS DE FILTROS
  ===================================== */

  const filterProps = {
    filters,
    availableBrands,
    availableSizes,
    availableColors,
    priceRange,
    activeFiltersCount,
    onChange: updateFilters,
    onClear: clearFilters,
  };

  /* =====================================
     CAMBIO DE PÁGINA
  ===================================== */

  function handlePageChange(page: number) {
    setPage(page);

    resultsRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }

  /* =====================================
     INTERFAZ PRINCIPAL
  ===================================== */

  return (
    <div className="min-h-screen bg-[#FFFCF5]">
      <Seo
        title="Catálogo de moda y accesorios"
        description="Explora nuestro catálogo de prendas tradicionales, moda contemporánea, calzado, accesorios y productos artesanales."
        pathname="/catalogo"
      />
      {/* Encabezado dinámico */}

      <CatalogHeader selectedCategories={filters.categories} />

      {/* Contenido principal */}

      <section
        aria-label="Catálogo de productos"
        className="mx-auto max-w-7xl px-4 py-8 sm:px-6 md:py-12 lg:px-8"
      >
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[260px_minmax(0,1fr)] xl:grid-cols-[280px_minmax(0,1fr)] xl:gap-8">
          {/* Filtros de escritorio */}

          <div className="hidden lg:block">
            <CatalogFilters {...filterProps} />
          </div>

          {/* Resultados del catálogo */}

          <div ref={resultsRef} className="min-w-0 scroll-mt-32 space-y-6">
            {/* Buscador y ordenamiento */}

            <CatalogToolbar
              search={filters.search}
              sort={filters.sort}
              totalItems={pagination.totalItems}
              activeFiltersCount={activeFiltersCount}
              onSearchChange={setSearch}
              onSortChange={setSort}
              onOpenFilters={() => setMobileFiltersOpen(true)}
            />

            {/* Filtros seleccionados */}

            <ActiveFilters
              filters={filters}
              onChange={updateFilters}
              onClear={clearFilters}
            />

            {/* Resultados */}

            {products.length > 0 ? (
              <>
                <ProductGrid products={products} columns={3} />

                <CatalogPagination
                  pagination={pagination}
                  onPageChange={handlePageChange}
                />
              </>
            ) : (
              <EmptyCatalog search={filters.search} onClear={clearFilters} />
            )}
          </div>
        </div>
      </section>

      {/* Panel de filtros móviles */}

      <MobileFilters
        {...filterProps}
        open={mobileFiltersOpen}
        totalItems={pagination.totalItems}
        onClose={() => setMobileFiltersOpen(false)}
      />
    </div>
  );
}
