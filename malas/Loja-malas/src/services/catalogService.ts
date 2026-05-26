// src/services/catalogService.ts

import type { CatalogFilters, CatalogItem, FilterOptions } from '../types/catalog';
import allProducts from '../data/products';

const API_BASE = import.meta.env.VITE_API_BASE_URL;

interface ProdutoVitrine {
  produto_id: string;
  nome: string;
  slug: string;
  imagem: string;
  status: string;
  categoria: { id: string; nome: string; tipo_tamanho: string };
  subcategoria?: { id: string; nome: string };
  cores_das_variantes_disponiveis: Array<{ id: string; nome: string; codigo_hex: string }>;
  tamanhos_disponiveis: Array<{ id: string; nome: string }>;
  maior_valor_das_variantes: number;
  saldo_total_disponivel: number;
}

interface VarianteDetalhada {
  variante_id: string;
  sku: string;
  preco: number;
  preco_promocional: number | null;
  preco_final: number;
  estoque_disponivel: number;
  cor: { id: string; nome: string; codigo_hex: string };
  tamanho: { id: string; nome: string };
  genero: { id: string; nome: string };
}

class CatalogService {
  private vitrineCache: Map<string, ProdutoVitrine> = new Map();
  private variantesCache: Map<string, VarianteDetalhada[]> = new Map();
  private pendingRequests: Map<string, Promise<any>> = new Map();

  async loadVitrine(): Promise<ProdutoVitrine[]> {
    if (this.vitrineCache.size > 0) {
      return Array.from(this.vitrineCache.values());
    }

    try {
      if (API_BASE) {
        console.log("📡 Buscando produtos da API:", `${API_BASE}/catalogo/produtos`);
        const response = await fetch(`${API_BASE}/catalogo/produtos`);
        const data = await response.json();

        if (data.success && data.produtos) {
          data.produtos.forEach((p: ProdutoVitrine) => {
            this.vitrineCache.set(p.produto_id, p);
          });
          console.log(`✅ Carregados ${this.vitrineCache.size} produtos da API`);
          return data.produtos;
        }
      }
    } catch (error) {
      console.error("❌ Erro ao carregar vitrine da API:", error);
    }

    // Fallback to local products data
    console.log("📦 Usando dados locais de produtos");
    (allProducts as ProdutoVitrine[]).forEach((p) => {
      this.vitrineCache.set(p.produto_id, p);
    });
    console.log(`✅ Carregados ${this.vitrineCache.size} produtos locais`);
    return allProducts as ProdutoVitrine[];
  }

  async loadVariantesComEstoque(produtoId: string): Promise<VarianteDetalhada[]> {
    if (this.variantesCache.has(produtoId)) {
      return this.variantesCache.get(produtoId)!;
    }

    if (this.pendingRequests.has(`variantes_${produtoId}`)) {
      return this.pendingRequests.get(`variantes_${produtoId}`) as Promise<VarianteDetalhada[]>;
    }

    const request = fetch(`${API_BASE}/vendas/produtos/${produtoId}/detalhes`)
      .then(res => res.json())
      .then(data => {
        if (data.success && data.data?.variantes) {
          const variantesComEstoque = data.data.variantes.filter(
            (v: VarianteDetalhada) => v.estoque_disponivel > 0
          );
          this.variantesCache.set(produtoId, variantesComEstoque);
          return variantesComEstoque;
        }
        return [];
      })
      .catch(error => {
        console.error(`Erro ao carregar variantes do produto ${produtoId}:`, error);
        return [];
      })
      .finally(() => {
        this.pendingRequests.delete(`variantes_${produtoId}`);
      });

    this.pendingRequests.set(`variantes_${produtoId}`, request);
    return request;
  }

  async getFilterOptionsFromRealStock(): Promise<FilterOptions> {
    await this.loadVitrine();
    
    const produtos = Array.from(this.vitrineCache.values());
    
    const produtosComVariantes = await Promise.all(
      produtos.map(async (produto) => {
        const variantes = await this.loadVariantesComEstoque(produto.produto_id);
        return { produto, variantes };
      })
    );
    
    const produtosComEstoque = produtosComVariantes.filter(p => p.variantes.length > 0);
    
    const categories = new Map<string, { id: string; name: string; count: number }>();
    const sizes = new Map<string, { id: string; name: string; count: number }>();
    const genders = new Map<string, { id: string; name: string; count: number }>();
    let minPrice = Infinity;
    let maxPrice = -Infinity;
    
    for (const { produto, variantes } of produtosComEstoque) {
      const catId = produto.categoria.id;
      if (!categories.has(catId)) {
        categories.set(catId, {
          id: catId,
          name: produto.categoria.nome,
          count: 0
        });
      }
      categories.get(catId)!.count++;
      
      for (const variant of variantes) {
        if (variant.tamanho) {
          if (!sizes.has(variant.tamanho.id)) {
            sizes.set(variant.tamanho.id, {
              id: variant.tamanho.id,
              name: variant.tamanho.nome,
              count: 0
            });
          }
          sizes.get(variant.tamanho.id)!.count++;
        }
        
        if (variant.genero) {
          if (!genders.has(variant.genero.id)) {
            genders.set(variant.genero.id, {
              id: variant.genero.id,
              name: variant.genero.nome,
              count: 0
            });
          }
          genders.get(variant.genero.id)!.count++;
        }
        
        const price = variant.preco_final;
        if (price < minPrice) minPrice = price;
        if (price > maxPrice) maxPrice = price;
      }
    }
    
    return {
      categories: Array.from(categories.values()),
      subcategories: [],
      colors: [],
      sizes: Array.from(sizes.values()),
      genders: Array.from(genders.values()),
      priceRange: { 
        min: minPrice === Infinity ? 0 : minPrice, 
        max: maxPrice === -Infinity ? 0 : maxPrice 
      }
    };
  }

  async getCatalogItem(
    produtoId: string, 
    options?: { loadRealStock?: boolean }
  ): Promise<CatalogItem | null> {
    const vitrine = this.vitrineCache.get(produtoId);
    if (!vitrine) return null;

    const item: CatalogItem = {
      id: vitrine.produto_id,
      name: vitrine.nome,
      slug: vitrine.slug,
      image: vitrine.imagem,
      category: vitrine.categoria.nome,
      subcategory: vitrine.subcategoria?.nome,
      availableColors: [],
      availableSizes: vitrine.tamanhos_disponiveis.map(s => ({
        id: s.id,
        name: s.nome
      })),
      priceRange: {
        min: 0,
        max: vitrine.maior_valor_das_variantes
      },
      totalStock: vitrine.saldo_total_disponivel
    };

    if (options?.loadRealStock) {
      const variantes = await this.loadVariantesComEstoque(produtoId);
      
      if (variantes.length > 0) {
        const precos = variantes.map(v => v.preco_final);
        item.priceRange = {
          min: Math.min(...precos),
          max: Math.max(...precos)
        };
        
        item.availableSizes = [...new Map(
          variantes.map(v => [v.tamanho.id, {
            id: v.tamanho.id,
            name: v.tamanho.nome
          }])
        ).values()];
        
        item.totalStock = variantes.reduce((sum, v) => sum + v.estoque_disponivel, 0);
        
        item.variants = variantes.map(v => ({
          id: v.variante_id,
          sku: v.sku,
          price: v.preco,
          promotionalPrice: v.preco_promocional,
          finalPrice: v.preco_final,
          stock: v.estoque_disponivel,
          color: {
            id: v.cor.id,
            name: v.cor.nome,
            hex: v.cor.codigo_hex
          },
          size: {
            id: v.tamanho.id,
            name: v.tamanho.nome
          },
          gender: {
            id: v.genero.id,
            name: v.genero.nome
          }
        }));
      }
    }

    return item;
  }

  async filterCatalog(filters: CatalogFilters): Promise<{
    items: CatalogItem[];
    total: number;
    options: FilterOptions;
  }> {
    console.log("🔍 Filtrando catálogo com:", filters);
    await this.loadVitrine();
    
    const realStockOptions = await this.getFilterOptionsFromRealStock();
    let vitrineItens = Array.from(this.vitrineCache.values());
    
    // 🔥 FILTRO POR BUSCA (PESQUISA)
    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      vitrineItens = vitrineItens.filter(item => 
        item.nome.toLowerCase().includes(searchLower)
      );
      console.log(`🔎 Busca "${filters.search}": ${vitrineItens.length} produtos`);
    }
    
    // 🔥 FILTRO POR CATEGORIA
    if (filters.category) {
      vitrineItens = vitrineItens.filter(item => 
        item.categoria.nome === filters.category
      );
      console.log(`📁 Categoria "${filters.category}": ${vitrineItens.length} produtos`);
    }
    
    // 🔥 FILTRO POR SUBCATEGORIA
    if (filters.subcategory) {
      vitrineItens = vitrineItens.filter(item => 
        item.subcategoria?.nome === filters.subcategory
      );
      console.log(`📂 Subcategoria "${filters.subcategory}": ${vitrineItens.length} produtos`);
    }
    
    // ✅ FILTRO POR GÊNERO - IMPLEMENTAÇÃO CORRETA
    if (filters.gender && filters.gender.length > 0) {
      const produtosFiltradosPorGenero: ProdutoVitrine[] = [];
      
      for (const item of vitrineItens) {
        const variantes = await this.loadVariantesComEstoque(item.produto_id);
        const hasGender = variantes.some(variant => 
          variant.genero && filters.gender!.includes(variant.genero.nome)
        );
        
        if (hasGender) {
          produtosFiltradosPorGenero.push(item);
        }
      }
      
      vitrineItens = produtosFiltradosPorGenero;
      console.log(`👥 Gênero [${filters.gender.join(', ')}]: ${vitrineItens.length} produtos encontrados`);
    }
    
    // 🔥 FILTRO POR TAMANHO
    if (filters.sizes && filters.sizes.length > 0) {
      const produtosFiltradosPorTamanho: ProdutoVitrine[] = [];
      
      for (const item of vitrineItens) {
        const variantes = await this.loadVariantesComEstoque(item.produto_id);
        const hasSize = variantes.some(variant => 
          variant.tamanho && filters.sizes!.includes(variant.tamanho.nome)
        );
        
        if (hasSize) {
          produtosFiltradosPorTamanho.push(item);
        }
      }
      
      vitrineItens = produtosFiltradosPorTamanho;
      console.log(`👕 Tamanhos [${filters.sizes.join(', ')}]: ${vitrineItens.length} produtos`);
    }
    
    // 🔥 FILTRO POR PREÇO
    if (filters.minPrice !== undefined || filters.maxPrice !== undefined) {
      const produtosFiltradosPorPreco: ProdutoVitrine[] = [];
      
      for (const item of vitrineItens) {
        const variantes = await this.loadVariantesComEstoque(item.produto_id);
        const precoMinimo = Math.min(...variantes.map(v => v.preco_final));
        
        let passesPrice = true;
        if (filters.minPrice !== undefined && precoMinimo < filters.minPrice) {
          passesPrice = false;
        }
        if (filters.maxPrice !== undefined && precoMinimo > filters.maxPrice) {
          passesPrice = false;
        }
        
        if (passesPrice) {
          produtosFiltradosPorPreco.push(item);
        }
      }
      
      vitrineItens = produtosFiltradosPorPreco;
      console.log(`💰 Preço: ${vitrineItens.length} produtos`);
    }
    
    // 🔥 ORDENAÇÃO
    if (filters.sortBy === 'price_asc' || filters.sortBy === 'price_desc') {
      const withPrices = await Promise.all(
        vitrineItens.map(async (vitrine) => {
          const variantes = await this.loadVariantesComEstoque(vitrine.produto_id);
          const minPrice = variantes.length > 0 
            ? Math.min(...variantes.map(v => v.preco_final))
            : vitrine.maior_valor_das_variantes;
          return { vitrine, minPrice };
        })
      );
      
      withPrices.sort((a, b) => 
        filters.sortBy === 'price_asc' ? a.minPrice - b.minPrice : b.minPrice - a.minPrice
      );
      vitrineItens = withPrices.map(({ vitrine }) => vitrine);
    } else if (filters.sortBy === 'name_asc') {
      vitrineItens.sort((a, b) => a.nome.localeCompare(b.nome));
    }
    
    const items = await Promise.all(
      vitrineItens.map(vitrine => 
        this.getCatalogItem(vitrine.produto_id, { loadRealStock: false })
      )
    );
    
    console.log(`✅ Total final: ${items.filter(Boolean).length} produtos encontrados`);
    
    return {
      items: items.filter((item): item is CatalogItem => item !== null),
      total: items.filter(Boolean).length,
      options: realStockOptions
    };
  }

  clearCache(productId?: string): void {
    if (productId) {
      this.variantesCache.delete(productId);
      this.vitrineCache.delete(productId);
    } else {
      this.vitrineCache.clear();
      this.variantesCache.clear();
    }
    this.pendingRequests.clear();
  }

  async getProductById(produtoId: string): Promise<CatalogItem | null> {
    await this.loadVitrine();
    return this.getCatalogItem(produtoId, { loadRealStock: true });
  }
}

export const catalogService = new CatalogService();