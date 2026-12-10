import { Heart, ShoppingBag } from "lucide-react";

import { Link } from "react-router-dom";

import { ROUTES } from "../../config/routes.config";

import { useWishlist } from "../../features/wishlist/hooks/useWishlist";

import { useCart } from "../../features/cart/hooks/useCart";

/* =========================================
   PROPIEDADES
========================================= */

interface HeaderActionsProps {
  onOpenCart: () => void;
}

/* =========================================
   ACCIONES DEL ENCABEZADO
========================================= */

export default function HeaderActions({ onOpenCart }: HeaderActionsProps) {
  /* =====================================
     ESTADO GLOBAL DE FAVORITOS
  ===================================== */

  const { totalItems: wishlistCount } = useWishlist();

  /* =====================================
     ESTADO GLOBAL DEL CARRITO
  ===================================== */

  const { totalItems: cartCount } = useCart();

  /* =====================================
     INTERFAZ
  ===================================== */

  return (
    <div className="flex shrink-0 items-center gap-4 lg:gap-6">
      {/* =================================
          FAVORITOS
      ================================= */}

      <Link
        to={ROUTES.WISHLIST}
        aria-label={`Favoritos: ${wishlistCount} productos`}
        className="group flex flex-col items-center gap-1 rounded-lg text-text focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
      >
        <div className="relative">
          <Heart
            size={24}
            strokeWidth={1.7}
            aria-hidden="true"
            className="transition-colors group-hover:text-primary"
          />

          {/* Contador de favoritos */}

          {wishlistCount > 0 && (
            <span
              aria-hidden="true"
              className="absolute -right-2 -top-2 flex min-h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-bold text-white"
            >
              {wishlistCount > 99 ? "99+" : wishlistCount}
            </span>
          )}
        </div>

        <span className="hidden text-[11px] font-medium text-text-muted lg:block">
          Favoritos
        </span>
      </Link>

      {/* =================================
          CARRITO DE COMPRAS
      ================================= */}

      <button
        type="button"
        onClick={onOpenCart}
        aria-label={`Abrir mi bolsa: ${cartCount} unidades`}
        aria-haspopup="dialog"
        className="group flex cursor-pointer flex-col items-center gap-1 rounded-lg text-text focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
      >
        <div className="relative">
          <ShoppingBag
            size={24}
            strokeWidth={1.7}
            aria-hidden="true"
            className="transition-colors group-hover:text-primary"
          />

          {/* Contador del carrito */}

          {cartCount > 0 && (
            <span
              aria-hidden="true"
              className="absolute -right-2 -top-2 flex min-h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-bold text-white"
            >
              {cartCount > 99 ? "99+" : cartCount}
            </span>
          )}
        </div>

        <span className="hidden text-[11px] font-medium text-text-muted lg:block">
          Mi bolsa
        </span>
      </button>
    </div>
  );
}
