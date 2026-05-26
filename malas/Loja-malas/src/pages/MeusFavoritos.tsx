import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Heart, Trash2, ShoppingBag, ArrowRight, Eye } from 'lucide-react';
import { useWishlist } from '../../context/WishlistContext';

gsap.registerPlugin(ScrollTrigger);

const FALLBACK_IMAGE = "https://images.pexels.com/photos/996329/pexels-photo-996329.jpeg?auto=compress&w=600";

const formatPrice = (price: number) => {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: 2,
  }).format(price);
};

function MeusFavoritos() {
  const { items, loading, removeFromWishlist } = useWishlist();
  const [imageErrors, setImageErrors] = useState<Record<string, boolean>>({});
  const titleRef = useRef<HTMLHeadingElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const emptyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (loading) return;

    if (titleRef.current) {
      gsap.fromTo(titleRef.current,
        { opacity: 0, y: -30 },
        { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' }
      );
    }

    if (gridRef.current && items.length > 0) {
      const cards = gridRef.current.querySelectorAll('.favorite-card');
      gsap.fromTo(cards,
        { opacity: 0, y: 50, scale: 0.9 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.5,
          stagger: 0.08,
          ease: 'back.out(0.3)',
          scrollTrigger: {
            trigger: gridRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }

    if (emptyRef.current && items.length === 0) {
      gsap.fromTo(emptyRef.current,
        { opacity: 0, scale: 0.9 },
        { opacity: 1, scale: 1, duration: 0.5, ease: 'back.out(0.2)' }
      );
    }

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, [loading, items.length]);

  const handleRemove = async (productId: string, element: HTMLElement) => {
    await gsap.to(element, {
      scale: 0,
      opacity: 0,
      rotate: -10,
      duration: 0.3,
      ease: 'back.in(1)',
    });
    await removeFromWishlist(productId);
  };

  const handleImageError = (productId: string) => {
    setImageErrors(prev => ({ ...prev, [productId]: true }));
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-rose-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-rose-300 border-t-rose-500 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-500 text-lg">Carregando seus favoritos...</p>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div 
        ref={emptyRef}
        className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-rose-50 flex items-center justify-center px-4"
      >
        <div className="text-center max-w-md mx-auto">
          <div className="w-24 h-24 bg-rose-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <Heart className="w-12 h-12 text-rose-400" strokeWidth={1.5} />
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Nenhum favorito ainda</h2>
          <p className="text-gray-500 mb-6">
            Explore nossos produtos e adicione seus itens favoritos clicando no ❤️
          </p>
          <Link
            to="/catalogo"
            className="inline-flex items-center gap-2 bg-rose-500 hover:bg-rose-600 text-white px-6 py-3 rounded-lg transition-all shadow-md hover:shadow-lg"
          >
            <ShoppingBag size={18} />
            Explorar catálogo
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-rose-50 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Cabeçalho */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-rose-100 rounded-full mb-4">
            <Heart className="w-8 h-8 text-rose-500" fill="#f43f5e" stroke="none" />
          </div>
          <h1 ref={titleRef} className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">
            Meus Favoritos
          </h1>
          <p className="text-gray-500">
            {items.length} {items.length === 1 ? 'produto favoritado' : 'produtos favoritados'}
          </p>
        </div>

        {/* Grid de produtos favoritos */}
        <div 
          ref={gridRef} 
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          {items.map((item) => {
            const imageUrl = imageErrors[item.productId] 
              ? FALLBACK_IMAGE 
              : (item.productImage || FALLBACK_IMAGE);
              
            return (
              <div
                key={item.productId}
                className="favorite-card group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
              >
                {/* ✅ IMAGEM DO PRODUTO */}
                <Link to={`/produto/${item.productId}`} className="block overflow-hidden bg-gray-100">
                  <div className="relative aspect-square">
                    <img
                      src={imageUrl}
                      alt={item.productName || `Produto #${item.productId}`}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      onError={() => handleImageError(item.productId)}
                      loading="lazy"
                    />
                    {/* Overlay no hover */}
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
                    {/* Ícone de visualização rápida */}
                    <div className="absolute bottom-3 right-3 bg-white/90 backdrop-blur-sm p-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
                      <Eye size={14} className="text-rose-500" />
                    </div>
                  </div>
                </Link>

                {/* Conteúdo do card */}
                <div className="p-4">
                  <div className="flex justify-between items-start gap-2 mb-2">
                    <Link
                      to={`/produto/${item.productId}`}
                      className="flex-1"
                    >
                      <h3 className="font-semibold text-gray-800 hover:text-rose-500 transition line-clamp-2 text-sm">
                        {item.productName || `Produto #${item.productId}`}
                      </h3>
                    </Link>
                    <button
                      onClick={(e) => {
                        const card = e.currentTarget.closest('.favorite-card') as HTMLElement;
                        if (card) handleRemove(item.productId, card);
                      }}
                      className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-all duration-200"
                      aria-label="Remover dos favoritos"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>

                  {/* Preço do produto */}
                  {item.productPrice > 0 && (
                    <div className="mb-3">
                      <span className="text-lg font-bold text-rose-500">
                        {formatPrice(item.productPrice)}
                      </span>
                    </div>
                  )}

                  {/* Data de adição */}
                  <div className="pt-2 border-t border-gray-100">
                    <p className="text-xs text-gray-400 flex items-center gap-1">
                      <Heart size={10} className="text-rose-400" fill="#f43f5e" />
                      Adicionado em {new Date(item.addedAt).toLocaleDateString('pt-BR', {
                        day: '2-digit',
                        month: 'long',
                        year: 'numeric',
                      })}
                    </p>
                  </div>

                  {/* Botão Ver produto */}
                  <Link
                    to={`/produto/${item.productId}`}
                    className="mt-4 w-full inline-flex items-center justify-center gap-2 bg-gray-100 hover:bg-rose-500 text-gray-700 hover:text-white py-2 rounded-lg transition-all duration-300 text-sm font-medium"
                  >
                    Ver produto
                    <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* Botão para voltar ao catálogo */}
        <div className="text-center mt-12">
          <Link
            to="/catalogo"
            className="inline-flex items-center gap-2 text-gray-500 hover:text-rose-500 transition-colors"
          >
            <ShoppingBag size={16} />
            Continuar comprando
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </div>
  );
}

export default MeusFavoritos;