import { useContext } from "react";

import { WishlistContext } from "../context/WishlistContext";

/* =========================================
   HOOK DE FAVORITOS
========================================= */

export function useWishlist() {
  const context = useContext(WishlistContext);

  if (context === undefined) {
    throw new Error("useWishlist debe utilizarse dentro de WishlistProvider.");
  }

  return context;
}
