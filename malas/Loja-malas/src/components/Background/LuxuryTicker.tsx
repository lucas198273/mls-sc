"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function LuxuryTicker() {
  const tickerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = tickerRef.current;

    if (!el) return;

    gsap.to(el, {
      xPercent: -50,
      repeat: -1,
      duration: 20,
      ease: "linear",
    });
  }, []);

  return (
    <section className="relative overflow-hidden bg-white py-6 border-t border-[#eee]">

      {/* ✨ BOLHAS SUAVES */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <span
            key={i}
            className="absolute rounded-full opacity-20"
            style={{
              width: `${Math.random() * 12 + 6}px`,
              height: `${Math.random() * 12 + 6}px`,
              background: "linear-gradient(135deg,#EABFB9,#C9948B)",
              left: `${Math.random() * 100}%`,
              bottom: `-${Math.random() * 40}px`,
              animation: `floatUp ${6 + Math.random() * 6}s linear infinite`,
            }}
          />
        ))}
      </div>

      {/* 🔁 TEXTO DESLIZANDO */}
      <div className="whitespace-nowrap flex">
        <div
          ref={tickerRef}
          className="flex gap-16 text-[#C9948B] font-medium text-sm"
        >
          {Array.from({ length: 10 }).map((_, i) => (
            <span key={i} className="flex items-center gap-3">
              ✦ Elegância feminina
              ✦ Estilo sofisticado
              ✦ Nova coleção
            </span>
          ))}
        </div>
      </div>

      {/* CSS ANIMAÇÃO */}
      <style>
        {`
          @keyframes floatUp {
            0% {
              transform: translateY(0) scale(1);
              opacity: 0;
            }
            20% {
              opacity: 0.4;
            }
            100% {
              transform: translateY(-120px) scale(1.2);
              opacity: 0;
            }
          }
        `}
      </style>
    </section>
  );
}