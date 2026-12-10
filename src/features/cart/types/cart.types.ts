import type {
  Product,
  ProductVariant,
  ProductColor,
} from "../../catalog/types/product.types";

/* =========================================
   ELEMENTO DEL CARRITO
========================================= */

export interface CartItem {
  id: string;
  productId: string;
  variantId: string;
  quantity: number;
  addedAt: string;
}

/* =========================================
   SOLICITUD PARA AGREGAR PRODUCTO
========================================= */

export interface AddCartItemInput {
  productId: string;
  variantId: string;
  quantity: number;
}

/* =========================================
   PRODUCTO COMPLETO DEL CARRITO
========================================= */

export interface CartProduct extends CartItem {
  product: Product;
  variant: ProductVariant;
  color?: ProductColor;

  unitPrice: number;
  originalUnitPrice: number;

  subtotal: number;
  originalSubtotal: number;
  savings: number;

  maximumQuantity: number;

  isMadeToOrder: boolean;
  leadTimeDays?: number;

  imageUrl?: string;
}

/* =========================================
   RESUMEN ECONÓMICO
========================================= */

export interface CartSummary {
  totalItems: number;
  totalLines: number;

  originalSubtotal: number;
  discountTotal: number;
  subtotal: number;

  currency: "USD";
}

/* =========================================
   RESULTADO DE VALIDACIÓN
========================================= */

export type CartErrorCode =
  | "PRODUCT_NOT_FOUND"
  | "VARIANT_NOT_FOUND"
  | "OUT_OF_STOCK"
  | "INVALID_QUANTITY"
  | "QUANTITY_LIMIT"
  | "ITEM_NOT_FOUND";

export type CartValidationResult =
  | {
      valid: true;
      product: Product;
      variant: ProductVariant;
      maximumQuantity: number;
    }
  | {
      valid: false;
      code: CartErrorCode;
      message: string;
    };

/* =========================================
   RESULTADO DE OPERACIÓN
========================================= */

export type CartOperationResult =
  | {
      success: true;
      items: CartItem[];
      message: string;
    }
  | {
      success: false;
      items: CartItem[];
      code: CartErrorCode;
      message: string;
    };

/* =========================================
   PERSISTENCIA
========================================= */

export interface CartStorage {
  version: 1;
  items: CartItem[];
}

/* =========================================
   CONTEXTO GLOBAL
========================================= */

export interface CartContextValue {
  items: CartItem[];
  products: CartProduct[];
  summary: CartSummary;

  totalItems: number;
  totalLines: number;
  isEmpty: boolean;

  lastMessage: string | null;

  addItem: (input: AddCartItemInput) => void;

  removeItem: (itemId: string) => void;

  updateQuantity: (itemId: string, quantity: number) => void;

  increaseQuantity: (itemId: string) => void;

  decreaseQuantity: (itemId: string) => void;

  getItemQuantity: (productId: string, variantId: string) => number;

  clearCart: () => void;

  clearMessage: () => void;
}
