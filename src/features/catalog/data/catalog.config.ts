import type {
  CatalogFilters,
  CatalogSort,
  CatalogAvailability,
} from "../types/catalog.types";

export const CATALOG_PAGE_SIZE = 12;

export const DEFAULT_CATALOG_FILTERS: CatalogFilters = {
  search: "",

  categories: [],

  collections: [],

  brands: [],

  sizes: [],

  colors: [],

  minPrice: null,

  maxPrice: null,

  availability: "all",

  onlyOffers: false,

  onlyNew: false,

  sort: "relevancia",
};

export const CATALOG_SORT_OPTIONS: {
  value: CatalogSort;
  label: string;
}[] = [
  {
    value: "relevancia",
    label: "Relevancia",
  },
  {
    value: "recientes",
    label: "Más recientes",
  },
  {
    value: "precio-asc",
    label: "Menor precio",
  },
  {
    value: "precio-desc",
    label: "Mayor precio",
  },
  {
    value: "nombre-asc",
    label: "Nombre: A - Z",
  },
  {
    value: "nombre-desc",
    label: "Nombre: Z - A",
  },
];

export const CATALOG_AVAILABILITY_OPTIONS: {
  value: CatalogAvailability;
  label: string;
}[] = [
  {
    value: "all",
    label: "Todos los productos",
  },
  {
    value: "in_stock",
    label: "Disponibles",
  },
  {
    value: "made_to_order",
    label: "Bajo pedido",
  },
  {
    value: "out_of_stock",
    label: "Agotados",
  },
];
