import { useEffect, useRef } from "react";

import { X, ChevronRight, Heart, ShoppingBag } from "lucide-react";

import { Link } from "react-router-dom";

import Logo from "../ui/Logo";
import SearchBar from "./SearchBar";
import NavigationLink from "./NavigationLink";

import {
  mainNavigation,
  companyNavigation,
} from "../../config/navigation.config";

import { ROUTES } from "../../config/routes.config";

import { useWishlist } from "../../features/wishlist/hooks/useWishlist";

import { useCart } from "../../features/cart/hooks/useCart";

/* =========================================
   PROPIEDADES
========================================= */

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

/* =========================================
   MENÚ DE NAVEGACIÓN MÓVIL
========================================= */

export default function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  /* =====================================
     ESTADO GLOBAL DE FAVORITOS
  ===================================== */

  const { totalItems: wishlistCount } = useWishlist();

  /* =====================================
     ESTADO GLOBAL DEL CARRITO
  ===================================== */

  const { totalItems: cartCount } = useCart();

  /* =====================================
     CONTROL DEL DIÁLOGO
  ===================================== */

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    }

    if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  /* =====================================
     BLOQUEO DEL DESPLAZAMIENTO
  ===================================== */

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  /* =====================================
     INTERFAZ PRINCIPAL
  ===================================== */

  return (
    <dialog
      ref={dialogRef}
      id="mobile-menu"
      aria-label="Menú de navegación"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
      className="fixed inset-0 m-0 h-dvh max-h-none w-[88%] max-w-sm overflow-y-auto border-none bg-surface p-0 text-text shadow-elevated backdrop:bg-black/45"
    >
      <div className="flex min-h-full flex-col">
        {/* =================================
            ENCABEZADO
        ================================= */}

        <div className="flex items-center justify-between border-b border-border px-5 py-6">
          <div onClick={onClose}>
            <Logo />
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar menú"
            className="cursor-pointer rounded-full p-2 transition-colors hover:bg-primary-light hover:text-primary"
          >
            <X size={24} aria-hidden="true" />
          </button>
        </div>

        {/* =================================
            BUSCADOR
        ================================= */}

        <div className="border-b border-border p-5">
          <SearchBar onSearch={onClose} />
        </div>

        {/* =================================
            ACCESOS COMERCIALES
        ================================= */}

        <section
          aria-label="Mi selección"
          className="border-b border-border px-5 py-5"
        >
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-secondary">
            Mi selección
          </p>

          <div className="grid grid-cols-2 gap-3">
            {/* Favoritos */}

            <Link
              to={ROUTES.WISHLIST}
              onClick={onClose}
              aria-label={`Mis favoritos: ${wishlistCount} productos`}
              className="group flex min-w-0 flex-col items-center justify-center gap-2 rounded-xl border border-border bg-surface-alt px-2 py-5 transition-colors hover:border-primary hover:bg-primary-light"
            >
              <div className="relative">
                <Heart
                  size={26}
                  strokeWidth={1.7}
                  aria-hidden="true"
                  className="text-primary"
                />

                {wishlistCount > 0 && (
                  <span
                    aria-hidden="true"
                    className="absolute -right-3 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-bold text-white"
                  >
                    {wishlistCount > 99 ? "99+" : wishlistCount}
                  </span>
                )}
              </div>

              <span className="text-xs font-bold text-text">Mis favoritos</span>

              <span className="text-center text-[10px] text-text-muted">
                {wishlistCount} {wishlistCount === 1 ? "producto" : "productos"}
              </span>
            </Link>

            {/* Carrito de compras */}

            <Link
              to={ROUTES.CART}
              onClick={onClose}
              aria-label={`Mi bolsa: ${cartCount} unidades`}
              className="group flex min-w-0 flex-col items-center justify-center gap-2 rounded-xl border border-border bg-surface-alt px-2 py-5 transition-colors hover:border-primary hover:bg-primary-light"
            >
              <div className="relative">
                <ShoppingBag
                  size={26}
                  strokeWidth={1.7}
                  aria-hidden="true"
                  className="text-primary"
                />

                {cartCount > 0 && (
                  <span
                    aria-hidden="true"
                    className="absolute -right-3 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-bold text-white"
                  >
                    {cartCount > 99 ? "99+" : cartCount}
                  </span>
                )}
              </div>

              <span className="text-xs font-bold text-text">Mi bolsa</span>

              <span className="text-center text-[10px] text-text-muted">
                {cartCount} {cartCount === 1 ? "unidad" : "unidades"}
              </span>
            </Link>
          </div>
        </section>

        {/* =================================
            NAVEGACIÓN PRINCIPAL
        ================================= */}

        <nav aria-label="Categorías" className="flex-1 px-5 py-6">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-secondary">
            Explorar tienda
          </p>

          <div className="flex flex-col">
            {mainNavigation.map((item) => (
              <div key={item.path} className="border-b border-border">
                <NavigationLink
                  item={item}
                  onClick={onClose}
                  className="block py-4"
                />
              </div>
            ))}
          </div>

          {/* =================================
              INFORMACIÓN CORPORATIVA
          ================================= */}

          <p className="mb-3 mt-8 text-xs font-bold uppercase tracking-[0.2em] text-secondary">
            Información
          </p>

          {companyNavigation.map((item) => (
            <div key={item.path} className="flex items-center justify-between">
              <NavigationLink
                item={item}
                onClick={onClose}
                className="flex-1 py-3"
              />

              <ChevronRight
                size={15}
                className="text-text-muted"
                aria-hidden="true"
              />
            </div>
          ))}
        </nav>

        {/* =================================
            MENSAJE INFERIOR
        ================================= */}

        <div className="border-t border-border bg-surface-alt px-5 py-6">
          <p className="mb-2 text-xs font-bold uppercase tracking-widest text-primary">
            Moda · Cultura · Identidad
          </p>

          <p className="font-heading text-sm font-bold text-text">
            Tu estilo. Tu cultura. Tu esencia.
          </p>

          <p className="mt-2 text-xs leading-relaxed text-text-muted">
            Descubre prendas y accesorios que conectan la tradición con el
            estilo contemporáneo.
          </p>
        </div>
      </div>
    </dialog>
  );
}
