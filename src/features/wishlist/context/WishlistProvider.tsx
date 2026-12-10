import { useCallback, useEffect, useMemo, useState } from "react";

import type { ReactNode } from "react";

import { WishlistContext } from "./WishlistContext";

import type {
  WishlistContextValue,
  WishlistItem,
} from "../types/wishlist.types";

import {
  addWishlistItem,
  removeWishlistItem,
  toggleWishlistItem,
  hasWishlistItem,
  resolveWishlistProducts,
} from "../utils/wishlist.utils";

import { loadWishlist, saveWishlist } from "../utils/wishlist-storage.utils";

/* =========================================
   PROPIEDADES
========================================= */

interface WishlistProviderProps {
  children: ReactNode;
}

/* =========================================
   PROVIDER PRINCIPAL
========================================= */

export default function WishlistProvider({ children }: WishlistProviderProps) {
  /* =====================================
     ESTADO INICIAL
  ===================================== */

  const [items, setItems] = useState<WishlistItem[]>(loadWishlist);

  /* =====================================
     PERSISTENCIA
  ===================================== */

  useEffect(() => {
    const saved = saveWishlist(items);

    if (!saved) {
      console.warn("No fue posible guardar los favoritos.");
    }
  }, [items]);

  /* =====================================
     AGREGAR FAVORITO
  ===================================== */

  const addItem = useCallback((productId: string) => {
    setItems((previousItems) => addWishlistItem(previousItems, productId));
  }, []);

  /* =====================================
     ELIMINAR FAVORITO
  ===================================== */

  const removeItem = useCallback((productId: string) => {
    setItems((previousItems) => removeWishlistItem(previousItems, productId));
  }, []);

  /* =====================================
     ALTERNAR FAVORITO
  ===================================== */

  const toggleItem = useCallback((productId: string) => {
    setItems((previousItems) => toggleWishlistItem(previousItems, productId));
  }, []);

  /* =====================================
     CONSULTAR FAVORITO
  ===================================== */

  const isFavorite = useCallback(
    (productId: string) => {
      return hasWishlistItem(items, productId);
    },
    [items],
  );

  /* =====================================
     LIMPIAR FAVORITOS
  ===================================== */

  const clearWishlist = useCallback(() => {
    setItems([]);
  }, []);

  /* =====================================
     RESOLVER PRODUCTOS
  ===================================== */

  const products = useMemo(() => resolveWishlistProducts(items), [items]);

  /* =====================================
     INFORMACIÓN DERIVADA
  ===================================== */

  const totalItems = products.length;

  const isEmpty = totalItems === 0;

  /* =====================================
     VALOR DEL CONTEXTO
  ===================================== */

  const value = useMemo<WishlistContextValue>(
    () => ({
      items,
      products,
      totalItems,
      isEmpty,
      addItem,
      removeItem,
      toggleItem,
      isFavorite,
      clearWishlist,
    }),
    [
      items,
      products,
      totalItems,
      isEmpty,
      addItem,
      removeItem,
      toggleItem,
      isFavorite,
      clearWishlist,
    ],
  );

  /* =====================================
     RENDERIZADO
  ===================================== */

  return (
    <WishlistContext.Provider value={value}>
      {children}
    </WishlistContext.Provider>
  );
}
