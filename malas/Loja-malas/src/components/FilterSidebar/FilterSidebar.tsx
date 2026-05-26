// src/components/FiltersSidebar/FiltersSidebar.tsx

import { X, SlidersHorizontal, Filter, ChevronDown, ChevronUp, Users } from "lucide-react";
import { useState } from "react";
import type { UseCatalogReturn } from "../../types/catalog";

interface FiltersSidebarProps {
  catalogHook: UseCatalogReturn;
  onClose?: () => void;
  isMobile?: boolean;
}

export default function FiltersSidebar({ catalogHook, onClose, isMobile = false }: FiltersSidebarProps) {
  const {
    filters,
    options,
    updateFilter,
    clearFilters,
    activeFiltersCount,
    hasActiveFilters,
  } = catalogHook;

  const [openSections, setOpenSections] = useState({
    search: true,
    category: true,
    gender: true,
    sizes: true,
    price: true,
    sortBy: true,
  });

  const toggleSection = (section: keyof typeof openSections) => {
    setOpenSections(prev => ({ ...prev, [section]: !prev[section] }));
  };

  const SectionHeader = ({ 
    title, 
    section, 
    count 
  }: { 
    title: string; 
    section: keyof typeof openSections; 
    count?: number;
  }) => (
    <button
      onClick={() => toggleSection(section)}
      className="flex justify-between items-center w-full group"
    >
      <div className="flex items-center gap-2">
        <h4 className="font-semibold text-[#3B0D16]">{title}</h4>
        {count !== undefined && count > 0 && (
          <span className="text-xs bg-[#D4AF37]/20 text-[#D4AF37] px-2 py-0.5 rounded-full">
            {count}
          </span>
        )}
      </div>
      {openSections[section] ? (
        <ChevronUp size={18} className="text-gray-400 group-hover:text-[#D4AF37] transition" />
      ) : (
        <ChevronDown size={18} className="text-gray-400 group-hover:text-[#D4AF37] transition" />
      )}
    </button>
  );

  return (
    <>
      {isMobile && onClose && (
        <div className="fixed inset-0 bg-black/50 z-40" onClick={onClose} />
      )}

      <aside
        className={`
          ${isMobile 
            ? 'fixed right-0 top-0 h-full w-[85%] max-w-sm z-50 shadow-2xl animate-slide-in-right' 
            : 'w-full lg:w-80'
          }
          bg-white rounded-3xl shadow-xl overflow-y-auto
        `}
        style={{ maxHeight: isMobile ? '100vh' : 'calc(100vh - 100px)' }}
      >
        <div className="p-6 space-y-6">
          {/* Header */}
          <div className="flex justify-between items-center sticky top-0 bg-white pb-4 border-b border-[#D4AF37]/20">
            <div className="flex items-center gap-2">
              <Filter size={20} className="text-[#D4AF37]" />
              <h3 className="font-semibold text-lg text-[#3B0D16]">Filtros</h3>
              {hasActiveFilters && (
                <span className="text-xs bg-[#D4AF37]/20 text-[#D4AF37] px-2 py-0.5 rounded-full">
                  {activeFiltersCount}
                </span>
              )}
            </div>
            
            <div className="flex gap-3">
              {hasActiveFilters && (
                <button
                  onClick={clearFilters}
                  className="text-sm text-[#D4AF37] hover:text-[#C99F2E] transition font-medium"
                >
                  Limpar tudo
                </button>
              )}
              {onClose && (
                <button
                  onClick={onClose}
                  className="lg:hidden text-gray-400 hover:text-[#D4AF37] transition"
                  aria-label="Fechar filtros"
                >
                  <X size={20} />
                </button>
              )}
            </div>
          </div>

          {/* BUSCA */}
          <div className="space-y-3">
            <SectionHeader title="Buscar" section="search" />
            {openSections.search && (
              <div className="pt-2">
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Digite o nome do produto..."
                    className="w-full border border-[#D4AF37]/30 rounded-xl py-3 px-4 pr-10 focus:outline-none focus:ring-2 focus:ring-[#D4AF37] focus:border-transparent transition text-[#3B0D16] placeholder:text-[#5A1522]/40"
                    value={filters.search || ""}
                    onChange={(e) => updateFilter("search", e.target.value || undefined)}
                  />
                  {filters.search && (
                    <button
                      onClick={() => updateFilter("search", undefined)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#D4AF37]"
                    >
                      <X size={16} />
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* CATEGORIAS */}
          {options?.categories && options.categories.length > 0 && (
            <div className="space-y-3">
              <SectionHeader 
                title="Categorias" 
                section="category" 
                count={filters.category ? 1 : 0}
              />
              {openSections.category && (
                <div className="flex flex-wrap gap-2 pt-2">
                  {options.categories.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => updateFilter("category", filters.category === cat.name ? undefined : cat.name)}
                      className={`
                        px-4 py-2 rounded-full text-sm font-medium transition-all
                        ${filters.category === cat.name
                          ? "bg-[#D4AF37] text-[#3B0D16] shadow-md hover:bg-[#C99F2E]"
                          : "bg-gray-100 text-[#5A1522] hover:bg-gray-200"
                        }
                      `}
                    >
                      {cat.name} ({cat.count})
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* ✅ SEÇÃO DE GÊNERO */}
          {options?.genders && options.genders.length > 0 && (
            <div className="space-y-3 border-t border-[#D4AF37]/20 pt-4">
              <SectionHeader 
                title="Gênero" 
                section="gender" 
                count={filters.gender?.length || 0}
              />
              {openSections.gender && (
                <div className="grid grid-cols-2 gap-2 pt-2">
                  {options.genders.map((gender) => (
                    <button
                      key={gender.id}
                      onClick={() => {
                        const current = filters.gender || [];
                        const isSelected = current.includes(gender.name);
                        
                        updateFilter("gender", 
                          isSelected
                            ? current.filter(g => g !== gender.name)
                            : [...current, gender.name]
                        );
                      }}
                      className={`
                        flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all
                        ${filters.gender?.includes(gender.name)
                          ? "bg-[#D4AF37] text-[#3B0D16] shadow-md hover:bg-[#C99F2E]"
                          : "bg-gray-100 text-[#5A1522] hover:bg-gray-200"
                        }
                      `}
                    >
                      <Users size={16} />
                      {gender.name}
                      <span className="text-xs opacity-80">({gender.count})</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAMANHOS */}
          {options?.sizes && options.sizes.length > 0 && (
            <div className="space-y-3 border-t border-[#D4AF37]/20 pt-4">
              <SectionHeader 
                title="Tamanhos" 
                section="sizes" 
                count={filters.sizes?.length} 
              />
              {openSections.sizes && (
                <div className="flex flex-wrap gap-2 pt-2">
                  {options.sizes.map((tamanho) => (
                    <button
                      key={tamanho.id}
                      onClick={() => {
                        const current = filters.sizes || [];
                        updateFilter("sizes", 
                          current.includes(tamanho.name)
                            ? current.filter(s => s !== tamanho.name)
                            : [...current, tamanho.name]
                        );
                      }}
                      className={`
                        min-w-[48px] px-3 py-2 rounded-lg text-sm font-medium transition-all
                        ${filters.sizes?.includes(tamanho.name)
                          ? "bg-[#D4AF37] text-[#3B0D16] shadow-md hover:bg-[#C99F2E]"
                          : "bg-gray-100 text-[#5A1522] hover:bg-gray-200"
                        }
                      `}
                    >
                      {tamanho.name} ({tamanho.count})
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* PREÇO */}
          <div className="space-y-3 border-t border-[#D4AF37]/20 pt-4">
            <SectionHeader title="Faixa de preço" section="price" />
            {openSections.price && options?.priceRange && (
              <div className="space-y-3 pt-2">
                <div className="flex gap-3">
                  <div className="flex-1">
                    <label className="text-xs text-[#5A1522]/60 block mb-1">Mínimo</label>
                    <input
                      type="number"
                      placeholder="0"
                      className="w-full border border-[#D4AF37]/30 rounded-xl py-2 px-3 focus:outline-none focus:ring-2 focus:ring-[#D4AF37] text-[#3B0D16] placeholder:text-[#5A1522]/40"
                      value={filters.minPrice || ""}
                      onChange={(e) => updateFilter("minPrice", e.target.value ? Number(e.target.value) : undefined)}
                    />
                  </div>
                  <div className="flex-1">
                    <label className="text-xs text-[#5A1522]/60 block mb-1">Máximo</label>
                    <input
                      type="number"
                      placeholder={String(options.priceRange.max)}
                      className="w-full border border-[#D4AF37]/30 rounded-xl py-2 px-3 focus:outline-none focus:ring-2 focus:ring-[#D4AF37] text-[#3B0D16] placeholder:text-[#5A1522]/40"
                      value={filters.maxPrice || ""}
                      onChange={(e) => updateFilter("maxPrice", e.target.value ? Number(e.target.value) : undefined)}
                    />
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* ORDENAÇÃO */}
          <div className="space-y-3 border-t border-[#D4AF37]/20 pt-4">
            <SectionHeader title="Ordenar por" section="sortBy" />
            {openSections.sortBy && (
              <div className="pt-2">
                <select
                  value={filters.sortBy || "relevance"}
                  onChange={(e) => updateFilter("sortBy", e.target.value as any)}
                  className="w-full p-3 border border-[#D4AF37]/30 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-[#D4AF37] cursor-pointer text-[#3B0D16]"
                >
                  <option value="relevance">📊 Relevância</option>
                  <option value="price_asc">💰 Menor preço</option>
                  <option value="price_desc">💎 Maior preço</option>
                  <option value="name_asc">📝 Nome A-Z</option>
                </select>
              </div>
            )}
          </div>

          {/* Botão Limpar */}
          {hasActiveFilters && !isMobile && (
            <button
              onClick={clearFilters}
              className="w-full mt-4 bg-[#3B0D16] text-[#F3E9DA] py-3 rounded-xl hover:bg-[#5A1522] transition-all font-medium flex items-center justify-center gap-2"
            >
              <SlidersHorizontal size={18} />
              Limpar todos os filtros
            </button>
          )}

          {isMobile && (
            <div className="sticky bottom-0 pt-4 pb-2 bg-white border-t border-[#D4AF37]/20 mt-4">
              <button
                onClick={clearFilters}
                className="w-full bg-[#3B0D16] text-[#F3E9DA] py-3 rounded-xl hover:bg-[#5A1522] transition-all font-medium flex items-center justify-center gap-2"
              >
                <SlidersHorizontal size={18} />
                Limpar todos os filtros
              </button>
            </div>
          )}
        </div>
      </aside>

      <style>{`
        @keyframes slideInRight {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }
        .animate-slide-in-right {
          animation: slideInRight 0.3s ease-out;
        }
      `}</style>
    </>
  );
}