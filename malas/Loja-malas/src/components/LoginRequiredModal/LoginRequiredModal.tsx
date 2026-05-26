// src/components/LoginRequiredModal/LoginRequiredModal.tsx
"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { X, Lock, Sparkles } from "lucide-react";

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export default function LoginRequiredModal({ isOpen, onClose }: Props) {
  const navigate = useNavigate();

  const handleLogin = () => {
    navigate("/login");
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* BACKDROP */}
          <motion.div
            className="fixed inset-0 bg-black/60 z-[200] backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* MODAL */}
          <motion.div
            className="fixed inset-0 z-[201] flex items-center justify-center px-4"
            initial={{ opacity: 0, scale: 0.85, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 20 }}
            transition={{ duration: 0.25 }}
          >
            <div className="relative bg-white border border-[#C9948B]/20 rounded-3xl p-8 max-w-md w-full text-center shadow-2xl overflow-hidden">

              {/* glow rosa suave */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#C9948B]/10 to-transparent pointer-events-none" />

              {/* CLOSE */}
              <button
                onClick={onClose}
                className="absolute top-4 right-4 text-[#C9948B] hover:text-[#b87f78] transition"
              >
                <X size={20} />
              </button>

              {/* ICON */}
              <div className="mb-4 flex justify-center relative z-10">
                <div className="p-4 rounded-full bg-gradient-to-r from-[#C9948B] to-[#D4AF37] shadow-lg">
                  <Lock className="text-white" size={26} />
                </div>
              </div>

              {/* TITLE */}
              <h2 className="text-2xl font-bold text-gray-800 mb-2 relative z-10">
                Faça login para continuar
              </h2>

              {/* DESC */}
              <p className="text-gray-500 mb-6 text-sm relative z-10">
                Entre na sua conta para finalizar sua compra com segurança e acessar seus pedidos.
              </p>

              {/* BUTTON LOGIN */}
              <button
                onClick={handleLogin}
                className="w-full py-3 rounded-xl font-semibold text-white bg-[#C9948B] hover:bg-[#b87f78] transition-all hover:scale-[1.02] shadow-md"
              >
                Ir para login
              </button>

              {/* SECONDARY */}
              <button
                onClick={onClose}
                className="mt-3 text-sm text-gray-500 hover:text-[#C9948B] transition"
              >
                Continuar navegando
              </button>

              {/* FOOTER SOFT */}
              <div className="mt-6 pt-4 border-t border-[#C9948B]/10">
                <div className="flex items-center justify-center gap-2 text-xs text-[#C9948B]/70">
                  <Sparkles size={12} />
                  <span>Experiência segura e personalizada</span>
                  <Sparkles size={12} />
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}