// Teste manual: Cole isso no console do navegador

async function testUI() {
  console.log('🧪 Iniciando testes de UI...\n');

  // Test 1: Verifique se há produtos na vitrine
  const productCards = document.querySelectorAll('[data-testid="product-card"]');
  console.log(`📦 Test 1: Produtos na tela: ${productCards.length} encontrados`);

  if (productCards.length === 0) {
    console.log('⚠️ Nenhum product-card encontrado. Procurando por alternativas...');
    const altCards = document.querySelectorAll('[class*="product"]');
    console.log(`   Elementos com "product": ${altCards.length}`);
  }

  // Test 2: Verifique localStorage do carrinho
  const cart = localStorage.getItem('cart_state');
  console.log(`\n🛒 Test 2: Estado do carrinho no localStorage:`);
  console.log(`   Existe: ${!!cart}`);
  if (cart) {
    const cartData = JSON.parse(cart);
    console.log(`   Items: ${cartData.items?.length || 0}`);
    console.log(`   Total: ${cartData.total}`);
  }

  // Test 3: Verifique localStorage do wishlist
  const wishlist = localStorage.getItem('wishlist');
  console.log(`\n❤️ Test 3: Estado do wishlist no localStorage:`);
  console.log(`   Existe: ${!!wishlist}`);
  if (wishlist) {
    const wishlistData = JSON.parse(wishlist);
    console.log(`   Items: ${wishlistData.length}`);
  }

  // Test 4: Verifique localStorage de autenticação
  const authUser = localStorage.getItem('auth_user');
  console.log(`\n👤 Test 4: Estado de autenticação no localStorage:`);
  console.log(`   Usuário logado: ${!!authUser}`);
  if (authUser) {
    const user = JSON.parse(authUser);
    console.log(`   Email: ${user.email}`);
  }

  // Test 5: Verifique consoles erros
  console.log(`\n✅ Se você não vê erros em vermelho acima, tudo está funcionando!`);
}

testUI();
