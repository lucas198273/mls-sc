// src/hooks/useCatalog.ts - VERSÃO FINAL AJUSTADA

import { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { catalogService } from '../services/catalogService';
import type { CatalogFilters, CatalogItem, FilterOptions } from '../types/catalog';

interface UseCatalogReturn {
  items: CatalogItem[];
  loading: boolean;
  total: number;
  filters: CatalogFilters;
  options: FilterOptions | null;
  updateFilter: <K extends keyof CatalogFilters>(key: K, value: CatalogFilters[K]) => void;
  clearFilters: () => void;
  refetch: () => Promise<void>;
  hasActiveFilters: boolean;
  activeFiltersCount: number;
  filterSummary: string[];
}

export function useCatalog(initialFilters?: Partial<CatalogFilters>): UseCatalogReturn {
  const [items, setItems] = useState<CatalogItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [total, setTotal] = useState(0);
  const [options, setOptions] = useState<FilterOptions | null>(null);
  const [filters, setFilters] = useState<CatalogFilters>({
    sortBy: 'relevance',
    ...initialFilters
  });

  // 🔥 REF: Para saber se foi uma atualização externa (URL) ou interna
  const isExternalUpdate = useRef(false);
  const previousInitialFiltersRef = useRef<string>("");

  // 🔥 EFEITO: Sincroniza com os filtros iniciais quando eles mudam (vindos da URL)
  useEffect(() => {
    // Converte para string para comparar profundamente
    const currentInitialKey = JSON.stringify(initialFilters);
    const hasChanged = previousInitialFiltersRef.current !== currentInitialKey;
    
    if (hasChanged && initialFilters) {
      previousInitialFiltersRef.current = currentInitialKey;
      
      // Verifica se realmente há mudanças significativas
      const hasCategoryChange = initialFilters.category !== filters.category;
      const hasGenderChange = JSON.stringify(initialFilters.gender) !== JSON.stringify(filters.gender);
      const hasSearchChange = initialFilters.search !== filters.search;
      
      if (hasCategoryChange || hasGenderChange || hasSearchChange) {
        console.log("🔄 Sincronizando filtros externos:", initialFilters);
        isExternalUpdate.current = true;
        setFilters(prev => ({
          ...prev,
          search: initialFilters.search !== undefined ? initialFilters.search : prev.search,
          category: initialFilters.category !== undefined ? initialFilters.category : prev.category,
          gender: initialFilters.gender !== undefined ? initialFilters.gender : prev.gender,
          colors: initialFilters.colors !== undefined ? initialFilters.colors : prev.colors,
          sizes: initialFilters.sizes !== undefined ? initialFilters.sizes : prev.sizes,
          minPrice: initialFilters.minPrice !== undefined ? initialFilters.minPrice : prev.minPrice,
          maxPrice: initialFilters.maxPrice !== undefined ? initialFilters.maxPrice : prev.maxPrice,
        }));
      }
    }
  }, [initialFilters, filters.category, filters.gender, filters.search]);

  const loadCatalog = useCallback(async () => {
    setLoading(true);
    try {
      console.log("📡 Carregando catálogo com filtros:", {
        category: filters.category,
        gender: filters.gender,
        search: filters.search
      });
      const result = await catalogService.filterCatalog(filters);
      setItems(result.items);
      setTotal(result.total);
      setOptions(result.options);
      console.log(`✅ Carregado: ${result.items.length} produtos`);
    } catch (error) {
      console.error('Erro ao carregar catálogo:', error);
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    loadCatalog();
  }, [loadCatalog]);

  const updateFilter = useCallback(<K extends keyof CatalogFilters>(
    key: K,
    value: CatalogFilters[K]
  ) => {
    isExternalUpdate.current = false;
    setFilters(prev => ({ ...prev, [key]: value }));
  }, []);

  const clearFilters = useCallback(() => {
    isExternalUpdate.current = false;
    setFilters({ sortBy: 'relevance' });
  }, []);

  const refetch = useCallback(async () => {
    catalogService.clearCache();
    await loadCatalog();
  }, [loadCatalog]);

  // Calcula contagem de filtros ativos
  const activeFiltersCount = useMemo(() => {
    let count = 0;
    if (filters.search) count++;
    if (filters.category) count++;
    if (filters.subcategory) count++;
    if (filters.colors?.length) count += filters.colors.length;
    if (filters.sizes?.length) count += filters.sizes.length;
    if (filters.gender?.length) count += filters.gender.length;
    if (filters.minPrice) count++;
    if (filters.maxPrice) count++;
    if (filters.onlyInStock) count++;
    if (filters.sortBy && filters.sortBy !== 'relevance') count++;
    return count;
  }, [filters]);

  const hasActiveFilters = activeFiltersCount > 0;

  // Gera resumo dos filtros para exibição
  const filterSummary = useMemo(() => {
    const summary: string[] = [];
    if (filters.search) summary.push(`Busca: ${filters.search}`);
    if (filters.category) summary.push(`Categoria: ${filters.category}`);
    if (filters.subcategory) summary.push(`Subcategoria: ${filters.subcategory}`);
    if (filters.colors?.length) summary.push(`Cores: ${filters.colors.join(", ")}`);
    if (filters.sizes?.length) summary.push(`Tamanhos: ${filters.sizes.join(", ")}`);
    if (filters.gender?.length) summary.push(`Gênero: ${filters.gender.join(", ")}`);
    if (filters.minPrice || filters.maxPrice) {
      const min = filters.minPrice || 0;
      const max = filters.maxPrice || "∞";
      summary.push(`Preço: R$ ${min} - R$ ${max}`);
    }
    if (filters.onlyInStock) summary.push(`Apenas em estoque`);
    if (filters.sortBy && filters.sortBy !== 'relevance') {
      const sortLabels = {
        price_asc: 'Menor preço',
        price_desc: 'Maior preço',
        name_asc: 'Nome A-Z'
      };
      summary.push(`Ordenação: ${sortLabels[filters.sortBy]}`);
    }
    return summary;
  }, [filters]);

  return {
    items,
    loading,
    total,
    filters,
    options,
    updateFilter,
    clearFilters,
    refetch,
    hasActiveFilters,
    activeFiltersCount,
    filterSummary,
  };
}