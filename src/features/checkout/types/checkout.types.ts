import type { CartProduct, CartSummary } from "../../cart/types/cart.types";

/* =========================================
   MODALIDADES DE ENTREGA
========================================= */

export type DeliveryMethod = "delivery" | "pickup";

/* =========================================
   MÉTODOS DE PAGO
========================================= */

export type PaymentMethod = "bank_transfer" | "cash" | "to_confirm";

/* =========================================
   DATOS DEL CLIENTE
========================================= */

export interface CustomerData {
  fullName: string;
  phone: string;
  email: string;
}

/* =========================================
   DATOS DE ENTREGA
========================================= */

export interface DeliveryData {
  method: DeliveryMethod;
  province: string;
  city: string;
  address: string;
  reference: string;
}

/* =========================================
   FORMULARIO DEL CHECKOUT
========================================= */

export interface CheckoutFormData {
  customer: CustomerData;
  delivery: DeliveryData;
  paymentMethod: PaymentMethod;
  notes: string;
  acceptedPolicies: boolean;
}

/* =========================================
   CAMPOS VALIDABLES
========================================= */

export type CheckoutField =
  | "customer.fullName"
  | "customer.phone"
  | "customer.email"
  | "delivery.method"
  | "delivery.province"
  | "delivery.city"
  | "delivery.address"
  | "delivery.reference"
  | "paymentMethod"
  | "notes"
  | "acceptedPolicies"
  | "cart";

/* =========================================
   ERRORES DE VALIDACIÓN
========================================= */

export type CheckoutErrors = Partial<Record<CheckoutField, string>>;

/* =========================================
   RESULTADO DE VALIDACIÓN
========================================= */

export interface CheckoutValidationResult {
  isValid: boolean;
  errors: CheckoutErrors;
}

/* =========================================
   BORRADOR DEL CHECKOUT
========================================= */

export interface CheckoutDraft {
  deliveryMethod: DeliveryMethod;
  paymentMethod: PaymentMethod;
}

/* =========================================
   PERSISTENCIA TEMPORAL
========================================= */

export interface CheckoutStorage {
  version: 1;
  draft: CheckoutDraft;
}

/* =========================================
   SOLICITUD DE PEDIDO
========================================= */

export interface CheckoutOrder {
  reference: string;
  createdAt: string;

  customer: CustomerData;
  delivery: DeliveryData;

  paymentMethod: PaymentMethod;
  notes: string;

  products: CartProduct[];
  summary: CartSummary;

  currency: "USD";

  status: "pending_confirmation";
}

/* =========================================
   RESULTADO DEL SERVICIO
========================================= */

export type CheckoutResult =
  | {
      success: true;
      order: CheckoutOrder;
      whatsappUrl: string;
      message: string;
    }
  | {
      success: false;
      message: string;
      errors?: CheckoutErrors;
    };

/* =========================================
   ESTADO DEL CHECKOUT
========================================= */

export type CheckoutStatus = "idle" | "validating" | "ready" | "error";

/* =========================================
   OPCIONES COMERCIALES
========================================= */

export interface CheckoutOption<T extends string> {
  value: T;
  label: string;
  description: string;
}

/* =========================================
   OPCIONES DE ENTREGA
========================================= */

export const DELIVERY_OPTIONS: CheckoutOption<DeliveryMethod>[] = [
  {
    value: "delivery",
    label: "Envío a domicilio",
    description: "Recibe tus productos en la dirección que nos indiques.",
  },
  {
    value: "pickup",
    label: "Retiro en tienda",
    description: "Coordina el retiro de tu pedido directamente con el negocio.",
  },
];

/* =========================================
   OPCIONES DE PAGO
========================================= */

export const PAYMENT_OPTIONS: CheckoutOption<PaymentMethod>[] = [
  {
    value: "bank_transfer",
    label: "Transferencia bancaria",
    description: "Solicita los datos bancarios al confirmar tu pedido.",
  },
  {
    value: "cash",
    label: "Efectivo",
    description: "Coordina con el negocio las condiciones de pago en efectivo.",
  },
  {
    value: "to_confirm",
    label: "Coordinar con el negocio",
    description: "Consulta las formas de pago disponibles.",
  },
];

/* =========================================
   ESTADO INICIAL DEL FORMULARIO
========================================= */

export function createInitialCheckoutForm(): CheckoutFormData {
  return {
    customer: {
      fullName: "",
      phone: "",
      email: "",
    },

    delivery: {
      method: "delivery",
      province: "",
      city: "",
      address: "",
      reference: "",
    },

    paymentMethod: "to_confirm",

    notes: "",

    acceptedPolicies: false,
  };
}
