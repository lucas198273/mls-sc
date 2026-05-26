// src/types/productCard.ts

import type { Product } from "./product";

// Produto resumo (vem da vitrine)
export interface ProdutoResumo extends Product {
  total_variantes_disponiveis?: number;
  preco?: number;
  preco_promocional?: number | null;
  em_promocao?: boolean;
}

// Produto completo (vem dos detalhes)
export interface ProdutoCompleto {
  produto_id: string;
  nome: string;
  imagem: string;
  slug: string;
  descricao: string;
  preco: number;
  preco_promocional?: number | null;
  em_promocao?: boolean;
  saldo_total_disponivel: number;
  total_variantes_disponiveis?: number;
}