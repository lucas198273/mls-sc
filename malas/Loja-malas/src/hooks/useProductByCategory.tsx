// src/hooks/useProductsByCategory.ts

import { useMemo } from "react";
import { useProducts } from "./useProducts";

interface UseProductsByCategoryOptions {
  categoria?: string;  // filtra pelo campo 'tipo' da API
  apenasDisponiveis?: boolean;
  limit?: number;
}

export function useProductsByCategory({ 
  categoria, 
  apenasDisponiveis = true, 
  limit 
}: UseProductsByCategoryOptions = {}) {
  
  const { products, loading, error, refetch } = useProducts();

  const filteredProducts = useMemo(() => {
    if (!products.length) return [];
    
    let result = [...products];
    
    // Filtro por categoria (usa o campo 'tipo' que vem da API)
    if (categoria) {
      result = result.filter(p => (p as any).tipo === categoria);
    }
    
    // Filtro por disponibilidade
    if (apenasDisponiveis) {
      result = result.filter(p => p.saldo_total_disponivel > 0);
    }
    
    // Aplica limite
    if (limit && limit > 0) {
      result = result.slice(0, limit);
    }
    
    return result;
  }, [products, categoria, apenasDisponiveis, limit]);

  return {
    products: filteredProducts,
    allProducts: products,
    loading,
    error,
    refetch,
    totalCount: filteredProducts.length,
  };
}