import { useCallback, useMemo, useState } from "react";

import { collectionsService } from "../services/collections.service";

import type {
  CollectionProductFilters,
  CollectionProductSort,
} from "../types/collections.types";

import { createInitialCollectionProductFilters } from "../types/collections.types";

import { filterCollectionProducts } from "../utils/collections.utils";

/* =========================================
   HOOK DE DETALLE DE COLECCIÓN
========================================= */

export function useCollectionDetail(slug: string) {
  /* =====================================
     ESTADO DE FILTROS
  ===================================== */

  const [filters, setFilters] = useState<CollectionProductFilters>(
    createInitialCollectionProductFilters,
  );

  /* =====================================
     OBTENER COLECCIÓN
  ===================================== */

  const collection = useMemo(
    () => collectionsService.getCollectionDetail(slug),
    [slug],
  );

  /* =====================================
     PRODUCTOS DE LA COLECCIÓN
  ===================================== */

  const products = useMemo(() => collection?.products ?? [], [collection]);

  /* =====================================
     PRODUCTOS FILTRADOS
  ===================================== */

  const filteredProducts = useMemo(
    () => filterCollectionProducts(products, filters),
    [products, filters],
  );

  /* =====================================
     CATEGORÍAS DISPONIBLES
  ===================================== */

  const availableCategoryIds = useMemo(
    () => [...new Set(products.map((product) => product.categoryId))],
    [products],
  );

  /* =====================================
     COLECCIONES RELACIONADAS
  ===================================== */

  const relatedCollections = useMemo(
    () => collection?.relatedCollections ?? [],
    [collection],
  );

  /* =====================================
     ACTUALIZAR BÚSQUEDA
  ===================================== */

  const setSearch = useCallback((search: string) => {
    setFilters((previous) => ({
      ...previous,
      search,
    }));
  }, []);

  /* =====================================
     FILTRAR POR CATEGORÍA
  ===================================== */

  const setCategoryId = useCallback((categoryId: string) => {
    setFilters((previous) => ({
      ...previous,
      categoryId,
    }));
  }, []);

  /* =====================================
     FILTRAR POR DISPONIBILIDAD
  ===================================== */

  const setAvailableOnly = useCallback((availableOnly: boolean) => {
    setFilters((previous) => ({
      ...previous,
      availableOnly,
    }));
  }, []);

  /* =====================================
     CAMBIAR ORDENAMIENTO
  ===================================== */

  const setSort = useCallback((sort: CollectionProductSort) => {
    setFilters((previous) => ({
      ...previous,
      sort,
    }));
  }, []);

  /* =====================================
     RESTABLECER FILTROS
  ===================================== */

  const resetFilters = useCallback(() => {
    setFilters(createInitialCollectionProductFilters());
  }, []);

  /* =====================================
     VALORES DERIVADOS
  ===================================== */

  const isNotFound = !collection;

  const totalProducts = products.length;

  const totalResults = filteredProducts.length;

  const isEmpty = totalProducts === 0;

  const hasResults = totalResults > 0;

  const hasActiveFilters =
    filters.search.trim() !== "" ||
    filters.categoryId !== "" ||
    filters.availableOnly ||
    filters.sort !== "recommended";

  /* =====================================
     INTERFAZ PÚBLICA
  ===================================== */

  return {
    collection,

    products,

    filteredProducts,

    relatedCollections,

    availableCategoryIds,

    filters,

    isNotFound,

    totalProducts,

    totalResults,

    isEmpty,

    hasResults,

    hasActiveFilters,

    setSearch,

    setCategoryId,

    setAvailableOnly,

    setSort,

    resetFilters,
  };
}
