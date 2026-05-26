"use client";

import {
  memo,
  useState,
  useCallback,
  useMemo,
  useEffect,
  useRef,
} from "react";
import { Link } from "react-router-dom";
import { ShoppingCart, Eye, Heart } from "lucide-react";
import { toast } from "react-toastify";
import { motion, type Variants } from "framer-motion";
import { useCart } from "../../../context/CartContext";
import { useWishlist } from "../../../context/WishlistContext";
import { useGTM } from "../../hooks/useGTM";
import {
  gtmViewProduct,
  gtmAddToCart,
  gtmSelectProduct,
  gtmAddToWishlist,
  gtmRemoveFromWishlist,
} from "../../lib/gtm";
import type {
  ProdutoResumo,
  ProdutoCompleto,
} from "../../types/productCard";
import type { CatalogItem } from "../../types/catalog";
import type { ProdutoVitrine } from "../../types/product";

const colors = {
  rosaSuave: "#F3E9DA",     // creme claro elegante
  rosaDestaque: "#D4AF37", // dourado principal
  rosaVibrante: "#5A1522", // vinho secundário
  preto: "#3B0D16",        // vinho profundo (substitui preto)
} as const;

const FALLBACK_IMAGE =
  "https://images.pexels.com/photos/996329/pexels-photo-996329.jpeg?auto=compress&w=600";

// Animações
const cardVariants: Variants = {
  initial: { y: 20, opacity: 0 },
  animate: { y: 0, opacity: 1 },
  hover: {
    y: -4,
    transition: { duration: 0.2, type: "spring", stiffness: 300 },
  },
};

const imageVariants: Variants = {
  hover: { scale: 1.05, transition: { duration: 0.4 } },
};

const pulseVariants: Variants = {
  animate: {
    opacity: [0.5, 1, 0.5],
    transition: { duration: 1.5, repeat: Infinity },
  },
};

type ProductCardProduct =
  | ProdutoResumo
  | ProdutoCompleto
  | CatalogItem
  | ProdutoVitrine;

interface ProductCardProps {
  product: ProductCardProduct;
  onAddToCart?: (product: ProductCardProduct) => void;
  index?: number;
  compact?: boolean;
  listName?: string;
  position?: number;
}

// ==========================
// NORMALIZAÇÃO
// ==========================
function normalizeProduct(product: ProductCardProduct) {
  if ("produto_id" in product && "categoria" in product && !("id" in product)) {
    const item = product as ProdutoVitrine;
    return {
      id: item.produto_id,
      nome: item.nome,
      slug: item.slug,
      imagem: item.imagem,
      category: item.categoria?.nome || "default",
      saldo_total_disponivel: item.saldo_total_disponivel || 0,
      preco: item.maior_valor_das_variantes || 0,
      preco_promocional: item.tem_valor_promocional
        ? item.maior_valor_das_variantes
        : null,
      em_promocao: item.tem_valor_promocional,
      total_variantes_disponiveis: item.total_variantes_disponiveis || 0,
    };
  }

  if ("id" in product && "name" in product && !("produto_id" in product)) {
    const item = product as CatalogItem;
    const precoFinal = item.priceRange?.min || item.priceRange?.max || 0;
    const temPromocao =
      item.priceRange?.min !== item.priceRange?.max && item.priceRange?.min > 0;
    const precoOriginal = temPromocao ? item.priceRange?.max : precoFinal;

    return {
      id: item.id,
      nome: item.name,
      slug: item.slug,
      imagem: item.image,
      category: item.category || "default",
      saldo_total_disponivel: item.totalStock || 0,
      preco: precoOriginal,
      preco_promocional: temPromocao ? precoFinal : null,
      em_promocao: temPromocao,
      total_variantes_disponiveis: item.variants?.length || 0,
    };
  }

  const prod = product as ProdutoResumo;
  return {
    id: prod.produto_id,
    nome: prod.nome,
    slug: prod.slug,
    imagem: prod.imagem,
    category: prod.categoria || "default",
    saldo_total_disponivel: prod.saldo_total_disponivel || 0,
    preco: ("preco" in prod ? prod.preco : 0) || 0,
    preco_promocional: "preco_promocional" in prod ? prod.preco_promocional : null,
    em_promocao: "em_promocao" in prod ? prod.em_promocao : false,
    total_variantes_disponiveis: "total_variantes_disponiveis" in prod
      ? prod.total_variantes_disponiveis
      : 0,
  };
}

// ==========================
// COMPONENTE PRINCIPAL
// ==========================
const ProductCard = memo(
  ({ product, index = 0, compact = false, listName = "catalog", position }: ProductCardProps) => {
    const { addItem, openCart } = useCart();
    const wishlistContext = useWishlist();
    const { trackCustomEvent } = useGTM();
    
    // Refs para controle de tracking
    const hasTrackedView = useRef(false);
    const hasTrackedClick = useRef(false);
    
    // Fallback seguro para o caso do contexto não estar disponível
    const isFavorite = wishlistContext?.isFavorite || (() => false);
    const addToWishlist = wishlistContext?.addToWishlist || (async () => {});
    const removeFromWishlist = wishlistContext?.removeFromWishlist || (async () => {});

    const normalizedProduct = useMemo(
      () => normalizeProduct(product),
      [product]
    );

    const productId = String(normalizedProduct.id);
    const productPosition = position !== undefined ? position : index + 1;
    
    // Estado local de favorito para feedback imediato
    const [isFavoritedLocal, setIsFavoritedLocal] = useState(false);
    const [isFavoriting, setIsFavoriting] = useState(false);
    
    // Estado para imagem
    const [imgSrc, setImgSrc] = useState(FALLBACK_IMAGE);
    const [isLoading, setIsLoading] = useState(true);

    // Verifica o estado global de favorito
    const isFavoritedGlobal = isFavorite(productId);

    // Sincroniza o estado local com o global
    useEffect(() => {
      setIsFavoritedLocal(isFavoritedGlobal);
    }, [isFavoritedGlobal, productId]);

    // Sincroniza quando troca produto
    useEffect(() => {
      setImgSrc(normalizedProduct.imagem || FALLBACK_IMAGE);
      setIsLoading(true);
      hasTrackedView.current = false; // Reset tracking quando produto muda
      hasTrackedClick.current = false;
    }, [normalizedProduct.id, normalizedProduct.imagem]);

    // 🔥 GTM: View Product (quando o card entra na viewport)
    useEffect(() => {
      if (!hasTrackedView.current && normalizedProduct.id) {
        const preco = normalizedProduct.preco || 0;
        const promo = normalizedProduct.preco_promocional;
        const emPromo = normalizedProduct.em_promocao;
        const final = emPromo && promo ? promo : preco;

        const observer = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting && !hasTrackedView.current) {
                hasTrackedView.current = true;
                
                gtmViewProduct({
                  id: normalizedProduct.id,
                  name: normalizedProduct.nome,
                  price: final,
                  category: normalizedProduct.category,
                  brand: "Sofisticada Moda",
                  list_position: productPosition,
                });
                
                observer.disconnect();
              }
            });
          },
          { threshold: 0.5 }
        );
        
        const element = document.getElementById(`product-${normalizedProduct.id}`);
        if (element) observer.observe(element);
        
        return () => observer.disconnect();
      }
    }, [normalizedProduct.id, normalizedProduct.nome, normalizedProduct.category, normalizedProduct.preco, normalizedProduct.preco_promocional, normalizedProduct.em_promocao, productPosition]);

    const {
      precoFinal,
      desconto,
      temEstoque,
    } = useMemo(() => {
      const preco = normalizedProduct.preco || 0;
      const promo = normalizedProduct.preco_promocional;
      const emPromo = normalizedProduct.em_promocao;

      const final = emPromo && promo ? promo : preco;
      const discount = emPromo && promo && preco > promo
        ? Math.round(((preco - promo) / preco) * 100)
        : 0;
      const inStock = normalizedProduct.saldo_total_disponivel > 0;

      return {
        precoFinal: final,
        desconto: discount,
        precoOriginal: preco,
        temEstoque: inStock,
      };
    }, [normalizedProduct]);

    const productLink = `/produto/${normalizedProduct.id}`;

    const formatPrice = useCallback((price: number) => {
      return new Intl.NumberFormat("pt-BR", {
        minimumFractionDigits: 2,
      }).format(price);
    }, []);

    // 🔥 GTM: Clique no produto (select item)
    const handleProductClick = useCallback(() => {
      if (!hasTrackedClick.current) {
        hasTrackedClick.current = true;
        
        gtmSelectProduct({
          id: normalizedProduct.id,
          name: normalizedProduct.nome,
          price: precoFinal,
          position: productPosition,
          list: listName,
        });
      }
    }, [normalizedProduct.id, normalizedProduct.nome, precoFinal, productPosition, listName]);

    // 🔥 GTM: Adicionar ao carrinho
    const handleAddToCart = useCallback(
      (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();

        if (!temEstoque) {
          toast.warning("Produto indisponível!");
          return;
        }

        // GTM Event
        gtmAddToCart({
          id: normalizedProduct.id,
          name: normalizedProduct.nome,
          price: precoFinal,
          quantity: 1,
          category: normalizedProduct.category,
        });

        // Track custom para carrinho
        trackCustomEvent('product_added_to_cart', {
          product_id: normalizedProduct.id,
          product_name: normalizedProduct.nome,
          product_price: precoFinal,
          product_category: normalizedProduct.category
        });

        addItem({
          id: normalizedProduct.id,
          productId: normalizedProduct.id,
          name: normalizedProduct.nome,
          imageUrl: normalizedProduct.imagem,
          unitPrice: precoFinal,
          sku: normalizedProduct.id,
        } as any);

        openCart();
        toast.success("Adicionado ao carrinho!");
      },
      [normalizedProduct, addItem, openCart, temEstoque, precoFinal, trackCustomEvent]
    );

    // 🔥 GTM: Favoritar/Desfavoritar
    const handleToggleFavorite = useCallback(
      async (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();

        if (isFavoriting) return;

        setIsFavoriting(true);
        const newFavoritedState = !isFavoritedLocal;
        setIsFavoritedLocal(newFavoritedState);

        try {
          if (newFavoritedState) {
            // GTM Event - Add to Wishlist
            gtmAddToWishlist({
              id: productId,
              name: normalizedProduct.nome,
              price: precoFinal,
              category: normalizedProduct.category,
            });
            
            await addToWishlist({
              id: productId,
              name: normalizedProduct.nome,
              image: normalizedProduct.imagem || FALLBACK_IMAGE,
              price: precoFinal,
            });
            toast.success("💖 Adicionado aos favoritos!");
          } else {
            // GTM Event - Remove from Wishlist
            gtmRemoveFromWishlist(productId);
            
            await removeFromWishlist(productId);
            toast.info("❤️ Removido dos favoritos!");
          }
        } catch (error) {
          setIsFavoritedLocal(!newFavoritedState);
          toast.error("Erro ao favoritar. Tente novamente.");
          console.error("Erro wishlist:", error);
        } finally {
          setIsFavoriting(false);
        }
      },
      [productId, normalizedProduct.nome, normalizedProduct.imagem, normalizedProduct.category, precoFinal, addToWishlist, removeFromWishlist, isFavoriting, isFavoritedLocal]
    );

    return (
      <motion.div
        id={`product-${normalizedProduct.id}`}
        variants={cardVariants}
        initial="initial"
        animate="animate"
        whileHover="hover"
        transition={{ delay: index * 0.05 }}
        className="group h-full"
      >
        <div 
          className="bg-white rounded-xl overflow-hidden h-full flex flex-col border-2 shadow-sm hover:shadow-lg transition-all duration-300"
          style={{ borderColor: colors.rosaSuave }}
        >
          {/* IMAGEM */}
          <Link to={productLink} onClick={handleProductClick}>
            <div
              className={`relative bg-[#F9FAFB] overflow-hidden ${
                compact ? "h-48" : "aspect-square"
              }`}
            >
              {isLoading && (
                <motion.div
                  className="absolute inset-0"
                  style={{ backgroundColor: colors.rosaSuave }}
                  variants={pulseVariants}
                  animate="animate"
                />
              )}

              <motion.img
                key={normalizedProduct.id}
                src={imgSrc}
                alt={normalizedProduct.nome}
                loading="lazy"
                variants={imageVariants}
                whileHover="hover"
                onLoad={() => requestAnimationFrame(() => setIsLoading(false))}
                onError={() => {
                  if (imgSrc !== FALLBACK_IMAGE) {
                    setImgSrc(FALLBACK_IMAGE);
                  }
                }}
                className="w-full h-full object-cover"
              />

              {/* BADGES */}
              <div className="absolute top-2 left-2 flex flex-col gap-1">
                {desconto > 0 && (
                  <span className="bg-red-500 text-white text-[10px] px-2 py-0.5 rounded shadow-sm">
                    -{desconto}%
                  </span>
                )}
                {!temEstoque && (
                  <span className="bg-gray-600 text-white text-[10px] px-2 py-0.5 rounded shadow-sm">
                    Esgotado
                  </span>
                )}
              </div>

              {/* BOTÃO FAVORITO */}
              <button
                onClick={handleToggleFavorite}
                disabled={isFavoriting}
                className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm p-1.5 rounded-full shadow-sm hover:scale-110 transition-all"
                aria-label={isFavoritedLocal ? "Remover dos favoritos" : "Adicionar aos favoritos"}
              >
                <Heart
                  size={14}
                  fill={isFavoritedLocal ? colors.rosaDestaque : "none"}
                  stroke={isFavoritedLocal ? colors.rosaDestaque : "currentColor"}
                  className={isFavoritedLocal ? "text-rosaDestaque" : "text-gray-600"}
                />
              </button>
            </div>
          </Link>

          {/* CONTEÚDO */}
          <div className="p-2.5 flex flex-col flex-1">
            <h3 className="text-xs font-semibold line-clamp-2 min-h-[2.5rem]">
              {normalizedProduct.nome}
            </h3>

            <div className="mt-auto mb-2">
              {normalizedProduct.em_promocao && normalizedProduct.preco_promocional && (
                <span className="text-[10px] text-gray-400 line-through mr-1">
                  R$ {formatPrice(normalizedProduct.preco)}
                </span>
              )}
              <span className="text-sm font-bold text-[#5A1522]">
                R$ {formatPrice(precoFinal)}
              </span>
            </div>

            {/* AÇÕES */}
            <div className="flex gap-1.5 mt-auto">
              <Link
                to={productLink}
                onClick={handleProductClick}
                className="flex-1 flex items-center justify-center gap-1 text-white font-medium py-1.5 rounded-lg text-[10px] transition-all duration-200 hover:opacity-90"
                style={{ backgroundColor: colors.rosaDestaque }}
              >
                <Eye size={11} />
                Ver
              </Link>

              <button
                onClick={handleAddToCart}
                disabled={!temEstoque}
                className="flex items-center justify-center px-2.5 py-1.5 rounded-lg transition-all duration-200 hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed"
                style={{
                  backgroundColor: temEstoque ? colors.rosaSuave : "#E5E7EB",
                  color: temEstoque ? colors.rosaDestaque : "#9CA3AF",
                }}
              >
                <ShoppingCart size={13} />
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    );
  }
);

ProductCard.displayName = "ProductCard";

export default ProductCard;