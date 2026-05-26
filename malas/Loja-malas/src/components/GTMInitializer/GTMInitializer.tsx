// src/components/GTMInitializer.tsx
import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { useGTM } from '../../hooks/useGTM';
import { pushToGTM } from '../../lib/gtm';

export function GTMInitializer() {
  const { trackCustomEvent } = useGTM();
  const location = useLocation();
  const lastPathRef = useRef<string>('');
  const initialized = useRef(false);

  // 🔥 PAGE VIEW - ÚNICO LUGAR QUE DISPARA
  useEffect(() => {
    const currentPath = location.pathname + location.search;
    
    if (lastPathRef.current !== currentPath) {
      lastPathRef.current = currentPath;
      
      // Dispara o page_view
      pushToGTM({
        event: 'page_view',
        page_title: document.title,
        page_path: location.pathname,
        page_search: location.search,
        page_category: getPageCategory(location.pathname)
      });
    }
  }, [location.pathname, location.search]);

  // Eventos de inicialização (executa apenas uma vez)
  useEffect(() => {
    if (initialized.current) return;
    initialized.current = true;

    // Evento de primeiro acesso
    const hasTrackedFirstVisit = sessionStorage.getItem('gtm_first_visit_tracked');
    
    if (!hasTrackedFirstVisit) {
      trackCustomEvent('first_visit', {
        timestamp: new Date().toISOString(),
        referrer: document.referrer || 'direct',
        screen_width: window.innerWidth,
        screen_height: window.innerHeight,
        user_agent: navigator.userAgent
      });
      sessionStorage.setItem('gtm_first_visit_tracked', 'true');
    }

    // Verifica se usuário está logado
    const user = localStorage.getItem('user');
    if (user && !sessionStorage.getItem('gtm_user_logged_tracked')) {
      try {
        const userData = JSON.parse(user);
        trackCustomEvent('user_logged_in_identified', {
          user_id: userData.id,
          user_email_hash: btoa(userData.email || '').substring(0, 20)
        });
        sessionStorage.setItem('gtm_user_logged_tracked', 'true');
      } catch (e) {}
    }

    // Scroll depth tracking
    let maxScroll = 0;
    let ticking = false;
    
    const handleScroll = () => {
      if (ticking) return;
      ticking = true;
      
      requestAnimationFrame(() => {
        const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
        if (scrollHeight > 0) {
          const percent = (window.scrollY / scrollHeight) * 100;
          
          if (percent >= 25 && maxScroll < 25) {
            maxScroll = 25;
            trackCustomEvent('scroll_depth', { depth: 25 });
          } else if (percent >= 50 && maxScroll < 50) {
            maxScroll = 50;
            trackCustomEvent('scroll_depth', { depth: 50 });
          } else if (percent >= 75 && maxScroll < 75) {
            maxScroll = 75;
            trackCustomEvent('scroll_depth', { depth: 75 });
          } else if (percent >= 99 && maxScroll < 100) {
            maxScroll = 100;
            trackCustomEvent('scroll_depth', { depth: 100 });
          }
        }
        ticking = false;
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    
    // Exit intent
    let exitTriggered = false;
    const handleExit = (e: MouseEvent) => {
      if (!exitTriggered && e.clientY <= 0) {
        exitTriggered = true;
        trackCustomEvent('exit_intent');
      }
    };
    document.addEventListener('mouseleave', handleExit);

    // Time on site
    let startTime = Date.now();
    const handleBeforeUnload = () => {
      const timeSpent = Math.floor((Date.now() - startTime) / 1000);
      if (timeSpent >= 30) {
        trackCustomEvent('time_on_site', { seconds: timeSpent });
      }
    };
    window.addEventListener('beforeunload', handleBeforeUnload);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('mouseleave', handleExit);
      window.removeEventListener('beforeunload', handleBeforeUnload);
    };
  }, [trackCustomEvent]);

  return null;
}

function getPageCategory(path: string): string {
  if (path.includes('/catalogo')) return 'catalog';
  if (path.includes('/produto')) return 'product';
  if (path.includes('/carrinho')) return 'cart';
  if (path.includes('/checkout')) return 'checkout';
  if (path.includes('/shopee')) return 'shopee';
  if (path.includes('/favoritos')) return 'wishlist';
  if (path.includes('/meus-pedidos')) return 'orders';
  if (path.includes('/login')) return 'login';
  if (path.includes('/register')) return 'register';
  return 'general';
}