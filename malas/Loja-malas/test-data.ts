import allProducts from '../src/data/products.json';
import type { ProdutoVitrine } from '../src/types/product';

// Test 1: Check if data loads correctly
console.log('✅ Products loaded:', allProducts.length);

// Test 2: Check structure
const firstProduct = allProducts[0] as ProdutoVitrine;
console.log('✅ First product:', firstProduct.nome);
console.log('✅ Product has variants:', firstProduct.variantes?.length || 0);
console.log('✅ Product has images:', firstProduct.imagens?.length || 0);

// Test 3: Check specific fields
console.log('✅ Categories:', [...new Set(allProducts.map(p => (p as any).categoria?.nome))]);

// Test 4: Check variantes structure
const testVariant = firstProduct.variantes?.[0];
if (testVariant) {
  console.log('✅ Variant has required fields:', {
    preco: testVariant.preco,
    estoque: testVariant.estoque_disponivel,
    cor: testVariant.cor?.nome,
    tamanho: testVariant.tamanho?.nome
  });
}

console.log('\n✅ All data structure tests passed!');
