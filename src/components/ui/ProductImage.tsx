import { useState } from "react";
import type { ImgHTMLAttributes } from "react";

import { ImageOff } from "lucide-react";

import { cn } from "../../utils/cn";

interface ProductImageProps extends Omit<
  ImgHTMLAttributes<HTMLImageElement>,
  "src" | "alt" | "onError"
> {
  src: string;
  alt: string;
  wrapperClassName?: string;
  fallbackText?: string;
}

export default function ProductImage({
  src,
  alt,
  className,
  wrapperClassName,
  fallbackText = "Imagen no disponible",
  loading = "lazy",
  ...props
}: ProductImageProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  const hasError = !src || failedSrc === src;

  return (
    <div
      className={cn(
        "relative overflow-hidden bg-surface-alt",
        wrapperClassName,
      )}
    >
      {hasError ? (
        <div
          role="img"
          aria-label={alt}
          className="flex h-full min-h-24 w-full flex-col items-center justify-center gap-3 p-5 text-center text-text-muted"
        >
          <ImageOff size={32} strokeWidth={1.3} aria-hidden="true" />

          <span className="text-xs font-medium">{fallbackText}</span>
        </div>
      ) : (
        <img
          {...props}
          src={src}
          alt={alt}
          loading={loading}
          onError={() => setFailedSrc(src)}
          className={cn("h-full w-full object-cover", className)}
        />
      )}
    </div>
  );
}
