import { Check } from "lucide-react";

import type { Product } from "../../catalog/types/product.types";

import { isColorAvailable } from "../utils/product-detail.utils";

interface ProductColorSelectorProps {
  product: Product;

  selectedColorId: string;

  onSelectColor: (colorId: string) => void;
}

export default function ProductColorSelector({
  product,
  selectedColorId,
  onSelectColor,
}: ProductColorSelectorProps) {
  const selectedColor = product.colors.find(
    (color) => color.id === selectedColorId,
  );

  if (product.colors.length === 0) {
    return null;
  }

  return (
    <fieldset className="space-y-4">
      <legend className="text-sm font-bold text-[#352B3C]">
        Color:
        <span className="ml-2 font-medium text-[#756B72]">
          {selectedColor?.name ?? "Seleccionar"}
        </span>
      </legend>

      <div className="flex flex-wrap gap-3">
        {product.colors.map((color) => {
          const selected = color.id === selectedColorId;

          const available = isColorAvailable(product, color.id);

          return (
            <button
              key={color.id}
              type="button"
              aria-label={`${color.name}${available ? "" : ", agotado"}`}
              aria-pressed={selected}
              title={`${color.name}${available ? "" : " - Agotado"}`}
              onClick={() => onSelectColor(color.id)}
              className="group flex flex-col items-center gap-2"
            >
              <span
                className={`flex h-12 w-12 items-center justify-center rounded-full border-2 p-1 transition-all ${
                  selected
                    ? "border-[#AD3658]"
                    : "border-[#E8DFD2] group-hover:border-[#AD3658]/50"
                }`}
              >
                <span
                  className={`relative flex h-full w-full items-center justify-center overflow-hidden rounded-full border border-black/10 ${
                    !available ? "opacity-50" : ""
                  }`}
                  style={{
                    background:
                      color.id === "multicolor"
                        ? "conic-gradient(#AD3658, #DDA83C, #78518C, #24364B, #C76D48, #AD3658)"
                        : color.hex,
                  }}
                >
                  {!available && (
                    <span className="absolute h-0.5 w-full -rotate-45 bg-[#756B72]" />
                  )}

                  {selected && (
                    <span className="relative z-10 rounded-full bg-white p-0.5 text-[#AD3658] shadow-sm">
                      <Check size={15} />
                    </span>
                  )}
                </span>
              </span>

              <span
                className={`text-xs ${
                  selected ? "font-semibold text-[#AD3658]" : "text-[#756B72]"
                }`}
              >
                {color.name}
              </span>
            </button>
          );
        })}
      </div>

      {selectedColorId && !isColorAvailable(product, selectedColorId) && (
        <p className="text-xs font-medium text-[#B42318]">
          Actualmente este color no está disponible.
        </p>
      )}
    </fieldset>
  );
}
