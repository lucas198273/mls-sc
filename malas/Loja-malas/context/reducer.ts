import type { CartState, CartItem } from "./types";
import { calculateTotal } from "./utils";

export const initialState: CartState = {
  items: [],
  total: 0,
  isCartOpen: false,
};

type CartAction =
  | { type: "ADD_ITEM"; item: Omit<CartItem, "quantity">; quantity?: number }
  | { type: "REMOVE_ITEM"; key: string }
  | { type: "INCREMENT"; key: string }
  | { type: "DECREMENT"; key: string }
  | { type: "CLEAR_CART" }
  | { type: "OPEN_CART" }
  | { type: "CLOSE_CART" };

export function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case "ADD_ITEM": {
      const key = action.item.id + (action.item.variation?.value || "");
      const qty = action.quantity ?? 1;

      const existingIndex = state.items.findIndex(
        (i) =>
          i.id + (i.variation?.value || "") === key
      );

      let newItems: CartItem[];

      if (existingIndex >= 0) {
        newItems = [...state.items];
        newItems[existingIndex].quantity += qty;
      } else {
        newItems = [...state.items, { ...action.item, quantity: qty }];
      }

      return {
        ...state,
        items: newItems,
        total: calculateTotal(newItems),
      };
    }

    case "REMOVE_ITEM": {
      const filtered = state.items.filter(
        (i) => i.id + (i.variation?.value || "") !== action.key
      );
      return {
        ...state,
        items: filtered,
        total: calculateTotal(filtered),
      };
    }

    case "INCREMENT": {
      const inc = state.items.map((i) =>
        i.id + (i.variation?.value || "") === action.key
          ? { ...i, quantity: i.quantity + 1 }
          : i
      );
      return { ...state, items: inc, total: calculateTotal(inc) };
    }

    case "DECREMENT": {
      const dec = state.items
        .map((i) =>
          i.id + (i.variation?.value || "") === action.key && i.quantity > 1
            ? { ...i, quantity: i.quantity - 1 }
            : i
        )
        .filter((i) => i.quantity > 0);

      return { ...state, items: dec, total: calculateTotal(dec) };
    }

    case "CLEAR_CART":
      return { ...state, items: [], total: 0 };

    case "OPEN_CART":
      return { ...state, isCartOpen: true };

    case "CLOSE_CART":
      return { ...state, isCartOpen: false };

    default:
      return state;
  }
}