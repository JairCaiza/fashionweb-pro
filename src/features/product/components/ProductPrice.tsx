import { Tag } from "lucide-react";

import { formatProductPrice } from "../utils/product-detail.utils";

interface ProductPriceProps {
  price: number;

  oldPrice?: number;

  discount: number;
}

export default function ProductPrice({
  price,
  oldPrice,
  discount,
}: ProductPriceProps) {
  const hasDiscount = oldPrice !== undefined && oldPrice > price;

  const savings = hasDiscount ? oldPrice - price : 0;

  return (
    <div className="space-y-2">
      {/* Precio principal */}

      <div aria-live="polite" className="flex flex-wrap items-center gap-3">
        <span className="text-3xl font-extrabold tracking-tight text-[#AD3658] sm:text-4xl">
          {formatProductPrice(price)}
        </span>

        {hasDiscount && (
          <span className="text-base font-medium text-[#756B72] line-through sm:text-lg">
            {formatProductPrice(oldPrice)}
          </span>
        )}

        {hasDiscount && discount > 0 && (
          <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#AD3658]/10 px-3 py-1.5 text-xs font-bold text-[#AD3658]">
            <Tag size={13} />-{discount}%
          </span>
        )}
      </div>

      {/* Ahorro */}

      {hasDiscount && (
        <p className="text-sm font-semibold text-[#287A50]">
          Ahorras {formatProductPrice(savings)} por unidad
        </p>
      )}

      <p className="text-xs text-[#756B72]">
        Precio expresado en dólares estadounidenses.
      </p>
    </div>
  );
}
