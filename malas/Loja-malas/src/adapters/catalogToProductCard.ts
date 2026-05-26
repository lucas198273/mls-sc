// src/adapters/catalogToProductCard.ts
import type { CatalogItem } from "../types/catalog";
import type { ProdutoResumo, ProdutoCompleto } from "../types/productCard";

/**
 * Converte CatalogItem (novo formato) para ProdutoResumo (formato antigo do ProductCard)
 */
export function catalogToProductResumo(item: CatalogItem): ProdutoResumo {
  // Calcula o preço final (prioriza o menor preço)
  const precoFinal = item.priceRange?.min || item.priceRange?.max || 0;
  
  // Verifica se tem promoção (baseado na diferença de preço)
  const temPromocao = (item.priceRange?.min !== item.priceRange?.max && item.priceRange?.min > 0);
  
  // Preço original (pode ser o máximo se tiver promoção)
  const precoOriginal = temPromocao ? item.priceRange?.max : precoFinal;

  return {
    produto_id: item.id,
    nome: item.name,
    slug: item.slug,
    imagem: item.image,
    status: item.status || 'publicado',
    saldo_total_disponivel: item.totalStock || 0,
    categoria: item.category,
    preco: precoOriginal,
    preco_promocional: temPromocao ? precoFinal : undefined,
    em_promocao: temPromocao,
    total_variantes_disponiveis: item.variants?.length || 0,
  };
}

/**
 * Converte CatalogItem para ProdutoCompleto (com todos os campos necessários)
 * 🔥 CORRIGIDO: removido 'status' que não existe em ProdutoCompleto
 */
export function catalogToProductCompleto(item: CatalogItem): ProdutoCompleto {
  const precoFinal = item.priceRange?.min || item.priceRange?.max || 0;
  const temPromocao = (item.priceRange?.min !== item.priceRange?.max && item.priceRange?.min > 0);
  const precoOriginal = temPromocao ? item.priceRange?.max : precoFinal;

  return {
    // Campos obrigatórios do ProdutoCompleto
    produto_id: item.id,
    nome: item.name,
    imagem: item.image,
    slug: item.slug,
    descricao: item.description || '',
    preco: precoOriginal,
    preco_promocional: temPromocao ? precoFinal : null,
    em_promocao: temPromocao,
    saldo_total_disponivel: item.totalStock || 0,
    total_variantes_disponiveis: item.variants?.length || 0,
  };
}

/**
 * Versão estendida com cores e tamanhos (para uso no ProductCard)
 */
export function catalogToProductCard(item: CatalogItem) {
  const base = catalogToProductResumo(item);
  
  return {
    ...base,
    cores_das_variantes_disponiveis: item.availableColors?.map(c => ({
      id: c.id,
      nome: c.name,
      codigo_hex: c.hex
    })) || [],
    tamanhos_disponiveis: item.availableSizes?.map(s => ({
      id: s.id,
      nome: s.name
    })) || [],
  };
}