import { useCallback, useEffect, useMemo, useReducer } from "react";

import type { ReactNode } from "react";

import { CartContext } from "./CartContext";

import type {
  CartItem,
  AddCartItemInput,
  CartContextValue,
  CartOperationResult,
} from "../types/cart.types";

import {
  addCartItem,
  removeCartItem,
  updateCartItemQuantity,
  resolveCartProducts,
  calculateCartSummary,
  getCartItemQuantity,
} from "../utils/cart.utils";

import { loadCart, saveCart } from "../utils/cart-storage.utils";

/* =========================================
   PROPIEDADES DEL PROVIDER
========================================= */

interface CartProviderProps {
  children: ReactNode;
}

/* =========================================
   ESTADO DEL CARRITO
========================================= */

interface CartState {
  items: CartItem[];
  lastMessage: string | null;
}

/* =========================================
   ACCIONES DEL CARRITO
========================================= */

type CartAction =
  | {
      type: "ADD_ITEM";
      payload: AddCartItemInput;
      addedAt: string;
    }
  | {
      type: "REMOVE_ITEM";
      payload: string;
    }
  | {
      type: "UPDATE_QUANTITY";
      payload: {
        itemId: string;
        quantity: number;
      };
    }
  | {
      type: "INCREASE_QUANTITY";
      payload: string;
    }
  | {
      type: "DECREASE_QUANTITY";
      payload: string;
    }
  | {
      type: "CLEAR_CART";
    }
  | {
      type: "CLEAR_MESSAGE";
    };

/* =========================================
   ESTADO INICIAL
========================================= */

function createInitialState(): CartState {
  return {
    items: loadCart(),
    lastMessage: null,
  };
}

/* =========================================
   PROCESAR RESULTADO
========================================= */

function applyOperation(
  state: CartState,
  result: CartOperationResult,
): CartState {
  return {
    items: result.success ? result.items : state.items,

    lastMessage: result.message,
  };
}

/* =========================================
   REDUCER PRINCIPAL
========================================= */

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    /* Agregar producto */

    case "ADD_ITEM": {
      const result = addCartItem(state.items, action.payload, action.addedAt);

      return applyOperation(state, result);
    }

    /* Eliminar producto */

    case "REMOVE_ITEM": {
      const result = removeCartItem(state.items, action.payload);

      return applyOperation(state, result);
    }

    /* Actualizar cantidad */

    case "UPDATE_QUANTITY": {
      const result = updateCartItemQuantity(
        state.items,
        action.payload.itemId,
        action.payload.quantity,
      );

      return applyOperation(state, result);
    }

    /* Incrementar cantidad */

    case "INCREASE_QUANTITY": {
      const item = state.items.find((item) => item.id === action.payload);

      if (!item) {
        return {
          ...state,
          lastMessage: "El producto no está en tu bolsa.",
        };
      }

      const result = updateCartItemQuantity(
        state.items,
        item.id,
        item.quantity + 1,
      );

      return applyOperation(state, result);
    }

    /* Disminuir cantidad */

    case "DECREASE_QUANTITY": {
      const item = state.items.find((item) => item.id === action.payload);

      if (!item) {
        return {
          ...state,
          lastMessage: "El producto no está en tu bolsa.",
        };
      }

      if (item.quantity <= 1) {
        return {
          ...state,
          lastMessage: "La cantidad mínima es una unidad.",
        };
      }

      const result = updateCartItemQuantity(
        state.items,
        item.id,
        item.quantity - 1,
      );

      return applyOperation(state, result);
    }

    /* Vaciar carrito */

    case "CLEAR_CART":
      return {
        items: [],
        lastMessage: "Tu bolsa se ha vaciado correctamente.",
      };

    /* Limpiar mensaje */

    case "CLEAR_MESSAGE":
      return {
        ...state,
        lastMessage: null,
      };

    default:
      return state;
  }
}

/* =========================================
   PROVIDER PRINCIPAL
========================================= */

export default function CartProvider({ children }: CartProviderProps) {
  const [state, dispatch] = useReducer(
    cartReducer,
    undefined,
    createInitialState,
  );

  /* =====================================
     PERSISTENCIA LOCAL
  ===================================== */

  useEffect(() => {
    saveCart(state.items);
  }, [state.items]);

  /* =====================================
     PRODUCTOS COMPLETOS
  ===================================== */

  const products = useMemo(
    () => resolveCartProducts(state.items),
    [state.items],
  );

  /* =====================================
     RESUMEN ECONÓMICO
  ===================================== */

  const summary = useMemo(() => calculateCartSummary(products), [products]);

  /* =====================================
     AGREGAR PRODUCTO
  ===================================== */

  const addItem = useCallback((input: AddCartItemInput) => {
    dispatch({
      type: "ADD_ITEM",
      payload: input,
      addedAt: new Date().toISOString(),
    });
  }, []);

  /* =====================================
     ELIMINAR PRODUCTO
  ===================================== */

  const removeItem = useCallback((itemId: string) => {
    dispatch({
      type: "REMOVE_ITEM",
      payload: itemId,
    });
  }, []);

  /* =====================================
     ACTUALIZAR CANTIDAD
  ===================================== */

  const updateQuantity = useCallback((itemId: string, quantity: number) => {
    dispatch({
      type: "UPDATE_QUANTITY",
      payload: {
        itemId,
        quantity,
      },
    });
  }, []);

  /* =====================================
     INCREMENTAR CANTIDAD
  ===================================== */

  const increaseQuantity = useCallback((itemId: string) => {
    dispatch({
      type: "INCREASE_QUANTITY",
      payload: itemId,
    });
  }, []);

  /* =====================================
     DISMINUIR CANTIDAD
  ===================================== */

  const decreaseQuantity = useCallback((itemId: string) => {
    dispatch({
      type: "DECREASE_QUANTITY",
      payload: itemId,
    });
  }, []);

  /* =====================================
     CONSULTAR CANTIDAD EXISTENTE
  ===================================== */

  const getItemQuantity = useCallback(
    (productId: string, variantId: string) =>
      getCartItemQuantity(state.items, productId, variantId),
    [state.items],
  );

  /* =====================================
     VACIAR CARRITO
  ===================================== */

  const clearCart = useCallback(() => {
    dispatch({
      type: "CLEAR_CART",
    });
  }, []);

  /* =====================================
     LIMPIAR MENSAJE
  ===================================== */

  const clearMessage = useCallback(() => {
    dispatch({
      type: "CLEAR_MESSAGE",
    });
  }, []);

  /* =====================================
     VALOR DEL CONTEXTO
  ===================================== */

  const value = useMemo<CartContextValue>(
    () => ({
      items: state.items,
      products,
      summary,

      totalItems: summary.totalItems,
      totalLines: summary.totalLines,

      isEmpty: summary.totalLines === 0,

      lastMessage: state.lastMessage,

      addItem,
      removeItem,
      updateQuantity,
      increaseQuantity,
      decreaseQuantity,
      getItemQuantity,
      clearCart,
      clearMessage,
    }),
    [
      state.items,
      state.lastMessage,
      products,
      summary,
      addItem,
      removeItem,
      updateQuantity,
      increaseQuantity,
      decreaseQuantity,
      getItemQuantity,
      clearCart,
      clearMessage,
    ],
  );

  /* =====================================
     RENDERIZADO
  ===================================== */

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
