import { useMemo } from "react";

import { useSearchParams } from "react-router-dom";

import { catalogService } from "../services/catalog.service";

import {
  CATALOG_PAGE_SIZE,
  DEFAULT_CATALOG_FILTERS,
} from "../data/catalog.config";

import type { CatalogFilters, CatalogSort } from "../types/catalog.types";

import type { ProductColor, ProductSize } from "../types/product.types";

import {
  filterProducts,
  sortProducts,
  paginateProducts,
  getCatalogPriceRange,
  countActiveFilters,
} from "../utils/catalog.utils";

import {
  parseCatalogFilters,
  serializeCatalogFilters,
} from "../utils/catalog-query.utils";

type ArrayFilterKey =
  | "categories"
  | "collections"
  | "brands"
  | "sizes"
  | "colors";

export function useCatalog() {
  const [searchParams, setSearchParams] = useSearchParams();

  /* Productos originales */

  const allProducts = useMemo(() => catalogService.getProducts(), []);

  /* Filtros obtenidos desde la URL */

  const filters = useMemo(
    () => parseCatalogFilters(searchParams),
    [searchParams],
  );

  const rawPage = Number(searchParams.get("pagina") ?? "1");

  const requestedPage =
    Number.isSafeInteger(rawPage) && rawPage > 0 ? rawPage : 1;
  /* Productos filtrados */

  const filteredProducts = useMemo(
    () => filterProducts(allProducts, filters),
    [allProducts, filters],
  );

  /* Productos ordenados */

  const sortedProducts = useMemo(
    () => sortProducts(filteredProducts, filters.sort),
    [filteredProducts, filters.sort],
  );

  /* Paginación */

  const { items, pagination } = useMemo(
    () => paginateProducts(sortedProducts, requestedPage, CATALOG_PAGE_SIZE),
    [sortedProducts, requestedPage],
  );

  /* Rango de precios */

  const priceRange = useMemo(
    () => getCatalogPriceRange(allProducts),
    [allProducts],
  );

  /* Marcas disponibles */

  const availableBrands = useMemo(
    () =>
      [...new Set(allProducts.map((product) => product.brand))].sort((a, b) =>
        a.localeCompare(b, "es"),
      ),
    [allProducts],
  );

  /* Tallas disponibles */

  const availableSizes = useMemo(() => {
    const sizes = new Set<ProductSize>();

    allProducts.forEach((product) => {
      product.variants.forEach((variant) => {
        sizes.add(variant.size);
      });
    });

    const sizeOrder = [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "XXL",
      "Única",
      "Personalizada",
    ];

    return [...sizes].sort((a, b) => {
      const indexA = sizeOrder.indexOf(a);
      const indexB = sizeOrder.indexOf(b);

      if (indexA >= 0 && indexB >= 0) {
        return indexA - indexB;
      }

      if (indexA >= 0) return -1;

      if (indexB >= 0) return 1;

      return a.localeCompare(b, "es", {
        numeric: true,
      });
    });
  }, [allProducts]);

  /* Colores disponibles */

  const availableColors = useMemo(() => {
    const colors = new Map<string, ProductColor>();

    allProducts.forEach((product) => {
      product.colors.forEach((color) => {
        colors.set(color.id, color);
      });
    });

    return [...colors.values()].sort((a, b) =>
      a.name.localeCompare(b.name, "es"),
    );
  }, [allProducts]);

  /* Actualización general de filtros */

  function updateFilters(changes: Partial<CatalogFilters>, replace = false) {
    setSearchParams(
      (previousParams) => {
        const previousFilters = parseCatalogFilters(previousParams);

        const nextFilters = {
          ...previousFilters,
          ...changes,
        };

        return serializeCatalogFilters(nextFilters, 1);
      },
      { replace },
    );
  }

  /* Alternar filtros múltiples */

  function toggleFilter<K extends ArrayFilterKey>(
    key: K,
    value: CatalogFilters[K][number],
  ) {
    setSearchParams((previousParams) => {
      const previousFilters = parseCatalogFilters(previousParams);

      const currentValues: readonly string[] = previousFilters[key];

      const nextValues = currentValues.includes(value)
        ? currentValues.filter((item) => item !== value)
        : [...currentValues, value];

      return serializeCatalogFilters(
        {
          ...previousFilters,
          [key]: nextValues,
        },
        1,
      );
    });
  }

  /* Búsqueda */

  function setSearch(search: string) {
    updateFilters({ search }, true);
  }

  /* Ordenamiento */

  function setSort(sort: CatalogSort) {
    updateFilters({ sort });
  }

  /* Cambio de página */

  function setPage(page: number) {
    const nextPage = Math.max(1, Math.min(page, pagination.totalPages || 1));

    setSearchParams(serializeCatalogFilters(filters, nextPage));
  }

  /* Limpiar filtros */

  function clearFilters() {
    setSearchParams(
      serializeCatalogFilters({
        ...DEFAULT_CATALOG_FILTERS,
        sort: filters.sort,
      }),
    );
  }

  /* Limpiar un filtro específico */

  function resetFilter<K extends keyof CatalogFilters>(key: K) {
    updateFilters({
      [key]: DEFAULT_CATALOG_FILTERS[key],
    });
  }

  return {
    products: items,

    allProducts,

    filteredProducts,

    filters,

    pagination,

    priceRange,

    availableBrands,

    availableSizes,

    availableColors,

    activeFiltersCount: countActiveFilters(filters),

    updateFilters,

    toggleFilter,

    setSearch,

    setSort,

    setPage,

    clearFilters,

    resetFilter,
  };
}
