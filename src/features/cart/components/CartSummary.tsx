import { Link } from "react-router-dom";

import {
  ArrowRight,
  ShieldCheck,
  Truck,
  MessageCircle,
  ShoppingBag,
  Tag,
} from "lucide-react";

import { ROUTES } from "../../../config/routes.config";

import type { CartSummary as CartSummaryType } from "../types/cart.types";

import { formatCartPrice } from "../utils/cart.utils";

/* =========================================
   PROPIEDADES
========================================= */

interface CartSummaryProps {
  summary: CartSummaryType;
  compact?: boolean;
  onCheckout?: () => void;
}

/* =========================================
   RESUMEN ECONÓMICO
========================================= */

export default function CartSummary({
  summary,
  compact = false,
  onCheckout,
}: CartSummaryProps) {
  const isEmpty = summary.totalItems === 0;

  return (
    <aside className="rounded-2xl border border-[#E8DFD2] bg-white p-5 sm:p-6">
      {/* Encabezado */}

      <div className="flex items-center gap-3 border-b border-[#E8DFD2] pb-5">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F3E7D5] text-[#AD3658]">
          <ShoppingBag size={22} />
        </div>

        <div>
          <h2 className="text-lg font-extrabold text-[#352B3C]">
            Resumen del pedido
          </h2>

          <p className="text-xs text-[#756B72]">
            {summary.totalItems}{" "}
            {summary.totalItems === 1 ? "unidad" : "unidades"}
          </p>
        </div>
      </div>

      {/* Importes */}

      <div className="space-y-4 py-5">
        <div className="flex items-center justify-between gap-3 text-sm">
          <span className="text-[#756B72]">Subtotal original</span>

          <span className="font-semibold text-[#352B3C]">
            {formatCartPrice(summary.originalSubtotal)}
          </span>
        </div>

        {summary.discountTotal > 0 && (
          <div className="flex items-center justify-between gap-3 text-sm text-[#287A50]">
            <span className="inline-flex items-center gap-1.5">
              <Tag size={15} />
              Descuentos
            </span>

            <span className="font-bold">
              -{formatCartPrice(summary.discountTotal)}
            </span>
          </div>
        )}

        <div className="flex items-center justify-between gap-3 text-sm">
          <span className="text-[#756B72]">Envío</span>

          <span className="text-xs font-medium text-[#78518C]">
            Por confirmar
          </span>
        </div>
      </div>

      {/* Total */}

      <div className="border-y border-[#E8DFD2] py-5">
        <div className="flex items-center justify-between gap-3">
          <span className="font-bold text-[#352B3C]">Total de productos</span>

          <span className="text-2xl font-extrabold text-[#AD3658]">
            {formatCartPrice(summary.subtotal)}
          </span>
        </div>

        <p className="mt-2 text-right text-[11px] text-[#756B72]">
          Precios expresados en USD
        </p>
      </div>

      {/* Ahorros */}

      {summary.discountTotal > 0 && (
        <div className="mt-4 rounded-lg bg-[#287A50]/8 p-3 text-center text-xs font-semibold text-[#287A50]">
          Estás ahorrando {formatCartPrice(summary.discountTotal)} en tu
          selección.
        </div>
      )}

      {/* Checkout */}

      <div className="mt-5">
        {isEmpty ? (
          <button
            type="button"
            disabled
            className="flex min-h-12 w-full cursor-not-allowed items-center justify-center gap-2 rounded-xl bg-[#AD3658]/40 px-4 py-3 text-sm font-bold text-white"
          >
            Continuar con mi pedido
          </button>
        ) : (
          <Link
            to={ROUTES.CHECKOUT}
            onClick={onCheckout}
            className="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#AD3658] px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-[#8E2946]"
          >
            Continuar con mi pedido
            <ArrowRight size={18} />
          </Link>
        )}

        <p className="mt-3 text-center text-xs leading-relaxed text-[#756B72]">
          Confirmaremos la disponibilidad y las condiciones de entrega antes de
          finalizar tu compra.
        </p>
      </div>

      {/* Beneficios */}

      {!compact && (
        <div className="mt-6 space-y-4 border-t border-[#E8DFD2] pt-5">
          <div className="flex items-center gap-3">
            <ShieldCheck size={20} className="shrink-0 text-[#78518C]" />

            <span className="text-xs font-medium text-[#756B72]">
              Revisión y confirmación de tu pedido
            </span>
          </div>

          <div className="flex items-center gap-3">
            <Truck size={20} className="shrink-0 text-[#78518C]" />

            <span className="text-xs font-medium text-[#756B72]">
              Coordinación de entrega
            </span>
          </div>

          <div className="flex items-center gap-3">
            <MessageCircle size={20} className="shrink-0 text-[#78518C]" />

            <span className="text-xs font-medium text-[#756B72]">
              Atención personalizada
            </span>
          </div>
        </div>
      )}
    </aside>
  );
}
