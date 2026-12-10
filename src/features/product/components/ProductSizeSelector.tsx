import { Ruler, Clock } from "lucide-react";

import type { Product, ProductSize } from "../../catalog/types/product.types";

import {
  findProductVariant,
  isPurchasableVariant,
} from "../utils/product-detail.utils";

interface ProductSizeSelectorProps {
  product: Product;

  sizes: ProductSize[];

  selectedColorId: string;

  selectedSize: ProductSize | null;

  onSelectSize: (size: ProductSize) => void;

  onOpenSizeGuide?: () => void;
}

export default function ProductSizeSelector({
  product,
  sizes,
  selectedColorId,
  selectedSize,
  onSelectSize,
  onOpenSizeGuide,
}: ProductSizeSelectorProps) {
  if (sizes.length === 0) {
    return null;
  }

  return (
    <fieldset className="space-y-4">
      {/* Encabezado */}

      <legend className="w-full">
        <span className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-sm font-bold text-[#352B3C]">
            Talla:
            <span className="ml-2 font-medium text-[#756B72]">
              {selectedSize ?? "Seleccionar"}
            </span>
          </span>

          {onOpenSizeGuide && (
            <button
              type="button"
              onClick={onOpenSizeGuide}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#AD3658] hover:underline"
            >
              <Ruler size={16} />
              Guía de tallas
            </button>
          )}
        </span>
      </legend>

      {/* Opciones */}

      <div className="flex flex-wrap gap-2">
        {sizes.map((size) => {
          const variant = findProductVariant(product, selectedColorId, size);

          const selected = selectedSize === size;

          const exists = variant !== undefined;

          const available =
            variant !== undefined && isPurchasableVariant(variant);

          const madeToOrder = variant?.availability === "made_to_order";

          return (
            <button
              key={size}
              type="button"
              disabled={!exists}
              aria-pressed={selected}
              aria-label={`${size}${
                !exists
                  ? ", no disponible en este color"
                  : !available
                    ? ", agotada"
                    : madeToOrder
                      ? ", bajo pedido"
                      : ""
              }`}
              onClick={() => onSelectSize(size)}
              className={`relative inline-flex min-h-12 min-w-12 items-center justify-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-semibold transition-all ${
                selected
                  ? "border-[#AD3658] bg-[#AD3658] text-white"
                  : !exists
                    ? "cursor-not-allowed border-[#E8DFD2] bg-gray-50 text-gray-300 line-through"
                    : !available
                      ? "border-[#E8DFD2] bg-gray-50 text-gray-400 line-through"
                      : madeToOrder
                        ? "border-[#78518C]/30 bg-[#F3E7D5] text-[#78518C] hover:border-[#78518C]"
                        : "border-[#E8DFD2] bg-white text-[#352B3C] hover:border-[#AD3658] hover:text-[#AD3658]"
              }`}
            >
              {madeToOrder && <Clock size={15} />}

              {size}
            </button>
          );
        })}
      </div>

      <p className="text-xs leading-relaxed text-[#756B72]">
        Las tallas tachadas no están disponibles para compra en el color
        seleccionado.
      </p>
    </fieldset>
  );
}
