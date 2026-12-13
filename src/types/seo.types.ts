export type SeoPageType = "website" | "product" | "article";

export interface SeoProps {
  title?: string;

  description?: string;

  pathname?: string;

  image?: string;

  imageAlt?: string;

  imageWidth?: number;

  imageHeight?: number;

  type?: SeoPageType;

  noIndex?: boolean;

  absoluteTitle?: boolean;
}
