import type { ReactNode } from "react";

import WishlistProvider from "../features/wishlist/context/WishlistProvider";

import CartProvider from "../features/cart/context/CartProvider";

/* =========================================
   PROPIEDADES
========================================= */

interface AppProvidersProps {
  children: ReactNode;
}

/* =========================================
   PROVIDERS GLOBALES
========================================= */

export default function AppProviders({ children }: AppProvidersProps) {
  return (
    <WishlistProvider>
      <CartProvider>{children}</CartProvider>
    </WishlistProvider>
  );
}
