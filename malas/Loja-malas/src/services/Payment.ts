// src/services/Payment.ts

const API_URL =
  import.meta.env.VITE_PAYMENT_API_URL;

// ⏱ Timeout helper
function fetchWithTimeout(url: string, options: RequestInit, timeout = 10000) {
  return Promise.race([
    fetch(url, options),
    new Promise<Response>((_, reject) =>
      setTimeout(() => reject(new Error("Timeout na requisição")), timeout)
    ),
  ]);
}

export interface PaymentRequest {
  items: Array<{
    description: string;
    quantity: number;
    unit_price: number;
  }>;
  customer: {
    name: string;
    email: string;
  };
  return_url?: string;
}

export interface PaymentResponse {
  success: boolean;
  payment_link: string;
  order_nsu: string;
  total: string;
}

export async function createPayment(
  data: PaymentRequest
): Promise<PaymentResponse> {
  // 🔒 Validação básica antes de enviar
  if (!data.items?.length) {
    throw new Error("Carrinho vazio");
  }

  if (!data.customer?.email || !data.customer?.name) {
    throw new Error("Dados do cliente inválidos");
  }

  console.log("💳 Enviando para API:", data);

  try {
    const response = await fetchWithTimeout(
      `${API_URL}/api/payments/create`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      },
      15000 // 15s timeout
    );

    const result = await response.json().catch(() => ({}));

    if (!response.ok) {
      console.error("❌ Erro API:", result);
      throw new Error(result?.error || `Erro ${response.status}`);
    }

    // 🔒 Validação da resposta
    if (!result?.payment_link) {
      console.error("❌ Resposta inválida:", result);
      throw new Error("API não retornou link de pagamento");
    }

    console.log("✅ Pagamento criado:", result);

    return result as PaymentResponse;
  } catch (error: any) {
    console.error("❌ Falha no pagamento:", error.message);
    throw new Error(error.message || "Erro ao processar pagamento");
  }
}

export async function checkPaymentStatus(): Promise<{
  status: "connected" | "disconnected";
  latency_ms: number;
}> {
  const start = Date.now();

  try {
    const response = await fetchWithTimeout(`${API_URL}/health`, {}, 5000);

    const latency = Date.now() - start;

    if (!response.ok) {
      throw new Error(`Erro ${response.status}`);
    }

    return {
      status: "connected",
      latency_ms: latency,
    };
  } catch (error) {
    console.error("❌ API offline:", error);

    return {
      status: "disconnected",
      latency_ms: Date.now() - start,
    };
  }
}