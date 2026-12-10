import { Heart } from "lucide-react";

import { useWishlist } from "../hooks/useWishlist";

/* =========================================
   PROPIEDADES
========================================= */

interface WishlistButtonProps {
  productId: string;
  productName?: string;
  variant?: "icon" | "full";
  className?: string;
}

/* =========================================
   COMPONENTE PRINCIPAL
========================================= */

export default function WishlistButton({
  productId,
  productName = "producto",
  variant = "icon",
  className = "",
}: WishlistButtonProps) {
  const { isFavorite, toggleItem } = useWishlist();

  const selected = isFavorite(productId);

  const label = selected
    ? `Eliminar ${productName} de favoritos`
    : `Agregar ${productName} a favoritos`;

  const baseClasses =
    "inline-flex items-center justify-center gap-2 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#AD3658]";

  const variantClasses =
    variant === "icon"
      ? "h-11 w-11 rounded-full shadow-sm"
      : "min-h-12 w-full rounded-xl px-5 py-3 text-sm font-semibold";

  const stateClasses = selected
    ? "border border-[#AD3658] bg-[#AD3658] text-white hover:bg-[#8E2946]"
    : "border border-[#E8DFD2] bg-white text-[#AD3658] hover:border-[#AD3658] hover:bg-[#FFFCF5]";

  return (
    <button
      type="button"
      aria-label={label}
      aria-pressed={selected}
      title={label}
      onClick={() => toggleItem(productId)}
      className={`${baseClasses} ${variantClasses} ${stateClasses} ${className}`}
    >
      <Heart
        size={21}
        strokeWidth={1.8}
        fill={selected ? "currentColor" : "none"}
        aria-hidden="true"
      />

      {variant === "full" && (
        <span>
          {selected ? "Guardado en favoritos" : "Guardar en favoritos"}
        </span>
      )}
    </button>
  );
}
