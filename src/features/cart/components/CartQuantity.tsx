import { Minus, Plus } from "lucide-react";

/* =========================================
   PROPIEDADES
========================================= */

interface CartQuantityProps {
  quantity: number;
  maximumQuantity: number;
  productName: string;
  onIncrease: () => void;
  onDecrease: () => void;
  disabled?: boolean;
}

/* =========================================
   CONTROL DE CANTIDADES
========================================= */

export default function CartQuantity({
  quantity,
  maximumQuantity,
  productName,
  onIncrease,
  onDecrease,
  disabled = false,
}: CartQuantityProps) {
  const canDecrease = !disabled && quantity > 1;

  const canIncrease = !disabled && quantity < maximumQuantity;

  const buttonClasses = `
    flex h-10 w-10 items-center justify-center
    text-[#352B3C] transition-colors
    hover:bg-[#F3E7D5] hover:text-[#AD3658]
    disabled:cursor-not-allowed
    disabled:opacity-35
    disabled:hover:bg-transparent
  `;

  return (
    <div className="space-y-1.5">
      <div
        role="group"
        aria-label={`Cantidad de ${productName}`}
        className="inline-flex items-center overflow-hidden rounded-lg border border-[#E8DFD2] bg-white"
      >
        <button
          type="button"
          onClick={onDecrease}
          disabled={!canDecrease}
          aria-label={`Disminuir cantidad de ${productName}`}
          className={buttonClasses}
        >
          <Minus size={16} />
        </button>

        <output
          aria-live="polite"
          className="flex h-10 min-w-10 items-center justify-center border-x border-[#E8DFD2] px-2 text-sm font-bold text-[#352B3C]"
        >
          {quantity}
        </output>

        <button
          type="button"
          onClick={onIncrease}
          disabled={!canIncrease}
          aria-label={`Aumentar cantidad de ${productName}`}
          className={buttonClasses}
        >
          <Plus size={16} />
        </button>
      </div>

      {quantity >= maximumQuantity && (
        <p className="text-[10px] font-medium text-[#A16207]">
          Límite alcanzado
        </p>
      )}
    </div>
  );
}
