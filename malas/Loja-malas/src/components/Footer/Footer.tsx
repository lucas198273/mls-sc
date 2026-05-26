"use client";

import { Phone, Mail } from "lucide-react";
import DataBackground from "../Background/DataBackground";

const Footer: React.FC = () => {
  return (
    <footer className="relative bg-[#3B0D16] text-[#F3E9DA] pt-20 pb-10 overflow-hidden">

      {/* 🔥 FUNDO PREMIUM - com partículas vinho/dourado */}
      <DataBackground />

      {/* CONTEÚDO */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12">

        {/* LOGO */}
        <div>
          <div className="flex items-center gap-3 mb-6">
            <img
              src="/assets/logo.webp"
              alt="Sofisticada"
              className="h-12"
            />
            <h3 className="text-2xl font-semibold tracking-wide text-[#D4AF37]">
              Sofisticada
            </h3>
          </div>

          <p className="text-[#EDE6DA]/70 text-[15px] leading-relaxed">
            Moda feminina elegante, moderna e pensada para valorizar sua presença.
          </p>
        </div>

        {/* CONTATO */}
        <div>
          <h4 className="text-xl font-semibold mb-6 text-[#D4AF37]">
            Contato
          </h4>

          <ul className="space-y-5 text-sm text-[#EDE6DA]/80">
            <li className="flex items-center gap-3">
              <Phone className="text-[#D4AF37]" size={20} />
              <span>(31)9 9168-3340</span>
            </li>

            <li className="flex items-center gap-3">
              <Mail className="text-[#D4AF37]" size={20} />
              <span>suporte@sofisticadamoda.com.br</span>
            </li>
          </ul>
        </div>

        {/* CTA */}
        <div>
          <h4 className="text-xl font-semibold mb-6 text-[#D4AF37]">
            Atendimento rápido
          </h4>

          <p className="text-[#EDE6DA]/70 mb-6 text-[15px]">
            Fale com nosso atendimento e receba suporte personalizado.
          </p>

          <a
            href="https://wa.me/5531991683340"
            target="_blank"
            rel="noopener noreferrer"
            className="
              inline-flex items-center justify-center w-full gap-3
              hover:opacity-90
              font-semibold py-4 rounded-2xl
              transition-all duration-300 shadow-md hover:scale-[1.02]
            "
            style={{
              background: "linear-gradient(135deg, #D4AF37 0%, #C99F2E 100%)",
              color: "#3B0D16"
            }}
          >
            💬 Falar no WhatsApp
          </a>

          <div className="mt-6 text-xs text-[#EDE6DA]/50">
            Atendimento rápido • Suporte personalizado
          </div>
        </div>
      </div>

      {/* BARRA FINAL */}
      <div className="relative z-10 border-t border-[#D4AF37]/20 mt-16 pt-8">
        <div className="max-w-7xl mx-auto px-6 text-center text-sm text-[#EDE6DA]/50 flex flex-col md:flex-row justify-center items-center gap-4">
          
          <span>
            © {new Date().getFullYear()} Sofisticada — Todos os direitos reservados.
          </span>

          <a
            href="/politicas"
            className="hover:text-[#D4AF37] transition"
          >
            Política de Privacidade
          </a>
          <a
            href="/termos-de-uso"
            className="hover:text-[#D4AF37] transition"
          >
            Termos de Uso
          </a>

        </div>
      </div>
    </footer>
  );
};

export default Footer;