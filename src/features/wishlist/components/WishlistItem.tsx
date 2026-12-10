import { Trash2 } from "lucide-react";

import ProductCard from "../../catalog/components/ProductCard";

import { useWishlist } from "../hooks/useWishlist";

import type { WishlistProduct } from "../types/wishlist.types";

/* =========================================
   PROPIEDADES
========================================= */

interface WishlistItemProps {
  item: WishlistProduct;
}

/* =========================================
   COMPONENTE PRINCIPAL
========================================= */

export default function WishlistItem({ item }: WishlistItemProps) {
  const { removeItem } = useWishlist();

  const { product } = item;

  return (
    <div className="flex h-full min-w-0 flex-col gap-3">
      {/* Tarjeta del producto */}

      <div className="flex flex-1 flex-col">
        <ProductCard product={product} />
      </div>

      {/* Eliminar favorito */}

      <button
        type="button"
        aria-label={`Eliminar ${product.name} de favoritos`}
        onClick={() => removeItem(product.id)}
        className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-[#E8DFD2] bg-white px-3 py-3 text-xs font-semibold text-[#756B72] transition-colors hover:border-[#B42318]/30 hover:bg-red-50 hover:text-[#B42318] sm:text-sm"
      >
        <Trash2 size={16} aria-hidden="true" />
        Eliminar de favoritos
      </button>
    </div>
  );
}
