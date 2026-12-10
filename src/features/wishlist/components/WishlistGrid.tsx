import WishlistItem from "./WishlistItem";

import type { WishlistProduct } from "../types/wishlist.types";

/* =========================================
   PROPIEDADES
========================================= */

interface WishlistGridProps {
  products: WishlistProduct[];
}

/* =========================================
   COMPONENTE PRINCIPAL
========================================= */

export default function WishlistGrid({ products }: WishlistGridProps) {
  if (products.length === 0) {
    return null;
  }

  return (
    <div
      aria-label="Listado de productos favoritos"
      className="grid grid-cols-2 items-stretch gap-3 sm:gap-5 md:grid-cols-3 xl:grid-cols-4"
    >
      {products.map((item) => (
        <WishlistItem key={item.productId} item={item} />
      ))}
    </div>
  );
}
