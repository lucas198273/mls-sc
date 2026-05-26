// src/adapters/productToCartItem.ts

import type { CartItem } from "../types/product";

// Tipo para produto básico vindo da API
interface ProductBasic {
  produto_id: string;
  nome: string;
  imagem: string;
  slug?: string;
  preco?: number;
  preco_promocional?: number | null;
  saldo_total_disponivel?: number;
}

export function productToCartItem(product: ProductBasic): Omit<CartItem, "quantity"> {
  // Pega o preço (prioriza promocional)
  const precoFinal = product.preco_promocional && product.preco_promocional > 0 
    ? product.preco_promocional 
    : product.preco || 0;

  return {
    id: product.produto_id,
    productId: product.produto_id,
    name: product.nome,
    imageUrl: product.imagem || "/placeholder.jpg",
    unitPrice: precoFinal,
    originalPrice: product.preco_promocional ? product.preco : undefined,
    sku: `SKU-${product.produto_id.slice(0, 8)}`,
    variation: undefined,
  };
}