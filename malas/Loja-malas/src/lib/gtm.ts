// src/lib/gtm.ts

// ============================================
// CONFIGURAÇÕES DAS TAGS
// ============================================
const GA4_ID = 'G-JYEPKBF6CE';
const ADS_ID = 'AW-17542943889';
const GTM_ID = 'GTM-KWK578W9';

// ============================================
// TIPOS
// ============================================

declare global {
  interface Window {
    dataLayer: any[];
    gtag: (...args: any[]) => void;
    _gtmInitialized?: boolean;
    _gtmPageViewProtection?: {
      lastPath: string;
      lastTime: number;
    };
  }
}

export interface GTMEvent {
  event: string;
  [key: string]: any;
}

export interface EcommerceItem {
  item_id: string;
  item_name: string;
  item_category?: string;
  item_brand?: string;
  price?: number;
  quantity?: number;
  item_variant?: string;
  coupon?: string;
  discount?: number;
}

// ============================================
// PROTEÇÃO CONTRA PAGE_VIEW DUPLICADO
// ============================================

let lastPageViewPath = '';
let lastPageViewTime = 0;

// ============================================
// FUNÇÃO PRINCIPAL COM PROTEÇÃO
// ============================================

/**
 * Envia evento para o Google Tag Manager com proteção contra duplicatas
 */
export const pushToGTM = (event: GTMEvent) => {
  if (typeof window !== 'undefined' && window.dataLayer) {
    
    // Proteção específica para PAGE_VIEW
    if (event.event === 'page_view') {
      const currentPath = `${event.page_path || ''}${event.page_search || ''}`;
      const now = Date.now();
      
      // Bloqueia se for a mesma rota em menos de 500ms
      if (lastPageViewPath === currentPath && (now - lastPageViewTime) < 500) {
        console.warn(`⚠️ [GTM] Page_view duplicado bloqueado: ${currentPath}`);
        return;
      }
      
      lastPageViewPath = currentPath;
      lastPageViewTime = now;
    }
    
    window.dataLayer.push(event);
    console.log(`📊 [GTM] Event: ${event.event}`, event);
  } else {
    console.warn(`⚠️ [GTM] dataLayer não disponível para evento: ${event.event}`);
  }
};

// ============================================
// INICIALIZAÇÃO DAS TAGS
// ============================================

/**
 * Inicializa todas as tags do Google (GTM + GA4 + Ads)
 * Chamar uma vez no início da aplicação
 */
export const initGoogleTags = () => {
  if (typeof window === 'undefined') return;
  if (window._gtmInitialized) return;
  
  window._gtmInitialized = true;

  // Garantir que dataLayer existe
  window.dataLayer = window.dataLayer || [];
  
  // Garantir que gtag existe
  if (!window.gtag) {
    window.gtag = function() { window.dataLayer.push(arguments); };
  }

  console.log('✅ Google Tags inicializadas:', {
    GA4: GA4_ID,
    Ads: ADS_ID,
    GTM: GTM_ID
  });
};

// ============================================
// CONVERSÕES DO GOOGLE ADS
// ============================================

/**
 * Dispara conversão de compra (purchase) para o Google Ads
 */
export const gtmAdsPurchaseConversion = (order: {
  transaction_id: string;
  value: number;
  currency?: string;
  items?: EcommerceItem[];
}, conversionLabel?: string) => {
  if (typeof window !== 'undefined' && window.gtag) {
    const sendTo = conversionLabel ? `${ADS_ID}/${conversionLabel}` : ADS_ID;
    
    window.gtag('event', 'conversion', {
      'send_to': sendTo,
      'value': order.value,
      'currency': order.currency || 'BRL',
      'transaction_id': order.transaction_id
    });
    
    console.log(`🎯 [Google Ads] Purchase Conversion: ${order.transaction_id} - R$ ${order.value}`);
  }
};

/**
 * Dispara conversão de add_to_cart para o Google Ads
 */
export const gtmAdsAddToCartConversion = (item: {
  id: string;
  name: string;
  price: number;
  quantity: number;
}, conversionLabel?: string) => {
  if (typeof window !== 'undefined' && window.gtag) {
    const sendTo = conversionLabel ? `${ADS_ID}/${conversionLabel}` : ADS_ID;
    
    window.gtag('event', 'conversion', {
      'send_to': sendTo,
      'value': item.price * item.quantity,
      'currency': 'BRL'
    });
    
    console.log(`🎯 [Google Ads] Add to Cart Conversion: ${item.name} - R$ ${item.price * item.quantity}`);
  }
};

/**
 * Dispara conversão de begin_checkout para o Google Ads
 */
export const gtmAdsBeginCheckoutConversion = (total: number, conversionLabel?: string) => {
  if (typeof window !== 'undefined' && window.gtag) {
    const sendTo = conversionLabel ? `${ADS_ID}/${conversionLabel}` : ADS_ID;
    
    window.gtag('event', 'conversion', {
      'send_to': sendTo,
      'value': total,
      'currency': 'BRL'
    });
    
    console.log(`🎯 [Google Ads] Begin Checkout Conversion: R$ ${total}`);
  }
};

/**
 * Dispara conversão de lead (WhatsApp/contato) para o Google Ads
 */
export const gtmAdsLeadConversion = (source: string, value: number = 50, conversionLabel?: string) => {
  if (typeof window !== 'undefined' && window.gtag) {
    const sendTo = conversionLabel ? `${ADS_ID}/${conversionLabel}` : ADS_ID;
    
    window.gtag('event', 'conversion', {
      'send_to': sendTo,
      'value': value,
      'currency': 'BRL'
    });
    
    console.log(`🎯 [Google Ads] Lead Conversion: ${source} - R$ ${value}`);
  }
};

// ============================================
// EVENTOS DE E-COMMERCE (GA4 + GTM)
// ============================================

/**
 * Visualização de página - USAR APENAS NO GTMInitializer
 */
export const gtmPageView = (page: { title: string; path: string; category?: string; search?: string }) => {
  pushToGTM({
    event: 'page_view',
    page_title: page.title,
    page_path: page.path,
    page_search: page.search || '',
    page_category: page.category || 'general'
  });
};

/**
 * Visualização de produto
 */
export const gtmViewProduct = (product: {
  id: string;
  name: string;
  price: number;
  category?: string;
  brand?: string;
  variant?: string;
  list_position?: number;
}) => {
  pushToGTM({
    event: 'view_item',
    ecommerce: {
      items: [{
        item_id: product.id,
        item_name: product.name,
        item_category: product.category || 'default',
        item_brand: product.brand || 'Sofisticada Moda',
        price: product.price,
        item_variant: product.variant,
        index: product.list_position
      }]
    }
  });
};

/**
 * Visualização de lista de produtos (categoria/busca)
 */
export const gtmViewItemList = (items: Array<{
  id: string;
  name: string;
  price: number;
  category?: string;
  position: number;
}>, listName: string) => {
  pushToGTM({
    event: 'view_item_list',
    ecommerce: {
      items: items.map(item => ({
        item_id: item.id,
        item_name: item.name,
        item_category: item.category || 'default',
        price: item.price,
        index: item.position
      })),
      item_list_name: listName,
      item_list_id: listName.toLowerCase().replace(/\s/g, '_')
    }
  });
};

/**
 * Adicionar ao carrinho (com conversão Ads opcional)
 */
export const gtmAddToCart = (item: {
  id: string;
  name: string;
  price: number;
  quantity: number;
  category?: string;
  variant?: string;
}, enableAdsConversion: boolean = false, adsLabel?: string) => {
  // Enviar para GTM/GA4
  pushToGTM({
    event: 'add_to_cart',
    ecommerce: {
      items: [{
        item_id: item.id,
        item_name: item.name,
        item_category: item.category || 'default',
        price: item.price,
        quantity: item.quantity,
        item_variant: item.variant
      }]
    }
  });
  
  // Opcional: enviar conversão para Google Ads
  if (enableAdsConversion) {
    gtmAdsAddToCartConversion(item, adsLabel);
  }
};

/**
 * Remover do carrinho
 */
export const gtmRemoveFromCart = (item: {
  id: string;
  name: string;
  price: number;
  quantity: number;
  category?: string;
}) => {
  pushToGTM({
    event: 'remove_from_cart',
    ecommerce: {
      items: [{
        item_id: item.id,
        item_name: item.name,
        item_category: item.category || 'default',
        price: item.price,
        quantity: item.quantity
      }]
    }
  });
};

/**
 * Iniciar checkout (com conversão Ads opcional)
 */
export const gtmBeginCheckout = (items: EcommerceItem[], totalValue: number, enableAdsConversion: boolean = false, adsLabel?: string) => {
  pushToGTM({
    event: 'begin_checkout',
    ecommerce: {
      items: items,
      value: totalValue,
      currency: 'BRL'
    }
  });
  
  // Opcional: enviar conversão para Google Ads
  if (enableAdsConversion) {
    gtmAdsBeginCheckoutConversion(totalValue, adsLabel);
  }
};

/**
 * Finalizar compra (purchase) - SEMPRE envia conversão Ads
 */
export const gtmPurchase = (order: {
  transaction_id: string;
  total: number;
  items: EcommerceItem[];
  tax?: number;
  shipping?: number;
  coupon?: string;
  affiliation?: string;
}, adsLabel?: string) => {
  // Enviar para GTM/GA4
  pushToGTM({
    event: 'purchase',
    ecommerce: {
      transaction_id: order.transaction_id,
      value: order.total,
      tax: order.tax || 0,
      shipping: order.shipping || 0,
      coupon: order.coupon || '',
      affiliation: order.affiliation || 'Sofisticada Moda',
      currency: 'BRL',
      items: order.items
    }
  });
  
  // Enviar conversão para Google Ads
  gtmAdsPurchaseConversion({
    transaction_id: order.transaction_id,
    value: order.total,
    currency: 'BRL',
    items: order.items
  }, adsLabel);
};

// ============================================
// EVENTOS DE INTERAÇÃO
// ============================================

/**
 * Busca no site
 */
export const gtmSearch = (searchTerm: string, resultsCount: number) => {
  pushToGTM({
    event: 'search',
    search_term: searchTerm,
    search_results: resultsCount
  });
};

/**
 * Clique em produto
 */
export const gtmSelectProduct = (product: {
  id: string;
  name: string;
  price: number;
  position?: number;
  list?: string;
}) => {
  pushToGTM({
    event: 'select_item',
    ecommerce: {
      items: [{
        item_id: product.id,
        item_name: product.name,
        price: product.price,
        index: product.position || 0
      }],
      item_list_name: product.list || 'catalog'
    }
  });
};

/**
 * Aplicação de filtro
 */
export const gtmApplyFilter = (filter: {
  type: string;
  value: string;
  category?: string;
}) => {
  pushToGTM({
    event: 'apply_filter',
    filter_type: filter.type,
    filter_value: filter.value,
    filter_category: filter.category || 'catalog'
  });
};

/**
 * Ordenação de produtos
 */
export const gtmSortProducts = (sortBy: string) => {
  pushToGTM({
    event: 'sort_products',
    sort_by: sortBy
  });
};

// ============================================
// EVENTOS DE CONTATO (com conversão lead)
// ============================================

/**
 * Clique em WhatsApp (com conversão lead)
 */
export const gtmWhatsAppClick = (source?: string, enableAdsConversion: boolean = true, adsLabel?: string) => {
  pushToGTM({
    event: 'whatsapp_click',
    contact_method: 'whatsapp',
    source: source || 'floating_button'
  });
  
  // Enviar conversão de lead para Google Ads
  if (enableAdsConversion) {
    gtmAdsLeadConversion('whatsapp', 50, adsLabel);
  }
};

/**
 * Clique em Instagram
 */
export const gtmInstagramClick = () => {
  pushToGTM({
    event: 'social_click',
    social_network: 'instagram',
    social_action: 'click',
    social_target: 'profile'
  });
};

/**
 * Clique em email
 */
export const gtmEmailClick = () => {
  pushToGTM({
    event: 'email_click',
    contact_method: 'email'
  });
};

// ============================================
// EVENTOS DE USUÁRIO
// ============================================

/**
 * Login/Registro
 */
export const gtmLogin = (method: 'email' | 'google' | 'facebook') => {
  pushToGTM({
    event: 'login',
    method: method
  });
};

/**
 * Cadastro concluído
 */
export const gtmSignUp = (method: 'email' | 'google' | 'facebook') => {
  pushToGTM({
    event: 'sign_up',
    method: method
  });
};

/**
 * Adicionar aos favoritos
 */
export const gtmAddToWishlist = (product: {
  id: string;
  name: string;
  price: number;
  category?: string;
}) => {
  pushToGTM({
    event: 'add_to_wishlist',
    ecommerce: {
      items: [{
        item_id: product.id,
        item_name: product.name,
        item_category: product.category || 'default',
        price: product.price
      }]
    }
  });
};

/**
 * Remover dos favoritos
 */
export const gtmRemoveFromWishlist = (productId: string) => {
  pushToGTM({
    event: 'remove_from_wishlist',
    product_id: productId
  });
};

// ============================================
// EVENTOS DE NAVEGAÇÃO
// ============================================

/**
 * Scroll depth (profundidade de rolagem)
 */
export const gtmScrollDepth = (depth: 25 | 50 | 75 | 100) => {
  pushToGTM({
    event: 'scroll_depth',
    scroll_percentage: depth
  });
};

/**
 * Tempo no site
 */
export const gtmTimeOnSite = (seconds: number) => {
  pushToGTM({
    event: 'time_on_site',
    time_spent_seconds: seconds
  });
};

/**
 * Saída do site (exit intent)
 */
export const gtmExitIntent = () => {
  pushToGTM({
    event: 'exit_intent'
  });
};

// ============================================
// UTILITÁRIOS
// ============================================

/**
 * Inicializa listeners automáticos
 */
export const initGTMAutomation = () => {
  if (typeof window === 'undefined') return;

  // Evita inicialização duplicada
  if ((window as any)._gtmAutomationInitialized) return;
  (window as any)._gtmAutomationInitialized = true;

  // Scroll depth tracking
  let maxScrollDepth = 0;
  let ticking = false;
  
  const updateScrollDepth = () => {
    if (ticking) return;
    ticking = true;
    
    requestAnimationFrame(() => {
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (scrollHeight > 0) {
        const scrollPercent = (window.scrollY / scrollHeight) * 100;
        
        if (scrollPercent >= 25 && maxScrollDepth < 25) {
          maxScrollDepth = 25;
          gtmScrollDepth(25);
        } else if (scrollPercent >= 50 && maxScrollDepth < 50) {
          maxScrollDepth = 50;
          gtmScrollDepth(50);
        } else if (scrollPercent >= 75 && maxScrollDepth < 75) {
          maxScrollDepth = 75;
          gtmScrollDepth(75);
        } else if (scrollPercent >= 99 && maxScrollDepth < 100) {
          maxScrollDepth = 100;
          gtmScrollDepth(100);
        }
      }
      ticking = false;
    });
  };

  window.addEventListener('scroll', updateScrollDepth, { passive: true });
  window.addEventListener('touchmove', updateScrollDepth, { passive: true });

  // Time on site tracking
  let startTime = Date.now();
  let timeTracked = false;
  
  window.addEventListener('beforeunload', () => {
    if (!timeTracked) {
      const timeSpent = Math.floor((Date.now() - startTime) / 1000);
      if (timeSpent >= 30) {
        timeTracked = true;
        gtmTimeOnSite(timeSpent);
      }
    }
  });

  // Exit intent tracking
  let exitIntentTriggered = false;
  document.addEventListener('mouseleave', (e) => {
    if (!exitIntentTriggered && e.clientY <= 0) {
      exitIntentTriggered = true;
      gtmExitIntent();
    }
  });
};