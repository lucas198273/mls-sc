import type { CartState } from "./types";

const KEY = "cart";

export const saveCart = (state: CartState) => {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch (err) {
    console.warn("Erro ao salvar carrinho:", err);
  }
};

export const loadCart = (): CartState | null => {
  try {
    const data = localStorage.getItem(KEY);
    if (!data) return null;
    return JSON.parse(data);
  } catch {
    return null;
  }
};