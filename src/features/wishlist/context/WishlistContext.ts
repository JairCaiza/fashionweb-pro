import { createContext } from "react";

import type { WishlistContextValue } from "../types/wishlist.types";

/* =========================================
   CONTEXTO GLOBAL
========================================= */

export const WishlistContext = createContext<WishlistContextValue | undefined>(
  undefined,
);
