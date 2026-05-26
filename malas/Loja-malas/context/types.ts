// src/types/product.ts

// ===========================================
// API RESPONSE TYPES
// ===========================================

// Produto da vitrine (rota: /vendas/produtos-disponiveis)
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

// Variante (rota: /estoque/produto/:id/variantes)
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

// Contexto do produto (rota: /produtos/:id/variantes-contexto)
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
  variantes_existentes: Array<{ sku: string }>;
}

// ===========================================
// CART TYPES
// ===========================================

export interface CartItem {
  id: string;        // variante_id (chave única)
  productId: string; // produto_id
  name: string;
  imageUrl: string;
  unitPrice: number;
  originalPrice?: number;
  quantity: number;
  sku: string;       // SKU da variante
  variation?: {
    label: string;
    value: string;
  };
}

export interface CartState {
  items: CartItem[];
  total: number;
  isCartOpen: boolean;
}

// ===========================================
// CHECKOUT TYPES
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
    unit_price: number; // em centavos
  }[];
  customer: {
    name: string;
    email: string;
  };
  return_url?: string;
}

// ===========================================
// HELPER FUNCTIONS TIPADAS
// ===========================================

// Calcula preço final da variante (considerando promoção)
export function getVariantFinalPrice(variant: Variante): number {
  return variant.preco_promocional ?? variant.preco;
}

// Verifica se variante tem estoque disponível
export function hasVariantStock(variant: Variante): boolean {
  return variant.disponivel && variant.estoque.quantidade > 0;
}

// Obtém quantidade disponível (estoque - reservado)
export function getVariantAvailableStock(variant: Variante): number {
  return variant.estoque.quantidade - variant.estoque.reservado;
}

// Converte Variante para CartItem (parcial)
export function variantToCartItem(
  variant: Variante,
  productInfo: { name: string; imageUrl: string; productId: string }
): Omit<CartItem, "quantity"> {
  const variationParts: string[] = [];
  if (variant.cor?.nome) variationParts.push(`${variant.cor.nome}`);
  if (variant.tamanho?.nome) variationParts.push(`Tam ${variant.tamanho.nome}`);
  
  return {
    id: variant.variante_id,
    productId: productInfo.productId,
    name: productInfo.name,
    imageUrl: productInfo.imageUrl,
    unitPrice: getVariantFinalPrice(variant),
    originalPrice: variant.preco_promocional ? variant.preco : undefined,
    sku: variant.sku,
    variation: variationParts.length > 0 ? {
      label: "Variação",
      value: variationParts.join(" | "),
    } : undefined,
  };
}

// ===========================================
// UTILITY TYPES
// ===========================================

// Para filtros de produtos
export interface ProductFilters {
  categoria?: string;
  search?: string;
  apenasDisponiveis?: boolean;
}

// Para seleção de variante na página de detalhe
export interface VariantSelection {
  cor?: string;
  tamanho?: string;
}

// Resumo do produto para vitrine (mais leve)
export interface ProductSummary {
  id: string;
  nome: string;
  imagem: string;
  slug: string;
  precoMinimo: number;
  precoMaximo: number;
  temEstoque: boolean;
}