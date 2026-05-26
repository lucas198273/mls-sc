// src/services/normalizeProductPreview.ts

import type { CatalogItemLegacy } from "../types/catalog";
import type { Product } from "../types/product";

export function normalizeProductPreview(p: Product): CatalogItemLegacy {
  return {
    id: p.produto_id,
    name: p.nome,
    image: p.imagem,
    price: 0,
    categoryId: null,
    categoryType: p.categoria,
    subcategory: null,
    colors: [],
    sizes: [],
    variants: [],
  };
}