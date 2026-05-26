"use client";

import { useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

const slides = [
  {
    title: "Vestidos de Verão Sofisticados",
    desc: "Texturas suaves, cortes modernos e sofisticação natural para dias de sol.",
    image: "/assets/hero/vestido.webp",
  },
  {
    title: "Biquínis Exclusivos",
    desc: "Modelagens que valorizam o corpo com elegância. Perfeitos para momentos de sol e mar.",
    image: "/assets/hero/biquini.webp",
  },
];

export default function BeachLuxuryHero() {
  const [index, setIndex] = useState(0);

  const nextSlide = useCallback(() => {
    setIndex((prev) => (prev + 1) % slides.length);
  }, []);

  useEffect(() => {
    const interval = setInterval(nextSlide, 4500);
    return () => clearInterval(interval);
  }, [nextSlide]);

  const current = slides[index];

  return (
    <section className="relative w-full min-h-screen bg-gradient-to-br from-[#EDE6DA] to-[#F3E9DA] overflow-hidden">

      {/* OVERLAY - gradiente com cores vinho e dourado */}
      <div className="absolute inset-0 bg-gradient-to-b md:bg-gradient-to-r from-[#EDE6DA] via-[#EDE6DA]/80 to-transparent z-0 pointer-events-none" />
      
      {/* ELEMENTOS DECORATIVOS DE FUNDO */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#D4AF37]/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#5A1522]/8 rounded-full blur-[100px] pointer-events-none" />

      {/* CONTAINER */}
      <div className="
        relative z-10 max-w-7xl mx-auto w-full
        px-5 md:px-6
        flex flex-col md:grid md:grid-cols-2
        items-center
        gap-10 md:gap-10
        py-12 md:py-0
        min-h-screen
      ">

        {/* IMAGEM - TAMANHO REDUZIDO EM 25% */}
        <div className="w-full flex justify-center items-center order-1 md:order-2">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 1.02 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="relative flex items-center justify-center"
            >
              {/* GLOW RESPONSIVO - cores dourado e vinho */}
              <div className="absolute w-[195px] h-[195px] md:w-[337px] md:h-[337px] bg-[#D4AF37]/15 blur-[80px] md:blur-[100px] rounded-full" />
              <div className="absolute w-[120px] h-[120px] md:w-[187px] md:h-[187px] bg-[#D4AF37]/20 blur-[50px] md:blur-[70px] rounded-full" />
              <div className="absolute w-[250px] h-[250px] md:w-[400px] md:h-[400px] bg-[#5A1522]/10 blur-[80px] rounded-full" />

              <img
                src={current.image}
                alt={current.title}
                loading={index === 0 ? "eager" : "lazy"}
                className="
                  relative z-10
                  max-h-[41vh] md:max-h-[56vh]
                  w-auto
                  object-contain
                  drop-shadow-[0_20px_50px_rgba(212,175,55,0.15)]
                  will-change-transform
                "
              />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* TEXTO - animação mais suave */}
        <div className="relative w-full flex items-center justify-center md:justify-start order-2 md:order-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="text-center md:text-left"
            >
              {/* Badge decorativo */}
              <div className="inline-flex items-center gap-2 bg-[#D4AF37]/10 rounded-full px-3 py-1 mb-4 border border-[#D4AF37]/20">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#D4AF37] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#D4AF37]" />
                </span>
                <span className="text-[#D4AF37] text-xs font-semibold tracking-wider">
                  VERÃO 2025
                </span>
              </div>

              <h1 className="
                text-3xl md:text-5xl lg:text-6xl
                font-light
                leading-tight
              ">
                <span className="text-[#3B0D16]">{current.title.split(" ").slice(0, -1).join(" ")} </span>
                <span className="text-[#D4AF37] font-semibold">
                  {current.title.split(" ").slice(-1)}
                </span>
              </h1>

              <p className="
                mt-4 md:mt-6
                text-[#5A1522]/70
                text-base md:text-lg
                max-w-md
                mx-auto md:mx-0
                leading-relaxed
              ">
                {current.desc}
              </p>

            </motion.div>
          </AnimatePresence>
        </div>

      </div>

      {/* INDICADOR - cores douradas */}
      <div className="absolute bottom-6 md:bottom-10 left-1/2 -translate-x-1/2 z-20 flex gap-2 md:gap-3">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            className={`
              transition-all duration-300 rounded-full
              h-[2px] md:h-[3px]
              ${i === index ? "w-6 md:w-10 bg-[#D4AF37] shadow-[0_0_8px_rgba(212,175,55,0.5)]" : "w-5 md:w-8 bg-[#D4AF37]/30 hover:bg-[#D4AF37]/50"}
            `}
            aria-label={`Ir para slide ${i + 1}`}
          />
        ))}
      </div>

    </section>
  );
}