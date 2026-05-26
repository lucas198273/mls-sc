import type { CartItem } from "./types";

export const calculateTotal = (items: CartItem[]) =>
  items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);