"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { Star } from "lucide-react";

const words = [
  "Elegância",
  "Sofisticação",
  "Exclusivo",
  "Premium",
  "Feminino",
];

const testimonials = [
  {
    name: "Camila R.",
    text: "As peças são simplesmente perfeitas. Qualidade incrível e entrega rápida!",
  },
  {
    name: "Juliana S.",
    text: "Virei cliente fiel! Atendimento excelente e roupas lindas.",
  },
  {
    name: "Marina T.",
    text: "Modelagem perfeita no corpo. Me senti muito mais confiante!",
  },
];

export default function SocialProofSection() {
  const bgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const elements = bgRef.current?.children;
    if (!elements) return;

    const tweens: gsap.core.Tween[] = [];

    Array.from(elements).forEach((el) => {
      const tween = gsap.to(el, {
        y: "-120vh",
        x: "random(-20,20)",
        duration: gsap.utils.random(25, 40),
        repeat: -1,
        ease: "none",
        delay: Math.random() * 10,
      });

      tweens.push(tween);
    });

    return () => tweens.forEach((t) => t.kill());
  }, []);

  return (
    <section className="relative py-24 bg-gradient-to-br from-[#EDE6DA] to-[#F3E9DA] overflow-hidden">

      {/* ✨ FUNDO FLUTUANTE VINHO/DOURADO LUXO */}
      <div
        ref={bgRef}
        className="absolute inset-0 pointer-events-none overflow-hidden"
      >
        {Array.from({ length: 18 }).map((_, i) => (
          <span
            key={i}
            className="absolute text-[#D4AF37]/8 blur-[1px]"
            style={{
              left: `${Math.random() * 100}%`,
              bottom: `-${Math.random() * 200}px`,
              fontSize: `${Math.random() * 40 + 22}px`,
              fontFamily: "'Cinzel', serif",
              fontStyle: "italic",
              fontWeight: 500,
            }}
          >
            {words[Math.floor(Math.random() * words.length)]}
          </span>
        ))}
      </div>

      {/* CONTEÚDO */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">

        <h2 className="text-4xl md:text-5xl font-semibold">
          <span className="text-[#3B0D16]">Quem compra, </span>
          <span className="text-[#D4AF37]">recomenda</span>
        </h2>

        <p className="text-[#5A1522]/70 mt-4 max-w-xl mx-auto">
          Mais de 2.000 clientes satisfeitas com nossas peças premium.
        </p>

        {/* ⭐ ESTRELAS */}
        <div className="flex justify-center gap-1 mt-6">
          {[...Array(5)].map((_, i) => (
            <Star key={i} size={18} fill="#D4AF37" stroke="#D4AF37" />
          ))}
        </div>

        {/* 💬 CARDS */}
        <div className="grid md:grid-cols-3 gap-6 mt-14">
          {testimonials.map((item, i) => (
            <div
              key={i}
              className="
                bg-white/80 backdrop-blur-sm
                border border-[#D4AF37]/20
                rounded-2xl p-6 text-left
                shadow-sm
                hover:shadow-md hover:shadow-[#D4AF37]/10 hover:border-[#D4AF37]/40
                transition-all duration-300
              "
            >
              <p className="text-[#5A1522]/80 text-sm leading-relaxed">
                “{item.text}”
              </p>

              <div className="mt-4 text-sm text-[#D4AF37] font-medium">
                {item.name}
              </div>
            </div>
          ))}
        </div>

        {/* 🔥 MÉTRICAS */}
        <div className="mt-16 grid grid-cols-3 gap-6 text-center">
          {[
            { value: "+2.000", label: "Clientes satisfeitas" },
            { value: "4.9★", label: "Avaliação média" },
            { value: "+200", label: "Peças disponíveis" },
          ].map((item, i) => (
            <div key={i}>
              <div className="text-2xl font-bold text-[#D4AF37]">
                {item.value}
              </div>
              <div className="text-xs text-[#5A1522]/60 mt-1">
                {item.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}