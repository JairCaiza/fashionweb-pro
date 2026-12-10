import { useEffect, useRef } from "react";

import { Link } from "react-router-dom";

import { ShoppingBag, X, ArrowRight } from "lucide-react";

import { ROUTES } from "../../../config/routes.config";

import { useCart } from "../hooks/useCart";

import CartItemList from "./CartItemList";
import CartSummary from "./CartSummary";
import EmptyCart from "./EmptyCart";

/* =========================================
   PROPIEDADES
========================================= */

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
}

/* =========================================
   CARRITO LATERAL
========================================= */

export default function CartDrawer({ open, onClose }: CartDrawerProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  const {
    products,
    summary,
    totalItems,
    isEmpty,
    lastMessage,
    removeItem,
    increaseQuantity,
    decreaseQuantity,
  } = useCart();

  /* =====================================
     CONTROL DEL MODAL
  ===================================== */

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
    }

    if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  /* =====================================
     BLOQUEAR DESPLAZAMIENTO
  ===================================== */

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  /* =====================================
     INTERFAZ
  ===================================== */

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="cart-drawer-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
      className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none overflow-hidden border-none bg-transparent p-0 backdrop:bg-[#352B3C]/50"
    >
      <div className="ml-auto flex h-full w-full max-w-lg flex-col bg-[#FFFCF5] shadow-2xl">
        {/* Encabezado */}

        <header className="flex shrink-0 items-center justify-between gap-4 border-b border-[#E8DFD2] bg-white px-5 py-5">
          <div className="flex items-center gap-3">
            <ShoppingBag size={25} className="text-[#AD3658]" />

            <div>
              <h2
                id="cart-drawer-title"
                className="text-xl font-extrabold text-[#352B3C]"
              >
                Mi bolsa
              </h2>

              <p className="text-xs text-[#756B72]">
                {totalItems} {totalItems === 1 ? "unidad" : "unidades"}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar carrito"
            className="rounded-xl p-2 text-[#756B72] transition-colors hover:bg-[#F3E7D5] hover:text-[#AD3658]"
          >
            <X size={23} />
          </button>
        </header>

        {/* Contenido desplazable */}

        <div className="min-h-0 flex-1 space-y-4 overflow-y-auto p-4 sm:p-5">
          {lastMessage && (
            <p
              role="status"
              className="rounded-lg bg-[#F3E7D5] p-3 text-xs font-medium text-[#352B3C]"
            >
              {lastMessage}
            </p>
          )}

          {isEmpty ? (
            <EmptyCart compact onNavigate={onClose} />
          ) : (
            <>
              <CartItemList
                products={products}
                onRemove={removeItem}
                onIncrease={increaseQuantity}
                onDecrease={decreaseQuantity}
              />

              <CartSummary summary={summary} compact onCheckout={onClose} />
            </>
          )}
        </div>

        {/* Pie del carrito */}

        {!isEmpty && (
          <footer className="shrink-0 border-t border-[#E8DFD2] bg-white p-4">
            <Link
              to={ROUTES.CART}
              onClick={onClose}
              className="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border border-[#AD3658] px-4 py-3 text-sm font-bold text-[#AD3658] transition-colors hover:bg-[#F3E7D5]"
            >
              Ver mi bolsa completa
              <ArrowRight size={17} />
            </Link>
          </footer>
        )}
      </div>
    </dialog>
  );
}
