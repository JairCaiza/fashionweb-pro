import { createContext } from "react";

import type { CartContextValue } from "../types/cart.types";

/* =========================================
   CONTEXTO GLOBAL DEL CARRITO
========================================= */

export const CartContext = createContext<CartContextValue | undefined>(
  undefined,
);
