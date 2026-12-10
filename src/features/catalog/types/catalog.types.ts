import type { ProductSize } from "./product.types";

export type CatalogSort =
  | "relevancia"
  | "recientes"
  | "precio-asc"
  | "precio-desc"
  | "nombre-asc"
  | "nombre-desc";

export type CatalogAvailability =
  | "all"
  | "in_stock"
  | "out_of_stock"
  | "made_to_order";

export interface CatalogFilters {
  search: string;

  categories: string[];

  collections: string[];

  brands: string[];

  sizes: ProductSize[];

  colors: string[];

  minPrice: number | null;

  maxPrice: number | null;

  availability: CatalogAvailability;

  onlyOffers: boolean;

  onlyNew: boolean;

  sort: CatalogSort;
}

export interface CatalogOption {
  value: string;
  label: string;
}

export interface CatalogColorOption {
  id: string;
  name: string;
  hex: string;
}

export interface CatalogPriceRange {
  min: number;
  max: number;
}

export interface CatalogPagination {
  currentPage: number;

  pageSize: number;

  totalItems: number;

  totalPages: number;

  startIndex: number;

  endIndex: number;
}
