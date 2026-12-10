import {
  ShoppingBag,
  Pencil,
  Truck,
  Store,
  Clock,
  ShieldCheck,
} from "lucide-react";

import { Link } from "react-router-dom";

import { ROUTES, getProductRoute } from "../../../config/routes.config";

import type { CartProduct, CartSummary } from "../../cart/types/cart.types";

import type { DeliveryMethod } from "../types/checkout.types";

import { formatWhatsAppPrice } from "../utils/whatsapp-message.utils";

/* =========================================
   PROPIEDADES
========================================= */

interface CheckoutSummaryProps {
  products: CartProduct[];
  summary: CartSummary;
  deliveryMethod: DeliveryMethod;
}

/* =========================================
   PRODUCTO DEL RESUMEN
========================================= */

function SummaryProduct({ item }: { item: CartProduct }) {
  const imageUrl = item.imageUrl ?? item.product.images[0]?.url;

  return (
    <article className="flex items-start gap-3 py-4">
      {/* Imagen */}

      <Link
        to={getProductRoute(item.product.slug)}
        className="relative flex h-24 w-20 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-surface-alt"
      >
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={item.product.name}
            loading="lazy"
            className="h-full w-full object-cover"
          />
        ) : (
          <ShoppingBag
            size={25}
            aria-hidden="true"
            className="text-text-muted"
          />
        )}

        <span className="absolute right-1 top-1 flex h-6 min-w-6 items-center justify-center rounded-full bg-primary px-1 text-xs font-bold text-white">
          {item.quantity}
        </span>
      </Link>

      {/* Información */}

      <div className="min-w-0 flex-1">
        <Link
          to={getProductRoute(item.product.slug)}
          className="text-sm font-bold leading-snug text-text transition-colors hover:text-primary"
        >
          {item.product.name}
        </Link>

        <p className="mt-1 text-xs text-text-muted">
          Talla: {item.variant.size}
        </p>

        {item.color && (
          <div className="mt-1 flex items-center gap-1.5">
            <span
              aria-hidden="true"
              className="h-3 w-3 shrink-0 rounded-full border border-border"
              style={{
                backgroundColor: item.color.hex,
              }}
            />

            <span className="text-xs text-text-muted">{item.color.name}</span>
          </div>
        )}

        <p className="mt-1 text-xs text-text-muted">
          {item.quantity} × {formatWhatsAppPrice(item.unitPrice)}
        </p>

        {item.isMadeToOrder && (
          <div className="mt-2 flex items-start gap-1.5 text-xs font-medium text-primary">
            <Clock size={13} aria-hidden="true" className="mt-0.5 shrink-0" />

            <span>
              Bajo pedido
              {item.leadTimeDays !== undefined &&
                item.leadTimeDays > 0 &&
                ` · ${item.leadTimeDays} días estimados`}
            </span>
          </div>
        )}
      </div>

      {/* Precio */}

      <div className="shrink-0 text-right">
        <p className="text-sm font-bold text-text">
          {formatWhatsAppPrice(item.subtotal)}
        </p>

        {item.savings > 0 && (
          <p className="mt-1 text-xs text-text-muted line-through">
            {formatWhatsAppPrice(item.originalSubtotal)}
          </p>
        )}
      </div>
    </article>
  );
}

/* =========================================
   RESUMEN DEL CHECKOUT
========================================= */

export default function CheckoutSummary({
  products,
  summary,
  deliveryMethod,
}: CheckoutSummaryProps) {
  const isDelivery = deliveryMethod === "delivery";

  return (
    <section
      aria-labelledby="checkout-summary-title"
      className="overflow-hidden rounded-2xl border border-border bg-surface shadow-soft"
    >
      {/* Encabezado */}

      <div className="border-b border-border p-5 sm:p-6">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary-light text-primary">
              <ShoppingBag size={23} aria-hidden="true" />
            </div>

            <div>
              <h2
                id="checkout-summary-title"
                className="font-heading text-lg font-bold text-text"
              >
                Tu pedido
              </h2>

              <p className="mt-1 text-xs text-text-muted">
                {summary.totalItems}{" "}
                {summary.totalItems === 1 ? "unidad" : "unidades"}
                {" · "}
                {summary.totalLines}{" "}
                {summary.totalLines === 1 ? "variante" : "variantes"}
              </p>
            </div>
          </div>

          <Link
            to={ROUTES.CART}
            className="inline-flex items-center gap-1.5 rounded-lg px-2 py-2 text-xs font-semibold text-primary transition-colors hover:bg-primary-light"
          >
            <Pencil size={14} aria-hidden="true" />
            Editar
          </Link>
        </div>
      </div>

      {/* Productos */}

      <div className="max-h-100 overflow-y-auto px-5 sm:px-6">
        <div className="divide-y divide-border">
          {products.map((item) => (
            <SummaryProduct key={item.id} item={item} />
          ))}
        </div>
      </div>

      {/* Resumen económico */}

      <div className="border-t border-border bg-background p-5 sm:p-6">
        <dl className="space-y-4">
          <div className="flex items-center justify-between gap-3 text-sm">
            <dt className="text-text-muted">Subtotal original</dt>

            <dd className="font-semibold text-text">
              {formatWhatsAppPrice(summary.originalSubtotal)}
            </dd>
          </div>

          {summary.discountTotal > 0 && (
            <div className="flex items-center justify-between gap-3 text-sm">
              <dt className="text-text-muted">Descuentos</dt>

              <dd className="font-semibold text-success">
                -{formatWhatsAppPrice(summary.discountTotal)}
              </dd>
            </div>
          )}

          {/* Entrega */}

          <div className="flex items-center justify-between gap-3 text-sm">
            <dt className="flex items-center gap-2 text-text-muted">
              {isDelivery ? (
                <Truck size={17} aria-hidden="true" />
              ) : (
                <Store size={17} aria-hidden="true" />
              )}

              {isDelivery ? "Costo de envío" : "Retiro en tienda"}
            </dt>

            <dd className="text-right text-xs font-semibold text-primary">
              {isDelivery ? "Por confirmar" : "Sin envío"}
            </dd>
          </div>

          {/* Total */}

          <div className="border-t border-border pt-5">
            <div className="flex items-center justify-between gap-3">
              <dt className="font-heading text-base font-bold text-text">
                Total de productos
              </dt>

              <dd className="font-heading text-2xl font-bold text-primary">
                {formatWhatsAppPrice(summary.subtotal)}
              </dd>
            </div>

            <p className="mt-2 text-right text-xs text-text-muted">
              {summary.currency}
              {isDelivery && " · No incluye envío"}
            </p>
          </div>
        </dl>

        {/* Ahorro */}

        {summary.discountTotal > 0 && (
          <div className="mt-5 rounded-xl border border-success/20 bg-success/5 p-3 text-center">
            <p className="text-sm font-semibold text-success">
              Estás ahorrando {formatWhatsAppPrice(summary.discountTotal)} en
              tus productos.
            </p>
          </div>
        )}

        {/* Información comercial */}

        <div className="mt-5 flex items-start gap-2">
          <ShieldCheck
            size={18}
            aria-hidden="true"
            className="mt-0.5 shrink-0 text-success"
          />

          <p className="text-xs leading-relaxed text-text-muted">
            Los precios, la disponibilidad y las condiciones finales serán
            confirmados directamente por el negocio.
          </p>
        </div>
      </div>
    </section>
  );
}
