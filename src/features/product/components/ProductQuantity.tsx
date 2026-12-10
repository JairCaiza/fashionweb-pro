import { Minus, Plus } from "lucide-react";

import { formatProductPrice } from "../utils/product-detail.utils";

interface ProductQuantityProps {
  quantity: number;

  maximumQuantity: number;

  price: number;

  subtotal: number;

  disabled?: boolean;

  onIncrease: () => void;

  onDecrease: () => void;
}

export default function ProductQuantity({
  quantity,
  maximumQuantity,
  price,
  subtotal,
  disabled = false,
  onIncrease,
  onDecrease,
}: ProductQuantityProps) {
  const unavailable = disabled || maximumQuantity <= 0;

  const reachedMaximum = quantity >= maximumQuantity && maximumQuantity > 0;

  return (
    <div className="space-y-4">
      {/* Selector de cantidad */}

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm font-bold text-[#352B3C]">Cantidad</p>

          <p className="mt-1 text-xs text-[#756B72]">
            {unavailable
              ? "No disponible"
              : `Máximo ${maximumQuantity} ${
                  maximumQuantity === 1 ? "unidad" : "unidades"
                } por selección`}
          </p>
        </div>

        <div className="inline-flex items-center overflow-hidden rounded-xl border border-[#E8DFD2] bg-white">
          {/* Disminuir */}

          <button
            type="button"
            aria-label="Disminuir cantidad"
            disabled={unavailable || quantity <= 1}
            onClick={onDecrease}
            className="flex h-12 w-12 items-center justify-center text-[#352B3C] transition-colors hover:bg-[#F3E7D5] hover:text-[#AD3658] disabled:cursor-not-allowed disabled:opacity-30"
          >
            <Minus size={19} />
          </button>

          {/* Cantidad actual */}

          <output
            aria-live="polite"
            aria-label="Cantidad seleccionada"
            className="flex h-12 min-w-12 items-center justify-center border-x border-[#E8DFD2] px-3 text-base font-bold tabular-nums text-[#352B3C]"
          >
            {quantity}
          </output>

          {/* Aumentar */}

          <button
            type="button"
            aria-label="Aumentar cantidad"
            disabled={unavailable || reachedMaximum}
            onClick={onIncrease}
            className="flex h-12 w-12 items-center justify-center text-[#352B3C] transition-colors hover:bg-[#F3E7D5] hover:text-[#AD3658] disabled:cursor-not-allowed disabled:opacity-30"
          >
            <Plus size={19} />
          </button>
        </div>
      </div>

      {/* Límite alcanzado */}

      {reachedMaximum && !unavailable && (
        <p className="text-xs font-medium text-[#A16207]">
          Has alcanzado la cantidad máxima permitida para esta selección.
        </p>
      )}

      {/* Subtotal */}

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#E8DFD2] bg-[#FFFCF5] p-4">
        <div>
          <p className="text-sm font-bold text-[#352B3C]">Subtotal</p>

          <p className="mt-1 text-xs text-[#756B72]">
            {quantity} × {formatProductPrice(price)}
          </p>
        </div>

        <span
          aria-live="polite"
          className="text-xl font-extrabold tabular-nums text-[#AD3658] sm:text-2xl"
        >
          {formatProductPrice(subtotal)}
        </span>
      </div>
    </div>
  );
}
