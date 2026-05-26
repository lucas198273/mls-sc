import type {
  CartItem,
  CustomerData,
  PaymentPayload,
} from "./types";

export function buildCheckoutPayload(
  items: CartItem[],
  customer: CustomerData
): PaymentPayload {
  if (!items.length) throw new Error("Carrinho vazio");

  if (!customer.name || !customer.email) {
    throw new Error("Nome e email obrigatórios");
  }

  const sanitizedItems = items.map((item) => {
    let price = Number(item.unitPrice);
    if (isNaN(price) || price <= 0) price = 0.01;
    price = Number(price.toFixed(2));

    let quantity = Number(item.quantity);
    if (isNaN(quantity) || quantity <= 0) quantity = 1;

    let description = item.name;
    if (item.variation?.value) {
      description += ` (${item.variation.value})`;
    }

    return {
      description: description.substring(0, 200),
      quantity,
      unit_price: price, // ✅ EM REAIS (mantido)
    };
  });

  return {
    items: sanitizedItems,
    customer: {
      name: customer.name.trim(),
      email: customer.email.trim().toLowerCase(),
    },
    return_url:
      import.meta.env.VITE_CHECKOUT_RETURN_URL ||
      "https://sofisticadamoda.com.br/pagamento-concluido",
  };
}