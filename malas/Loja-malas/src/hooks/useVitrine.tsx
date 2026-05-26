// src/hooks/useVitrine.ts
import { useEffect, useState, useCallback } from "react";
import { getVitrineProdutos, clearProductCache } from "../services/productService";
import type { ProdutoVitrine } from "../types/product";

interface UseVitrineReturn {
  produtos: ProdutoVitrine[];
  loading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
  filteredProdutos: (categoria?: string, search?: string) => ProdutoVitrine[];
}

export function useVitrine(): UseVitrineReturn {
  const [produtos, setProdutos] = useState<ProdutoVitrine[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getVitrineProdutos();
      setProdutos(data);
    } catch (err) {
      console.error(err);
      setError("Erro ao carregar vitrine");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const refetch = useCallback(async () => {
    clearProductCache();
    await load();
  }, [load]);

  const filteredProdutos = useCallback((categoria?: string, search?: string) => {
    let filtered = produtos;
    
    if (categoria) {
      filtered = filtered.filter(p => p.categoria.nome === categoria);
    }
    
    if (search) {
      const searchLower = search.toLowerCase();
      filtered = filtered.filter(p => 
        p.nome.toLowerCase().includes(searchLower) ||
        p.categoria.nome.toLowerCase().includes(searchLower)
      );
    }
    
    return filtered;
  }, [produtos]);

  return { produtos, loading, error, refetch, filteredProdutos };
}