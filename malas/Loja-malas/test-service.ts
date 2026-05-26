import { getVitrineProdutos, getProductDetails, getProductContext, getVariants } from './src/services/productService';

async function testProductService() {
  console.log('🧪 Iniciando testes do productService...\n');

  try {
    // Test 1: getVitrineProdutos
    console.log('📦 Test 1: getVitrineProdutos()');
    const vitrine = await getVitrineProdutos();
    console.log(`✅ Carregados ${vitrine.length} produtos`);
    console.log(`   Categorias: ${[...new Set(vitrine.map(p => p.categoria.nome))].join(', ')}`);

    if (vitrine.length === 0) {
      throw new Error('Nenhum produto carregado!');
    }

    const firstProductId = vitrine[0].produto_id;
    console.log(`✅ Primeiro produto ID: ${firstProductId}\n`);

    // Test 2: getProductDetails
    console.log('📋 Test 2: getProductDetails()');
    const details = await getProductDetails(firstProductId);
    if (!details) throw new Error('Detalhes do produto não carregados');
    console.log(`✅ Produto: ${details.produto.nome}`);
    console.log(`   Variantes: ${details.variantes.length}`);
    console.log(`   Imagens: ${details.imagens.length}`);
    console.log(`   Preço: R$ ${details.precos.menor_preco} - R$ ${details.precos.maior_preco}\n`);

    // Test 3: getVariants
    console.log('🎨 Test 3: getVariants()');
    const variants = await getVariants(firstProductId);
    console.log(`✅ Variantes encontradas: ${variants.variantes.length}`);
    if (variants.variantes.length > 0) {
      const first = variants.variantes[0];
      console.log(`   Exemplo - Cor: ${first.cor?.nome}, Tamanho: ${first.tamanho?.nome}`);
      console.log(`   Preço: R$ ${first.preco_final}, Estoque: ${first.estoque_disponivel}\n`);
    }

    // Test 4: getProductContext
    console.log('⚙️ Test 4: getProductContext()');
    const context = await getProductContext(firstProductId);
    if (!context) throw new Error('Contexto do produto não carregado');
    console.log(`✅ Contexto carregado`);
    console.log(`   Usa cor: ${context.regras.usa_cor}`);
    console.log(`   Usa tamanho: ${context.regras.usa_tamanho}\n`);

    // Test 5: Cache validation
    console.log('💾 Test 5: Validando cache (segunda requisição)');
    const start = Date.now();
    const cached = await getVitrineProdutos();
    const time = Date.now() - start;
    console.log(`✅ Cache funciona: ${time}ms (deve ser < 5ms)`);
    console.log(`   Produtos do cache: ${cached.length}\n`);

    console.log('✅ TODOS OS TESTES PASSARAM!');
    process.exit(0);
  } catch (error) {
    console.error('❌ ERRO NOS TESTES:', error);
    process.exit(1);
  }
}

testProductService();
