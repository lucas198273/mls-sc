// src/services/orderService.ts
const API_URL = import.meta.env.VITE_PAYMENT_API_URL;

export interface Order {
  id: number;
  order_nsu: string;
  slug?: string;
  amount: number;
  status: string;
  payment_method?: string;
  customer_name?: string;
  customer_email?: string;
  items: any[];
  paid_at?: string;
  paid_amount?: number;
  transaction_nsu?: string;
  receipt_url?: string;
  created_at: string;
}

export async function getOrdersByEmail(email: string): Promise<Order[]> {
  const response = await fetch(`${API_URL}/api/payments/orders/${encodeURIComponent(email)}`);
  if (!response.ok) {
    throw new Error('Erro ao buscar pedidos');
  }
  const data = await response.json();
  return data.pedidos; // { success: true, pedidos: [] }
}