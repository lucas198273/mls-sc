// src/components/ModaPraiaCarousel/ModaPraiaCarousel.tsx - CORRIGIDO

import { useEffect, useState, useRef } from "react";
import { Link } from "react-router-dom";
import { ChevronRight, ChevronLeft, Waves } from "lucide-react";
import ProductCard from "../ProductCard/ProductCard";
import { getVitrineProdutos } from "../../services/productService";
import type { ProdutoVitrine } from "../../types/product";

interface ModaPraiaCarouselProps {
  title?: string;
  limit?: number;
}

export function ModaPraiaCarousel({ 
  title = "Moda Praia", 
  limit = 10 
}: ModaPraiaCarouselProps) {
  const [products, setProducts] = useState<ProdutoVitrine[]>([]);
  const [loading, setLoading] = useState(true);
  const carouselRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    async function loadModaPraia() {
      setLoading(true);
      try {
        const allProducts = await getVitrineProdutos();
        const modaPraiaProducts = allProducts.filter(
          (product) => product.categoria.nome === "Moda Praia"
        );
        setProducts(modaPraiaProducts.slice(0, limit));
      } catch (err) {
        console.error("Erro ao carregar Moda Praia:", err);
      } finally {
        setLoading(false);
      }
    }

    loadModaPraia();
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
            <div className="h-8 w-48 bg-gray-200 rounded-lg mx-auto mb-8" />
            <div className="flex gap-5 overflow-hidden">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="w-[220px] shrink-0">
                  <div className="bg-gray-200 h-48 rounded-2xl mb-3" />
                  <div className="h-4 bg-gray-200 rounded w-3/4 mb-2" />
                  <div className="h-6 bg-gray-200 rounded w-1/2" />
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
    <section className="py-12 bg-gradient-to-br from-[#FFF5F2] to-white">
      <div className="max-w-7xl mx-auto px-4">
        {/* HEADER */}
        <div className="flex justify-between items-center mb-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#3B0D16]/10 rounded-full mb-2">
              <Waves size={14} className="text-[#3B0D16]" />
              <span className="text-xs font-medium text-[#3B0D16]">Praia & Verão</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
              {title}
            </h2>
          </div>
          
          {/* Botões de navegação do carrossel */}
          <div className="flex gap-2">
            <button
              onClick={() => scroll("left")}
              className="p-2 rounded-full bg-white border border-gray-200 hover:border-[#3B0D16] hover:text-[#3B0D16] transition-all"
              aria-label="Anterior"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={() => scroll("right")}
              className="p-2 rounded-full bg-white border border-gray-200 hover:border-[#3B0D16] hover:text-[#420b16] transition-all"
              aria-label="Próximo"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        {/* CARROSSEL LATERAL */}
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
            to="/catalogo?category=Moda%20Praia"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full font-medium text-sm transition-all hover:scale-105 shadow-sm"
            style={{ backgroundColor: "#3B0D16", color: "white" }}
          >
            Ver toda coleção
            <ChevronRight size={16} />
          </Link>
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