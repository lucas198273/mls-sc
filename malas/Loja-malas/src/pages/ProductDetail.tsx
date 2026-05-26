// src/pages/ProductDetail.tsx
import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect, useMemo, useCallback, memo, useRef } from "react";
import { Helmet } from "react-helmet-async";
import { toast } from "react-toastify";
import { ShoppingCart, Heart, Share2, Minus, Plus, ChevronLeft, ChevronRight, Check, X } from "lucide-react";
import { useCart } from "../../context/CartContext";
import { getProductDetails, getProductContext } from "../services/productService";
import type { VarianteDetalhe, ProdutoContext } from "../types/product";
import { gtmViewProduct, gtmAddToCart, gtmAddToWishlist, gtmRemoveFromWishlist } from "../../src/lib/gtm";
import { useGTM } from "../../src/hooks/useGTM";

// ============================================================================
// CONSTANTS
// ============================================================================

const PRIMARY_COLOR = "#3B0D16"; // vinho profundo sofisticado  
const DESCRIPTION_LIMIT = 180;
const SITE_NAME = "Sofisticada Moda";

interface ProdutoInfo {
  id: string;
  nome: string;
  imagens: { url: string; principal: boolean; id: string; ordem: number }[];
  descricao: string;
  categoria?: string;
  marca?: string;
  sku?: string;
}

// ============================================================================
// CUSTOM HOOKS
// ============================================================================

const useLocalStorage = <T,>(key: string, initialValue: T): [T, (value: T | ((prev: T) => T)) => void] => {
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch {
      return initialValue;
    }
  });
  
  const setValue = useCallback((value: T | ((prev: T) => T)) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      window.localStorage.setItem(key, JSON.stringify(valueToStore));
    } catch (error) {
      console.error('Error saving to localStorage:', error);
    }
  }, [key, storedValue]);
  
  return [storedValue, setValue];
};

// ============================================================================
// LOADING & ERROR COMPONENTS
// ============================================================================

const LoadingSpinner = memo(() => (
  <div className="min-h-screen flex items-center justify-center">
    <div className="relative">
      <div className="animate-spin h-16 w-16 border-4 border-t-transparent rounded-full" style={{ borderColor: `${PRIMARY_COLOR} transparent transparent transparent` }} />
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="h-8 w-8 rounded-full bg-gradient-to-r from-[#5A1522] to-[#4a131d] animate-pulse" />
      </div>
    </div>
  </div>
));

LoadingSpinner.displayName = 'LoadingSpinner';

const ErrorDisplay = memo(({ error, onRetry }: { error: string; onRetry: () => void }) => (
  <div className="min-h-screen flex items-center justify-center px-4">
    <div className="text-center max-w-md">
      <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-red-100 flex items-center justify-center">
        <X size={40} className="text-red-500" />
      </div>
      <h2 className="text-2xl font-bold text-gray-800 mb-2">Ops! Algo deu errado</h2>
      <p className="text-gray-500 mb-6">{error || "Produto não encontrado"}</p>
      <button
        onClick={onRetry}
        className="px-8 py-3 text-white rounded-xl font-medium transition-all hover:scale-105 active:scale-95 shadow-lg"
        style={{ backgroundColor: PRIMARY_COLOR }}
      >
        Tentar novamente
      </button>
    </div>
  </div>
));

ErrorDisplay.displayName = 'ErrorDisplay';

// ============================================================================
// CARROSSEL HORIZONTAL COM ROLAGEM LATERAL
// ============================================================================

const ProductCarousel = memo(({ 
  images, 
  productName,
  activeImage,
  onImageChange 
}: { 
  images: ProdutoInfo["imagens"];
  productName: string;
  activeImage: string;
  onImageChange: (url: string) => void;
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [touchStart, setTouchStart] = useState(0);
  const carouselRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const index = images.findIndex(img => img.url === activeImage);
    if (index !== -1 && index !== currentIndex) {
      setCurrentIndex(index);
      if (carouselRef.current) {
        const scrollAmount = carouselRef.current.clientWidth * index;
        carouselRef.current.scrollTo({ left: scrollAmount, behavior: 'smooth' });
      }
    }
  }, [activeImage, images, currentIndex]);

  const handleScroll = useCallback(() => {
    if (carouselRef.current) {
      const scrollPosition = carouselRef.current.scrollLeft;
      const itemWidth = carouselRef.current.clientWidth;
      const newIndex = Math.round(scrollPosition / itemWidth);
      if (newIndex !== currentIndex && images[newIndex]) {
        setCurrentIndex(newIndex);
        onImageChange(images[newIndex].url);
      }
    }
  }, [currentIndex, images, onImageChange]);

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.touches[0].clientX);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!touchStart) return;
    const touchEnd = e.changedTouches[0].clientX;
    const diff = touchStart - touchEnd;
    if (Math.abs(diff) > 50) {
      if (diff > 0) {
        const nextIndex = (currentIndex + 1) % images.length;
        if (carouselRef.current) {
          const scrollAmount = carouselRef.current.clientWidth * nextIndex;
          carouselRef.current.scrollTo({ left: scrollAmount, behavior: 'smooth' });
        }
      } else {
        const prevIndex = (currentIndex - 1 + images.length) % images.length;
        if (carouselRef.current) {
          const scrollAmount = carouselRef.current.clientWidth * prevIndex;
          carouselRef.current.scrollTo({ left: scrollAmount, behavior: 'smooth' });
        }
      }
    }
    setTouchStart(0);
  };

  const scrollToIndex = useCallback((index: number) => {
    if (carouselRef.current) {
      const scrollAmount = carouselRef.current.clientWidth * index;
      carouselRef.current.scrollTo({ left: scrollAmount, behavior: 'smooth' });
      setCurrentIndex(index);
      onImageChange(images[index].url);
    }
  }, [images, onImageChange]);

  if (!images.length) return null;

  return (
    <div className="relative group">
      <div
        ref={carouselRef}
        className="overflow-x-auto scroll-smooth snap-x snap-mandatory flex rounded-2xl"
        style={{ 
          scrollbarWidth: 'thin',
          msOverflowStyle: 'auto',
          scrollSnapType: 'x mandatory'
        }}
        onScroll={handleScroll}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {images.map((img, idx) => (
          <div 
            key={img.id} 
            className="flex-shrink-0 w-full snap-center"
            style={{ scrollSnapAlign: 'center' }}
          >
            <div className="aspect-square rounded-2xl overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100">
              <img
                src={img.url}
                alt={`${productName} - imagem ${idx + 1}`}
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                loading={idx === 0 ? "eager" : "lazy"}
                fetchPriority={idx === 0 ? "high" : "low"}
              />
            </div>
          </div>
        ))}
      </div>

      {images.length > 1 && (
        <>
          <button
            onClick={() => scrollToIndex((currentIndex - 1 + images.length) % images.length)}
            className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 backdrop-blur shadow-lg flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-white hover:scale-110"
            aria-label="Imagem anterior"
          >
            <ChevronLeft size={20} className="text-gray-700" />
          </button>
          <button
            onClick={() => scrollToIndex((currentIndex + 1) % images.length)}
            className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 backdrop-blur shadow-lg flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-white hover:scale-110"
            aria-label="Próxima imagem"
          >
            <ChevronRight size={20} className="text-gray-700" />
          </button>
        </>
      )}

      {images.length > 1 && (
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
          {images.map((_, idx) => (
            <button
              key={idx}
              onClick={() => scrollToIndex(idx)}
              className={`transition-all duration-300 rounded-full ${
                currentIndex === idx
                  ? 'w-8 h-1.5 bg-[#5A1522] scale-110 shadow-lg'
                  : 'w-1.5 h-1.5 bg-white/60 hover:bg-white/80'
              }`}
              aria-label={`Ir para imagem ${idx + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
});

ProductCarousel.displayName = 'ProductCarousel';

const ThumbnailGallery = memo(({ 
  images, 
  activeImage, 
  onSelect,
  productName 
}: { 
  images: ProdutoInfo["imagens"];
  activeImage: string;
  onSelect: (url: string) => void;
  productName: string;
}) => {
  if (images.length <= 1) return null;
  
  return (
    <div className="flex gap-3 mt-4 overflow-x-auto pb-2 justify-center scrollbar-thin scrollbar-thumb-gray-300">
      {images.map((img, idx) => (
        <button
          key={img.id}
          onClick={() => onSelect(img.url)}
          className={`relative w-16 h-16 md:w-[72px] md:h-[72px] rounded-xl overflow-hidden border-2 flex-shrink-0 transition-all duration-200 ${
            activeImage === img.url
              ? "border-[#5A1522] ring-2 ring-[#5A1522]/30 scale-105"
              : "border-gray-200 hover:border-[#5A1522]/50 hover:scale-102"
          }`}
          aria-label={`Ver imagem ${idx + 1} de ${images.length}`}
        >
          <img
            src={img.url}
            alt={`${productName} - miniatura ${idx + 1}`}
            className="w-full h-full object-cover"
            loading="lazy"
          />
          {img.principal && (
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-[#5A1522]" />
          )}
        </button>
      ))}
    </div>
  );
});

ThumbnailGallery.displayName = 'ThumbnailGallery';

// ============================================================================
// COMPONENTES DE SELEÇÃO
// ============================================================================

const ColorSelector = memo(({ 
  cores, 
  corSelecionada, 
  onSelect,
  tamanhoSelecionado,
  getColorAvailability
}: { 
  cores: VarianteDetalhe["cor"][];
  corSelecionada: string;
  onSelect: (cor: string) => void;
  tamanhoSelecionado: string;
  getColorAvailability: (corNome: string) => { available: boolean; availableSizes: string[] };
}) => {
  if (!cores.length) return null;

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <p className="font-semibold text-gray-800 text-sm uppercase tracking-wide">Cores</p>
        {corSelecionada && (
          <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
            {corSelecionada}
          </span>
        )}
      </div>
      <div className="flex gap-3 flex-wrap">
        {cores.map((cor) => {
          const isSelected = corSelecionada === cor?.nome;
          const { available } = getColorAvailability(cor?.nome || "");
          
          return (
            <button
              key={cor?.id}
              onClick={() => onSelect(cor?.nome || "")}
              className="relative group transition-all duration-300 cursor-pointer"
              aria-label={`Selecionar cor ${cor?.nome}`}
              title={!available && tamanhoSelecionado ? `Cor não disponível no tamanho ${tamanhoSelecionado}` : cor?.nome}
            >
              <div
                className={`w-12 h-12 md:w-14 md:h-14 rounded-full border-2 transition-all duration-300 ${
                  isSelected
                    ? "border-[#5A1522] scale-110 shadow-xl ring-2 ring-[#5A1522]/40"
                    : "border-gray-200 group-hover:border-[#5A1522]/50 group-hover:scale-105"
                } ${!available ? "opacity-40 grayscale" : ""}`}
                style={{ backgroundColor: cor?.codigo_hex || "#E5E7EB" }}
              />
              {isSelected && (
                <div className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-[#5A1522] flex items-center justify-center animate-bounce-in">
                  <Check size={12} className="text-white" />
                </div>
              )}
              {!available && tamanhoSelecionado && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-full h-0.5 bg-[#5A1522] rotate-45" />
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
});

ColorSelector.displayName = 'ColorSelector';

const SizeSelector = memo(({ 
  tamanhos, 
  tamanhoSelecionado, 
  onSelect,
  getSizeAvailability
}: { 
  tamanhos: VarianteDetalhe["tamanho"][];
  tamanhoSelecionado: string;
  onSelect: (tamanho: string) => void;
  corSelecionada: string;
  getSizeAvailability: (tamanhoNome: string) => { available: boolean; availableColors: string[] };
}) => {
  if (!tamanhos.length) return null;

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <p className="font-semibold text-gray-800 text-sm uppercase tracking-wide">Tamanhos</p>
        <button 
          onClick={() => toast.info("Guia de medidas em breve")}
          className="text-xs text-[#C9948B] hover:underline"
        >
          Guia de medidas
        </button>
      </div>
      <div className="flex gap-2 flex-wrap">
        {tamanhos.map((tam) => {
          const isSelected = tamanhoSelecionado === tam?.nome;
          const { available } = getSizeAvailability(tam?.nome || "");
          
          return (
            <button
              key={tam?.id}
              onClick={() => onSelect(tam?.nome || "")}
              className={`
                relative min-w-[56px] px-4 py-2.5 rounded-xl border-2 font-medium text-sm transition-all duration-200
                ${isSelected
                  ? "text-white shadow-lg scale-105"
                  : available
                  ? "text-gray-700 bg-white border-gray-200 hover:border-[#C9948B] hover:text-[#C9948B] hover:scale-102 cursor-pointer"
                  : "text-gray-400 bg-gray-100 border-gray-100 cursor-pointer opacity-60 hover:opacity-80"
                }
              `}
              style={isSelected ? { backgroundColor: PRIMARY_COLOR, borderColor: PRIMARY_COLOR } : {}}
            >
              {tam?.nome}
            </button>
          );
        })}
      </div>
    </div>
  );
});

SizeSelector.displayName = 'SizeSelector';

const QuantitySelector = memo(({ 
  quantity, 
  onIncrease, 
  onDecrease, 
  maxStock,
  disabled 
}: { 
  quantity: number;
  onIncrease: () => void;
  onDecrease: () => void;
  maxStock: number;
  disabled: boolean;
}) => {
  if (disabled) return null;

  return (
    <div className="flex items-center gap-4 p-1 bg-gray-100 rounded-2xl w-fit">
      <button
        onClick={onDecrease}
        disabled={quantity <= 1}
        className="w-12 h-12 rounded-xl bg-white shadow-sm flex items-center justify-center transition-all hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed active:scale-95"
        aria-label="Diminuir quantidade"
      >
        <Minus size={18} className="text-gray-600" />
      </button>
      
      <div className="relative">
        <span className="text-xl font-bold text-gray-800 min-w-[40px] text-center block">
          {quantity}
        </span>
        <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap text-[10px] text-gray-400">
          max {maxStock}
        </div>
      </div>
      
      <button
        onClick={onIncrease}
        disabled={quantity >= maxStock}
        className="w-12 h-12 rounded-xl bg-white shadow-sm flex items-center justify-center transition-all hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed active:scale-95"
        aria-label="Aumentar quantidade"
      >
        <Plus size={18} className="text-gray-600" />
      </button>
    </div>
  );
});

QuantitySelector.displayName = 'QuantitySelector';

const ExpandableDescription = memo(({ description }: { description: string }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  
  if (!description) return null;
  
  const shouldTruncate = description.length > DESCRIPTION_LIMIT;
  const displayText = isExpanded || !shouldTruncate 
    ? description 
    : `${description.slice(0, DESCRIPTION_LIMIT)}...`;

  return (
    <div className="space-y-2">
      <p className="text-gray-600 leading-relaxed text-sm">
        {displayText}
      </p>
      {shouldTruncate && (
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="text-[#5A1522] font-medium text-sm hover:underline inline-flex items-center gap-1 transition-all"
        >
          {isExpanded ? 'Ver menos' : 'Ver mais'}
          <ChevronRight size={14} className={`transition-transform ${isExpanded ? 'rotate-90' : ''}`} />
        </button>
      )}
    </div>
  );
});

ExpandableDescription.displayName = 'ExpandableDescription';

const StockBadge = memo(({ stock, isLow }: { stock: number; isLow: boolean }) => {
  if (stock <= 0) {
    return (
      <div className="flex items-center gap-2 p-3 bg-red-50 rounded-xl animate-shake">
        <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
        <span className="text-red-600 text-sm font-medium">Esgotado</span>
      </div>
    );
  }

  return (
    <div className={`flex items-center gap-2 p-3 rounded-xl transition-all duration-300 ${
      isLow ? 'bg-orange-50 animate-pulse-slow' : 'bg-green-50'
    }`}>
      <div className={`w-2 h-2 rounded-full ${isLow ? 'bg-orange-500' : 'bg-green-500'} animate-pulse`} />
      <span className={`text-sm font-medium ${isLow ? 'text-orange-600' : 'text-green-600'}`}>
        {isLow 
          ? `🔥 Últimas ${stock} unidades!` 
          : `✅ Em estoque (${stock} unidades)`}
      </span>
    </div>
  );
});

StockBadge.displayName = 'StockBadge';

// ============================================================================
// MAIN COMPONENT
// ============================================================================

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addItem, openCart } = useCart();
  const { trackCustomEvent } = useGTM();
  const previousRoute = useMemo(() => {
  return sessionStorage.getItem(
    'previous_route'
  );
}, []);

  // State
  const [produtoInfo, setProdutoInfo] = useState<ProdutoInfo | null>(null);
  const [variantes, setVariantes] = useState<VarianteDetalhe[]>([]);
  const [regras, setRegras] = useState<ProdutoContext["regras"] | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [imagemAtiva, setImagemAtiva] = useState("");
  const [quantidade, setQuantidade] = useState(1);
  const [corSelecionada, setCorSelecionada] = useState("");
  const [tamanhoSelecionado, setTamanhoSelecionado] = useState("");
  const [isAddingToCart, setIsAddingToCart] = useState(false);
  
  const [favoritos, setFavoritos] = useLocalStorage<string[]>("favoritos", []);
  const isFavorited = favoritos.includes(id || "");

  // Refs para tracking
  const hasTrackedView = useRef(false);
  const hasTrackedVariant = useRef(false);

  // ==========================================================================
  // DATA FETCHING
  // ==========================================================================
  
  useEffect(() => {
    if (!id) {
      navigate("/");
      return;
    }
    
    let isMounted = true;

    async function loadProduct() {
      try {
        setLoading(true);
        setError(null);
        
        const [detalhes, contexto] = await Promise.all([
          getProductDetails(id as string),
          getProductContext(id as string)
        ]);

        if (!isMounted) return;

        if (!detalhes) throw new Error("Produto não encontrado");

        setProdutoInfo({
          id: detalhes.produto.id,
          nome: detalhes.produto.nome,
          imagens: detalhes.imagens || [],
          descricao: detalhes.produto.descricao || "",
           categoria: (detalhes.produto as any)?.categoria || "default",  // Se não existir, usa default
  marca: (detalhes.produto as any)?.marca || "Sofisticada Moda",  // Valor padrão
        });

        setVariantes(detalhes.variantes || []);
        setRegras(contexto?.regras || null);

        const primeiraImagem = detalhes.imagens?.find(img => img.principal)?.url ||
                               detalhes.imagens?.[0]?.url ||
                               "";
        if (primeiraImagem) setImagemAtiva(primeiraImagem);

        if (detalhes.variantes?.length) {
          const primeira = detalhes.variantes[0];
          if (primeira.cor?.nome) setCorSelecionada(primeira.cor.nome);
          if (primeira.tamanho?.nome) setTamanhoSelecionado(primeira.tamanho.nome);
        }
      } catch (err) {
        console.error(err);
        if (isMounted) setError("Erro ao carregar produto. Tente novamente.");
      } finally {
        if (isMounted) setLoading(false);
      }
    }

    loadProduct();
    return () => { isMounted = false; };
  }, [id, navigate]);

  // ==========================================================================
  // MEMOIZED COMPUTATIONS
  // ==========================================================================

  const variantMap = useMemo(() => {
    const map = new Map<string, VarianteDetalhe>();
    variantes.forEach((v) => {
      if (v.cor?.nome && v.tamanho?.nome) {
        map.set(`${v.cor.nome}-${v.tamanho.nome}`, v);
      }
    });
    return map;
  }, [variantes]);

  const todasCores = useMemo(() => {
    const map = new Map<string, VarianteDetalhe["cor"]>();
    variantes.forEach((v) => {
      if (v.cor?.nome) map.set(v.cor.nome, v.cor);
    });
    return Array.from(map.values());
  }, [variantes]);

  const todosTamanhos = useMemo(() => {
    const map = new Map<string, VarianteDetalhe["tamanho"]>();
    variantes.forEach((v) => {
      if (v.tamanho?.nome) map.set(v.tamanho.nome, v.tamanho);
    });
    return Array.from(map.values());
  }, [variantes]);

  const getSizeAvailability = useCallback((tamanhoNome: string) => {
    const availableColors: string[] = [];
    
    variantes.forEach(v => {
      if (v.tamanho?.nome === tamanhoNome && v.estoque_disponivel && v.estoque_disponivel > 0) {
        if (v.cor?.nome) availableColors.push(v.cor.nome);
      }
    });
    
    const available = availableColors.includes(corSelecionada);
    
    return { available, availableColors };
  }, [variantes, corSelecionada]);

  const getColorAvailability = useCallback((corNome: string) => {
    const availableSizes: string[] = [];
    
    variantes.forEach(v => {
      if (v.cor?.nome === corNome && v.estoque_disponivel && v.estoque_disponivel > 0) {
        if (v.tamanho?.nome) availableSizes.push(v.tamanho.nome);
      }
    });
    
    const available = availableSizes.includes(tamanhoSelecionado);
    
    return { available, availableSizes };
  }, [variantes, tamanhoSelecionado]);

  const varianteSelecionada = useMemo(() => {
    const key = `${corSelecionada}-${tamanhoSelecionado}`;
    const variant = variantMap.get(key);
    if (variant && variant.estoque_disponivel && variant.estoque_disponivel > 0) return variant;
    return null;
  }, [variantMap, corSelecionada, tamanhoSelecionado]);

  const extractPrice = useCallback((variante: VarianteDetalhe | null | undefined): number => {
    if (!variante) return 0;
    
    const priceFields = [
      variante.preco_final,
      variante.preco_promocional,
      variante.preco,
      (variante as any).price,
      (variante as any).preco_atual,
    ];
    
    for (const field of priceFields) {
      if (typeof field === 'number' && !isNaN(field) && field > 0) return field;
      if (typeof field === 'string') {
        const cleaned = parseFloat(field.replace('R$', '').replace(/\s/g, '').replace(',', '.'));
        if (!isNaN(cleaned) && cleaned > 0) return cleaned;
      }
    }
    return 0;
  }, []);

  const precoFinal = useMemo(() => extractPrice(varianteSelecionada), [varianteSelecionada, extractPrice]);
  const estoque = varianteSelecionada?.estoque_disponivel ?? 0;
  const isLowStock = estoque > 0 && estoque < 5;

  const formatPrice = useCallback((price: number): string => {
    if (!price || isNaN(price) || price <= 0) return "0,00";
    return price.toFixed(2).replace('.', ',');
  }, []);

  const getVariantString = useCallback(() => {
    const parts = [];
    if (corSelecionada) parts.push(corSelecionada);
    if (tamanhoSelecionado) parts.push(tamanhoSelecionado);
    return parts.join(" - ") || "Única";
  }, [corSelecionada, tamanhoSelecionado]);

  // ==========================================================================
  // SEO - ESTRUTURADO (Schema.org)
  // ==========================================================================

  const productSchema = useMemo(() => {
    if (!produtoInfo) return null;
    
    return {
      "@context": "https://schema.org/",
      "@type": "Product",
      "name": produtoInfo.nome,
      "description": produtoInfo.descricao,
      "image": produtoInfo.imagens.map(img => img.url),
      "sku": varianteSelecionada?.sku || produtoInfo.id,
      "brand": {
        "@type": "Brand",
        "name": produtoInfo.marca || SITE_NAME
      },
      "offers": {
        "@type": "Offer",
        "url": window.location.href,
        "priceCurrency": "BRL",
        "price": precoFinal,
        "priceValidUntil": new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        "itemCondition": "https://schema.org/NewCondition",
        "availability": estoque > 0 
          ? "https://schema.org/InStock" 
          : "https://schema.org/OutOfStock",
        "seller": {
          "@type": "Organization",
          "name": SITE_NAME
        }
      }
    };
  }, [produtoInfo, varianteSelecionada, precoFinal, estoque]);

  // ==========================================================================
  // GTM TRACKING - VIEW PRODUCT
  // ==========================================================================

  useEffect(() => {
    if (!hasTrackedView.current && produtoInfo && varianteSelecionada && precoFinal > 0) {
      hasTrackedView.current = true;
      
      gtmViewProduct({
        id: varianteSelecionada.variante_id || produtoInfo.id,
        name: produtoInfo.nome,
        price: precoFinal,
        category: produtoInfo.categoria || "default",
        brand: produtoInfo.marca || SITE_NAME,
        variant: getVariantString(),
        list_position: 1,
      });

      // Track custom para visualização
      trackCustomEvent('product_detail_view', {
        product_id: produtoInfo.id,
        product_name: produtoInfo.nome,
        product_price: precoFinal,
        product_category: produtoInfo.categoria,
        product_variant: getVariantString()
      });
    }
  }, [produtoInfo, varianteSelecionada, precoFinal, getVariantString, trackCustomEvent]);

  // ==========================================================================
  // GTM TRACKING - VARIANT SELECTION
  // ==========================================================================

  useEffect(() => {
    if (varianteSelecionada && produtoInfo && (corSelecionada || tamanhoSelecionado)) {
      if (hasTrackedVariant.current) {
        // Só track após a primeira seleção (mudança)
        trackCustomEvent('variant_selected', {
          product_id: produtoInfo.id,
          product_name: produtoInfo.nome,
          color: corSelecionada || 'N/A',
          size: tamanhoSelecionado || 'N/A',
          sku: varianteSelecionada.sku,
          price: precoFinal,
          stock: estoque,
          variant_full: getVariantString()
        });
      } else {
        hasTrackedVariant.current = true;
      }
    }
  }, [varianteSelecionada, corSelecionada, tamanhoSelecionado, produtoInfo, precoFinal, estoque, getVariantString, trackCustomEvent]);

  // ==========================================================================
  // HANDLERS
  // ==========================================================================

  const handleColorChange = useCallback((cor: string) => {
    setCorSelecionada(cor);
    
    const hasCurrentSize = variantes.some(v => 
      v.cor?.nome === cor && 
      v.tamanho?.nome === tamanhoSelecionado && 
      v.estoque_disponivel !== undefined &&
      v.estoque_disponivel > 0
    );
    
    if (!hasCurrentSize && tamanhoSelecionado) {
      const firstAvailableSize = variantes.find(v => 
        v.cor?.nome === cor && 
        v.estoque_disponivel !== undefined &&
        v.estoque_disponivel > 0
      )?.tamanho?.nome;
      
      if (firstAvailableSize) {
        setTamanhoSelecionado(firstAvailableSize);
        toast.info(`Tamanho alterado para ${firstAvailableSize} disponível nesta cor`);
      }
    }
  }, [variantes, tamanhoSelecionado]);

  const handleSizeChange = useCallback((tamanho: string) => {
    const hasInCurrentColor = variantes.some(v => 
      v.tamanho?.nome === tamanho && 
      v.cor?.nome === corSelecionada && 
      v.estoque_disponivel !== undefined &&
      v.estoque_disponivel > 0
    );
    
    if (hasInCurrentColor) {
      setTamanhoSelecionado(tamanho);
    } else {
      const availableColor = variantes.find(v => 
        v.tamanho?.nome === tamanho && 
        v.estoque_disponivel !== undefined &&
        v.estoque_disponivel > 0
      )?.cor?.nome;
      
      if (availableColor) {
        setCorSelecionada(availableColor);
        setTamanhoSelecionado(tamanho);
        toast.success(`Tamanho ${tamanho} disponível na cor ${availableColor}`);
      } else {
        toast.warning(`Tamanho ${tamanho} não disponível em nenhuma cor no momento`);
      }
    }
  }, [variantes, corSelecionada]);

 const handleAddToCart = useCallback(async () => {
  if (isAddingToCart) return;
  
  if (!varianteSelecionada) {
    toast.warning("Esta combinação não está disponível");
    return;
  }

  if (estoque <= 0) {
    toast.error("Produto sem estoque");
    return;
  }

  if (quantidade > estoque) {
    toast.warning(`Apenas ${estoque} unidades disponíveis`);
    setQuantidade(estoque);
    return;
  }

  setIsAddingToCart(true);

  try {
    const variantString = getVariantString();
    const itemId = varianteSelecionada.variante_id || produtoInfo?.id || id!;
    
    // 🔥 GTM: Add to Cart Event
    gtmAddToCart({
      id: itemId,
      name: produtoInfo?.nome || "Produto",
      price: precoFinal,
      quantity: quantidade,
      category: produtoInfo?.categoria || "default",
      variant: variantString,
    });

    // Track custom
    trackCustomEvent('product_added_to_cart', {
      product_id: itemId,
      product_name: produtoInfo?.nome,
      product_price: precoFinal,
      product_quantity: quantidade,
      product_variant: variantString,
      product_sku: varianteSelecionada.sku,
      product_category: produtoInfo?.categoria || "default",
      source: 'product_detail_page'
    });

    const variationValue = [];
    if (corSelecionada) variationValue.push(corSelecionada);
    if (tamanhoSelecionado) variationValue.push(`Tam ${tamanhoSelecionado}`);

    // 🔥 CORREÇÃO: Usar addItem com dois parâmetros (item, quantity)
    addItem(
      {
        id: itemId,
        productId: id!,
        name: produtoInfo?.nome || "Produto",
        imageUrl: produtoInfo?.imagens?.[0]?.url || "",
        unitPrice: precoFinal,
        sku: varianteSelecionada.sku,
        variation: variationValue.length ? {
          label: "Variação",
          value: variationValue.join(" | "),
        } : undefined,
      },
      quantidade // 🔥 Quantidade como segundo parâmetro
    );

    openCart();
    toast.success(`${quantidade} ${quantidade === 1 ? 'item' : 'itens'} adicionado(s) ao carrinho!`);
  } catch (error) {
    console.error('Error adding to cart:', error);
    toast.error("Erro ao adicionar ao carrinho. Tente novamente.");
  } finally {
    setIsAddingToCart(false);
  }
}, [varianteSelecionada, estoque, quantidade, precoFinal, corSelecionada, tamanhoSelecionado, produtoInfo, id, addItem, openCart, trackCustomEvent, getVariantString, isAddingToCart]);
  const handleToggleFavorite = useCallback(() => {
    if (!id || !produtoInfo) return;
    
    const isCurrentlyFavorited = favoritos.includes(id);
    
    if (isCurrentlyFavorited) {
      gtmRemoveFromWishlist(id);
      toast.info("Removido dos favoritos");
      setFavoritos((prev: string[]) => prev.filter((favId: string) => favId !== id));
    } else {
      gtmAddToWishlist({
        id: id,
        name: produtoInfo.nome,
        price: precoFinal,
        category: produtoInfo.categoria || "default",
      });
      toast.success("Adicionado aos favoritos");
      setFavoritos((prev: string[]) => [...prev, id]);
    }
  }, [id, produtoInfo, precoFinal, favoritos, setFavoritos]);

  const handleShare = useCallback(async () => {
    const url = window.location.href;
    try {
      await navigator.clipboard.writeText(url);
      toast.success("Link copiado para área de transferência!");
      trackCustomEvent('share_product', {
        product_id: id,
        product_name: produtoInfo?.nome,
        method: 'clipboard'
      });
    } catch {
      toast.error("Não foi possível copiar o link");
    }
  }, [id, produtoInfo?.nome, trackCustomEvent]);

  // ==========================================================================
  // RENDER
  // ==========================================================================

  if (loading) return <LoadingSpinner />;
  if (error || !produtoInfo) return <ErrorDisplay error={error || "Produto não encontrado"} onRetry={() => window.location.reload()} />;

  return (
    <>
      <Helmet>
        {/* Título e descrição otimizados para SEO */}
        <title>{`${produtoInfo.nome} | ${SITE_NAME}`}</title>
        <meta name="description" content={produtoInfo.descricao.slice(0, 155)} />
        <meta name="keywords" content={`${produtoInfo.nome}, moda feminina, roupas, ${produtoInfo.categoria || ''}`} />
        
        {/* Open Graph / Facebook */}
        <meta property="og:type" content="product" />
        <meta property="og:title" content={`${produtoInfo.nome} | ${SITE_NAME}`} />
        <meta property="og:description" content={produtoInfo.descricao.slice(0, 155)} />
        <meta property="og:image" content={produtoInfo.imagens[0]?.url} />
        <meta property="og:image:alt" content={produtoInfo.nome} />
        <meta property="og:url" content={window.location.href} />
        <meta property="og:site_name" content={SITE_NAME} />
        <meta property="product:price:amount" content={precoFinal.toString()} />
        <meta property="product:price:currency" content="BRL" />
        <meta property="product:availability" content={estoque > 0 ? "in stock" : "out of stock"} />
        
        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={`${produtoInfo.nome} | ${SITE_NAME}`} />
        <meta name="twitter:description" content={produtoInfo.descricao.slice(0, 155)} />
        <meta name="twitter:image" content={produtoInfo.imagens[0]?.url} />
        
        {/* Outros metadados importantes */}
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href={window.location.href} />
        
        {/* Schema.org estruturado */}
        <script type="application/ld+json">
          {JSON.stringify(productSchema)}
        </script>
      </Helmet>

      <div className="min-h-screen pt-20 pb-16 px-4 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-6xl mx-auto">
          
          {/* Breadcrumb com Schema.org */}
          <nav className="flex items-center gap-2 text-sm text-gray-500 mb-6 overflow-x-auto" aria-label="Breadcrumb">
            <button onClick={() => navigate("/")} className="hover:text-[#C9948B] transition-colors">
              Início
            </button>
            <span>/</span>
            <button onClick={() => navigate("/produtos")} className="hover:text-[#C9948B] transition-colors">
              Produtos
            </button>
            {produtoInfo.categoria && (
              <>
                <span>/</span>
                <button 
                  onClick={() => navigate(`/produtos?categoria=${produtoInfo.categoria}`)} 
                  className="hover:text-[#C9948B] transition-colors"
                >
                  {produtoInfo.categoria}
                </button>
              </>
            )}
            <span>/</span>
            <span className="text-gray-800 font-medium truncate" aria-current="page">
              {produtoInfo.nome}
            </span>
          </nav>

          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">
            
            {/* LEFT COLUMN - IMAGES */}
            <div className="space-y-4">
              <ProductCarousel
                images={produtoInfo.imagens}
                productName={produtoInfo.nome}
                activeImage={imagemAtiva}
                onImageChange={setImagemAtiva}
              />
              <ThumbnailGallery
                images={produtoInfo.imagens}
                activeImage={imagemAtiva}
                onSelect={setImagemAtiva}
                productName={produtoInfo.nome}
              />
            </div>

            {/* RIGHT COLUMN - INFO */}
            <div className="space-y-6">
              {/* Title & Actions */}
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-4">
                  <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-800 leading-tight">
                    {produtoInfo.nome}
                  </h1>
                  <div className="flex gap-2">
                    <button
                      onClick={handleToggleFavorite}
                      className="p-3 rounded-full bg-white shadow-md hover:shadow-lg transition-all active:scale-95"
                      aria-label={isFavorited ? "Remover dos favoritos" : "Adicionar aos favoritos"}
                    >
                      <Heart 
                        size={20} 
                        fill={isFavorited ? PRIMARY_COLOR : "none"} 
                        className={isFavorited ? "text-[#5A1522]" : "text-gray-500"}
                      />
                    </button>
                    <button
                      onClick={handleShare}
                      className="p-3 rounded-full bg-white shadow-md hover:shadow-lg transition-all active:scale-95"
                      aria-label="Compartilhar"
                    >
                      <Share2 size={20} className="text-gray-500" />
                    </button>
                  </div>
                </div>

                {/* SKU para SEO */}
                {varianteSelecionada?.sku && (
                  <p className="text-xs text-gray-400">SKU: {varianteSelecionada.sku}</p>
                )}

                {/* Price */}
                <div className="flex items-baseline gap-3">
                  <span className="text-3xl md:text-4xl font-extrabold" style={{ color: PRIMARY_COLOR }}>
                    R$ {formatPrice(precoFinal)}
                  </span>
                  {varianteSelecionada?.preco && varianteSelecionada.preco > precoFinal && (
                    <span className="text-sm text-gray-400 line-through">
                      R$ {formatPrice(varianteSelecionada.preco)}
                    </span>
                  )}
                </div>
              </div>

              {/* Description */}
              <ExpandableDescription description={produtoInfo.descricao} />

              {/* Stock Status */}
              {estoque > 0 && <StockBadge stock={estoque} isLow={isLowStock} />}

              {/* COLORS */}
              {(regras?.usa_cor !== false) && todasCores.length > 0 && (
                <ColorSelector
                  cores={todasCores}
                  corSelecionada={corSelecionada}
                  onSelect={handleColorChange}
                  tamanhoSelecionado={tamanhoSelecionado}
                  getColorAvailability={getColorAvailability}
                />
              )}

              {/* SIZES */}
              {(regras?.usa_tamanho !== false) && todosTamanhos.length > 0 && (
                <SizeSelector
                  tamanhos={todosTamanhos}
                  tamanhoSelecionado={tamanhoSelecionado}
                  onSelect={handleSizeChange}
                  corSelecionada={corSelecionada}
                  getSizeAvailability={getSizeAvailability}
                />
              )}

              {/* Quantity & Add to Cart */}
              {estoque > 0 && (
                <div className="space-y-4">
                  <div className="flex items-center gap-4 flex-wrap">
                    <QuantitySelector
                      quantity={quantidade}
                      onIncrease={() => setQuantidade(q => Math.min(q + 1, estoque))}
                      onDecrease={() => setQuantidade(q => Math.max(1, q - 1))}
                      maxStock={estoque}
                      disabled={estoque <= 0}
                    />
                    
                    <button
                      onClick={handleAddToCart}
                      disabled={isAddingToCart}
                      className={`flex-1 py-4 px-6 rounded-2xl font-bold text-white shadow-xl transition-all flex items-center justify-center gap-2 group
                        ${!isAddingToCart ? 'hover:scale-[1.02] active:scale-95' : 'opacity-70 cursor-not-allowed'}
                      `}
                      style={{ backgroundColor: PRIMARY_COLOR }}
                    >
                      {isAddingToCart ? (
                        <>
                          <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          Adicionando...
                        </>
                      ) : (
                        <>
                          <ShoppingCart size={20} className="group-hover:scale-110 transition-transform" />
                          Adicionar ao carrinho
                        </>
                      )}
                    </button>
                 <button
  onClick={() => {

    if (
      previousRoute &&
      previousRoute !== window.location.pathname
    ) {
      navigate(previousRoute);

    } else if (
      window.history.length > 1
    ) {
      navigate(-1);

    } else {
      navigate('/catalogo');
    }

  }}
>
Voltar
</button>

                  </div>
                </div>
              )}

              {/* Out of stock CTA */}
              {estoque === 0 && (
                <button
                  onClick={() => {
                    trackCustomEvent('out_of_stock_notify', {
                      product_id: id,
                      product_name: produtoInfo.nome
                    });
                    toast.info("Avise-me quando chegar");
                  }}
                  className="w-full py-4 rounded-2xl font-bold text-white bg-gray-400 transition-all hover:bg-gray-500"
                >
                  Avise-me quando chegar
                </button>
              )}

              {/* Benefits Section */}
              <div className="pt-6 border-t border-gray-200 space-y-3">
                <div className="flex items-center gap-3 text-sm text-gray-600">
                  <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center">
                    <Check size={16} className="text-green-600" />
                  </div>
                  <span>Frete grátis para compras acima de R$ 199</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-gray-600">
                  <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center">
                    <Check size={16} className="text-green-600" />
                  </div>
                  <span>Troca grátis em até 30 dias</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-gray-600">
                  <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center">
                    <Check size={16} className="text-green-600" />
                  </div>
                  <span>Parcele em até 3x sem juros</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes bounce-in {
          0% { transform: scale(0); opacity: 0; }
          50% { transform: scale(1.2); }
          100% { transform: scale(1); opacity: 1; }
        }
        .animate-bounce-in {
          animation: bounce-in 0.3s ease-out;
        }
        @keyframes pulse-slow {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.7; }
        }
        .animate-pulse-slow {
          animation: pulse-slow 1.5s ease-in-out infinite;
        }
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-5px); }
          75% { transform: translateX(5px); }
        }
        .animate-shake {
          animation: shake 0.3s ease-in-out;
        }
      `}</style>
    </>
  );
}