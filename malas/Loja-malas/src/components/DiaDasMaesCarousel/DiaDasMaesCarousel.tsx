// src/components/DiaDasMaesCarousel/DiaDasMaesCarousel.tsx
import { useEffect, useState, useRef } from "react";
import { Link } from "react-router-dom";
import { ChevronRight, ChevronLeft, Heart, Gift, Sparkles } from "lucide-react";
import ProductCard from "../ProductCard/ProductCard";
import { getVitrineProdutos } from "../../services/productService";
import type { ProdutoVitrine } from "../../types/product";

interface DiaDasMaesCarouselProps {
  title?: string;
  subtitle?: string;
  limit?: number;
}

export function DiaDasMaesCarousel({ 
  title = "Vestuário Feminino", 
  subtitle = "Roupas elegantes para combinar com seu estilo único.",
  limit = 10 
}: DiaDasMaesCarouselProps) {
  const [products, setProducts] = useState<ProdutoVitrine[]>([]);
  const [loading, setLoading] = useState(true);
  const carouselRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    async function loadDiaDasMaes() {
      setLoading(true);
      try {
        const allProducts = await getVitrineProdutos();
        
        // 🔥 Filtra por categoria "Vestuário"
        const filteredProducts = allProducts.filter((product) => {
          const isVestuario = product.categoria.nome === "Vestuário";
          return isVestuario;
        });
        
        setProducts(filteredProducts.slice(0, limit));
      } catch (err) {
        console.error("Erro ao carregar produtos:", err);
      } finally {
        setLoading(false);
      }
    }

    loadDiaDasMaes();
  }, [limit]);

  const scroll = (direction: "left" | "right") => {
    if (carouselRef.current) {
      const scrollAmount = direction === "left" ? -280 : 280;
      carouselRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  if (loading) {
    return (
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="animate-pulse">
            <div className="h-8 w-48 bg-[#5A1522]/20 rounded-lg mx-auto mb-8" />
            <div className="flex gap-5 overflow-hidden">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="w-[220px] shrink-0">
                  <div className="bg-[#5A1522]/10 h-48 rounded-2xl mb-3" />
                  <div className="h-4 bg-[#5A1522]/10 rounded w-3/4 mb-2" />
                  <div className="h-6 bg-[#D4AF37]/20 rounded w-1/2" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (products.length === 0) return null;

  return (
    <section className="py-16 bg-gradient-to-br from-[#3B0D16]/5 via-[#EDE6DA] to-[#3B0D16]/5">
      <div className="max-w-7xl mx-auto px-4">
        {/* HEADER COM TEMÁTICA */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#D4AF37]/10 rounded-full mb-4">
            <Heart size={16} className="text-[#D4AF37]" />
            <Gift size={14} className="text-[#D4AF37]" />
          </div>
          
          <h2 className="text-3xl md:text-4xl font-bold mb-3">
            <span className="text-[#3B0D16]">{title}</span>
            <span className="text-[#D4AF37]"> ✨</span>
          </h2>
          
          <p className="text-[#5A1522]/70 max-w-md mx-auto font-light">
            {subtitle}
          </p>
        </div>

        {/* BOTÕES DE NAVEGAÇÃO DO CARROSSEL */}
        <div className="flex justify-end gap-2 mb-4">
          <button
            onClick={() => scroll("left")}
            className="p-2 rounded-full bg-white border border-[#D4AF37]/30 hover:border-[#D4AF37] hover:text-[#D4AF37] transition-all shadow-sm"
            aria-label="Anterior"
          >
            <ChevronLeft size={18} className="text-[#5A1522]" />
          </button>
          <button
            onClick={() => scroll("right")}
            className="p-2 rounded-full bg-white border border-[#D4AF37]/30 hover:border-[#D4AF37] hover:text-[#D4AF37] transition-all shadow-sm"
            aria-label="Próximo"
          >
            <ChevronRight size={18} className="text-[#5A1522]" />
          </button>
        </div>

        {/* CARROSSEL */}
        <div
          ref={carouselRef}
          className="flex gap-5 overflow-x-auto scroll-smooth pb-4 hide-scrollbar"
          style={{ 
            scrollbarWidth: "none",
            msOverflowStyle: "none"
          }}
        >
          {products.map((product, index) => (
            <div 
              key={product.produto_id} 
              className="w-[220px] md:w-[240px] shrink-0"
              data-aos="fade-up"
              data-aos-delay={index * 50}
              data-aos-duration={500}
            >
              <ProductCard product={product} />
            </div>
          ))}
        </div>

        {/* BOTÃO VER MAIS */}
        <div className="text-center mt-10">
          <Link
            to="/catalogo?category=Vestuário"
            className="inline-flex items-center gap-2 px-8 py-3 rounded-full font-semibold text-sm transition-all hover:scale-105 shadow-md hover:shadow-lg"
            style={{ 
              background: "linear-gradient(135deg, #D4AF37 0%, #C99F2E 100%)",
              color: "#3B0D16" 
            }}
          >
            <Gift size={16} />
            Ver coleções femininas
            <Sparkles size={14} />
          </Link>
        </div>

        {/* SELO DE GARANTIA */}
        <div className="flex justify-center gap-6 mt-8 text-xs">
          <div className="flex items-center gap-1">
            <Heart size={12} className="text-[#D4AF37]" />
            <span className="text-[#5A1522]/60">Frete Grátis para presente</span>
          </div>
        </div>
      </div>

      <style>{`
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  );
}