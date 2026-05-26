"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

const lines = [
  "Elegância • Sofisticação • Feminino • Exclusivo •",
  "Moda Premium • Estilo • Delicado • Atemporal •",
  "Luxo • Tendência • Feminilidade • Classe •",
  "Coleção Nova • Design • Sofisticado • Chic •",
  "Alta Qualidade • Conforto • Beleza •",
  "Exclusivo • Feminino • Premium • Elegância •",
];

export default function LuxuryLinesBackground() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const rows = containerRef.current?.children;
    if (!rows) return;

    Array.from(rows).forEach((row, i) => {
      const direction = i % 2 === 0 ? -40 : 40;

      gsap.to(row, {
        xPercent: direction,
        repeat: -1,
        duration: 28 + i * 2,
        ease: "linear",
      });
    });
  }, []);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 overflow-hidden pointer-events-none flex flex-col justify-center gap-12"
    >
      {lines.map((text, i) => (
        <div key={i} className="whitespace-nowrap flex">
          <div
            className="flex gap-12 text-[#C9A24A]/35 drop-shadow-sm"
            style={{
              fontFamily: "'Playfair Display', serif",
              fontStyle: "italic",
              fontSize: "34px",
              letterSpacing: "3px",
              textShadow: "0 0 10px rgba(201,162,74,0.15)",
            }}
          >
            {Array.from({ length: 18 }).map((_, j) => (
              <span key={j}>{text}</span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}