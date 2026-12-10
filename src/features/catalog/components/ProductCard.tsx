import { useState } from "react";

import { Link } from "react-router-dom";

import { ArrowUpRight, ImageOff, CheckCircle2, Clock } from "lucide-react";

import { categories } from "../../../config/categories.config";

import { getProductRoute } from "../../../config/routes.config";

import ProductBadge from "./ProductBadge";

import WishlistButton from "../../wishlist/components/WishlistButton";

import type { Product } from "../types/product.types";

/* =========================================
   PROPIEDADES
========================================= */

interface ProductCardProps {
  product: Product;
}

/* =========================================
   FORMATO MONETARIO
========================================= */

const currencyFormatter = new Intl.NumberFormat("es-EC", {
  style: "currency",
  currency: "USD",
});

/* =========================================
   COMPONENTE PRINCIPAL
========================================= */

export default function ProductCard({ product }: ProductCardProps) {
  const [imageError, setImageError] = useState(false);

  const image = product.images[0];

  const category = categories.find((item) => item.id === product.categoryId);

  /* =====================================
     RUTA CENTRALIZADA
  ===================================== */

  const productUrl = getProductRoute(product.slug);

  /* =====================================
     DISPONIBILIDAD
  ===================================== */

  const hasStock = product.variants.some(
    (variant) => variant.availability === "in_stock" && variant.stock > 0,
  );

  const hasMadeToOrder = product.variants.some(
    (variant) => variant.availability === "made_to_order",
  );

  /* =====================================
     TALLAS DISPONIBLES
  ===================================== */

  const sizes = [
    ...new Set(
      product.variants
        .filter(
          (variant) =>
            (variant.availability === "in_stock" && variant.stock > 0) ||
            variant.availability === "made_to_order",
        )
        .map((variant) => variant.size),
    ),
  ];

  /* =====================================
     PRECIOS
  ===================================== */

  const variantPrices = product.variants.map(
    (variant) => variant.price ?? product.price,
  );

  const minPrice =
    variantPrices.length > 0 ? Math.min(...variantPrices) : product.price;

  const maxPrice =
    variantPrices.length > 0 ? Math.max(...variantPrices) : product.price;

  const hasPriceRange = minPrice !== maxPrice;

  const oldPrice = product.oldPrice;

  const hasDiscount = oldPrice !== undefined && oldPrice > minPrice;

  /* =====================================
     INTERFAZ
  ===================================== */

  return (
    <article className="group flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-[#E8DFD2] bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#AD3658]/30 hover:shadow-xl">
      {/* =================================
          IMAGEN PRINCIPAL
      ================================= */}

      <div className="relative aspect-[4/5] overflow-hidden bg-[#F3E7D5]">
        <Link
          to={productUrl}
          aria-label={`Ver ${product.name}`}
          className="block h-full w-full"
        >
          {image && !imageError ? (
            <img
              src={image.url}
              alt={image.alt || product.name}
              loading="lazy"
              decoding="async"
              onError={() => setImageError(true)}
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-3 text-[#756B72]">
              <ImageOff size={40} strokeWidth={1.3} aria-hidden="true" />

              <span className="text-xs">Imagen no disponible</span>
            </div>
          )}
        </Link>

        {/* =================================
            ETIQUETAS COMERCIALES
        ================================= */}

        <div className="pointer-events-none absolute left-2 top-2 max-w-[calc(100%-3.75rem)] sm:left-3 sm:top-3 sm:max-w-[calc(100%-4.5rem)]">
          <ProductBadge product={product} />
        </div>

        {/* =================================
            BOTÓN DE FAVORITOS
        ================================= */}

        <div className="absolute right-2 top-2 z-10 sm:right-3 sm:top-3">
          <WishlistButton
            productId={product.id}
            productName={product.name}
            variant="icon"
          />
        </div>
      </div>

      {/* =================================
          INFORMACIÓN COMERCIAL
      ================================= */}

      <div className="flex flex-1 flex-col p-3 sm:p-4">
        {/* Categoría */}

        <p className="mb-2 text-[10px] font-bold uppercase tracking-widest text-[#78518C]">
          {category?.name ?? "Moda"}
        </p>

        {/* Nombre */}

        <h3 className="text-sm font-bold leading-snug text-[#352B3C] sm:text-base">
          <Link
            to={productUrl}
            className="transition-colors hover:text-[#AD3658]"
          >
            {product.name}
          </Link>
        </h3>

        {/* Descripción */}

        <p className="mt-2 hidden line-clamp-2 text-xs leading-relaxed text-[#756B72] sm:block">
          {product.shortDescription}
        </p>

        {/* =================================
            PRECIO
        ================================= */}

        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span className="text-base font-extrabold text-[#AD3658] sm:text-lg">
            {hasPriceRange && (
              <span className="mr-1 text-xs font-medium">Desde</span>
            )}

            {currencyFormatter.format(minPrice)}
          </span>

          {hasDiscount && (
            <span className="text-xs text-[#756B72] line-through">
              {currencyFormatter.format(oldPrice)}
            </span>
          )}
        </div>

        {/* =================================
            COLORES
        ================================= */}

        {product.colors.length > 0 && (
          <div className="mt-4 flex flex-wrap items-center gap-1.5">
            {product.colors.slice(0, 5).map((color) => (
              <span
                key={color.id}
                title={color.name}
                aria-label={color.name}
                role="img"
                className="h-5 w-5 rounded-full border border-black/10"
                style={{
                  background:
                    color.id === "multicolor"
                      ? "conic-gradient(#AD3658, #DDA83C, #78518C, #24364B, #C76D48, #AD3658)"
                      : color.hex,
                }}
              />
            ))}

            {product.colors.length > 5 && (
              <span className="text-xs font-medium text-[#756B72]">
                +{product.colors.length - 5}
              </span>
            )}
          </div>
        )}

        {/* =================================
            TALLAS
        ================================= */}

        {sizes.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1">
            {sizes.slice(0, 5).map((size) => (
              <span
                key={size}
                className="rounded border border-[#E8DFD2] px-1.5 py-0.5 text-[10px] font-medium text-[#756B72]"
              >
                {size}
              </span>
            ))}

            {sizes.length > 5 && (
              <span className="px-1 text-[10px] text-[#756B72]">
                +{sizes.length - 5}
              </span>
            )}
          </div>
        )}

        {/* =================================
            DISPONIBILIDAD
        ================================= */}

        <div className="mt-4">
          {hasStock ? (
            <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#287A50]">
              <CheckCircle2 size={13} aria-hidden="true" />
              Disponible
            </span>
          ) : hasMadeToOrder ? (
            <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#A16207]">
              <Clock size={13} aria-hidden="true" />
              Bajo pedido
            </span>
          ) : (
            <span className="text-[11px] font-medium text-[#756B72]">
              Agotado
            </span>
          )}
        </div>

        {/* =================================
            ACCIÓN PRINCIPAL
        ================================= */}

        <div className="mt-auto pt-4">
          <Link
            to={productUrl}
            className="flex min-h-11 w-full items-center justify-center gap-1.5 rounded-lg bg-[#AD3658] px-2 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#8E2946] sm:text-sm"
          >
            Ver producto
            <ArrowUpRight size={15} className="shrink-0" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
