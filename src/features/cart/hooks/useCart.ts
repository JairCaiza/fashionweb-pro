import { useContext } from "react";

import { CartContext } from "../context/CartContext";

import type { CartContextValue } from "../types/cart.types";

/* =========================================
   HOOK GLOBAL DEL CARRITO
========================================= */

export function useCart(): CartContextValue {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart debe utilizarse dentro de CartProvider.");
  }

  return context;
}
