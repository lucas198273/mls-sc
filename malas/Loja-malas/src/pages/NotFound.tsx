// src/pages/NotFound.tsx
import { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function NotFound() {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    // Log para analytics (opcional)
    console.log('404 - Página não encontrada:', location.pathname);
    
    // Redireciona após 5 segundos
    const timer = setTimeout(() => {
      navigate('/catalogo', { replace: true });
    }, 5000);

    return () => clearTimeout(timer);
  }, [navigate, location]);

  return (
    <div className="min-h-[80vh] bg-[#FAF7F6] flex items-center justify-center px-4">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center max-w-md mx-auto"
      >
        <img 
          src="/assets/logo.webp" 
          alt="Sofisticada Moda" 
          className="w-28 h-28 mx-auto mb-6"
        />
        
        <h1 className="text-7xl md:text-8xl font-bold text-[#C9948B] mb-4">404</h1>
        <h2 className="text-2xl md:text-3xl text-gray-800 mb-4">
          Página não encontrada
        </h2>
        <p className="text-gray-500 mb-8">
          A página <span className="text-[#C9948B] font-mono">{location.pathname}</span> não existe ou foi movida.
        </p>
        
        <div className="flex flex-col gap-3">
          <button
            onClick={() => navigate('/')}
            className="px-6 py-3 bg-[#C9948B] hover:bg-[#B87A72] text-white rounded-full transition-all duration-300"
          >
            Voltar para Home
          </button>
          <button
            onClick={() => navigate('/catalogo')}
            className="px-6 py-3 border-2 border-[#C9948B] text-[#C9948B] hover:bg-[#C9948B] hover:text-white rounded-full transition-all duration-300"
          >
            Ver Catálogo
          </button>
        </div>
        
        <p className="text-gray-400 text-sm mt-6">
          ⏳ Redirecionando para o catálogo em 5 segundos...
        </p>
      </motion.div>
    </div>
  );
}