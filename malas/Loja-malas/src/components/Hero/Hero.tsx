"use client";

import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import gsap from "gsap";

import {
  ShieldCheck,
  Plane,
  ArrowRight,
  PlayCircle,
} from "lucide-react";

export default function Hero() {
  const navigate = useNavigate();

  const heroRef =
    useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".heroFade",
        {
          opacity: 0,
          y: 30,
        },
        {
          opacity: 1,
          y: 0,
          duration: .8,
          stagger: .1,
          ease: "power3.out",
        }
      );

      gsap.fromTo(
        ".heroImg",
        {
          scale:1.05,
          opacity:0
        },
        {
          scale:1,
          opacity:1,
          duration:1.2
        }
      );

    },heroRef);

    return()=>ctx.revert();

  },[]);

  return (
    <section
      ref={heroRef}
      className="
      relative
      h-[92vh]
      min-h-[760px]
      w-full
      overflow-hidden
      "
    >

      {/* IMAGEM */}

      <img
        src="/assets/banner.png"
        className="
        heroImg

        absolute
        inset-0

        h-full
        w-full

        object-cover
        "
      />

      {/* escurecimento */}

      <div
        className="
        absolute
        inset-0

        bg-gradient-to-r
        from-[#050D18]/95
        via-[#08172B]/55
        to-transparent
        "
      />

      {/* blur azul atrás do texto */}

      <div
        className="
        absolute

        left-[-200px]
        top-[50%]

        -translate-y-1/2

        w-[900px]
        h-[900px]

        rounded-full

        bg-[#0A56FF]/20

        blur-[160px]

        z-10
        "
      />

      {/* conteúdo */}

      <div
        className="
        relative
        z-20

        h-full

        max-w-7xl
        mx-auto

        px-6

        flex
        items-center
        "
      >

        <div
          className="
          max-w-[620px]
          "
        >

          <div
            className="
            heroFade

            inline-flex
            items-center
            gap-2

            px-5
            py-2

            rounded-full

            border

            border-[#ff8a00]

            text-[#ffb14a]

            bg-black/20
            backdrop-blur-md

            font-semibold
            text-sm

            mb-8
            "
          >
            ⭐ ESCOLHA INTELIGENTE
          </div>

          <h1
            className="
            heroFade

            text-white

            font-black

            text-[52px]
            md:text-[84px]

            leading-[0.92]
            "
          >
            Mais que uma mala,

            <span
              className="
              block
              text-[#ff8a00]
              "
            >
              é liberdade.
            </span>

          </h1>

          <p
            className="
            heroFade

            mt-6

            text-[19px]
            leading-relaxed

            text-white/82

            max-w-[560px]
            "
          >
            Design premium,
            resistência incomparável
            e segurança em cada viagem.
          </p>

          {/* BENEFICIOS */}

          <div
            className="
            heroFade

            mt-10

            flex
            flex-wrap

            gap-8
            "
          >

            <div
            className="
            flex
            items-center
            gap-3
            "
            >

              <ShieldCheck
              size={28}
              className="
              text-[#ff8a00]
              "
              />

              <div>

                <p className="
                text-white
                font-semibold
                ">
                  Segurança
                </p>

                <span
                className="
                text-white/65
                text-sm
                ">
                  Cadeado TSA
                </span>

              </div>

            </div>

            <div
            className="
            flex
            items-center
            gap-3
            "
            >

              <Plane
              size={28}
              className="
              text-[#ff8a00]
              "
              />

              <div>

                <p className="
                text-white
                font-semibold
                ">
                  Leveza
                </p>

                <span
                className="
                text-white/65
                text-sm
                ">
                  Mais espaço
                </span>

              </div>

            </div>

          </div>

          {/* botoes */}

          <div
            className="
            heroFade

            mt-12

            flex
            flex-wrap
            gap-5
            "
          >

            <button
            onClick={()=>
              navigate(
                "/catalogo?category=Malas de Viagem"
              )
            }
            className="
            h-[64px]

            px-10

            rounded-2xl

            bg-[#ff8a00]

            text-white

            font-bold

            flex
            items-center
            gap-3

            hover:scale-105
            hover:brightness-110

            duration-300
            "
            >

              COMPRAR AGORA

              <ArrowRight/>

            </button>

            <button
            className="
            h-[64px]

            px-10

            rounded-2xl

            border

            border-[#ff8a00]/40

            bg-black/15

            backdrop-blur-md

            text-white

            flex
            items-center
            gap-3

            hover:bg-black/25

            duration-300
            "
            >

            <PlayCircle
            size={22}
            />

            VER KITS COM DESCONTO

            </button>

          </div>

          {/* clientes */}

          <div
            className="
            heroFade

            mt-10

            flex
            items-center
            gap-4
            "
          >

            <div
            className="
            flex
            -space-x-4
            "
            >

              <img
              src="/assets/avatar/1.webp"
              className="
              h-11
              w-11
              rounded-full
              border-2
              border-[#08172B]
              "
              />

              <img
              src="/assets/avatar/2.webp"
              className="
              h-11
              w-11
              rounded-full
              border-2
              border-[#08172B]
              "
              />

              <img
              src="/assets/avatar/3.webp"
              className="
              h-11
              w-11
              rounded-full
              border-2
              border-[#08172B]
              "
              />

            </div>

            <div>

              <div
              className="
              text-[#ffb84a]
              "
              >
                ★★★★★
              </div>

              <span
              className="
              text-white/70
              text-sm
              "
              >
                + de 20.000 clientes satisfeitos
              </span>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}