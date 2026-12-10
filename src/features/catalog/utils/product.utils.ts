import type { Product, ProductVariant } from "../types/product.types";

export function formatPrice(price: number): string {
  return new Intl.NumberFormat("es-EC", {
    style: "currency",
    currency: "USD",
  }).format(price);
}

export function getProductDiscount(product: Product): number {
  if (!product.oldPrice || product.oldPrice <= product.price) {
    return 0;
  }

  return Math.round(
    ((product.oldPrice - product.price) / product.oldPrice) * 100,
  );
}

export function isVariantAvailable(variant: ProductVariant): boolean {
  if (variant.availability === "made_to_order") {
    return true;
  }

  return variant.availability === "in_stock" && variant.stock > 0;
}

export function getProductStock(product: Product): number {
  return product.variants.reduce(
    (total, variant) =>
      total +
      (variant.availability === "in_stock" ? Math.max(0, variant.stock) : 0),
    0,
  );
}

export function isProductAvailable(product: Product): boolean {
  return product.active && product.variants.some(isVariantAvailable);
}

export function getProductMainImage(product: Product): string {
  return product.images[0]?.url ?? "";
}

export function getVariantPrice(
  product: Product,
  variant?: ProductVariant,
): number {
  return variant?.price ?? product.price;
}

export function getProductPriceRange(product: Product) {
  const availableVariants = product.variants.filter(isVariantAvailable);

  const prices = availableVariants.map((variant) =>
    getVariantPrice(product, variant),
  );

  if (prices.length === 0) {
    return {
      min: product.price,
      max: product.price,
    };
  }

  return {
    min: Math.min(...prices),
    max: Math.max(...prices),
  };
}
