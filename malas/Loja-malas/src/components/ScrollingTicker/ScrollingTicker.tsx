"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

const jewels = [
  "/assets/ticker/img1.webp",
  "/assets/ticker/img4.webp",
  "/assets/ticker/img3.webp",
  "/assets/ticker/img4.webp",
  "/assets/ticker/img3.webp",
];

export default function LuxuryTicker() {
  const trackRef = useRef<HTMLDivElement>(null);

useEffect(() => {
  const track = trackRef.current;
  if (!track) return;

  const ctx = gsap.context(() => {
    const totalWidth = track.scrollWidth / 2;

    gsap.to(track, {
      x: -totalWidth,
      duration: 120,
      ease: "none",
      repeat: -1,
    });

    gsap.utils.toArray<HTMLElement>(".jewel").forEach((el) => {
      gsap.to(el, {
        y: gsap.utils.random(-2, 2),
        rotation: gsap.utils.random(-1, 1),
        duration: gsap.utils.random(5, 8),
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    });
  }, track);

  return () => ctx.revert();
}, []);
  return (
    <section className="relative overflow-hidden py-6 md:py-10 lg:py-12 bg-white">

      {/* 🎨 Fundo suave rosé */}
      <div className="absolute inset-0 bg-gradient-to-b from-white via-[#fff7f6] to-white opacity-80" />

      {/* ✨ Linhas douradas (acabamento premium) */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#D4AF37]/40 to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#D4AF37]/40 to-transparent" />

      {/* 🌫 Fade lateral */}
      <div className="pointer-events-none absolute left-0 top-0 w-20 md:w-32 h-full bg-gradient-to-r from-white to-transparent z-10" />
      <div className="pointer-events-none absolute right-0 top-0 w-20 md:w-32 h-full bg-gradient-to-l from-white to-transparent z-10" />

      <div className="overflow-hidden flex items-center justify-center relative z-10">
        <div
          ref={trackRef}
          className="flex items-center w-max"
          style={{
            gap: "clamp(32px, 6vw, 90px)",
            maskImage:
              "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
          }}
        >
          {[...jewels, ...jewels].map((img, i) => (
            <img
              key={i}
              src={img}
              draggable={false}
              className="
                jewel 
                object-contain 
                opacity-75 
                hover:opacity-100 
                transition-all duration-500

                h-[28px] 
                sm:h-[34px] 
                md:h-[42px] 
                lg:h-[50px] 
                xl:h-[58px]

                hover:scale-110
              "
              style={{
                filter: "drop-shadow(0 2px 8px rgba(212,175,55,0.25))",
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}