// src/hooks/useProductContext.ts
import { useEffect, useState, useCallback } from "react";
import { getProductContext } from "../services/productService";
import type { ProdutoContext } from "../types/product";

interface UseProductContextReturn {
  produto: ProdutoContext["produto"] | null;
  regras: ProdutoContext["regras"] | null;
  loading: boolean;
  error: string | null;
}

export function useProductContext(productId: string): UseProductContextReturn {
  const [produto, setProduto] = useState<ProdutoContext["produto"] | null>(null);
  const [regras, setRegras] = useState<ProdutoContext["regras"] | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    if (!productId) return;
    setLoading(true);
    setError(null);
    try {
      const res = await getProductContext(productId);
      // 🔥 CORREÇÃO: Verifica se res não é null
      if (res && res.success) {
        setProduto(res.produto);
        setRegras(res.regras);
      } else {
        setError("Erro ao carregar informações do produto");
      }
    } catch (err) {
      console.error(err);
      setError("Erro ao carregar informações do produto");
    } finally {
      setLoading(false);
    }
  }, [productId]);

  useEffect(() => {
    load();
  }, [load]);

  return { produto, regras, loading, error };
}