import { categories } from "../../../config/categories.config";

import { catalogService } from "../services/catalog.service";

import {
  DEFAULT_CATALOG_FILTERS,
  CATALOG_SORT_OPTIONS,
  CATALOG_AVAILABILITY_OPTIONS,
} from "../data/catalog.config";

import type { CatalogFilters } from "../types/catalog.types";

import type { ProductSize } from "../types/product.types";

function readList(params: URLSearchParams, key: string): string[] {
  return [
    ...new Set(
      params
        .getAll(key)
        .flatMap((value) => value.split(","))
        .map((value) => value.trim())
        .filter(Boolean),
    ),
  ];
}

function readPrice(value: string | null): number | null {
  if (value === null || value.trim() === "") {
    return null;
  }

  const number = Number(value);

  return Number.isFinite(number) && number >= 0 ? number : null;
}

function isProductSize(value: string): value is ProductSize {
  return (
    ["XS", "S", "M", "L", "XL", "XXL", "Única", "Personalizada"].includes(
      value,
    ) || /^\d+$/.test(value)
  );
}

export function parseCatalogFilters(params: URLSearchParams): CatalogFilters {
  const categoryIds = readList(params, "categoria")
    .map(
      (value) =>
        categories.find(
          (category) => category.slug === value || category.id === value,
        )?.id,
    )
    .filter((value): value is string => value !== undefined);

  const collectionIds = readList(params, "coleccion")
    .map(
      (value) =>
        catalogService
          .getCollections()
          .find(
            (collection) =>
              collection.slug === value || collection.id === value,
          )?.id,
    )
    .filter((value): value is string => value !== undefined);

  const sort = CATALOG_SORT_OPTIONS.find(
    (option) => option.value === params.get("orden"),
  );

  const availability = CATALOG_AVAILABILITY_OPTIONS.find(
    (option) => option.value === params.get("disponibilidad"),
  );

  let minPrice = readPrice(params.get("precioMin"));

  let maxPrice = readPrice(params.get("precioMax"));

  if (minPrice !== null && maxPrice !== null && minPrice > maxPrice) {
    [minPrice, maxPrice] = [maxPrice, minPrice];
  }

  return {
    search: params.get("q") ?? "",

    categories: [...new Set(categoryIds)],

    collections: [...new Set(collectionIds)],

    brands: readList(params, "marca"),

    sizes: readList(params, "talla").filter(isProductSize),

    colors: readList(params, "color"),

    minPrice,
    maxPrice,

    availability: availability?.value ?? DEFAULT_CATALOG_FILTERS.availability,

    onlyOffers: params.get("ofertas") === "1",

    onlyNew: params.get("nuevos") === "1",

    sort: sort?.value ?? DEFAULT_CATALOG_FILTERS.sort,
  };
}

export function serializeCatalogFilters(
  filters: CatalogFilters,
  page = 1,
): URLSearchParams {
  const params = new URLSearchParams();

  if (filters.search.trim()) {
    params.set("q", filters.search);
  }

  filters.categories.forEach((id) => {
    const category = categories.find((item) => item.id === id);

    if (category) {
      params.append("categoria", category.slug);
    }
  });

  filters.collections.forEach((id) => {
    const collection = catalogService
      .getCollections()
      .find((item) => item.id === id);

    if (collection) {
      params.append("coleccion", collection.slug);
    }
  });

  filters.brands.forEach((brand) => {
    params.append("marca", brand);
  });

  filters.sizes.forEach((size) => {
    params.append("talla", size);
  });

  filters.colors.forEach((color) => {
    params.append("color", color);
  });

  if (filters.minPrice !== null) {
    params.set("precioMin", String(filters.minPrice));
  }

  if (filters.maxPrice !== null) {
    params.set("precioMax", String(filters.maxPrice));
  }

  if (filters.availability !== "all") {
    params.set("disponibilidad", filters.availability);
  }

  if (filters.onlyOffers) {
    params.set("ofertas", "1");
  }

  if (filters.onlyNew) {
    params.set("nuevos", "1");
  }

  if (filters.sort !== DEFAULT_CATALOG_FILTERS.sort) {
    params.set("orden", filters.sort);
  }

  if (page > 1) {
    params.set("pagina", String(page));
  }

  return params;
}
