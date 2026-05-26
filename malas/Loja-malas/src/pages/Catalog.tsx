// src/pages/Catalog.tsx

import { useState, useMemo, useEffect, useRef } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { Filter, ChevronDown, ChevronUp } from "lucide-react";

import { useCatalog } from "../hooks/useCatalog";
import ProductGrid from "../components/ProductGrid/ProductGrid";
import FiltersSidebar from "../components/FilterSidebar/FilterSidebar";
import type { UseCatalogReturn, CatalogFilters } from "../types/catalog";

export default function Catalog() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [sortOpen, setSortOpen] = useState(false);
  
  // 🔥 Refs para controle de navegação
  const previousCategoryRef = useRef<string | null>(null);


  // Leitura dos parâmetros da URL
  const initialFilters = useMemo(() => {
    const filters: CatalogFilters = {
      sortBy: 'relevance'
    };
    
    const search = searchParams.get("search");
    const category = searchParams.get("category");
    const subcategory = searchParams.get("subcategory");
    const gender = searchParams.get("gender");
    const size = searchParams.get("size");
    const minPrice = searchParams.get("minPrice");
    const maxPrice = searchParams.get("maxPrice");
    
    if (search) filters.search = search;
    if (category) filters.category = category;
    if (subcategory) filters.subcategory = subcategory;
    
    // Suporte para múltiplos gêneros
    if (gender) {
      filters.gender = gender.split(',').map(g => g.trim());
    }
    
    if (size) filters.sizes = [size];
    if (minPrice) filters.minPrice = Number(minPrice);
    if (maxPrice) filters.maxPrice = Number(maxPrice);
    
    return filters;
  }, [searchParams]);

  // Passa os filtros iniciais para o hook
  const catalogHook: UseCatalogReturn = useCatalog(initialFilters);

  const {
    items,
    loading,
    total,
    filters,
    hasActiveFilters,
    filterSummary,
    updateFilter,
    activeFiltersCount,
    clearFilters,
  } = catalogHook;

  // 🔥 FUNÇÃO PARA VERIFICAR SE CATEGORIA SUPORTA GÊNERO
  const doesCategorySupportGender = (categoryName: string | undefined): boolean => {
    // Categorias que suportam filtro de gênero
    const genderSupportedCategories = ['Vestuario', 'Vestuário', 'Roupas'];
    return categoryName ? genderSupportedCategories.includes(categoryName) : false;
  };

  // 🔥 EFEITO INTELIGENTE PARA RESETAR GÊNERO
  useEffect(() => {
    const currentCategory = filters.category;
    const previousCategory = previousCategoryRef.current;
    
    // Se não tem categoria anterior ou é a primeira carga, não faz nada
    if (previousCategory === null) {
      previousCategoryRef.current = currentCategory || null;
      return;
    }
    
    // Se a categoria mudou
    if (currentCategory !== previousCategory) {
      const previousSupportsGender = doesCategorySupportGender(previousCategory);
      const currentSupportsGender = doesCategorySupportGender(currentCategory);
      
      console.log(`🔄 Categoria mudou: "${previousCategory}" → "${currentCategory}"`);
      console.log(`   Suporte a gênero: ${previousSupportsGender} → ${currentSupportsGender}`);
      
      // CASO 1: Categoria atual NÃO suporta gênero → Resetar
      if (!currentSupportsGender && filters.gender && filters.gender.length > 0) {
        console.log("   ✅ Resetando gênero (categoria não suporta)");
        updateFilter("gender", undefined);
      }
      
      // CASO 2: Categoria atual suporta gênero, mas veio de uma que não suporta
      // → Manter o gênero se ele veio da URL (não resetar)
      if (currentSupportsGender && !previousSupportsGender) {
        console.log("   ℹ️ Mantendo gênero (categoria atual suporta)");
        // Não faz nada, mantém o gênero
      }
      
      // CASO 3: Ambas suportam gênero → Manter o filtro (não resetar)
      if (currentSupportsGender && previousSupportsGender) {
        console.log("   ℹ️ Mantendo gênero (ambas categorias suportam)");
      }
    }
    
    // Atualizar referência
    previousCategoryRef.current = currentCategory || null;
  }, [filters.category, filters.gender, updateFilter]);

  // Sincroniza a URL com os filtros atuais
  useEffect(() => {
    const newParams = new URLSearchParams();
    
    if (filters.category) newParams.set("category", filters.category);
    if (filters.subcategory) newParams.set("subcategory", filters.subcategory);
    if (filters.gender && filters.gender.length > 0) {
      newParams.set("gender", filters.gender.join(','));
    }
    if (filters.search) newParams.set("search", filters.search);
    if (filters.sizes?.[0]) newParams.set("size", filters.sizes[0]);
    if (filters.minPrice) newParams.set("minPrice", String(filters.minPrice));
    if (filters.maxPrice) newParams.set("maxPrice", String(filters.maxPrice));
    
    const newUrl = `/catalogo${newParams.toString() ? `?${newParams.toString()}` : ""}`;
    const currentUrl = window.location.pathname + window.location.search;
    
    if (currentUrl !== newUrl) {
      navigate(newUrl, { replace: true });
    }
  }, [filters, navigate]);

  // Handler para ordenação
  const handleSortChange = (value: string) => {
    const sortMap: Record<string, CatalogFilters["sortBy"]> = {
      "relevancia": "relevance",
      "menor-preco": "price_asc",
      "maior-preco": "price_desc"
    };
    updateFilter("sortBy", sortMap[value] || "relevance");
    setSortOpen(false);
  };

  const getCurrentSortValue = () => {
    const sortMap: Record<string, string> = {
      "relevance": "relevancia",
      "price_asc": "menor-preco",
      "price_desc": "maior-preco"
    };
    return sortMap[filters.sortBy || "relevance"] || "relevancia";
  };

  const getSortLabel = () => {
    const sortLabels: Record<string, string> = {
      "relevance": "📊 Relevância",
      "price_asc": "💰 Menor preço",
      "price_desc": "💎 Maior preço"
    };
    return sortLabels[filters.sortBy || "relevance"] || "📊 Relevância";
  };

  return (
    <div className="min-h-screen bg-[#EDE6DA]">
      <div className="max-w-7xl mx-auto px-4 py-10">
        {/* HEADER */}
        <div className="mb-10">
          <h1 className="text-4xl font-bold text-[#3B0D16]">Catálogo</h1>
          <p className="text-[#5A1522]/60 mt-2">
            {total} {total === 1 ? "produto encontrado" : "produtos encontrados"}
          </p>
        </div>

        {/* TOPO - ORDENAÇÃO E FILTROS */}
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-8">
          {/* ORDENAÇÃO */}
          <div className="relative">
            <button
              onClick={() => setSortOpen(!sortOpen)}
              className="flex items-center justify-between gap-2 px-4 py-2 bg-white border border-[#D4AF37]/30 rounded-xl text-[#5A1522] text-sm font-medium hover:border-[#D4AF37] transition-all min-w-[160px]"
            >
              <span>{getSortLabel()}</span>
              {sortOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
            </button>
            
            {sortOpen && (
              <>
                <div 
                  className="fixed inset-0 z-10" 
                  onClick={() => setSortOpen(false)}
                />
                <div className="absolute top-full left-0 mt-2 w-full bg-white border border-[#D4AF37]/20 rounded-xl shadow-lg z-20 overflow-hidden">
                  {[
                    { value: "relevancia", label: "📊 Relevância" },
                    { value: "menor-preco", label: "💰 Menor preço" },
                    { value: "maior-preco", label: "💎 Maior preço" }
                  ].map((option) => (
                    <button
                      key={option.value}
                      onClick={() => handleSortChange(option.value)}
                      className={`w-full text-left px-4 py-2 text-sm transition-colors ${
                        getCurrentSortValue() === option.value
                          ? "bg-[#D4AF37] text-[#3B0D16] font-semibold"
                          : "text-[#5A1522] hover:bg-[#D4AF37]/10"
                      }`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>

          {/* MOBILE FILTER */}
          <button
            onClick={() => setMobileFiltersOpen(true)}
            className="lg:hidden flex items-center justify-center gap-2 border border-[#D4AF37]/30 px-4 py-2 rounded-xl bg-white text-[#5A1522] text-sm font-medium shadow-sm hover:border-[#D4AF37] hover:text-[#D4AF37] transition-all"
          >
            <Filter size={18} />
            Filtrar
            {hasActiveFilters && (
              <span className="bg-[#D4AF37] text-[#3B0D16] text-xs font-bold min-w-[20px] h-5 flex items-center justify-center rounded-full px-1.5">
                {activeFiltersCount}
              </span>
            )}
          </button>
        </div>

        {/* FILTROS ATIVOS - Tags */}
        {hasActiveFilters && filterSummary && filterSummary.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 mb-8">
            <span className="text-sm text-[#5A1522]/60">Filtros aplicados:</span>
            {filterSummary.map((f: string, i: number) => (
              <span
                key={i}
                className="bg-white border border-[#D4AF37]/30 text-[#5A1522] px-3 py-1 text-xs rounded-full shadow-sm"
              >
                {f}
              </span>
            ))}
            <button
              onClick={clearFilters}
              className="text-sm text-[#D4AF37] hover:text-[#C99F2E] hover:underline font-medium transition-colors"
            >
              Limpar todos
            </button>
          </div>
        )}

        {/* LAYOUT PRINCIPAL */}
        <div className="flex flex-col lg:flex-row gap-10">
          {/* SIDEBAR - Desktop */}
          <aside className="hidden lg:block w-80 shrink-0">
            <FiltersSidebar catalogHook={catalogHook} />
          </aside>

          {/* GRID DE PRODUTOS */}
          <div className="flex-1">
            <ProductGrid
              products={items}
              loading={loading}
              columns={4}
            />
            
            {/* Mensagem quando não há produtos */}
            {!loading && items.length === 0 && (
              <div className="text-center py-12 bg-white/80 backdrop-blur-sm rounded-2xl border border-[#D4AF37]/20">
                <p className="text-[#5A1522]/70 mb-4">
                  Nenhum produto encontrado com os filtros selecionados.
                </p>
                <button
                  onClick={clearFilters}
                  className="text-[#D4AF37] hover:text-[#C99F2E] font-medium transition-colors"
                >
                  Limpar todos os filtros
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* MOBILE SIDEBAR */}
      {mobileFiltersOpen && (
        <FiltersSidebar
          catalogHook={catalogHook}
          isMobile
          onClose={() => setMobileFiltersOpen(false)}
        />
      )}
    </div>
  );
}