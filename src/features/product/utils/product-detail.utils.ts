import type {
  Product,
  ProductVariant,
  ProductSize,
  ProductImage,
} from "../../catalog/types/product.types";

/* =========================================
   CONFIGURACIÓN
========================================= */

export const MAX_ORDER_QUANTITY = 20;

const SIZE_ORDER: ProductSize[] = [
  "XS",
  "S",
  "M",
  "L",
  "XL",
  "XXL",
  "Única",
  "Personalizada",
];

const currencyFormatter = new Intl.NumberFormat("es-EC", {
  style: "currency",
  currency: "USD",
});

/* =========================================
   FORMATO MONETARIO
========================================= */

export function formatProductPrice(price: number): string {
  return currencyFormatter.format(price);
}

/* =========================================
   DISPONIBILIDAD DE VARIANTE
========================================= */

export function isPurchasableVariant(variant: ProductVariant): boolean {
  if (variant.availability === "made_to_order") {
    return true;
  }

  return variant.availability === "in_stock" && variant.stock > 0;
}

/* =========================================
   VARIANTE INICIAL
========================================= */

export function getDefaultVariant(
  product: Product,
): ProductVariant | undefined {
  return (
    product.variants.find(
      (variant) => variant.availability === "in_stock" && variant.stock > 0,
    ) ??
    product.variants.find(
      (variant) => variant.availability === "made_to_order",
    ) ??
    product.variants[0]
  );
}

/* =========================================
   BUSCAR VARIANTE
========================================= */

export function findProductVariant(
  product: Product,
  colorId: string,
  size: ProductSize,
): ProductVariant | undefined {
  return product.variants.find(
    (variant) => variant.colorId === colorId && variant.size === size,
  );
}

/* =========================================
   VARIANTES POR COLOR
========================================= */

export function getVariantsByColor(
  product: Product,
  colorId: string,
): ProductVariant[] {
  return product.variants.filter((variant) => variant.colorId === colorId);
}

/* =========================================
   ORDENAMIENTO DE TALLAS
========================================= */

export function sortProductSizes(sizes: ProductSize[]): ProductSize[] {
  return [...sizes].sort((a, b) => {
    const indexA = SIZE_ORDER.indexOf(a);

    const indexB = SIZE_ORDER.indexOf(b);

    if (indexA >= 0 && indexB >= 0) {
      return indexA - indexB;
    }

    if (indexA >= 0) return -1;

    if (indexB >= 0) return 1;

    return a.localeCompare(b, "es", {
      numeric: true,
    });
  });
}

/* =========================================
   TALLAS POR COLOR
========================================= */

export function getSizesByColor(
  product: Product,
  colorId: string,
): ProductSize[] {
  const sizes = [
    ...new Set(
      getVariantsByColor(product, colorId).map((variant) => variant.size),
    ),
  ];

  return sortProductSizes(sizes);
}

/* =========================================
   TODAS LAS TALLAS
========================================= */

export function getAllProductSizes(product: Product): ProductSize[] {
  return sortProductSizes([
    ...new Set(product.variants.map((variant) => variant.size)),
  ]);
}

/* =========================================
   DISPONIBILIDAD POR COLOR
========================================= */

export function isColorAvailable(product: Product, colorId: string): boolean {
  return product.variants.some(
    (variant) => variant.colorId === colorId && isPurchasableVariant(variant),
  );
}

/* =========================================
   PRECIO DE VARIANTE
========================================= */

export function getSelectedPrice(
  product: Product,
  variant?: ProductVariant,
): number {
  return variant?.price ?? product.price;
}

/* =========================================
   DESCUENTO
========================================= */

export function getSelectedDiscount(
  product: Product,
  variant?: ProductVariant,
): number {
  const price = getSelectedPrice(product, variant);

  const oldPrice = product.oldPrice;

  if (oldPrice === undefined || oldPrice <= price || oldPrice <= 0) {
    return 0;
  }

  return Math.round(((oldPrice - price) / oldPrice) * 100);
}

/* =========================================
   CANTIDAD MÁXIMA
========================================= */

export function getMaximumQuantity(variant?: ProductVariant): number {
  if (!variant) return 0;

  if (variant.availability === "made_to_order") {
    return MAX_ORDER_QUANTITY;
  }

  if (variant.availability !== "in_stock") {
    return 0;
  }

  return Math.max(0, Math.min(variant.stock, MAX_ORDER_QUANTITY));
}

/* =========================================
   VALIDAR CANTIDAD
========================================= */

export function normalizeProductQuantity(
  quantity: number,
  variant?: ProductVariant,
): number {
  const maximum = getMaximumQuantity(variant);

  if (maximum === 0) return 0;

  if (!Number.isFinite(quantity)) {
    return 1;
  }

  return Math.min(Math.max(1, Math.floor(quantity)), maximum);
}

/* =========================================
   IMÁGENES POR COLOR
========================================= */

export function getProductGalleryImages(
  product: Product,
  colorId?: string,
): ProductImage[] {
  if (!colorId) {
    return product.images;
  }

  const matchingImages = product.images.filter(
    (image) => image.colorId === colorId,
  );

  const generalImages = product.images.filter((image) => !image.colorId);

  const selectedImages = [...matchingImages, ...generalImages];

  return selectedImages.length > 0 ? selectedImages : product.images;
}

/* =========================================
   SUBTOTAL
========================================= */

export function calculateProductSubtotal(
  price: number,
  quantity: number,
): number {
  return (Math.round(price * 100) * quantity) / 100;
}
