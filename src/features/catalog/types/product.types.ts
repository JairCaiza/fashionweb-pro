export type ProductSize =
  | "XS"
  | "S"
  | "M"
  | "L"
  | "XL"
  | "XXL"
  | "Única"
  | "Personalizada"
  | `${number}`;

export type ProductAvailability = "in_stock" | "out_of_stock" | "made_to_order";

export interface ProductColor {
  id: string;
  name: string;
  hex: string;
}

export interface ProductImage {
  id: string;
  url: string;
  alt: string;
  colorId?: string;
}

export interface ProductVariant {
  id: string;
  sku: string;

  size: ProductSize;
  colorId: string;

  stock: number;

  availability: ProductAvailability;

  price?: number;
  image?: string;

  leadTimeDays?: number;
}

export interface ProductSpecification {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  sku: string;

  name: string;
  slug: string;

  categoryId: string;
  collectionIds: string[];

  brand: string;

  price: number;
  oldPrice?: number;

  currency: "USD";

  shortDescription: string;
  description: string;

  images: ProductImage[];

  colors: ProductColor[];
  variants: ProductVariant[];

  materials: string[];
  careInstructions: string[];

  specifications: ProductSpecification[];

  origin?: string;
  artisan?: string;
  technique?: string;
  culturalStory?: string;

  customizable: boolean;

  featured: boolean;
  isNew: boolean;
  active: boolean;

  tags: string[];

  createdAt: string;
}
