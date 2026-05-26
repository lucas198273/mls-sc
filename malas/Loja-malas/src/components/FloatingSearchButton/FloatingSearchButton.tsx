// src/components/FloatingButtons/FloatingButtons.tsx

import { useState, useEffect } from "react";
import { ArrowUp, MessageCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

// 🆕 COMPONENTE: Botão WhatsApp - CORRIGIDO
export function WhatsAppButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      // Aparece após scroll de 300px (para não conflitar)
      setVisible(window.scrollY > 300);
    };

    // Executa uma vez ao montar para verificar posição inicial
    toggleVisibility();
    
    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const sendWhatsAppMessage = () => {
    const phoneNumber = "5531991683340"; // 📱 Substitua pelo número real
    const message = encodeURIComponent(
      "Olá! Gostaria de mais informações sobre seus serviços."
    );
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, "_blank");
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.92 }}
          onClick={sendWhatsAppMessage}
          className="fixed z-50"
          style={{
            bottom: "20px",
            right: "24px"
          }}
        >
          <div
            className="
              w-12 h-12 rounded-full flex items-center justify-center
              shadow-xl backdrop-blur-md border
              hover:shadow-lg transition-all duration-300
            "
            style={{
              background: "rgba(59, 13, 22, 0.95)",
              borderColor: "rgba(212, 175, 55, 0.4)",
              boxShadow: "0 8px 30px rgba(212, 175, 55, 0.15)",
            }}
          >
            <MessageCircle size={20} color="#D4AF37" />
          </div>
        </motion.button>
      )}
    </AnimatePresence>
  );
}

// 🔥 COMPONENTE: Botão Scroll To Top - CORRIGIDO
export function ScrollTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      // Aparece após scroll de 500px
      setVisible(window.scrollY > 500);
    };

    // Executa uma vez ao montar
    toggleVisibility();
    
    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.92 }}
          onClick={scrollToTop}
          className="fixed z-50"
          style={{
            bottom: "80px",
            right: "24px"
          }}
        >
          <div
            className="
              w-12 h-12 rounded-full flex items-center justify-center
              shadow-xl backdrop-blur-md border
              hover:shadow-lg transition-all duration-300
            "
            style={{
              background: "rgba(59, 13, 22, 0.95)",
              borderColor: "rgba(212, 175, 55, 0.4)",
              boxShadow: "0 8px 30px rgba(212, 175, 55, 0.15)",
            }}
          >
            <ArrowUp size={20} color="#D4AF37" />
          </div>
        </motion.button>
      )}
    </AnimatePresence>
  );
}