import type { Product } from "../../catalog/types/product.types";

/* =========================================
   ELEMENTO DE FAVORITOS
========================================= */

export interface WishlistItem {
  productId: string;
  addedAt: string;
}

/* =========================================
   ELEMENTO CON INFORMACIÓN DEL PRODUCTO
========================================= */

export interface WishlistProduct extends WishlistItem {
  product: Product;
}

/* =========================================
   DATOS PERSISTENTES
========================================= */

export interface WishlistStorage {
  version: 1;
  items: WishlistItem[];
}

/* =========================================
   CONTEXTO DE FAVORITOS
========================================= */

export interface WishlistContextValue {
  items: WishlistItem[];

  products: WishlistProduct[];

  totalItems: number;

  isEmpty: boolean;

  addItem: (productId: string) => void;

  removeItem: (productId: string) => void;

  toggleItem: (productId: string) => void;

  isFavorite: (productId: string) => boolean;

  clearWishlist: () => void;
}
