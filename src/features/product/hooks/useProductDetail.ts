import { useMemo, useState } from "react";

import { catalogService } from "../../catalog/services/catalog.service";

import type { Product, ProductSize } from "../../catalog/types/product.types";

import {
  getDefaultVariant,
  findProductVariant,
  getVariantsByColor,
  getAllProductSizes,
  getSizesByColor,
  isPurchasableVariant,
  getSelectedPrice,
  getSelectedDiscount,
  getMaximumQuantity,
  normalizeProductQuantity,
  getProductGalleryImages,
  calculateProductSubtotal,
} from "../utils/product-detail.utils";

/* =========================================
   ESTADO DE SELECCIÓN
========================================= */

interface ProductSelection {
  colorId: string;

  size: ProductSize | null;

  quantity: number;

  imageId: string | null;
}

/* =========================================
   SELECCIÓN INICIAL
========================================= */

function createInitialSelection(product: Product): ProductSelection {
  const variant = getDefaultVariant(product);

  return {
    colorId: variant?.colorId ?? product.colors[0]?.id ?? "",

    size: variant?.size ?? null,

    quantity: variant ? normalizeProductQuantity(1, variant) : 0,

    imageId: null,
  };
}

/* =========================================
   HOOK PRINCIPAL
========================================= */

export function useProductDetail(product: Product) {
  const [selection, setSelection] = useState<ProductSelection>(() =>
    createInitialSelection(product),
  );

  /* =====================================
     VARIANTE SELECCIONADA
  ===================================== */

  const selectedVariant = useMemo(() => {
    if (!selection.colorId || !selection.size) {
      return undefined;
    }

    return findProductVariant(product, selection.colorId, selection.size);
  }, [product, selection.colorId, selection.size]);

  /* =====================================
     COLOR SELECCIONADO
  ===================================== */

  const selectedColor = product.colors.find(
    (color) => color.id === selection.colorId,
  );

  /* =====================================
     TALLAS
  ===================================== */

  const allSizes = useMemo(() => getAllProductSizes(product), [product]);

  const availableSizes = useMemo(
    () => getSizesByColor(product, selection.colorId),
    [product, selection.colorId],
  );

  /* =====================================
     PRECIO
  ===================================== */

  const price = getSelectedPrice(product, selectedVariant);

  const discount = getSelectedDiscount(product, selectedVariant);

  const oldPrice = discount > 0 ? product.oldPrice : undefined;

  /* =====================================
     DISPONIBILIDAD
  ===================================== */

  const canPurchase =
    selectedVariant !== undefined && isPurchasableVariant(selectedVariant);

  const maximumQuantity = getMaximumQuantity(selectedVariant);

  const quantity = normalizeProductQuantity(
    selection.quantity,
    selectedVariant,
  );

  const subtotal = calculateProductSubtotal(price, quantity);

  const isMadeToOrder = selectedVariant?.availability === "made_to_order";

  const leadTimeDays = selectedVariant?.leadTimeDays;

  /* =====================================
     GALERÍA
  ===================================== */

  const images = useMemo(
    () => getProductGalleryImages(product, selection.colorId),
    [product, selection.colorId],
  );

  const selectedImage =
    images.find((image) => image.id === selection.imageId) ?? images[0];

  /* =====================================
     PRODUCTOS RELACIONADOS
  ===================================== */

  const relatedProducts = useMemo(
    () => catalogService.getRelatedProducts(product.id, 4),
    [product.id],
  );

  /* =====================================
     SELECCIONAR COLOR
  ===================================== */

  function selectColor(colorId: string) {
    const colorExists = product.colors.some((color) => color.id === colorId);

    if (!colorExists) return;

    setSelection((previous) => {
      const variants = getVariantsByColor(product, colorId);

      const sameSize = variants.find(
        (variant) =>
          variant.size === previous.size && isPurchasableVariant(variant),
      );

      const nextVariant =
        sameSize ??
        variants.find(
          (variant) => variant.availability === "in_stock" && variant.stock > 0,
        ) ??
        variants.find(isPurchasableVariant) ??
        variants[0];

      return {
        colorId,

        size: nextVariant?.size ?? null,

        quantity: normalizeProductQuantity(previous.quantity, nextVariant),

        imageId: null,
      };
    });
  }

  /* =====================================
     SELECCIONAR TALLA
  ===================================== */

  function selectSize(size: ProductSize) {
    setSelection((previous) => {
      const variant = findProductVariant(product, previous.colorId, size);

      if (!variant) {
        return previous;
      }

      return {
        ...previous,

        size,

        quantity: normalizeProductQuantity(previous.quantity, variant),
      };
    });
  }

  /* =====================================
     CAMBIAR CANTIDAD
  ===================================== */

  function setQuantity(nextQuantity: number) {
    setSelection((previous) => {
      const variant = previous.size
        ? findProductVariant(product, previous.colorId, previous.size)
        : undefined;

      return {
        ...previous,

        quantity: normalizeProductQuantity(nextQuantity, variant),
      };
    });
  }

  /* =====================================
     AUMENTAR CANTIDAD
  ===================================== */

  function increaseQuantity() {
    setQuantity(quantity + 1);
  }

  /* =====================================
     DISMINUIR CANTIDAD
  ===================================== */

  function decreaseQuantity() {
    setQuantity(quantity - 1);
  }

  /* =====================================
     SELECCIONAR IMAGEN
  ===================================== */

  function selectImage(imageId: string) {
    const imageExists = images.some((image) => image.id === imageId);

    if (!imageExists) return;

    setSelection((previous) => ({
      ...previous,
      imageId,
    }));
  }

  /* =====================================
     RESTABLECER SELECCIÓN
  ===================================== */

  function resetSelection() {
    setSelection(createInitialSelection(product));
  }

  /* =====================================
     API DEL HOOK
  ===================================== */

  return {
    product,

    selectedVariant,

    selectedColor,

    selectedColorId: selection.colorId,

    selectedSize: selection.size,

    allSizes,

    availableSizes,

    price,

    oldPrice,

    discount,

    quantity,

    maximumQuantity,

    subtotal,

    canPurchase,

    isMadeToOrder,

    leadTimeDays,

    images,

    selectedImage,

    relatedProducts,

    selectColor,

    selectSize,

    setQuantity,

    increaseQuantity,

    decreaseQuantity,

    selectImage,

    resetSelection,
  };
}
