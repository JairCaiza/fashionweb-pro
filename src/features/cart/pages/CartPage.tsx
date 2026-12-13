import { useEffect, useState } from "react";

import { Trash2, X, ShoppingBag, ArrowLeft } from "lucide-react";

import { Link } from "react-router-dom";

import { ROUTES } from "../../../config/routes.config";

import { useCart } from "../hooks/useCart";

import CartHeader from "../components/CartHeader";
import CartItemList from "../components/CartItemList";
import CartSummary from "../components/CartSummary";
import EmptyCart from "../components/EmptyCart";
import Seo from "../../../components/seo/Seo";

/* =========================================
   PÁGINA DEL CARRITO
========================================= */

export default function CartPage() {
  const {
    products,
    summary,
    totalItems,
    totalLines,
    isEmpty,
    lastMessage,
    removeItem,
    increaseQuantity,
    decreaseQuantity,
    clearCart,
    clearMessage,
  } = useCart();

  const [confirmClear, setConfirmClear] = useState(false);

  /* =====================================
     POSICIÓN INICIAL
  ===================================== */

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant",
    });
  }, []);

  /* =====================================
     VACIAR CARRITO
  ===================================== */

  function handleClearCart() {
    clearCart();
    setConfirmClear(false);
  }

  /* =====================================
     INTERFAZ PRINCIPAL
  ===================================== */

  return (
    <div className="min-h-screen bg-[#FFFCF5]">
      <Seo
        title="Carrito de compras"
        description="Revisa los productos seleccionados antes de continuar con tu pedido."
        pathname="/carrito"
        noIndex
      />
      <CartHeader totalItems={totalItems} totalLines={totalLines} />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        {/* Mensajes */}

        {lastMessage && (
          <div
            role="status"
            className="mb-6 flex items-center justify-between gap-3 rounded-xl border border-[#E8DFD2] bg-[#F3E7D5]/50 p-4"
          >
            <div className="flex items-center gap-3">
              <ShoppingBag size={19} className="shrink-0 text-[#AD3658]" />

              <p className="text-sm font-medium text-[#352B3C]">
                {lastMessage}
              </p>
            </div>

            <button
              type="button"
              onClick={clearMessage}
              aria-label="Cerrar mensaje"
              className="rounded-lg p-1 text-[#756B72] hover:text-[#AD3658]"
            >
              <X size={18} />
            </button>
          </div>
        )}

        {/* Carrito vacío */}

        {isEmpty ? (
          <EmptyCart />
        ) : (
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,1fr)_360px] xl:grid-cols-[minmax(0,1fr)_400px]">
            {/* Productos */}

            <section className="min-w-0 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-xl font-extrabold text-[#352B3C]">
                  Productos seleccionados
                </h2>

                <button
                  type="button"
                  onClick={() => setConfirmClear(!confirmClear)}
                  aria-expanded={confirmClear}
                  className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-semibold text-[#B42318] transition-colors hover:bg-red-50"
                >
                  <Trash2 size={15} />
                  Vaciar bolsa
                </button>
              </div>

              {/* Confirmación de eliminación */}

              {confirmClear && (
                <div className="rounded-xl border border-red-200 bg-red-50 p-4">
                  <p className="text-sm font-bold text-[#B42318]">
                    ¿Deseas vaciar tu bolsa?
                  </p>

                  <p className="mt-2 text-xs leading-relaxed text-[#756B72]">
                    Se eliminarán todos los productos seleccionados.
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={handleClearCart}
                      className="rounded-lg bg-[#B42318] px-4 py-2 text-xs font-bold text-white hover:bg-red-800"
                    >
                      Sí, vaciar bolsa
                    </button>

                    <button
                      type="button"
                      onClick={() => setConfirmClear(false)}
                      className="rounded-lg border border-[#E8DFD2] bg-white px-4 py-2 text-xs font-semibold text-[#352B3C]"
                    >
                      Cancelar
                    </button>
                  </div>
                </div>
              )}

              <CartItemList
                products={products}
                onRemove={removeItem}
                onIncrease={increaseQuantity}
                onDecrease={decreaseQuantity}
              />

              <Link
                to={ROUTES.CATALOG}
                className="inline-flex items-center gap-2 py-3 text-sm font-bold text-[#AD3658] hover:text-[#8E2946]"
              >
                <ArrowLeft size={17} />
                Continuar comprando
              </Link>
            </section>

            {/* Resumen económico */}

            <div className="min-w-0 lg:sticky lg:top-32">
              <CartSummary summary={summary} />
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
