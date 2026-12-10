import { useState } from "react";

import { Link } from "react-router-dom";

import { Trash2, ImageOff, Clock, CheckCircle2, Tag } from "lucide-react";

import { getProductRoute } from "../../../config/routes.config";

import type { CartProduct } from "../types/cart.types";

import { formatCartPrice } from "../utils/cart.utils";

import CartQuantity from "./CartQuantity";

/* =========================================
   PROPIEDADES
========================================= */

interface CartItemProps {
  item: CartProduct;
  onRemove: (itemId: string) => void;
  onIncrease: (itemId: string) => void;
  onDecrease: (itemId: string) => void;
}

/* =========================================
   ELEMENTO DEL CARRITO
========================================= */

export default function CartItem({
  item,
  onRemove,
  onIncrease,
  onDecrease,
}: CartItemProps) {
  const [imageError, setImageError] = useState(false);

  const {
    product,
    variant,
    color,
    quantity,
    maximumQuantity,
    unitPrice,
    originalUnitPrice,
    subtotal,
    savings,
    isMadeToOrder,
    leadTimeDays,
    imageUrl,
  } = item;

  const productUrl = getProductRoute(product.slug);

  const hasDiscount = originalUnitPrice > unitPrice;

  return (
    <article className="rounded-2xl border border-[#E8DFD2] bg-white p-4 transition-shadow hover:shadow-sm sm:p-5">
      <div className="flex items-start gap-4 sm:gap-5">
        {/* Imagen */}

        <Link
          to={productUrl}
          aria-label={`Ver ${product.name}`}
          className="aspect-[4/5] w-24 shrink-0 overflow-hidden rounded-xl bg-[#F3E7D5] sm:w-32"
        >
          {imageUrl && !imageError ? (
            <img
              src={imageUrl}
              alt={product.name}
              loading="lazy"
              decoding="async"
              onError={() => setImageError(true)}
              className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
            />
          ) : (
            <div className="flex h-full items-center justify-center text-[#756B72]">
              <ImageOff size={28} />
            </div>
          )}
        </Link>

        {/* Información */}

        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0 space-y-1">
              <p className="text-[10px] font-bold uppercase tracking-widest text-[#78518C]">
                {product.brand}
              </p>

              <h2 className="text-sm font-bold leading-snug text-[#352B3C] sm:text-lg">
                <Link to={productUrl} className="hover:text-[#AD3658]">
                  {product.name}
                </Link>
              </h2>

              <p className="break-all text-[10px] text-[#756B72] sm:text-xs">
                Ref. {variant.sku}
              </p>
            </div>

            {/* Eliminar */}

            <button
              type="button"
              onClick={() => onRemove(item.id)}
              aria-label={`Eliminar ${product.name} de mi bolsa`}
              title="Eliminar producto"
              className="shrink-0 rounded-lg p-2 text-[#756B72] transition-colors hover:bg-red-50 hover:text-[#B42318]"
            >
              <Trash2 size={18} />
            </button>
          </div>

          {/* Variante */}

          <div className="mt-3 flex flex-wrap items-center gap-2">
            {color && (
              <span className="inline-flex items-center gap-1.5 rounded-md border border-[#E8DFD2] px-2 py-1 text-xs text-[#756B72]">
                <span
                  className="h-3.5 w-3.5 rounded-full border border-black/10"
                  style={{
                    background:
                      color.id === "multicolor"
                        ? "conic-gradient(#AD3658, #DDA83C, #78518C, #24364B, #C76D48, #AD3658)"
                        : color.hex,
                  }}
                />

                {color.name}
              </span>
            )}

            <span className="rounded-md border border-[#E8DFD2] px-2 py-1 text-xs text-[#756B72]">
              Talla: {variant.size}
            </span>
          </div>

          {/* Disponibilidad */}

          <div className="mt-3">
            {isMadeToOrder ? (
              <div className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-[#A16207]">
                <Clock size={14} />
                Bajo pedido
                {leadTimeDays !== undefined && (
                  <span>· {leadTimeDays} días estimados</span>
                )}
              </div>
            ) : (
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#287A50]">
                <CheckCircle2 size={14} />
                Disponible
              </span>
            )}
          </div>

          {/* Precio unitario */}

          <div className="mt-3 flex flex-wrap items-center gap-2">
            <span className="text-sm font-extrabold text-[#AD3658] sm:text-base">
              {formatCartPrice(unitPrice)}
            </span>

            {hasDiscount && (
              <span className="text-xs text-[#756B72] line-through">
                {formatCartPrice(originalUnitPrice)}
              </span>
            )}

            <span className="text-[10px] text-[#756B72]">/ unidad</span>
          </div>
        </div>
      </div>

      {/* Cantidad y subtotal */}

      <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-[#E8DFD2] pt-4">
        <CartQuantity
          quantity={quantity}
          maximumQuantity={maximumQuantity}
          productName={product.name}
          onIncrease={() => onIncrease(item.id)}
          onDecrease={() => onDecrease(item.id)}
        />

        <div className="ml-auto text-right">
          <p className="text-xs text-[#756B72]">Subtotal</p>

          <p className="text-lg font-extrabold text-[#352B3C] sm:text-xl">
            {formatCartPrice(subtotal)}
          </p>

          {savings > 0 && (
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#287A50]">
              <Tag size={12} />
              Ahorras {formatCartPrice(savings)}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
