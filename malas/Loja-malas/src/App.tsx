import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { HelmetProvider } from "react-helmet-async";

// LAYOUT
import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";

// GTM
import { GTMInitializer } from "./components/GTMInitializer/GTMInitializer";
import { useGTM } from "./hooks/useGTM";

// HOME - Componentes da página inicial
import Hero from "./components/Hero/Hero";
import LuxuryTicker from "./components/ScrollingTicker/ScrollingTicker";
import SociasProofSection from "./components/SocialProofSection/SocialProofSection";
import BeachSwapHero from "./components/BeachDepthRunwa/BeachDepthRunwa";
import { TrustSection } from "./components/TrustSection/TrustSection";
import { ModaPraiaCarousel } from "./components/ModaPraiaSection/ModaPraiaSection";

// PAGES
import Catalog from "./pages/Catalog";
import ProductDetail from "./pages/ProductDetail";
import CartPage from "./pages/CartPage";
import ModaPraia from "./pages/ModaPraia";
import Login from "./pages/Login";
import PoliticasPrivacidade from "./pages/Politicas";

// CONTEXTOS
import { SearchProvider } from "../context/SearchContext";
import { CartProvider } from "../context/CartContext";
import { AuthProvider } from "../context/AuthContext";
import { WishlistProvider } from "../context/WishlistContext";

// HOOKS
import { useProducts } from "./hooks/useProducts";

// UTILITÁRIOS
import ScrollToTopOnRouteChange from "../src/components/ScrollToTopOnRouteChange/ScrollToTopOnRouteChange";
import {

  ScrollTopButton,
  WhatsAppButton,
} from "./components/FloatingSearchButton/FloatingSearchButton";
import Register from "./pages/Register";
import PagamentoConcluido from "./pages/PagamentoConcluido";
import MeusPedidos from "./pages/MeusPedidos";
import MeusFavoritos from "./pages/MeusFavoritos";
import TermosDeUso from "./pages/TermosDeUso";
import About from "./pages/About";
import { DiaDasMaesCarousel } from "./components/DiaDasMaesCarousel/DiaDasMaesCarousel";
import { usePreviousRoute } from "./hooks/usePreviousRoute";
// Componente interno para conteúdo com providers
function AppContent() {
  const { products, loading } = useProducts();
  const { trackCustomEvent } = useGTM();
  usePreviousRoute();

  // Inicializa AOS
  useEffect(() => {
    AOS.init({
      duration: 900,
      once: true,
      offset: 80,
      easing: "ease-in-out",
    });
  }, []);

  // Track de performance (Core Web Vitals)
  useEffect(() => {
    if ('webVitals' in window) {
      // @ts-ignore
      import('web-vitals').then(({ onCLS, onFID, onLCP }) => {
        onCLS((metric: { value: number }) => trackCustomEvent('web_vital_cls', { value: metric.value }));
        onFID((metric: { value: number }) => trackCustomEvent('web_vital_fid', { value: metric.value }));
        onLCP((metric: { value: number }) => trackCustomEvent('web_vital_lcp', { value: metric.value }));
      });
    }
  }, [trackCustomEvent]);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F6]">
      {/* ÚNICO component de GTM - responsável por page_view e eventos automáticos */}
      <GTMInitializer />
      
      <Header />
      <ScrollToTopOnRouteChange />

      <main className="flex-1">
        <Routes>
          {/* PÁGINA INICIAL */}
          <Route
            path="/"
            element={
              <>
                <Hero />
                <LuxuryTicker />
                <DiaDasMaesCarousel />  
            
                <BeachSwapHero />
                
                {products.length > 0 && !loading && (
                  <ModaPraiaCarousel limit={8} />
                )}
              
          
              
                <SociasProofSection />
               
                
                <TrustSection />
              </>
            }
          />

          {/* CATÁLOGO */}
          <Route path="/catalogo" element={<Catalog />} />

          {/* AUTENTICAÇÃO */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          
          {/* FAVORITOS - aberto para todos */}
          <Route path="/favoritos" element={<MeusFavoritos />} />
          
          {/* PEDIDOS - com verificação interna */}
          <Route path="/meus-pedidos" element={<MeusPedidos />} />
          
          {/* PRODUTOS */}
          <Route path="/produto/:id" element={<ProductDetail />} />

          {/* CARRINHO */}
          <Route path="/carrinho" element={<CartPage />} />
          <Route path="/pagamento-concluido" element={<PagamentoConcluido />} />
          
          {/* PÁGINAS INSTITUCIONAIS */}
          <Route path="/politicas" element={<PoliticasPrivacidade />} />
          <Route path="/about" element={<About />} />
          <Route path="/termos-de-uso" element={<TermosDeUso />} />
          
          {/* LANDING PAGES */}
          <Route path="/moda-praia" element={<ModaPraia />} />

          {/* REDIRECIONAMENTOS - antigas segmentações de gênero/categoria removidas */}
          <Route path="/home" element={<Navigate to="/" replace />} />
          <Route path="/inicio" element={<Navigate to="/" replace />} />
          <Route path="/index" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <ScrollTopButton />
  
      <WhatsAppButton />  
   
      <Footer />
    </div>
  );
}

// COMPONENTE PRINCIPAL
export default function App() {
  return (
    <HelmetProvider>
      <Router>
        <AuthProvider>
          <WishlistProvider>       
            <CartProvider>
              <SearchProvider>
                <AppContent />
              </SearchProvider>
            </CartProvider>
          </WishlistProvider>       
        </AuthProvider>
      </Router>
    </HelmetProvider>
  );
}