import { useState } from "react";

import type { ReactNode } from "react";

import { ChevronDown, SlidersHorizontal, RotateCcw, Check } from "lucide-react";

import { categories } from "../../../config/categories.config";

import { collections } from "../data/collections.data";

import { CATALOG_AVAILABILITY_OPTIONS } from "../data/catalog.config";

import type {
  CatalogFilters as CatalogFiltersType,
  CatalogPriceRange,
  CatalogAvailability,
} from "../types/catalog.types";

import type { ProductColor, ProductSize } from "../types/product.types";

/* =========================================
   PROPIEDADES
========================================= */

export interface CatalogFiltersProps {
  filters: CatalogFiltersType;

  availableBrands: string[];

  availableSizes: ProductSize[];

  availableColors: ProductColor[];

  priceRange: CatalogPriceRange;

  activeFiltersCount: number;

  onChange: (changes: Partial<CatalogFiltersType>) => void;

  onClear: () => void;
}

/* =========================================
   SECCIÓN DESPLEGABLE
========================================= */

interface FilterSectionProps {
  title: string;
  children: ReactNode;
  defaultOpen?: boolean;
}

function FilterSection({
  title,
  children,
  defaultOpen = true,
}: FilterSectionProps) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <section className="border-b border-[#E8DFD2] py-5">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between text-left text-sm font-bold text-[#352B3C]"
      >
        {title}

        <ChevronDown
          size={17}
          className={`transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {open && <div className="mt-4 space-y-3">{children}</div>}
    </section>
  );
}

/* =========================================
   CHECKBOX REUTILIZABLE
========================================= */

interface FilterCheckboxProps {
  label: string;
  checked: boolean;
  onChange: () => void;
}

function FilterCheckbox({ label, checked, onChange }: FilterCheckboxProps) {
  return (
    <label className="group flex cursor-pointer items-center gap-3">
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="peer sr-only"
      />

      <span
        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded border transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-[#AD3658] peer-focus-visible:ring-offset-2 ${
          checked
            ? "border-[#AD3658] bg-[#AD3658] text-white"
            : "border-[#D8CFC5] bg-white group-hover:border-[#AD3658]"
        }`}
      >
        {checked && <Check size={13} />}
      </span>

      <span
        className={`text-sm transition-colors ${
          checked
            ? "font-semibold text-[#AD3658]"
            : "text-[#756B72] group-hover:text-[#352B3C]"
        }`}
      >
        {label}
      </span>
    </label>
  );
}

/* =========================================
   FUNCIÓN AUXILIAR
========================================= */

function toggleValue<T>(values: T[], value: T): T[] {
  return values.includes(value)
    ? values.filter((item) => item !== value)
    : [...values, value];
}

/* =========================================
   COMPONENTE PRINCIPAL
========================================= */

export default function CatalogFilters({
  filters,
  availableBrands,
  availableSizes,
  availableColors,
  priceRange,
  activeFiltersCount,
  onChange,
  onClear,
}: CatalogFiltersProps) {
  return (
    <aside className="rounded-2xl border border-[#E8DFD2] bg-white p-5">
      {/* Encabezado */}

      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <SlidersHorizontal size={19} className="text-[#AD3658]" />

          <h2 className="text-lg font-bold text-[#352B3C]">Filtros</h2>

          {activeFiltersCount > 0 && (
            <span className="flex h-6 min-w-6 items-center justify-center rounded-full bg-[#AD3658]/10 px-1.5 text-xs font-bold text-[#AD3658]">
              {activeFiltersCount}
            </span>
          )}
        </div>

        {activeFiltersCount > 0 && (
          <button
            type="button"
            onClick={onClear}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#AD3658] hover:underline"
          >
            <RotateCcw size={13} />
            Limpiar
          </button>
        )}
      </div>

      {/* Categorías */}

      <FilterSection title="Categorías">
        {categories.map((category) => (
          <FilterCheckbox
            key={category.id}
            label={category.name}
            checked={filters.categories.includes(category.id)}
            onChange={() =>
              onChange({
                categories: toggleValue(filters.categories, category.id),
              })
            }
          />
        ))}
      </FilterSection>

      {/* Colecciones */}

      <FilterSection title="Colecciones">
        {collections
          .filter((collection) => collection.active)
          .map((collection) => (
            <FilterCheckbox
              key={collection.id}
              label={collection.name}
              checked={filters.collections.includes(collection.id)}
              onChange={() =>
                onChange({
                  collections: toggleValue(filters.collections, collection.id),
                })
              }
            />
          ))}
      </FilterSection>

      {/* Tallas */}

      <FilterSection title="Tallas">
        <div className="grid grid-cols-3 gap-2">
          {availableSizes.map((size) => {
            const selected = filters.sizes.includes(size);

            return (
              <button
                key={size}
                type="button"
                aria-pressed={selected}
                onClick={() =>
                  onChange({
                    sizes: toggleValue(filters.sizes, size),
                  })
                }
                className={`min-h-10 rounded-lg border px-1.5 py-2 text-xs font-semibold transition-all ${
                  size === "Personalizada" ? "col-span-2" : ""
                } ${
                  selected
                    ? "border-[#AD3658] bg-[#AD3658] text-white"
                    : "border-[#E8DFD2] text-[#352B3C] hover:border-[#AD3658]"
                }`}
              >
                {size}
              </button>
            );
          })}
        </div>
      </FilterSection>

      {/* Colores */}

      <FilterSection title="Colores">
        <div className="grid grid-cols-4 gap-x-2 gap-y-4">
          {availableColors.map((color) => {
            const selected = filters.colors.includes(color.id);

            return (
              <button
                key={color.id}
                type="button"
                title={color.name}
                aria-label={`Color ${color.name}`}
                aria-pressed={selected}
                onClick={() =>
                  onChange({
                    colors: toggleValue(filters.colors, color.id),
                  })
                }
                className="group flex flex-col items-center gap-1.5"
              >
                <span
                  className={`flex h-9 w-9 items-center justify-center rounded-full border-2 p-0.5 transition-all ${
                    selected
                      ? "border-[#AD3658]"
                      : "border-transparent group-hover:border-[#D8CFC5]"
                  }`}
                >
                  <span
                    className="flex h-full w-full items-center justify-center rounded-full border border-black/10"
                    style={{
                      background:
                        color.id === "multicolor"
                          ? "conic-gradient(#AD3658, #DDA83C, #78518C, #24364B, #C76D48, #AD3658)"
                          : color.hex,
                    }}
                  >
                    {selected && (
                      <span className="rounded-full bg-white p-0.5 text-[#352B3C]">
                        <Check size={12} />
                      </span>
                    )}
                  </span>
                </span>

                <span className="text-center text-[10px] leading-tight text-[#756B72]">
                  {color.name}
                </span>
              </button>
            );
          })}
        </div>
      </FilterSection>

      {/* Precio */}

      <FilterSection title="Rango de precio">
        <div className="grid grid-cols-2 gap-3">
          <label className="space-y-1.5">
            <span className="text-xs text-[#756B72]">Desde ($)</span>

            <input
              type="number"
              min={0}
              step="0.01"
              value={filters.minPrice ?? ""}
              placeholder={String(priceRange.min)}
              onChange={(event) => {
                const value = event.target.value;

                onChange({
                  minPrice: value === "" ? null : Math.max(0, Number(value)),
                });
              }}
              className="w-full rounded-lg border border-[#E8DFD2] px-3 py-2.5 text-sm outline-none focus:border-[#AD3658]"
            />
          </label>

          <label className="space-y-1.5">
            <span className="text-xs text-[#756B72]">Hasta ($)</span>

            <input
              type="number"
              min={0}
              step="0.01"
              value={filters.maxPrice ?? ""}
              placeholder={String(priceRange.max)}
              onChange={(event) => {
                const value = event.target.value;

                onChange({
                  maxPrice: value === "" ? null : Math.max(0, Number(value)),
                });
              }}
              className="w-full rounded-lg border border-[#E8DFD2] px-3 py-2.5 text-sm outline-none focus:border-[#AD3658]"
            />
          </label>
        </div>

        <p className="text-xs text-[#756B72]">Precios expresados en dólares.</p>
      </FilterSection>

      {/* Marcas */}

      <FilterSection title="Marcas" defaultOpen={false}>
        {availableBrands.map((brand) => (
          <FilterCheckbox
            key={brand}
            label={brand}
            checked={filters.brands.includes(brand)}
            onChange={() =>
              onChange({
                brands: toggleValue(filters.brands, brand),
              })
            }
          />
        ))}
      </FilterSection>

      {/* Disponibilidad */}

      <FilterSection title="Disponibilidad">
        {CATALOG_AVAILABILITY_OPTIONS.map((option) => (
          <label
            key={option.value}
            className="flex cursor-pointer items-center gap-3 text-sm text-[#756B72]"
          >
            <input
              type="radio"
              name="catalog-availability"
              value={option.value}
              checked={filters.availability === option.value}
              onChange={() =>
                onChange({
                  availability: option.value as CatalogAvailability,
                })
              }
              className="h-4 w-4 accent-[#AD3658]"
            />

            {option.label}
          </label>
        ))}
      </FilterSection>

      {/* Promociones */}

      <FilterSection title="Promociones y novedades">
        <FilterCheckbox
          label="Solo ofertas"
          checked={filters.onlyOffers}
          onChange={() =>
            onChange({
              onlyOffers: !filters.onlyOffers,
            })
          }
        />

        <FilterCheckbox
          label="Nuevos ingresos"
          checked={filters.onlyNew}
          onChange={() =>
            onChange({
              onlyNew: !filters.onlyNew,
            })
          }
        />
      </FilterSection>

      {/* Pie */}

      <p className="pt-5 text-center text-xs leading-relaxed text-[#756B72]">
        Encuentra prendas que reflejen tu estilo y personalidad.
      </p>
    </aside>
  );
}
