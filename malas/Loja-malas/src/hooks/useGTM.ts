// src/hooks/useGTM.ts - VERSÃO FINAL LIMPA
import { useEffect, useCallback } from 'react';
import { 
  pushToGTM, 
  initGTMAutomation,
  gtmSearch,
  gtmApplyFilter,
  gtmSortProducts,
  gtmAddToCart,
  gtmRemoveFromCart,
  gtmBeginCheckout,
  gtmPurchase
} from '../lib/gtm';

export const useGTM = () => {
  // Mantém apenas a inicialização UMA vez
  useEffect(() => {
    if (!window._gtmInitialized) {
      window._gtmInitialized = true;
      initGTMAutomation();
    }
  }, []);

  // Eventos customizados
  const trackSearch = useCallback((term: string, results: number) => {
    gtmSearch(term, results);
  }, []);

  const trackFilter = useCallback((type: string, value: string, category?: string) => {
    gtmApplyFilter({ type, value, category });
  }, []);

  const trackSort = useCallback((sortBy: string) => {
    gtmSortProducts(sortBy);
  }, []);

  const trackAddToCart = useCallback((item: any) => {
    gtmAddToCart(item);
  }, []);

  const trackRemoveFromCart = useCallback((item: any) => {
    gtmRemoveFromCart(item);
  }, []);

  const trackBeginCheckout = useCallback((items: any[], total: number) => {
    gtmBeginCheckout(items, total);
  }, []);

  const trackPurchase = useCallback((order: any) => {
    gtmPurchase(order);
  }, []);

  const trackCustomEvent = useCallback((eventName: string, data?: any) => {
    pushToGTM({ event: eventName, ...data });
  }, []);

  return {
    trackSearch,
    trackFilter,
    trackSort,
    trackAddToCart,
    trackRemoveFromCart,
    trackBeginCheckout,
    trackPurchase,
    trackCustomEvent
  };
};

declare global {
  interface Window {
    _gtmInitialized?: boolean;
  }
}