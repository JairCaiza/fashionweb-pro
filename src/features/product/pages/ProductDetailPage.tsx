import { useEffect, useState } from "react";

import { Link, useParams } from "react-router-dom";

import { ArrowLeft, PackageSearch, ShoppingBag, X } from "lucide-react";

import { ROUTES, getProductRoute } from "../../../config/routes.config";

import Seo from "../../../components/seo/Seo";

import { catalogService } from "../../catalog/services/catalog.service";

import type { Product } from "../../catalog/types/product.types";

import { useProductDetail } from "../hooks/useProductDetail";

import { useWishlist } from "../../wishlist/hooks/useWishlist";

import { useCart } from "../../cart/hooks/useCart";

import ProductBreadcrumb from "../components/ProductBreadcrumb";
import ProductGallery from "../components/ProductGallery";
import ProductInformation from "../components/ProductInformation";
import ProductDetailsTabs from "../components/ProductDetailsTabs";
import RelatedProducts from "../components/RelatedProducts";
import SizeGuide from "../components/SizeGuide";
import JsonLd from "../../../components/seo/JsonLd";

import { buildProductJsonLd } from "../../../utils/structured-data.utils";

/* =========================================
   PRODUCTO NO ENCONTRADO
========================================= */

/* =========================================
   PRODUCTO NO ENCONTRADO
========================================= */

function ProductNotFound() {
  return (
    <section className="flex min-h-[60vh] items-center justify-center bg-[#FFFCF5] px-4 py-16">
      <div className="mx-auto max-w-md space-y-6 text-center">
        <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-[#F3E7D5] text-[#AD3658]">
          <PackageSearch size={46} strokeWidth={1.5} aria-hidden="true" />
        </div>

        <div className="space-y-3">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#AD3658]">
            Producto no encontrado
          </p>

          <h1 className="text-3xl font-extrabold text-[#352B3C]">
            No encontramos este producto
          </h1>

          <p className="text-sm leading-relaxed text-[#756B72]">
            Es posible que el producto ya no esté disponible o que la dirección
            ingresada no sea correcta.
          </p>
        </div>

        <Link
          to={ROUTES.CATALOG}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#AD3658] px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#8E2946]"
        >
          <ArrowLeft size={18} aria-hidden="true" />
          Volver al catálogo
        </Link>
      </div>
    </section>
  );
}

/* =========================================
   PROPIEDADES
========================================= */

interface ProductDetailContentProps {
  product: Product;
}

/* =========================================
   CONTENIDO DEL PRODUCTO
========================================= */

function ProductDetailContent({ product }: ProductDetailContentProps) {
  /* =====================================
     ESTADO DEL PRODUCTO
  ===================================== */

  const detail = useProductDetail(product);

  /* =====================================
     ESTADO GLOBAL DE FAVORITOS
  ===================================== */

  const { isFavorite, toggleItem } = useWishlist();

  const favorite = isFavorite(product.id);

  /* =====================================
     ESTADO GLOBAL DEL CARRITO
  ===================================== */

  const { addItem, getItemQuantity, lastMessage, clearMessage } = useCart();

  /* =====================================
     ESTADOS LOCALES
  ===================================== */

  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);

  const [showCartMessage, setShowCartMessage] = useState(false);

  /* =====================================
     CANTIDAD EXISTENTE EN EL CARRITO
  ===================================== */

  const quantityInCart = detail.selectedVariant
    ? getItemQuantity(product.id, detail.selectedVariant.id)
    : 0;

  const remainingQuantity = Math.max(
    0,
    detail.maximumQuantity - quantityInCart,
  );

  /* =====================================
     AGREGAR AL CARRITO
  ===================================== */

  function handleAddToCart() {
    if (
      !detail.selectedVariant ||
      !detail.canPurchase ||
      detail.quantity <= 0
    ) {
      return;
    }

    addItem({
      productId: product.id,
      variantId: detail.selectedVariant.id,
      quantity: detail.quantity,
    });

    setShowCartMessage(true);
  }

  /* =====================================
     ACCIONES DE FAVORITOS
  ===================================== */

  function handleToggleFavorite() {
    toggleItem(product.id);
  }

  /* =====================================
     CERRAR MENSAJE
  ===================================== */

  function handleCloseMessage() {
    setShowCartMessage(false);
    clearMessage();
  }

  /* =====================================
     INTERFAZ PRINCIPAL
  ===================================== */

  return (
    <div className="min-h-screen bg-[#FFFCF5]">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        {/* Navegación jerárquica */}

        <div className="mb-6 sm:mb-8">
          <ProductBreadcrumb product={product} />
        </div>

        {/* Información principal */}

        <section
          aria-label="Detalle del producto"
          className="grid grid-cols-1 items-start gap-8 lg:grid-cols-2 lg:gap-12 xl:gap-16"
        >
          {/* Galería de fotografías */}

          <div className="min-w-0">
            <ProductGallery
              images={detail.images}
              selectedImage={detail.selectedImage}
              productName={product.name}
              onSelectImage={detail.selectImage}
            />
          </div>

          {/* Información comercial */}

          <div className="min-w-0 space-y-5">
            <ProductInformation
              detail={detail}
              isFavorite={favorite}
              onToggleFavorite={handleToggleFavorite}
              onAddToCart={handleAddToCart}
              onOpenSizeGuide={() => setSizeGuideOpen(true)}
            />

            {/* Información de unidades en bolsa */}

            {quantityInCart > 0 && (
              <div className="rounded-xl border border-[#E8DFD2] bg-white p-4">
                <div className="flex items-start gap-3">
                  <ShoppingBag
                    size={20}
                    className="mt-0.5 shrink-0 text-[#AD3658]"
                    aria-hidden="true"
                  />

                  <div className="space-y-1">
                    <p className="text-sm font-bold text-[#352B3C]">
                      Ya tienes {quantityInCart}{" "}
                      {quantityInCart === 1 ? "unidad" : "unidades"} de esta
                      variante en tu bolsa.
                    </p>

                    <p className="text-xs leading-relaxed text-[#756B72]">
                      {remainingQuantity > 0
                        ? `Puedes agregar hasta ${remainingQuantity} unidades adicionales.`
                        : "Has alcanzado el límite disponible para esta variante."}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Resultado de la operación */}

            {showCartMessage && lastMessage && (
              <div
                role="status"
                className="rounded-xl border border-[#AD3658]/20 bg-[#F3E7D5]/50 p-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <ShoppingBag
                      size={20}
                      className="mt-0.5 shrink-0 text-[#AD3658]"
                      aria-hidden="true"
                    />

                    <div>
                      <p className="text-sm font-bold text-[#352B3C]">
                        {lastMessage}
                      </p>

                      <Link
                        to={ROUTES.CART}
                        className="mt-2 inline-flex text-sm font-bold text-[#AD3658] hover:underline"
                      >
                        Ver mi bolsa
                      </Link>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleCloseMessage}
                    aria-label="Cerrar mensaje"
                    className="rounded-lg p-1 text-[#756B72] transition-colors hover:bg-white hover:text-[#AD3658]"
                  >
                    <X size={18} />
                  </button>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Información adicional */}

        <div className="mt-12 sm:mt-16">
          <ProductDetailsTabs product={product} />
        </div>

        {/* Productos relacionados */}

        <div className="mt-12 sm:mt-16">
          <RelatedProducts
            products={detail.relatedProducts}
            categoryId={product.categoryId}
          />
        </div>
      </div>

      {/* Modal de guía de tallas */}

      <SizeGuide
        product={product}
        open={sizeGuideOpen}
        onClose={() => setSizeGuideOpen(false)}
      />
    </div>
  );
}

/* =========================================
   PÁGINA PRINCIPAL
========================================= */

/* =========================================
   PÁGINA PRINCIPAL
========================================= */
export default function ProductDetailPage() {
  const { slug } = useParams<{
    slug: string;
  }>();

  const product = slug ? catalogService.getProductBySlug(slug) : undefined;

  /* =====================================
     POSICIÓN DE DESPLAZAMIENTO
  ===================================== */

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant",
    });
  }, [slug]);

  /* =====================================
     VALIDACIÓN DEL PRODUCTO
  ===================================== */

  if (!product || !product.active) {
    return (
      <>
        <Seo
          title="Producto no encontrado"
          description="El producto que estás buscando no está disponible."
          noIndex
        />

        <ProductNotFound />
      </>
    );
  }

  /* =====================================
     IMAGEN PRINCIPAL
  ===================================== */

  const primaryImage = product.images[0];

  /* =====================================
     RENDERIZADO
  ===================================== */

  return (
    <>
      <Seo
        title={product.name}
        description={product.shortDescription}
        pathname={getProductRoute(product.slug)}
        image={primaryImage?.url}
        imageAlt={primaryImage?.alt ?? product.name}
        type="product"
      />

      <JsonLd data={buildProductJsonLd(product)} />

      <ProductDetailContent key={product.id} product={product} />
    </>
  );
}

