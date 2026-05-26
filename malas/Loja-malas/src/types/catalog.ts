// src/types/catalog.types.ts

// ===========================================
// 1. TIPOS DE FILTROS
// ===========================================

export interface CatalogFilters {
  search?: string;
  category?: string;
  subcategory?: string;
  colors?: string[];
  sizes?: string[];
  gender?: string[];
  minPrice?: number;
  maxPrice?: number;
  onlyInStock?: boolean;
  sortBy?: 'relevance' | 'price_asc' | 'price_desc' | 'name_asc';
}

// ===========================================
// 2. OPÇÕES DISPONÍVEIS PARA FILTROS (UI)
// ===========================================

export interface FilterOptions {
  categories: Array<{ id: string; name: string; count: number }>;
  subcategories: Array<{ id: string; name: string; categoryId: string; count: number }>;
  colors: Array<{ id: string; name: string; hex: string; count: number }>;
  sizes: Array<{ id: string; name: string; count: number }>;
  genders: Array<{ id: string; name: string; count: number }>;
  priceRange: { min: number; max: number };
}

// ===========================================
// 3. ITEM DO CATÁLOGO (UNIFICADO)
// ===========================================

export interface CatalogItem {
  id: string;
  name: string;
  slug: string;
  image: string;
  category: string;
  subcategory?: string;
  
  // Dados para filtros (vem da vitrine)
  availableColors: Array<{ id: string; name: string; hex: string }>;
  availableSizes: Array<{ id: string; name: string }>;
  priceRange: { min: number; max: number };
  totalStock: number;
  
  // Dados de estoque real (carregados sob demanda)
  variants?: VarianteComEstoque[];
  
  // Campos extras para compatibilidade
  description?: string;
  status?: string;
  material?: string;
}

// ===========================================
// 4. VARIANTE COM ESTOQUE REAL
// ===========================================

export interface VarianteComEstoque {
  id: string;
  sku: string;
  price: number;
  promotionalPrice: number | null;
  finalPrice: number;
  stock: number;
  color: { id: string; name: string; hex: string };
  size: { id: string; name: string };
  gender: { id: string; name: string };
}

// ===========================================
// 5. TIPOS PARA LEGADO/COMPATIBILIDADE
// ===========================================

// Para o normalizeProduct (formato antigo)
export interface CatalogVariant {
  id: string;
  sku: string;
  color: string | null;
  size: string | null;
  price: number;
  stock: number;
}

// Formato antigo do CatalogItem (para compatibilidade)
export interface CatalogItemLegacy {
  id: string;
  name: string;
  image: string;
  price: number;
  categoryId?: string | null;
  categoryType?: string | null;
  subcategory?: string | null;
  colors: string[];
  sizes: string[];
  generos?: string[];
  variants: CatalogVariant[];
}

// ===========================================
// 6. TIPOS PARA RESPOSTAS DAS APIS
// ===========================================

// Produto da vitrine (API 1)
export interface ProdutoVitrineAPI {
  produto_id: string;
  nome: string;
  slug: string;
  status: string;
  imagem: string;
  categoria: {
    id: string;
    nome: string;
    tipo_tamanho: string;
  };
  subcategoria?: {
    id: string;
    nome: string;
  };
  material?: {
    id: string;
    nome: string;
  };
  cores_das_variantes_disponiveis: Array<{
    id: string;
    nome: string;
    codigo_hex: string;
  }>;
  tamanhos_disponiveis: Array<{
    id: string;
    nome: string;
  }>;
  maior_valor_das_variantes: number;
  saldo_total_disponivel: number;
  tem_valor_promocional: boolean;
  total_variantes_disponiveis: number;
}

// Resposta da vitrine
export interface VitrineResponse {
  produtos: ProdutoVitrineAPI[];
  success: boolean;
}

// Variante detalhada (API de detalhes)
export interface VarianteDetalhadaAPI {
  variante_id: string;
  sku: string;
  preco: number;
  preco_promocional: number | null;
  preco_final: number;
  estoque_disponivel: number;
  produto_id: string;
  cor: {
    id: string;
    nome: string;
    codigo_hex: string;
  };
  tamanho: {
    id: string;
    nome: string;
  };
  genero: {
    id: string;
    nome: string;
  };
}

// Produto detalhado (API 3)
export interface ProdutoDetalhesAPI {
  data: {
    produto: {
      id: string;
      nome: string;
      slug: string;
      descricao: string;
    };
    imagens: Array<{
      id: string;
      url: string;
      ordem: number;
      principal: boolean;
      produto_id: string;
    }>;
    precos: {
      menor_preco: number;
      maior_preco: number;
    };
    variantes: VarianteDetalhadaAPI[];
  };
  success: boolean;
}

// ===========================================
// 7. TIPOS DE RETORNO DOS HOOKS
// ===========================================

export interface UseCatalogReturn {
  items: CatalogItem[];
  loading: boolean;
  total: number;
  filters: CatalogFilters;
  options: FilterOptions | null;
  updateFilter: <K extends keyof CatalogFilters>(key: K, value: CatalogFilters[K]) => void;
  clearFilters: () => void;
  refetch: () => Promise<void>;
}

export interface UseVitrineReturn {
  produtos: ProdutoVitrineAPI[];
  loading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
  filteredProdutos: (categoria?: string, search?: string) => ProdutoVitrineAPI[];
}

export interface UseVariantsReturn {
  variants: VarianteDetalhadaAPI[];
  loading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
  cores: string[];
  tamanhos: string[];
  precoMinimo: number;
  precoMaximo: number;
  hasEstoque: boolean;
  getVarianteByCorTamanho: (cor?: string, tamanho?: string) => VarianteDetalhadaAPI | undefined;
}

// ===========================================
// 8. UTILITÁRIOS
// ===========================================

// Função para converter ProdutoVitrineAPI para CatalogItem
export function vitrineToCatalogItem(produto: ProdutoVitrineAPI): CatalogItem {
  return {
    id: produto.produto_id,
    name: produto.nome,
    slug: produto.slug,
    image: produto.imagem,
    category: produto.categoria.nome,
    subcategory: produto.subcategoria?.nome,
    availableColors: produto.cores_das_variantes_disponiveis.map(c => ({
      id: c.id,
      name: c.nome,
      hex: c.codigo_hex
    })),
    availableSizes: produto.tamanhos_disponiveis.map(s => ({
      id: s.id,
      name: s.nome
    })),
    priceRange: {
      min: 0,
      max: produto.maior_valor_das_variantes
    },
    totalStock: produto.saldo_total_disponivel
  };
}

// 🔧 FUNÇÃO CORRIGIDA: Converte VarianteDetalhadaAPI para VarianteComEstoque
export function variantToComEstoque(variant: VarianteDetalhadaAPI): VarianteComEstoque {
  return {
    id: variant.variante_id,
    sku: variant.sku,
    price: variant.preco,
    promotionalPrice: variant.preco_promocional,
    finalPrice: variant.preco_final,
    stock: variant.estoque_disponivel,
    color: {
      id: variant.cor.id,
      name: variant.cor.nome,      // ← 'nome' convertido para 'name'
      hex: variant.cor.codigo_hex
    },
    size: {
      id: variant.tamanho.id,
      name: variant.tamanho.nome    // ← 'nome' convertido para 'name'
    },
    gender: {
      id: variant.genero.id,
      name: variant.genero.nome     // ← 'nome' convertido para 'name'
    }
  };
}

// 🔧 FUNÇÃO AUXILIAR: Converte VarianteDetalhadaAPI para formato legado
export function variantToCatalogVariant(variant: VarianteDetalhadaAPI): CatalogVariant {
  return {
    id: variant.variante_id,
    sku: variant.sku,
    color: variant.cor.nome,
    size: variant.tamanho.nome,
    price: variant.preco_final,
    stock: variant.estoque_disponivel
  };
}
// src/types/catalog.types.ts - Adicione estas propriedades ao final da interface

export interface UseCatalogReturn {
  items: CatalogItem[];
  loading: boolean;
  total: number;
  filters: CatalogFilters;
  options: FilterOptions | null;
  updateFilter: <K extends keyof CatalogFilters>(key: K, value: CatalogFilters[K]) => void;
  clearFilters: () => void;
  refetch: () => Promise<void>;
  // 🔥 ADICIONAR ESTAS PROPRIEDADES
  hasActiveFilters: boolean;
  activeFiltersCount: number;
}
// src/types/catalog.types.ts - Adicionar filterSummary

export interface UseCatalogReturn {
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
  filterSummary: string[];  // 🔥 ADICIONAR
}