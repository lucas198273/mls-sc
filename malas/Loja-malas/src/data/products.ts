// src/data/products.ts
// ======================================
// ANÁLISE DE MERCADO - CATEGORIAS DE MALAS
// ======================================
// 1. MALAS DE VIAGEM PREMIUM - viajantes corporativos, turismo de luxo
// 2. MOCHILAS OUTDOOR/AVENTURA - mochileiros, esportes, turismo
// 3. BOLSAS PROFISSIONAIS - executivas, trabalho, cotidiano
// 4. ACESSÓRIOS DE VIAGEM - complementos, organizadores, proteção
// 5. BOLSAS INFANTIS/JUVENIS - crianças, adolescentes, back-to-school

import type { ProdutoVitrine } from '../types/product';

export const PRODUCT_CATEGORIES = {
  MALAS_VIAGEM: 'Malas de Viagem',
  MOCHILAS_OUTDOOR: 'Mochilas Outdoor',
  BOLSAS_PROFISSIONAIS: 'Bolsas Profissionais',
  ACESSORIOS_VIAGEM: 'Acessórios de Viagem',
  BOLSAS_INFANTIS: 'Bolsas Infantis'
} as const;

export const products: ProdutoVitrine[] = [
  // ==========================================
  // CATEGORIA 1: MALAS DE VIAGEM PREMIUM
  // ==========================================
  {
    produto_id: '1',
    nome: 'Mala Executiva Premium 28" - Grafite Luxo',
    slug: 'mala-executiva-grafite-luxo',
    status: 'ativo',
    imagem: 'https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&w=500',
    categoria: {
      id: 'cat-viagem',
      nome: PRODUCT_CATEGORIES.MALAS_VIAGEM,
      tipo_tamanho: 'complexo'
    },
    subcategoria: {
      id: 'subcat-viagem-executiva',
      nome: 'Malas Executivas'
    },
    material: {
      id: 'mat-policarbonato-premium',
      nome: 'Policarbonato Premium'
    },
    cores_das_variantes_disponiveis: [
      { id: 'c-grafite', nome: 'Grafite', codigo_hex: '#36454F' },
      { id: 'c-azul-midnight', nome: 'Azul Midnight', codigo_hex: '#191970' }
    ],
    tamanhos_disponiveis: [
      { id: 't-p', nome: 'P' },
      { id: 't-m', nome: 'M' },
      { id: 't-g', nome: 'G' }
    ],
    maior_valor_das_variantes: 699.90,
    saldo_total_disponivel: 32,
    tem_valor_promocional: true,
    total_variantes_disponiveis: 6,
    descricao: 'Mala executiva premium em policarbonato resistente. Resistente a impactos. Sistema TSA lock avançado. Rodas 360° - manobra fácil. Compartimentos organizadores internos. Perfeita para viagens corporativas.',
    imagens: [
      {
        id: 'img-1-1',
        url: 'https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&w=500',
        ordem: 1,
        principal: true,
        produto_id: '1'
      },
      {
        id: 'img-1-2',
        url: 'https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg?auto=compress&w=500',
        ordem: 2,
        principal: false,
        produto_id: '1'
      }
    ],
    precos: {
      menor_preco: 499.90,
      maior_preco: 699.90
    },
    variantes: [
      {
        variante_id: 'v1-grafite-p',
        sku: 'MAL-EXEC-GRAFITE-P-001',
        preco: 499.90,
        preco_promocional: 449.90,
        preco_final: 449.90,
        estoque_disponivel: 8,
        produto_id: '1',
        cor: { id: 'c-grafite', nome: 'Grafite', codigo_hex: '#36454F' },
        tamanho: { id: 't-p', nome: 'P' },
        genero: { id: 'g-executivo', nome: 'Executivo' }
      },
      {
        variante_id: 'v1-grafite-m',
        sku: 'MAL-EXEC-GRAFITE-M-001',
        preco: 599.90,
        preco_promocional: 539.90,
        preco_final: 539.90,
        estoque_disponivel: 12,
        produto_id: '1',
        cor: { id: 'c-grafite', nome: 'Grafite', codigo_hex: '#36454F' },
        tamanho: { id: 't-m', nome: 'M' },
        genero: { id: 'g-executivo', nome: 'Executivo' }
      },
      {
        variante_id: 'v1-grafite-g',
        sku: 'MAL-EXEC-GRAFITE-G-001',
        preco: 699.90,
        preco_promocional: null,
        preco_final: 699.90,
        estoque_disponivel: 5,
        produto_id: '1',
        cor: { id: 'c-grafite', nome: 'Grafite', codigo_hex: '#36454F' },
        tamanho: { id: 't-g', nome: 'G' },
        genero: { id: 'g-executivo', nome: 'Executivo' }
      },
      {
        variante_id: 'v1-azul-m',
        sku: 'MAL-EXEC-AZUL-M-001',
        preco: 599.90,
        preco_promocional: null,
        preco_final: 599.90,
        estoque_disponivel: 7,
        produto_id: '1',
        cor: { id: 'c-azul-midnight', nome: 'Azul Midnight', codigo_hex: '#191970' },
        tamanho: { id: 't-m', nome: 'M' },
        genero: { id: 'g-executivo', nome: 'Executivo' }
      }
    ]
  },

  // ==========================================
  // CATEGORIA 2: MOCHILAS OUTDOOR/AVENTURA
  // ==========================================
  {
    produto_id: '2',
    nome: 'Mochila Trekking 65L - Aventura Pro',
    slug: 'mochila-trekking-65l-aventura',
    status: 'ativo',
    imagem: 'https://images.pexels.com/photos/3406857/pexels-photo-3406857.jpeg?auto=compress&w=500',
    categoria: {
      id: 'cat-outdoor',
      nome: PRODUCT_CATEGORIES.MOCHILAS_OUTDOOR,
      tipo_tamanho: 'simples'
    },
    subcategoria: {
      id: 'subcat-trekking',
      nome: 'Mochilas de Trekking'
    },
    material: {
      id: 'mat-nylon-impermeavel',
      nome: 'Nylon Impermeável 600D'
    },
    cores_das_variantes_disponiveis: [
      { id: 'c-preto-adventure', nome: 'Preto Adventure', codigo_hex: '#1a1a1a' },
      { id: 'c-verde-floresta', nome: 'Verde Floresta', codigo_hex: '#228B22' }
    ],
    tamanhos_disponiveis: [
      { id: 't-65l', nome: '65L' }
    ],
    maior_valor_das_variantes: 349.90,
    saldo_total_disponivel: 24,
    tem_valor_promocional: false,
    total_variantes_disponiveis: 2,
    descricao: 'Mochila trekking 65L com suporte para estrutura anatômica. Respirável em costas e cintura. Bolsos estratégicos para hidratação. Alças confortáveis. Perfeita para expedições de múltiplos dias.',
    imagens: [
      {
        id: 'img-2-1',
        url: 'https://images.pexels.com/photos/3406857/pexels-photo-3406857.jpeg?auto=compress&w=500',
        ordem: 1,
        principal: true,
        produto_id: '2'
      }
    ],
    precos: {
      menor_preco: 329.90,
      maior_preco: 349.90
    },
    variantes: [
      {
        variante_id: 'v2-preto',
        sku: 'MOC-TREK-PRETO-65-001',
        preco: 329.90,
        preco_promocional: null,
        preco_final: 329.90,
        estoque_disponivel: 12,
        produto_id: '2',
        cor: { id: 'c-preto-adventure', nome: 'Preto Adventure', codigo_hex: '#1a1a1a' },
        tamanho: { id: 't-65l', nome: '65L' },
        genero: { id: 'g-unissex', nome: 'Unissex' }
      },
      {
        variante_id: 'v2-verde',
        sku: 'MOC-TREK-VERDE-65-001',
        preco: 349.90,
        preco_promocional: null,
        preco_final: 349.90,
        estoque_disponivel: 12,
        produto_id: '2',
        cor: { id: 'c-verde-floresta', nome: 'Verde Floresta', codigo_hex: '#228B22' },
        tamanho: { id: 't-65l', nome: '65L' },
        genero: { id: 'g-unissex', nome: 'Unissex' }
      }
    ]
  },

  // ==========================================
  // CATEGORIA 3: BOLSAS PROFISSIONAIS
  // ==========================================
  {
    produto_id: '3',
    nome: 'Bolsa Executiva Couro Genuine - Caramelo Premium',
    slug: 'bolsa-executiva-couro-caramelo',
    status: 'ativo',
    imagem: 'https://images.pexels.com/photos/3945671/pexels-photo-3945671.jpeg?auto=compress&w=500',
    categoria: {
      id: 'cat-profissional',
      nome: PRODUCT_CATEGORIES.BOLSAS_PROFISSIONAIS,
      tipo_tamanho: 'simples'
    },
    subcategoria: {
      id: 'subcat-executiva',
      nome: 'Bolsas Executivas'
    },
    material: {
      id: 'mat-couro-genuino',
      nome: 'Couro Genuíno Premium'
    },
    cores_das_variantes_disponiveis: [
      { id: 'c-caramelo', nome: 'Caramelo', codigo_hex: '#C39E6D' },
      { id: 'c-preto-couro', nome: 'Preto', codigo_hex: '#1a1a1a' }
    ],
    tamanhos_disponiveis: [
      { id: 't-exec', nome: 'Executiva' }
    ],
    maior_valor_das_variantes: 599.90,
    saldo_total_disponivel: 18,
    tem_valor_promocional: false,
    total_variantes_disponiveis: 2,
    descricao: 'Bolsa executiva em couro genuíno com design minimalista. Compartimentos internos organizados. Alça de ombro ajustável e pega de mão. Fechamento de segurança. Ideal para profissionais e reuniões corporativas.',
    imagens: [
      {
        id: 'img-3-1',
        url: 'https://images.pexels.com/photos/3945671/pexels-photo-3945671.jpeg?auto=compress&w=500',
        ordem: 1,
        principal: true,
        produto_id: '3'
      }
    ],
    precos: {
      menor_preco: 549.90,
      maior_preco: 599.90
    },
    variantes: [
      {
        variante_id: 'v3-caramelo',
        sku: 'BOL-EXEC-CARAMELO-001',
        preco: 549.90,
        preco_promocional: null,
        preco_final: 549.90,
        estoque_disponivel: 9,
        produto_id: '3',
        cor: { id: 'c-caramelo', nome: 'Caramelo', codigo_hex: '#C39E6D' },
        tamanho: { id: 't-exec', nome: 'Executiva' },
        genero: { id: 'g-feminino', nome: 'Feminino' }
      },
      {
        variante_id: 'v3-preto',
        sku: 'BOL-EXEC-PRETO-001',
        preco: 599.90,
        preco_promocional: null,
        preco_final: 599.90,
        estoque_disponivel: 9,
        produto_id: '3',
        cor: { id: 'c-preto-couro', nome: 'Preto', codigo_hex: '#1a1a1a' },
        tamanho: { id: 't-exec', nome: 'Executiva' },
        genero: { id: 'g-unissex', nome: 'Unissex' }
      }
    ]
  },

  // ==========================================
  // CATEGORIA 4: ACESSÓRIOS DE VIAGEM
  // ==========================================
  {
    produto_id: '4',
    nome: 'Kit Organizador de Viagem 6 em 1 - Premium',
    slug: 'kit-organizador-viagem-6pcs',
    status: 'ativo',
    imagem: 'https://images.pexels.com/photos/1144479/pexels-photo-1144479.jpeg?auto=compress&w=500',
    categoria: {
      id: 'cat-acessorios',
      nome: PRODUCT_CATEGORIES.ACESSORIOS_VIAGEM,
      tipo_tamanho: 'simples'
    },
    subcategoria: {
      id: 'subcat-organizadores',
      nome: 'Organizadores'
    },
    material: {
      id: 'mat-poliester-premium',
      nome: 'Poliéster Premium'
    },
    cores_das_variantes_disponiveis: [
      { id: 'c-cinza-neutro', nome: 'Cinza Neutro', codigo_hex: '#808080' },
      { id: 'c-azul-marinho-acc', nome: 'Azul Marinho', codigo_hex: '#000080' }
    ],
    tamanhos_disponiveis: [
      { id: 't-completo', nome: 'Completo' }
    ],
    maior_valor_das_variantes: 129.90,
    saldo_total_disponivel: 45,
    tem_valor_promocional: true,
    total_variantes_disponiveis: 2,
    descricao: 'Kit com 6 organizadores de viagem: 2 cubos de compressão, 2 sacos organizadores e 2 bolsas de rede. Reutilizável e durável. Otimiza espaço na mala. Perfeito para organização de roupas, sapatos e acessórios.',
    imagens: [
      {
        id: 'img-4-1',
        url: 'https://images.pexels.com/photos/1144479/pexels-photo-1144479.jpeg?auto=compress&w=500',
        ordem: 1,
        principal: true,
        produto_id: '4'
      }
    ],
    precos: {
      menor_preco: 79.90,
      maior_preco: 129.90
    },
    variantes: [
      {
        variante_id: 'v4-cinza',
        sku: 'KIT-ORG-CINZA-6PC-001',
        preco: 129.90,
        preco_promocional: 79.90,
        preco_final: 79.90,
        estoque_disponivel: 23,
        produto_id: '4',
        cor: { id: 'c-cinza-neutro', nome: 'Cinza Neutro', codigo_hex: '#808080' },
        tamanho: { id: 't-completo', nome: 'Completo' },
        genero: { id: 'g-unissex', nome: 'Unissex' }
      },
      {
        variante_id: 'v4-azul',
        sku: 'KIT-ORG-AZUL-6PC-001',
        preco: 129.90,
        preco_promocional: 79.90,
        preco_final: 79.90,
        estoque_disponivel: 22,
        produto_id: '4',
        cor: { id: 'c-azul-marinho-acc', nome: 'Azul Marinho', codigo_hex: '#000080' },
        tamanho: { id: 't-completo', nome: 'Completo' },
        genero: { id: 'g-unissex', nome: 'Unissex' }
      }
    ]
  },

  // ==========================================
  // CATEGORIA 5: BOLSAS INFANTIS/JUVENIS
  // ==========================================
  {
    produto_id: '5',
    nome: 'Mochila Escolar Juvenil Ergonômica - Rosa Tons Suaves',
    slug: 'mochila-escolar-juvenil-rosa',
    status: 'ativo',
    imagem: 'https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&w=500',
    categoria: {
      id: 'cat-infantil',
      nome: PRODUCT_CATEGORIES.BOLSAS_INFANTIS,
      tipo_tamanho: 'simples'
    },
    subcategoria: {
      id: 'subcat-escolar',
      nome: 'Mochilas Escolares'
    },
    material: {
      id: 'mat-poliester-escolar',
      nome: 'Poliéster Durável'
    },
    cores_das_variantes_disponiveis: [
      { id: 'c-rosa-suave', nome: 'Rosa Suave', codigo_hex: '#FFB6C1' },
      { id: 'c-roxo-juvenil', nome: 'Roxo Juvenil', codigo_hex: '#9370DB' }
    ],
    tamanhos_disponiveis: [
      { id: 't-escolar', nome: 'Escolar' }
    ],
    maior_valor_das_variantes: 189.90,
    saldo_total_disponivel: 36,
    tem_valor_promocional: true,
    total_variantes_disponiveis: 2,
    descricao: 'Mochila escolar com suporte ergonômico para costas. Compartimento para notebook até 15". Alças acolchoadas ajustáveis. Bolsos laterais de rede. Design moderno e confortável para crianças e adolescentes.',
    imagens: [
      {
        id: 'img-5-1',
        url: 'https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&w=500',
        ordem: 1,
        principal: true,
        produto_id: '5'
      }
    ],
    precos: {
      menor_preco: 139.90,
      maior_preco: 189.90
    },
    variantes: [
      {
        variante_id: 'v5-rosa',
        sku: 'MOC-ESCOLAR-ROSA-001',
        preco: 189.90,
        preco_promocional: 139.90,
        preco_final: 139.90,
        estoque_disponivel: 18,
        produto_id: '5',
        cor: { id: 'c-rosa-suave', nome: 'Rosa Suave', codigo_hex: '#FFB6C1' },
        tamanho: { id: 't-escolar', nome: 'Escolar' },
        genero: { id: 'g-feminino', nome: 'Feminino' }
      },
      {
        variante_id: 'v5-roxo',
        sku: 'MOC-ESCOLAR-ROXO-001',
        preco: 189.90,
        preco_promocional: 139.90,
        preco_final: 139.90,
        estoque_disponivel: 18,
        produto_id: '5',
        cor: { id: 'c-roxo-juvenil', nome: 'Roxo Juvenil', codigo_hex: '#9370DB' },
        tamanho: { id: 't-escolar', nome: 'Escolar' },
        genero: { id: 'g-juvenil', nome: 'Juvenil' }
      }
    ]
  }
];

export default products;
