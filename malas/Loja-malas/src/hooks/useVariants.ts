// src/hooks/useVariants.ts
import { useEffect, useState, useCallback, useMemo } from "react";
import { getVariants } from "../services/productService";
import type { VarianteDetalhe } from "../types/product";

interface UseVariantsReturn {
  variants: VarianteDetalhe[];
  loading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
  cores: string[];
  tamanhos: string[];
  precoMinimo: number;
  precoMaximo: number;
  hasEstoque: boolean;
  getVarianteByCorTamanho: (cor?: string, tamanho?: string) => VarianteDetalhe | undefined;
}

export function useVariants(productId: string): UseVariantsReturn {
  const [variants, setVariants] = useState<VarianteDetalhe[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    if (!productId) return;
    setLoading(true);
    setError(null);
    try {
      const res = await getVariants(productId);
      if (res.success) setVariants(res.variantes);
      else setError("Erro ao carregar variantes");
    } catch (err) {
      console.error(err);
      setError("Erro ao carregar variantes");
    } finally {
      setLoading(false);
    }
  }, [productId]);

  useEffect(() => {
    load();
  }, [load]);

  const cores = useMemo(() => {
    const unique = new Set<string>();
    variants.forEach(v => {
      if (v.cor?.nome && v.estoque_disponivel > 0) unique.add(v.cor.nome);
    });
    return Array.from(unique);
  }, [variants]);

  const tamanhos = useMemo(() => {
    const unique = new Set<string>();
    variants.forEach(v => {
      if (v.tamanho?.nome && v.estoque_disponivel > 0) unique.add(v.tamanho.nome);
    });
    return Array.from(unique);
  }, [variants]);

  const { precoMinimo, precoMaximo } = useMemo(() => {
    const precos = variants
      .filter(v => v.estoque_disponivel > 0)
      .map(v => (v.preco_promocional && v.preco_promocional > 0) ? v.preco_promocional : v.preco);
    if (precos.length === 0) return { precoMinimo: 0, precoMaximo: 0 };
    return { precoMinimo: Math.min(...precos), precoMaximo: Math.max(...precos) };
  }, [variants]);

  const hasEstoque = useMemo(() => variants.some(v => v.estoque_disponivel > 0), [variants]);
  const getVarianteByCorTamanho = useCallback((cor?: string, tamanho?: string) => {
    return variants.find(v => (!cor || v.cor?.nome === cor) && (!tamanho || v.tamanho?.nome === tamanho));
  }, [variants]);

  return { variants, loading, error, refetch: load, cores, tamanhos, precoMinimo, precoMaximo, hasEstoque, getVarianteByCorTamanho };
}