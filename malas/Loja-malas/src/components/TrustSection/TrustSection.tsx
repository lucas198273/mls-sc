"use client";

import { motion } from "framer-motion";
import { Truck, ShieldCheck, RefreshCw, Star } from "lucide-react";
import { useNavigate } from "react-router-dom";

export function TrustSection() {
  const navigate = useNavigate();

  return (
    <section className="w-full bg-[#FAFAFA] py-20 px-6">
      <div className="max-w-6xl mx-auto text-center">
        {/* TITLE */}

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-3xl md:text-4xl font-medium"
        >
          <span className="text-[#3B0D16]">Compra segura, entrega garantida </span>
          <span className="text-[#D4AF37]">e estilo real</span>
        </motion.h2>

        <p className="text-[#5A1522]/70 mt-3">
          Uma experiência premium do pedido à entrega
        </p>

        {/* CARDS */}
        <div className="grid md:grid-cols-3 gap-6 mt-12">

          <div className="bg-white/80 backdrop-blur-sm border border-[#D4AF37]/20 rounded-2xl p-6 hover:shadow-lg hover:shadow-[#D4AF37]/10 hover:border-[#D4AF37]/40 transition-all duration-300">
            <Truck className="mx-auto text-[#D4AF37]" size={28} />
            <h3 className="mt-4 font-medium text-[#3B0D16]">Entrega rápida</h3>
            <p className="text-sm text-[#5A1522]/60 mt-2">
              Enviamos com rastreio em todo Brasil
            </p>
          </div>

          <div className="bg-white/80 backdrop-blur-sm border border-[#D4AF37]/20 rounded-2xl p-6 hover:shadow-lg hover:shadow-[#D4AF37]/10 hover:border-[#D4AF37]/40 transition-all duration-300">
            <ShieldCheck className="mx-auto text-[#D4AF37]" size={28} />
            <h3 className="mt-4 font-medium text-[#3B0D16]">Pagamento seguro</h3>
            <p className="text-sm text-[#5A1522]/60 mt-2">
              Seus dados protegidos em todas as compras
            </p>
          </div>

          <div className="bg-white/80 backdrop-blur-sm border border-[#D4AF37]/20 rounded-2xl p-6 hover:shadow-lg hover:shadow-[#D4AF37]/10 hover:border-[#D4AF37]/40 transition-all duration-300">
            <RefreshCw className="mx-auto text-[#D4AF37]" size={28} />
            <h3 className="mt-4 font-medium text-[#3B0D16]">Troca facilitada</h3>
            <p className="text-sm text-[#5A1522]/60 mt-2">
              Sem burocracia caso precise trocar
            </p>
          </div>
        </div>

        {/* SOCIAL PROOF */}
        <div className="mt-12 flex flex-col items-center gap-2">
          <div className="flex items-center gap-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} size={16} fill="#D4AF37" stroke="#D4AF37" />
            ))}
          </div>

          <p className="text-[#5A1522]/60 text-sm">
            +2.000 clientes satisfeitos este mês
          </p>
        </div>

        {/* CTA */}
        <button
          onClick={() => navigate("/catalogo")}
          className="
            mt-10 px-8 py-3 rounded-full
            font-medium
            transition-all duration-300
            hover:opacity-90 hover:scale-105
            active:scale-95
            shadow-md hover:shadow-lg
          "
          style={{
            background: "linear-gradient(135deg, #D4AF37 0%, #C99F2E 100%)",
            color: "#3B0D16"
          }}
        >
          Ver coleção agora
        </button>

      </div>
    </section>
  );
}