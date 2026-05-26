// src/services/normalizeProduct.ts

import type { CatalogItemLegacy, CatalogVariant } from "../types/catalog";

// Função para normalizar resposta da API de detalhes para o formato legado
export function normalizeCatalogItem(apiResponse: any): CatalogItemLegacy {
  const data = apiResponse ?? {};

  const produto = data.produto ?? {};
  const variantes = data.variantes ?? [];
  const imagens = data.imagens ?? [];

  const mainImage =
    imagens.find((img: any) => img?.principal)?.url ||
    imagens[0]?.url ||
    "";

  const parsedVariants: CatalogVariant[] = variantes.map((v: any) => ({
    id: v.variante_id,
    sku: v.sku ?? "",
    color: v.cor?.nome ?? null,
    size: v.tamanho?.nome ?? null,
    price: Number(v.preco_final ?? v.preco ?? 0),
    stock: Number(v.estoque_disponivel ?? 0),
  }));

  const generos = Array.from(
    new Set(
      (variantes as any[])
        .map((v: any) => v.genero?.nome as string | undefined)
        .filter((v: string | undefined): v is string => Boolean(v))
    )
  );

  return {
    id: produto.id ?? "",
    name: produto.nome ?? "",
    image: mainImage,
    price: Number(data.precos?.menor_preco ?? 0),
    categoryId: produto.categoria_id ?? null,
    categoryType: produto.tipo ?? null,
    subcategory: produto.subcategoria_id ?? null,
    colors: [
      ...new Set(
        parsedVariants
          .map((v) => v.color)
          .filter((v): v is string => typeof v === "string" && v !== null)
      ),
    ],
    sizes: [
      ...new Set(
        parsedVariants
          .map((v) => v.size)
          .filter((v): v is string => typeof v === "string" && v !== null)
      ),
    ],
    generos,
    variants: parsedVariants,
  };
}