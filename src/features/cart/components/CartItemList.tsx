import type { CartProduct } from "../types/cart.types";

import CartItem from "./CartItem";

/* =========================================
   PROPIEDADES
========================================= */

interface CartItemListProps {
  products: CartProduct[];
  onRemove: (itemId: string) => void;
  onIncrease: (itemId: string) => void;
  onDecrease: (itemId: string) => void;
}

/* =========================================
   LISTADO DE PRODUCTOS
========================================= */

export default function CartItemList({
  products,
  onRemove,
  onIncrease,
  onDecrease,
}: CartItemListProps) {
  if (products.length === 0) {
    return null;
  }

  return (
    <div aria-label="Productos de mi bolsa" className="space-y-4">
      {products.map((item) => (
        <CartItem
          key={item.id}
          item={item}
          onRemove={onRemove}
          onIncrease={onIncrease}
          onDecrease={onDecrease}
        />
      ))}
    </div>
  );
}
