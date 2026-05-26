// src/services/productService.ts

import type {
  ProdutoVitrine,
  ProdutoDetalhesCompleto,

  VarianteDetalhe,
  Product,
  ProdutoContext
} from "../types/product";

import allProducts from "../data/products";

// ===========================================
// CACHE SIMPLES
// ===========================================
const cache = new Map<string, { data: any; timestamp: number }>();
const CACHE_DURATION = 5 * 60 * 1000; // 5 minutos

function getCached<T>(key: string): T | null {
  const cached = cache.get(key);
  if (cached && Date.now() - cached.timestamp < CACHE_DURATION) {
    return cached.data as T;
  }
  return null;
}

function setCached(key: string, data: any): void {
  cache.set(key, { data, timestamp: Date.now() });
}

// ===========================================
// FUNÇÃO: getVitrineProdutos
// ===========================================
export async function getVitrineProdutos(): Promise<ProdutoVitrine[]> {
  const cacheKey = "vitrine_lista";
  const cached = getCached<ProdutoVitrine[]>(cacheKey);
  if (cached) return cached;

  try {
    const produtos = allProducts as ProdutoVitrine[];
    setCached(cacheKey, produtos);
    return produtos;
  } catch (error) {
    console.error("Erro ao buscar vitrine:", error);
    return [];
  }
}

// ===========================================
// FUNÇÃO: clearProductCache
// ===========================================
export function clearProductCache(productId?: string): void {
  if (productId) {
    const keysToDelete = Array.from(cache.keys()).filter(key => 
      key.includes(productId)
    );
    keysToDelete.forEach(key => cache.delete(key));
  } else {
    cache.clear();
  }
}

// ===========================================
// FUNÇÃO: getProducts (para uso existente)
// ===========================================
export async function getProducts(): Promise<Product[]> {
  const produtos = await getVitrineProdutos();
  return produtos.map(p => ({
    produto_id: p.produto_id,
    nome: p.nome,
    imagem: p.imagem,
    slug: p.slug,
    status: p.status,
    saldo_total_disponivel: p.saldo_total_disponivel,
    categoria: p.categoria.nome
  }));
}

// ===========================================
// FUNÇÃO: getProductDetails
// ===========================================
export async function getProductDetails(
  productId: string
): Promise<ProdutoDetalhesCompleto | null> {
  const cacheKey = `detalhes_${productId}`;
  const cached = getCached<ProdutoDetalhesCompleto>(cacheKey);
  if (cached) return cached;

  try {
    const produto = allProducts.find((p: any) => p.produto_id === productId);

    if (produto) {
      const detalhes: ProdutoDetalhesCompleto = {
        produto: {
          id: produto.produto_id,
          nome: produto.nome,
          slug: produto.slug,
          descricao: produto.descricao || ""
        },
        imagens: produto.imagens || [],
        precos: produto.precos || { menor_preco: 0, maior_preco: 0 },
        variantes: produto.variantes || []
      };
      setCached(cacheKey, detalhes);
      return detalhes;
    }
    return null;
  } catch (error) {
    console.error("Erro ao buscar detalhes do produto:", error);
    return null;
  }
}

// ===========================================
// FUNÇÃO: getVariants (para useVariants)
// ===========================================
export async function getVariants(productId: string): Promise<{ success: boolean; variantes: VarianteDetalhe[] }> {
  const cacheKey = `variants_${productId}`;
  const cached = getCached<{ success: boolean; variantes: VarianteDetalhe[] }>(cacheKey);
  if (cached) return cached;

  try {
    const detalhes = await getProductDetails(productId);
    
    if (detalhes?.variantes && detalhes.variantes.length > 0) {
      const result = {
        success: true,
        variantes: detalhes.variantes
      };
      setCached(cacheKey, result);
      return result;
    }
    
    return { success: false, variantes: [] };
  } catch (error) {
    console.error("Erro ao buscar variantes:", error);
    return { success: false, variantes: [] };
  }
}

// ===========================================
// FUNÇÃO: getProductVariantsOnly (apenas variantes com estoque)
// ===========================================
export async function getProductVariantsOnly(productId: string): Promise<VarianteDetalhe[]> {
  const variants = await getVariants(productId);
  if (!variants.success) return [];
  
  // Retorna apenas variantes com estoque disponível
  return variants.variantes.filter(v => v.estoque_disponivel > 0);
}

// ===========================================
// FUNÇÃO: getProductContext
// ===========================================
export async function getProductContext(productId: string): Promise<ProdutoContext | null> {
  const cacheKey = `contexto_${productId}`;
  const cached = getCached<ProdutoContext>(cacheKey);
  if (cached) return cached;

  try {
    const produto = allProducts.find((p: any) => p.produto_id === productId);

    if (produto) {
      const contexto: ProdutoContext = {
        produto: {
          id: produto.produto_id,
          nome: produto.nome,
          categoria: produto.categoria.nome,
          imagem: produto.imagem,
          slug: produto.slug,
          status: produto.status,
          tipo_tamanho: produto.categoria.tipo_tamanho
        },
        regras: {
          usa_cor: (produto.cores_das_variantes_disponiveis?.length || 0) > 0,
          usa_genero: true,
          usa_material: false,
          usa_tamanho: (produto.tamanhos_disponiveis?.length || 0) > 0
        },
        success: true
      };
      setCached(cacheKey, contexto);
      return contexto;
    }
    return null;
  } catch (error) {
    console.error("Erro ao buscar contexto do produto:", error);
    return null;
  }
}

// ===========================================
// FUNÇÃO: getProdutoVitrineById
// ===========================================
export async function getProdutoVitrineById(produtoId: string): Promise<ProdutoVitrine | null> {
  const produtos = await getVitrineProdutos();
  return produtos.find(p => p.produto_id === produtoId) || null;
}

// ===========================================
// FUNÇÃO: getProductDetailsOptimized (alias para compatibilidade)
// ===========================================
export async function getProductDetailsOptimized(
  productId: string
): Promise<ProdutoDetalhesCompleto | null> {
  return getProductDetails(productId);
}

// ===========================================
// FUNÇÃO: clearCache (alias para clearProductCache)
// ===========================================
export function clearCache(productId?: string): void {
  clearProductCache(productId);
}