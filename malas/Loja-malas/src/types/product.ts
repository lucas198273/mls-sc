// src/types/product.ts

// ===========================================
// API RESPONSE TYPES (já existentes)
// ===========================================
export interface Product {
  produto_id: string;
  nome: string;
  imagem: string;
  slug: string;
  status: string;
  saldo_total_disponivel: number;
  categoria?: string;
}

export interface ProductsResponse {
  produtos: Product[];
  success: boolean;
}

// Variante do endpoint antigo (estoque)
export interface Variante {
  variante_id: string;
  sku: string;
  preco: number;
  preco_promocional: number | null;
  disponivel: boolean;
  ativo: boolean;
  estoque: {
    quantidade: number;
    reservado: number;
  };
  cor: {
    id: string;
    nome: string;
    codigo_hex: string;
  } | null;
  tamanho: {
    id: string;
    nome: string;
  } | null;
  genero: {
    id: string;
    nome: string;
  } | null;
  produto_id: string;
  margem_percentual: number;
  preco_compra: number;
}

export interface VariantesResponse {
  produto_id: string;
  success: boolean;
  variantes: Variante[];
}

// Contexto do produto (endpoint antigo)
export interface ProdutoContext {
  produto: {
    id: string;
    nome: string;
    categoria: string;
    imagem: string;
    slug: string;
    status: string;
    tipo_tamanho: string;
  };
  regras: {
    usa_cor: boolean;
    usa_genero: boolean;
    usa_material: boolean;
    usa_tamanho: boolean;
  };
  success: boolean;
  variantes_existentes?: Array<{ sku: string }>;
}

// ===========================================
// NOVOS TIPOS PARA O ENDPOINT DE DETALHES
// ===========================================
export interface ImagemDetalhe {
  id: string;
  url: string;
  ordem: number;
  principal: boolean;
  produto_id: string;
}

export interface PrecoRange {
  menor_preco: number;
  maior_preco: number;
}

// CORRIGIDO: Adicionado preco_final
export interface VarianteDetalhe {
  variante_id: string;
  sku: string;
  preco: number;
  preco_promocional?: number | null;
  preco_final: number;  // ← CAMPO ADICIONADO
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

export interface ProdutoDetalhesCompleto {
  produto: {
    id: string;
    nome: string;
    slug: string;
    descricao: string;
  };
  imagens: ImagemDetalhe[];
  precos: PrecoRange;
  variantes: VarianteDetalhe[];
}

// NOVO: Resposta do endpoint de detalhes
export interface DetalhesResponse {
  data: ProdutoDetalhesCompleto;
  success: boolean;
}

// ===========================================
// NOVOS TIPOS PARA VITRINE COMPLETA
// ===========================================
export interface ProdutoVitrine {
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
  subcategoria: {
    id: string;
    nome: string;
  };
  material: {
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
  descricao: string;
  imagens: ImagemDetalhe[];
  precos: PrecoRange;
  variantes: VarianteDetalhe[];
}

export interface VitrineResponse {
  produtos: ProdutoVitrine[];
  success: boolean;
}

// ===========================================
// TIPOS PARA CATÁLOGO UNIFICADO
// ===========================================
export interface CatalogItem {
  id: string;
  name: string;
  slug: string;
  image: string;
  category: string;
  subcategory?: string;
  availableColors: Array<{ id: string; name: string; hex: string }>;
  availableSizes: Array<{ id: string; name: string }>;
  priceRange: {
    min: number;
    max: number;
  };
  totalStock: number;
  variants?: VarianteDetalhe[];
}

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

export interface FilterOptions {
  categories: Array<{ id: string; name: string; count: number }>;
  subcategories: Array<{ id: string; name: string; categoryId: string; count: number }>;
  colors: Array<{ id: string; name: string; hex: string; count: number }>;
  sizes: Array<{ id: string; name: string; count: number }>;
  genders: Array<{ id: string; name: string; count: number }>;
  priceRange: { min: number; max: number };
}

// ===========================================
// CART TYPES (mantidos)
// ===========================================
export interface CartItem {
  id: string;
  productId: string;
  name: string;
  imageUrl: string;
  unitPrice: number;
  originalPrice?: number;
  sku: string;
  variation?: {
    label: string;
    value: string;
  };
}

export type CartItemInput = Omit<CartItem, "quantity">;

export interface CartState {
  items: CartItem[];
  total: number;
  isCartOpen: boolean;
}

// ===========================================
// CHECKOUT TYPES (mantidos)
// ===========================================
export interface CustomerData {
  name: string;
  email: string;
  phone?: string;
}

export interface PaymentPayload {
  items: {
    description: string;
    quantity: number;
    unit_price: number;
  }[];
  customer: {
    name: string;
    email: string;
  };
  return_url?: string;
}

// ===========================================
// HELPER FUNCTIONS (ATUALIZADO)
// ===========================================
export function variantToCartItem(
  variant: Variante | VarianteDetalhe,
  productInfo: { name: string; imageUrl: string; productId: string }
): Omit<CartItem, "quantity"> {
  const variationParts: string[] = [];

  if (variant.cor?.nome) variationParts.push(variant.cor.nome);
  if (variant.tamanho?.nome) variationParts.push(`Tam ${variant.tamanho.nome}`);

  // Suporta ambos os formatos de variante
  const unitPrice = 'preco_final' in variant 
    ? variant.preco_final 
    : (variant.preco_promocional ?? variant.preco);
  
  const originalPrice = 'preco_final' in variant && variant.preco_promocional
    ? variant.preco
    : variant.preco_promocional ? variant.preco : undefined;

  return {
    id: variant.variante_id,
    productId: productInfo.productId,
    name: productInfo.name,
    imageUrl: productInfo.imageUrl,
    unitPrice,
    originalPrice,
    sku: variant.sku,
    variation: variationParts.length
      ? {
          label: "Variação",
          value: variationParts.join(" | "),
        }
      : undefined,
  };
}