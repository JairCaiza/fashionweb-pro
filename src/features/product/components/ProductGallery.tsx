import { useEffect, useRef, useState } from "react";

import { ZoomIn, X, ChevronLeft, ChevronRight, ImageOff } from "lucide-react";

import type { ProductImage } from "../../catalog/types/product.types";

/* =========================================
   PROPIEDADES
========================================= */

interface ProductGalleryProps {
  images: ProductImage[];

  selectedImage?: ProductImage;

  productName: string;

  onSelectImage: (imageId: string) => void;
}

/* =========================================
   IMAGEN REUTILIZABLE
========================================= */

interface GalleryImageProps {
  image?: ProductImage;

  className?: string;

  loading?: "lazy" | "eager";
}

function GalleryImage({
  image,
  className = "",
  loading = "lazy",
}: GalleryImageProps) {
  const [failed, setFailed] = useState(false);

  if (!image || failed) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-[#F3E7D5] text-[#756B72]">
        <ImageOff size={36} strokeWidth={1.4} />

        <span className="text-xs">Imagen no disponible</span>
      </div>
    );
  }

  return (
    <img
      src={image.url}
      alt={image.alt}
      loading={loading}
      decoding="async"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

/* =========================================
   COMPONENTE PRINCIPAL
========================================= */

export default function ProductGallery({
  images,
  selectedImage,
  productName,
  onSelectImage,
}: ProductGalleryProps) {
  const [zoomOpen, setZoomOpen] = useState(false);

  const dialogRef = useRef<HTMLDialogElement>(null);

  const currentImage = selectedImage ?? images[0];

  const currentIndex = Math.max(
    0,
    images.findIndex((image) => image.id === currentImage?.id),
  );

  const hasMultipleImages = images.length > 1;

  /* =====================================
     NAVEGACIÓN
  ===================================== */

  function navigateImage(direction: number) {
    if (images.length <= 1) return;

    const nextIndex =
      (currentIndex + direction + images.length) % images.length;

    onSelectImage(images[nextIndex].id);
  }

  /* =====================================
     VISOR DE IMÁGENES
  ===================================== */

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) return;

    if (zoomOpen && !dialog.open) {
      dialog.showModal();
    }

    if (!zoomOpen && dialog.open) {
      dialog.close();
    }
  }, [zoomOpen]);

  useEffect(() => {
    if (!zoomOpen) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [zoomOpen]);

  return (
    <div className="min-w-0 space-y-4">
      {/* Imagen principal */}

      <div className="group relative aspect-[4/5] overflow-hidden rounded-2xl border border-[#E8DFD2] bg-[#F3E7D5]">
        <button
          type="button"
          disabled={!currentImage}
          aria-label={`Ampliar imagen de ${productName}`}
          onClick={() => setZoomOpen(true)}
          className="block h-full w-full cursor-zoom-in disabled:cursor-default"
        >
          <GalleryImage
            key={currentImage?.url}
            image={currentImage}
            loading="eager"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </button>

        {/* Icono de ampliación */}

        {currentImage && (
          <button
            type="button"
            aria-label="Ampliar fotografía"
            onClick={() => setZoomOpen(true)}
            className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full border border-[#E8DFD2] bg-white/90 text-[#352B3C] shadow-sm transition-colors hover:bg-[#AD3658] hover:text-white"
          >
            <ZoomIn size={21} />
          </button>
        )}

        {/* Navegación */}

        {hasMultipleImages && (
          <>
            <button
              type="button"
              aria-label="Imagen anterior"
              onClick={() => navigateImage(-1)}
              className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#352B3C] shadow-md hover:text-[#AD3658]"
            >
              <ChevronLeft size={23} />
            </button>

            <button
              type="button"
              aria-label="Imagen siguiente"
              onClick={() => navigateImage(1)}
              className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#352B3C] shadow-md hover:text-[#AD3658]"
            >
              <ChevronRight size={23} />
            </button>
          </>
        )}

        {/* Contador */}

        {images.length > 0 && (
          <span className="absolute bottom-4 right-4 rounded-full bg-white/90 px-3 py-1.5 text-xs font-semibold text-[#352B3C]">
            {currentIndex + 1} / {images.length}
          </span>
        )}
      </div>

      {/* Miniaturas */}

      {hasMultipleImages && (
        <div className="flex gap-3 overflow-x-auto pb-2">
          {images.map((image) => {
            const selected = image.id === currentImage?.id;

            return (
              <button
                key={image.id}
                type="button"
                aria-label={`Ver ${image.alt}`}
                aria-pressed={selected}
                onClick={() => onSelectImage(image.id)}
                className={`h-20 w-20 shrink-0 overflow-hidden rounded-xl border-2 p-1 transition-colors sm:h-24 sm:w-24 ${
                  selected
                    ? "border-[#AD3658]"
                    : "border-[#E8DFD2] hover:border-[#AD3658]/50"
                }`}
              >
                <GalleryImage
                  key={image.url}
                  image={image}
                  className="h-full w-full rounded-lg object-cover"
                />
              </button>
            );
          })}
        </div>
      )}

      <p className="flex items-center justify-center gap-2 text-xs text-[#756B72]">
        <ZoomIn size={14} />
        Pulsa la imagen para ampliarla
      </p>

      {/* Visor a pantalla completa */}

      <dialog
        ref={dialogRef}
        aria-label={`Galería de ${productName}`}
        onCancel={(event) => {
          event.preventDefault();
          setZoomOpen(false);
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            setZoomOpen(false);
          }
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") {
            navigateImage(-1);
          }

          if (event.key === "ArrowRight") {
            navigateImage(1);
          }
        }}
        className="fixed inset-0 m-auto max-h-none w-[95vw] max-w-5xl overflow-visible rounded-2xl border-0 bg-transparent p-0 backdrop:bg-black/90"
      >
        <div className="relative flex flex-col items-center">
          <button
            type="button"
            aria-label="Cerrar imagen ampliada"
            onClick={() => setZoomOpen(false)}
            className="absolute right-2 top-2 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#352B3C] hover:bg-[#AD3658] hover:text-white"
          >
            <X size={23} />
          </button>

          <div className="flex h-[80dvh] w-full items-center justify-center overflow-hidden rounded-xl">
            {zoomOpen && (
              <GalleryImage
                key={currentImage?.url}
                image={currentImage}
                loading="eager"
                className="h-full w-full object-contain"
              />
            )}
          </div>

          {hasMultipleImages && (
            <>
              <button
                type="button"
                aria-label="Imagen anterior"
                onClick={() => navigateImage(-1)}
                className="absolute left-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#352B3C]"
              >
                <ChevronLeft size={24} />
              </button>

              <button
                type="button"
                aria-label="Imagen siguiente"
                onClick={() => navigateImage(1)}
                className="absolute right-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#352B3C]"
              >
                <ChevronRight size={24} />
              </button>
            </>
          )}

          <p className="mt-3 text-center text-sm text-white">
            {productName}

            {images.length > 0 && ` · ${currentIndex + 1} de ${images.length}`}
          </p>
        </div>
      </dialog>
    </div>
  );
}
