import { useCallback, useMemo, useState } from "react";

import { collectionsService } from "../services/collections.service";

import type {
  CollectionFilters,
  CollectionSort,
} from "../types/collections.types";

import { createInitialCollectionFilters } from "../types/collections.types";

import { filterCollections } from "../utils/collections.utils";

/* =========================================
   HOOK GENERAL DE COLECCIONES
========================================= */

export function useCollections() {
  /* =====================================
     ESTADO DE FILTROS
  ===================================== */

  const [filters, setFilters] = useState<CollectionFilters>(
    createInitialCollectionFilters,
  );

  /* =====================================
     COLECCIONES DISPONIBLES
  ===================================== */

  const collections = useMemo(() => collectionsService.getCollections(), []);

  /* =====================================
     COLECCIONES DESTACADAS
  ===================================== */

  const featuredCollections = useMemo(
    () => collections.filter((collection) => collection.featured).slice(0, 4),
    [collections],
  );

  /* =====================================
     COLECCIONES FILTRADAS
  ===================================== */

  const filteredCollections = useMemo(
    () => filterCollections(collections, filters),
    [collections, filters],
  );

  /* =====================================
     ESTADÍSTICAS
  ===================================== */

  const statistics = useMemo(
    () => collectionsService.getCollectionStatistics(),
    [],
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
     MOSTRAR SOLO DESTACADAS
  ===================================== */

  const setFeaturedOnly = useCallback((featuredOnly: boolean) => {
    setFilters((previous) => ({
      ...previous,
      featuredOnly,
    }));
  }, []);

  /* =====================================
     CAMBIAR ORDENAMIENTO
  ===================================== */

  const setSort = useCallback((sort: CollectionSort) => {
    setFilters((previous) => ({
      ...previous,
      sort,
    }));
  }, []);

  /* =====================================
     RESTABLECER FILTROS
  ===================================== */

  const resetFilters = useCallback(() => {
    setFilters(createInitialCollectionFilters());
  }, []);

  /* =====================================
     VALORES DERIVADOS
  ===================================== */

  const totalCollections = collections.length;

  const totalResults = filteredCollections.length;

  const isEmpty = totalCollections === 0;

  const hasResults = totalResults > 0;

  const hasActiveFilters =
    filters.search.trim() !== "" ||
    filters.featuredOnly ||
    filters.sort !== "recommended";

  /* =====================================
     INTERFAZ PÚBLICA
  ===================================== */

  return {
    collections,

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
  };
}
