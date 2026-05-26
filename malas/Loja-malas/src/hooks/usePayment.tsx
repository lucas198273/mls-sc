// src/hooks/usePayment.tsx
import { useState, useCallback } from 'react';
import { createPayment, type PaymentRequest, type PaymentResponse } from '../services/Payment';

interface UsePaymentReturn {
  loading: boolean;
  error: string | null;
  paymentLink: string | null;
  paymentData: PaymentResponse | null;
  processPayment: (data: PaymentRequest) => Promise<PaymentResponse | null>;
  resetPayment: () => void;
}

export function usePayment(): UsePaymentReturn {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [paymentLink, setPaymentLink] = useState<string | null>(null);
  const [paymentData, setPaymentData] = useState<PaymentResponse | null>(null);

  const processPayment = useCallback(async (data: PaymentRequest): Promise<PaymentResponse | null> => {
    setLoading(true);
    setError(null);

    try {
      const result = await createPayment(data);
      
      // 🔥 CORRIGIDO: usa payment_link em vez de link
      setPaymentLink(result.payment_link);
      setPaymentData(result);
      
      return result;
    } catch (err: any) {
      const message = err.message || 'Erro ao processar pagamento';
      setError(message);
      console.error('❌ Erro no pagamento:', err);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const resetPayment = useCallback(() => {
    setError(null);
    setPaymentLink(null);
    setPaymentData(null);
    setLoading(false);
  }, []);

  return { 
    loading, 
    error, 
    paymentLink, 
    paymentData, 
    processPayment, 
    resetPayment 
  };
}