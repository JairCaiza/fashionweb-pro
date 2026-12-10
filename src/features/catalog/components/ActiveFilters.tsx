import { X } from "lucide-react";

import { categories } from "../../../config/categories.config";

import { collections } from "../data/collections.data";

import { colors } from "../data/colors.data";

import { CATALOG_AVAILABILITY_OPTIONS } from "../data/catalog.config";

import type { CatalogFilters } from "../types/catalog.types";

interface ActiveFiltersProps {
  filters: CatalogFilters;

  onChange: (changes: Partial<CatalogFilters>) => void;

  onClear: () => void;
}

interface FilterChip {
  id: string;
  label: string;
  onRemove: () => void;
}

export default function ActiveFilters({
  filters,
  onChange,
  onClear,
}: ActiveFiltersProps) {
  const chips: FilterChip[] = [];

  /* Búsqueda */

  if (filters.search.trim()) {
    chips.push({
      id: "search",
      label: `Búsqueda: ${filters.search}`,
      onRemove: () => onChange({ search: "" }),
    });
  }

  /* Categorías */

  filters.categories.forEach((id) => {
    const category = categories.find((item) => item.id === id);

    chips.push({
      id: `category-${id}`,

      label: category?.name ?? id,

      onRemove: () =>
        onChange({
          categories: filters.categories.filter((item) => item !== id),
        }),
    });
  });

  /* Colecciones */

  filters.collections.forEach((id) => {
    const collection = collections.find((item) => item.id === id);

    chips.push({
      id: `collection-${id}`,

      label: collection?.name ?? id,

      onRemove: () =>
        onChange({
          collections: filters.collections.filter((item) => item !== id),
        }),
    });
  });

  /* Marcas */

  filters.brands.forEach((brand) => {
    chips.push({
      id: `brand-${brand}`,

      label: brand,

      onRemove: () =>
        onChange({
          brands: filters.brands.filter((item) => item !== brand),
        }),
    });
  });

  /* Tallas */

  filters.sizes.forEach((size) => {
    chips.push({
      id: `size-${size}`,

      label: `Talla ${size}`,

      onRemove: () =>
        onChange({
          sizes: filters.sizes.filter((item) => item !== size),
        }),
    });
  });

  /* Colores */

  filters.colors.forEach((id) => {
    const color = colors.find((item) => item.id === id);

    chips.push({
      id: `color-${id}`,

      label: color?.name ?? id,

      onRemove: () =>
        onChange({
          colors: filters.colors.filter((item) => item !== id),
        }),
    });
  });

  /* Precio mínimo */

  if (filters.minPrice !== null) {
    chips.push({
      id: "min-price",

      label: `Desde $${filters.minPrice}`,

      onRemove: () => onChange({ minPrice: null }),
    });
  }

  /* Precio máximo */

  if (filters.maxPrice !== null) {
    chips.push({
      id: "max-price",

      label: `Hasta $${filters.maxPrice}`,

      onRemove: () => onChange({ maxPrice: null }),
    });
  }

  /* Disponibilidad */

  if (filters.availability !== "all") {
    const option = CATALOG_AVAILABILITY_OPTIONS.find(
      (item) => item.value === filters.availability,
    );

    chips.push({
      id: "availability",

      label: option?.label ?? filters.availability,

      onRemove: () => onChange({ availability: "all" }),
    });
  }

  /* Ofertas */

  if (filters.onlyOffers) {
    chips.push({
      id: "offers",

      label: "Ofertas",

      onRemove: () => onChange({ onlyOffers: false }),
    });
  }

  /* Nuevos ingresos */

  if (filters.onlyNew) {
    chips.push({
      id: "new",

      label: "Nuevos ingresos",

      onRemove: () => onChange({ onlyNew: false }),
    });
  }

  if (chips.length === 0) {
    return null;
  }

  return (
    <div className="flex flex-wrap items-center gap-2 rounded-xl border border-[#E8DFD2] bg-white p-3">
      <span className="mr-1 text-xs font-semibold text-[#756B72]">
        Filtros activos:
      </span>

      {chips.map((chip) => (
        <button
          key={chip.id}
          type="button"
          aria-label={`Eliminar filtro ${chip.label}`}
          onClick={chip.onRemove}
          className="inline-flex max-w-full items-center gap-2 rounded-full border border-[#AD3658]/15 bg-[#AD3658]/5 px-3 py-1.5 text-xs font-semibold text-[#AD3658] transition-colors hover:bg-[#AD3658] hover:text-white"
        >
          <span className="truncate">{chip.label}</span>

          <X size={13} className="shrink-0" />
        </button>
      ))}

      <button
        type="button"
        onClick={onClear}
        className="px-2 py-1 text-xs font-semibold text-[#756B72] transition-colors hover:text-[#AD3658] hover:underline"
      >
        Limpiar todo
      </button>
    </div>
  );
}
