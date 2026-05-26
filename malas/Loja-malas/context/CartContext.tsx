"use client";

import {
  createContext,
  useReducer,
  useEffect,
  useMemo,
  useCallback,
  useState,
  useContext,
} from "react";

import { cartReducer, initialState } from "./reducer";
import { loadCart, saveCart } from "./storage";
import { buildCheckoutPayload } from "./checkout";

import type {
  CartItem,
  CustomerData,
  PaymentPayload,
} from "./types";

interface CartContextType {
  items: CartItem[];
  total: number;
  isCartOpen: boolean;

  addItem: (item: Omit<CartItem, "quantity">, quantity?: number) => void;
  removeItem: (item: CartItem) => void;
  incrementQuantity: (item: CartItem) => void;
  decrementQuantity: (item: CartItem) => void;
  clearCart: () => void;

  openCart: () => void;
  closeCart: () => void;

  prepareCheckout: (customer: CustomerData) => PaymentPayload;

  totalItemsCount: number;

  lastAddedItem: CartItem | null;
  isItemAddedOpen: boolean;
  closeItemAddedModal: () => void;
}

export const CartContext = createContext<CartContextType | null>(null);

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart deve estar dentro do provider");
  return context;
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  const [lastAddedItem, setLastAddedItem] = useState<CartItem | null>(null);
  const [isItemAddedOpen, setIsItemAddedOpen] = useState(false);

  // LOAD
  useEffect(() => {
    const saved = loadCart();
    if (saved?.items) {
      saved.items.forEach((item) => {
        dispatch({
          type: "ADD_ITEM",
          item,
          quantity: item.quantity,
        });
      });
    }
  }, []);

  // SAVE
  useEffect(() => {
    const t = setTimeout(() => saveCart(state), 300);
    return () => clearTimeout(t);
  }, [state]);

  // ACTIONS
  const addItem = useCallback(
    (item: Omit<CartItem, "quantity">, quantity = 1) => {
      dispatch({ type: "ADD_ITEM", item, quantity });

      setLastAddedItem({ ...item, quantity });
      setIsItemAddedOpen(true);
    },
    []
  );

  const removeItem = useCallback((item: CartItem) => {
    dispatch({
      type: "REMOVE_ITEM",
      key: item.id + (item.variation?.value || ""),
    });
  }, []);

  const incrementQuantity = useCallback((item: CartItem) => {
    dispatch({
      type: "INCREMENT",
      key: item.id + (item.variation?.value || ""),
    });
  }, []);

  const decrementQuantity = useCallback((item: CartItem) => {
    dispatch({
      type: "DECREMENT",
      key: item.id + (item.variation?.value || ""),
    });
  }, []);

  const clearCart = useCallback(() => {
    dispatch({ type: "CLEAR_CART" });
  }, []);

  const openCart = useCallback(() => {
    dispatch({ type: "OPEN_CART" });
  }, []);

  const closeCart = useCallback(() => {
    dispatch({ type: "CLOSE_CART" });
  }, []);

  const closeItemAddedModal = useCallback(() => {
    setIsItemAddedOpen(false);
    setLastAddedItem(null);
  }, []);

  const totalItemsCount = useMemo(() => {
    return state.items.reduce((sum, item) => sum + item.quantity, 0);
  }, [state.items]);

  const prepareCheckout = useCallback(
    (customer: CustomerData) => {
      return buildCheckoutPayload(state.items, customer);
    },
    [state.items]
  );

  const value = useMemo(
    () => ({
      items: state.items,
      total: state.total,
      isCartOpen: state.isCartOpen,

      addItem,
      removeItem,
      incrementQuantity,
      decrementQuantity,
      clearCart,

      openCart,
      closeCart,

      prepareCheckout,
      totalItemsCount,

      lastAddedItem,
      isItemAddedOpen,
      closeItemAddedModal,
    }),
    [
      state,
      addItem,
      removeItem,
      incrementQuantity,
      decrementQuantity,
      clearCart,
      openCart,
      closeCart,
      prepareCheckout,
      totalItemsCount,
      lastAddedItem,
      isItemAddedOpen,
      closeItemAddedModal,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}