import type { Collection } from "../../catalog/types/collection.types";

import type { Product } from "../../catalog/types/product.types";

/* =========================================
   COLECCIÓN CON INFORMACIÓN ADICIONAL
========================================= */

export interface CollectionSummary extends Collection {
  productCount: number;

  minimumPrice: number | null;
  maximumPrice: number | null;

  categoryIds: string[];

  hasAvailableProducts: boolean;
}

/* =========================================
   DETALLE COMPLETO DE COLECCIÓN
========================================= */

export interface CollectionDetail extends CollectionSummary {
  products: Product[];

  relatedCollections: CollectionSummary[];
}

/* =========================================
   ORDENAMIENTO DE COLECCIONES
========================================= */

export type CollectionSort =
  | "recommended"
  | "name_asc"
  | "name_desc"
  | "products_desc";

/* =========================================
   FILTROS DE COLECCIONES
========================================= */

export interface CollectionFilters {
  search: string;

  featuredOnly: boolean;

  sort: CollectionSort;
}

/* =========================================
   ORDENAMIENTO DE PRODUCTOS
========================================= */

export type CollectionProductSort =
  | "recommended"
  | "price_asc"
  | "price_desc"
  | "name_asc"
  | "newest";

/* =========================================
   FILTROS DE PRODUCTOS DE UNA COLECCIÓN
========================================= */

export interface CollectionProductFilters {
  search: string;

  categoryId: string;

  availableOnly: boolean;

  sort: CollectionProductSort;
}

/* =========================================
   OPCIÓN DE ORDENAMIENTO
========================================= */

export interface CollectionSortOption<T extends string> {
  value: T;

  label: string;
}

/* =========================================
   OPCIONES DE COLECCIONES
========================================= */

export const COLLECTION_SORT_OPTIONS: CollectionSortOption<CollectionSort>[] = [
  {
    value: "recommended",
    label: "Recomendadas",
  },
  {
    value: "name_asc",
    label: "Nombre: A - Z",
  },
  {
    value: "name_desc",
    label: "Nombre: Z - A",
  },
  {
    value: "products_desc",
    label: "Mayor cantidad de productos",
  },
];

/* =========================================
   OPCIONES DE PRODUCTOS
========================================= */

export const COLLECTION_PRODUCT_SORT_OPTIONS: CollectionSortOption<CollectionProductSort>[] =
  [
    {
      value: "recommended",
      label: "Recomendados",
    },
    {
      value: "price_asc",
      label: "Menor precio",
    },
    {
      value: "price_desc",
      label: "Mayor precio",
    },
    {
      value: "name_asc",
      label: "Nombre: A - Z",
    },
    {
      value: "newest",
      label: "Más recientes",
    },
  ];

/* =========================================
   FILTROS INICIALES DE COLECCIONES
========================================= */

export function createInitialCollectionFilters(): CollectionFilters {
  return {
    search: "",
    featuredOnly: false,
    sort: "recommended",
  };
}

/* =========================================
   FILTROS INICIALES DE PRODUCTOS
========================================= */

export function createInitialCollectionProductFilters(): CollectionProductFilters {
  return {
    search: "",
    categoryId: "",
    availableOnly: false,
    sort: "recommended",
  };
}
