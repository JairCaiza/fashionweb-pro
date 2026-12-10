import { categories } from "../../../config/categories.config";

import ProductPrice from "./ProductPrice";
import ProductColorSelector from "./ProductColorSelector";
import ProductSizeSelector from "./ProductSizeSelector";
import ProductAvailability from "./ProductAvailability";
import ProductQuantity from "./ProductQuantity";
import ProductActions from "./ProductActions";

import ProductBadge from "../../catalog/components/ProductBadge";

import type { useProductDetail } from "../hooks/useProductDetail";

type ProductDetailState = ReturnType<typeof useProductDetail>;

interface ProductInformationProps {
  detail: ProductDetailState;

  isFavorite?: boolean;

  onOpenSizeGuide?: () => void;

  onAddToCart?: () => void;

  onToggleFavorite?: () => void;
}

export default function ProductInformation({
  detail,
  isFavorite = false,
  onOpenSizeGuide,
  onAddToCart,
  onToggleFavorite,
}: ProductInformationProps) {
  const {
    product,
    selectedVariant,
    selectedColorId,
    selectedSize,
    allSizes,
    price,
    oldPrice,
    discount,
    quantity,
    maximumQuantity,
    subtotal,
    canPurchase,
    isMadeToOrder,
    selectColor,
    selectSize,
    increaseQuantity,
    decreaseQuantity,
  } = detail;

  const category = categories.find((item) => item.id === product.categoryId);

  return (
    <section className="min-w-0 space-y-6">
      {/* Identidad comercial */}

      <div className="space-y-3">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#78518C]">
          {category?.name ?? "Moda"}
        </p>

        <ProductBadge product={product} />

        <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-[#352B3C] sm:text-4xl">
          {product.name}
        </h1>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#756B72]">
          <span>Marca: {product.brand}</span>

          <span>SKU: {selectedVariant?.sku ?? product.sku}</span>
        </div>
      </div>

      {/* Precio */}

      <ProductPrice price={price} oldPrice={oldPrice} discount={discount} />

      {/* Descripción comercial */}

      <p className="text-sm leading-relaxed text-[#756B72] sm:text-base">
        {product.shortDescription}
      </p>

      {/* Variantes */}

      <div className="space-y-6 border-y border-[#E8DFD2] py-6">
        <ProductColorSelector
          product={product}
          selectedColorId={selectedColorId}
          onSelectColor={selectColor}
        />

        <ProductSizeSelector
          product={product}
          sizes={allSizes}
          selectedColorId={selectedColorId}
          selectedSize={selectedSize}
          onSelectSize={selectSize}
          onOpenSizeGuide={onOpenSizeGuide}
        />

        <ProductAvailability variant={selectedVariant} />
      </div>

      {/* Cantidad y subtotal */}

      <ProductQuantity
        quantity={quantity}
        maximumQuantity={maximumQuantity}
        price={price}
        subtotal={subtotal}
        disabled={!canPurchase}
        onIncrease={increaseQuantity}
        onDecrease={decreaseQuantity}
      />

      {/* Acciones */}

      <ProductActions
        canPurchase={canPurchase}
        isMadeToOrder={isMadeToOrder}
        isFavorite={isFavorite}
        onAddToCart={onAddToCart}
        onToggleFavorite={onToggleFavorite}
      />
    </section>
  );
}
