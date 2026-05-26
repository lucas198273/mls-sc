// src/pages/CartPage.tsx
"use client";

import { useState, useMemo, useCallback, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  Trash2,
  Tag,
  MessageSquare,
  CreditCard,
  Loader,
  ShoppingBag,
  CheckCircle,
  XCircle,
} from "lucide-react";
import { toast } from "react-toastify";
import { useCart } from "../../context/CartContext";
import { usePayment } from "../hooks/usePayment";
import { useAuth } from "../../context/AuthContext";
import { useGTM } from "../hooks/useGTM";
import LoginRequiredModal from "../components/LoginRequiredModal/LoginRequiredModal";

const theme = {
  rosaSuave: "#D4AF37/30",
  rosaDestaque: "#D4AF37",
  rosaVibrante: "#C99F2E",
  roseGold: "#D4AF37",
  preto: "#3B0D16",
  branco: "#FFFFFF",
  cinzaClaro: "#EDE6DA",
};

export default function CartPage() {
  const { user } = useAuth();
  const cart = useCart();
  const { loading: paymentLoading, error: paymentError, processPayment } = usePayment();
  const { trackAddToCart, trackRemoveFromCart, trackBeginCheckout, trackCustomEvent } = useGTM();

  const [cupom, setCupom] = useState("");
  const [observacao, setObservacao] = useState("");
  const [localError, setLocalError] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [checkoutTracked, setCheckoutTracked] = useState(false);

  if (!cart?.items || !Array.isArray(cart.items)) {
    return <CartError />;
  }

  const { items, total, incrementQuantity, decrementQuantity, removeItem, clearCart, prepareCheckout } = cart;

  const subtotal = useMemo(() => Number(total.toFixed(2)), [total]);
  const shipping = 0;
  const totalComFrete = useMemo(() => subtotal + shipping, [subtotal, shipping]);

  // 🔥 GTM: Track begin_checkout quando a página carrega com itens
  useEffect(() => {
    if (items.length > 0 && !checkoutTracked) {
      const checkoutItems = items.map((item: any) => ({
        item_id: item.id,
        item_name: item.name,
        item_category: item.category || 'default',
        price: Number(item.unitPrice),
        quantity: item.quantity,
        item_variant: item.variation?.value || null
      }));
      
      trackBeginCheckout(checkoutItems, totalComFrete);
      setCheckoutTracked(true);
    }
  }, [items, totalComFrete, trackBeginCheckout, checkoutTracked]);

  const generateOrderId = useCallback(() => `ORDER-${Date.now()}-${Math.random().toString(36).substring(2, 8).toUpperCase()}`, []);

  // 🔥 GTM: Track clique no botão COMPRAR (Pagar)
  const trackPurchaseClick = useCallback(() => {
    const checkoutItems = items.map((item: any) => ({
      item_id: item.id,
      item_name: item.name,
      item_category: item.category || 'default',
      price: Number(item.unitPrice),
      quantity: item.quantity,
      item_variant: item.variation?.value || null
    }));

    trackCustomEvent('begin_checkout_click', {
      event: 'begin_checkout_click',
      ecommerce: {
        items: checkoutItems,
        value: totalComFrete,
        currency: 'BRL',
        coupon: cupom.trim() || null,
        payment_method: 'credit_card_pix'
      },
      user_logged_in: !!user,
      has_observation: !!observacao.trim()
    });
  }, [items, totalComFrete, cupom, observacao, user, trackCustomEvent]);

  // 🔥 GTM: Track clique no botão WHATSAPP
  const trackWhatsAppClick = useCallback(() => {
    const checkoutItems = items.map((item: any) => ({
      item_id: item.id,
      item_name: item.name,
      price: Number(item.unitPrice),
      quantity: item.quantity
    }));

    trackCustomEvent('whatsapp_checkout_click', {
      event: 'whatsapp_checkout_click',
      ecommerce: {
        items: checkoutItems,
        value: totalComFrete,
        currency: 'BRL'
      },
      user_logged_in: !!user,
      has_observation: !!observacao.trim(),
      has_coupon: !!cupom.trim()
    });
  }, [items, totalComFrete, user, observacao, cupom, trackCustomEvent]);

  // 🔥 GTM: Track when coupon is applied
  const trackCouponApplied = useCallback(() => {
    trackCustomEvent('coupon_applied', {
      event: 'coupon_applied',
      coupon_code: cupom.trim(),
      cart_value: totalComFrete
    });
  }, [cupom, totalComFrete, trackCustomEvent]);

  const handlePayment = useCallback(async () => {
    if (!items.length) {
      toast.warning("Seu carrinho está vazio!");
      return;
    }

    if (!user) {
      trackCustomEvent('checkout_login_required', {
        event: 'checkout_login_required',
        cart_value: totalComFrete,
        items_count: items.length
      });
      setShowLoginModal(true);
      return;
    }

    // 🔥 GTM: Track checkout click
    trackPurchaseClick();

    const nome = user.name || user.email?.split('@')[0] || "Cliente";
    const email = user.email;

    if (!email) {
      toast.error("Não foi possível obter seu email. Tente fazer login novamente.");
      return;
    }

    setIsProcessing(true);
    setLocalError(null);
    const orderId = generateOrderId();

    try {
      const checkoutData = prepareCheckout({ name: nome, email });

      console.log("📦 Payload enviado para backend:", JSON.stringify(checkoutData, null, 2));

      toast.info("Gerando link de pagamento seguro...", { autoClose: 2500 });

      const result = await processPayment(checkoutData);

      if (!result?.payment_link) {
        throw new Error("Link de pagamento não retornado");
      }

      localStorage.setItem(
        "current_order",
        JSON.stringify({
          order_nsu: result.order_nsu || orderId,
          link: result.payment_link,
          total: totalComFrete,
          itemsCount: items.length,
          customer: { name: nome, email },
          observacao: observacao.trim() || null,
          cupom: cupom.trim() || null,
          timestamp: Date.now(),
        })
      );

      if (observacao.trim()) {
        localStorage.setItem(`note_${orderId}`, observacao.trim());
      }

      if (cupom.trim()) {
        localStorage.setItem(`coupon_${orderId}`, cupom.trim());
      }

      window.location.href = result.payment_link;
    } catch (err: any) {
      const msg = err.message || "Falha ao gerar o pagamento. Tente novamente.";
      setLocalError(msg);
      toast.error(msg, { autoClose: 6000 });
      
      // 🔥 GTM: Track checkout error
      trackCustomEvent('checkout_error', {
        event: 'checkout_error',
        error_message: msg,
        cart_value: totalComFrete
      });
    } finally {
      setIsProcessing(false);
    }
  }, [items, user, prepareCheckout, processPayment, generateOrderId, totalComFrete, observacao, cupom, trackPurchaseClick, trackCustomEvent]);

  const handleWhatsApp = useCallback(() => {
    if (!items.length) {
      toast.warning("Carrinho vazio!");
      return;
    }

    if (!user) {
      trackCustomEvent('whatsapp_login_required', {
        event: 'whatsapp_login_required',
        cart_value: totalComFrete,
        items_count: items.length
      });
      setShowLoginModal(true);
      return;
    }

    // 🔥 GTM: Track WhatsApp click
    trackWhatsAppClick();

    const nome = user.name || user.email?.split('@')[0] || "Cliente";
    const email = user.email;

    const lines = items.map((item: any) => {
      const subtotalItem = Number(item.unitPrice) * item.quantity;
      let line = `• ${item.quantity}x ${item.name}`;
      if (item.variation) line += ` (${item.variation.value})`;
      line += ` - R$ ${subtotalItem.toFixed(2)}`;
      return line;
    });

    if (observacao.trim()) lines.push(`\n📝 Obs: ${observacao.trim()}`);
    if (cupom.trim()) lines.push(`\n🏷️ Cupom: ${cupom.trim()}`);
    lines.push(`\n👤 Nome: ${nome}`);
    lines.push(`\n📧 Email: ${email}`);
    lines.push(`\n💰 Total: R$ ${totalComFrete.toFixed(2)}`);

    const msg = encodeURIComponent(
      `🛍️ *NOVO PEDIDO*\n\n${lines.join("\n")}\n\n---\n🔗 Gerar link de pagamento para finalizar a compra.`
    );

    window.open(`https://wa.me/5531991683340?text=${msg}`, "_blank");
    toast.success("Abrindo WhatsApp...");
  }, [items, user, observacao, cupom, totalComFrete, trackWhatsAppClick, trackCustomEvent]);

  const aplicarCupom = useCallback(() => {
    if (!cupom.trim()) return;
    toast.success(`Cupom "${cupom}" aplicado!`);
    trackCouponApplied();
    setCupom("");
  }, [cupom, trackCouponApplied]);

  const limparCarrinho = useCallback(() => {
    if (window.confirm("Deseja limpar todo o carrinho?")) {
      clearCart();
      trackCustomEvent('clear_cart', {
        event: 'clear_cart',
        items_removed: items.length,
        cart_value: totalComFrete
      });
      toast.info("Carrinho limpo!");
    }
  }, [clearCart, items.length, totalComFrete, trackCustomEvent]);

  // 🔥 GTM: Track remove from cart
  const handleRemoveItem = useCallback((item: any) => {
    const itemData = {
      id: item.id,
      name: item.name,
      price: Number(item.unitPrice),
      quantity: item.quantity,
      category: item.category || 'default',
      variant: item.variation?.value || null
    };
    trackRemoveFromCart(itemData);
    removeItem(item);
    toast.info(`${item.name} removido do carrinho`);
  }, [trackRemoveFromCart, removeItem]);

  // 🔥 GTM: Track add to cart (when incrementing)
  const handleIncrement = useCallback((item: any) => {
    const itemData = {
      id: item.id,
      name: item.name,
      price: Number(item.unitPrice),
      quantity: 1,
      category: item.category || 'default',
      variant: item.variation?.value || null
    };
    trackAddToCart(itemData);
    incrementQuantity(item);
  }, [trackAddToCart, incrementQuantity]);

  // 🔥 GTM: Track remove from cart (when decrementing to zero triggers remove)
  const handleDecrement = useCallback((item: any) => {
    if (item.quantity <= 1) {
      // Will be removed, track as remove
      const itemData = {
        id: item.id,
        name: item.name,
        price: Number(item.unitPrice),
        quantity: 1,
        category: item.category || 'default',
        variant: item.variation?.value || null
      };
      trackRemoveFromCart(itemData);
    }
    decrementQuantity(item);
  }, [trackRemoveFromCart, decrementQuantity]);

  if (!items.length) {
    return <EmptyCart />;
  }

  return (
    <>
      <LoginRequiredModal 
        isOpen={showLoginModal} 
        onClose={() => setShowLoginModal(false)} 
      />

      <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8 bg-[#EDE6DA]">
        <div className="max-w-7xl mx-auto mt-10">
          {/* HEADER */}
          <header className="mb-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <h1 className="text-3xl md:text-4xl font-bold text-[#3B0D16]">Meu Carrinho</h1>
            <div className="flex items-center gap-4">
              <span className="px-4 py-2 rounded-full text-sm font-medium bg-[#D4AF37]/20 text-[#3B0D16]">
                {items.length} {items.length === 1 ? "item" : "itens"}
              </span>
              <button
                onClick={limparCarrinho}
                className="text-sm text-[#D4AF37] hover:underline"
              >
                Limpar tudo
              </button>
            </div>
          </header>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 xl:gap-12">
            {/* ITEMS SECTION */}
            <section className="lg:col-span-2 space-y-6">
              <div className="bg-white rounded-2xl shadow-sm border border-[#D4AF37]/20 overflow-hidden">
                {items.map((item: any) => (
                  <CartItemRow
                    key={`${item.id}-${item.variation?.value ?? "default"}`}
                    item={item}
                    onIncrement={() => handleIncrement(item)}
                    onDecrement={() => handleDecrement(item)}
                    onRemove={() => handleRemoveItem(item)}
                    theme={theme}
                  />
                ))}
              </div>

              {/* EXTRAS */}
              <div className="bg-white rounded-2xl shadow-sm p-6 border border-[#D4AF37]/20 space-y-6">
                <CupomSection cupom={cupom} setCupom={setCupom} aplicarCupom={aplicarCupom} />
                <ObservacaoSection observacao={observacao} setObservacao={setObservacao} />

                {/* CUSTOMER INFO */}
                <div className="pt-4 border-t border-[#D4AF37]/20 space-y-5">
                  <h3 className="text-lg font-semibold text-[#3B0D16]">Informações do comprador</h3>
                  <div className="space-y-2 text-[#5A1522]/80">
                    <p><strong>Nome:</strong> {user?.name || user?.email?.split("@")[0] || "Cliente"}</p>
                    <p><strong>Email:</strong> {user?.email || "Não informado"}</p>
                    <p className="text-xs text-[#5A1522]/50 mt-1">Os dados serão usados para faturamento e contato.</p>
                  </div>
                </div>
              </div>
            </section>

            {/* SUMMARY ASIDE */}
            <aside className="lg:col-span-1">
              <div className="bg-white rounded-2xl shadow-sm p-6 border border-[#D4AF37]/20 sticky top-8">
                <h2 className="text-xl font-bold mb-6 text-[#3B0D16]">Resumo do Pedido</h2>

                <OrderSummary 
                  subtotal={subtotal} 
                  shipping={shipping} 
                  total={totalComFrete}
                  cupom={cupom} 
                  theme={theme} 
                />

                {/* ERRORS */}
                {(localError || paymentError) && (
                  <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-sm text-red-700 flex items-center gap-2">
                    <XCircle size={16} />
                    {localError || paymentError}
                  </div>
                )}

                {/* BUTTONS */}
                <div className="space-y-3 mt-6">
                  <button
                    onClick={handlePayment}
                    disabled={isProcessing || paymentLoading || !items.length}
                    className={`w-full py-4 rounded-xl font-semibold text-lg transition-all flex items-center justify-center gap-2 shadow-lg ${
                      isProcessing || paymentLoading
                        ? "bg-gray-400 cursor-not-allowed text-white"
                        : "bg-[#D4AF37] hover:bg-[#C99F2E] text-[#3B0D16] hover:scale-[1.02] active:scale-[0.98]"
                    }`}
                  >
                    {isProcessing || paymentLoading ? (
                      <>
                        <Loader className="animate-spin" size={20} />
                        Processando...
                      </>
                    ) : (
                      <>
                        <CreditCard size={20} />
                        Pagar com Cartão / Pix
                      </>
                    )}
                  </button>

                  <button
                    onClick={handleWhatsApp}
                    disabled={isProcessing}
                    className={`w-full py-4 rounded-xl font-semibold text-lg transition-all border-2 flex items-center justify-center gap-2 ${
                      isProcessing
                        ? "opacity-50 cursor-not-allowed"
                        : "border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37]/10 hover:scale-[1.02] active:scale-[0.98]"
                    }`}
                  >
                    <MessageSquare size={20} />
                    Enviar para WhatsApp
                  </button>
                </div>

                <p className="text-center text-sm text-[#5A1522]/60 mt-6 flex items-center justify-center gap-1">
                  <CheckCircle size={14} className="text-green-500" />
                  Compra 100% segura
                </p>

                <Link to="/" className="block text-center text-sm mt-4 text-[#D4AF37] hover:underline transition">
                  ← Continuar comprando
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </>
  );
}

// ===================== COMPONENTES AUXILIARES =====================

function CartError() {
  return (
    <div className="min-h-screen flex items-center justify-center p-6 text-lg font-medium bg-[#EDE6DA]">
      <div className="text-center">
        <span className="text-6xl mb-4 block">🛒</span>
        <p className="text-[#D4AF37]">Erro ao carregar o carrinho. Tente novamente mais tarde.</p>
      </div>
    </div>
  );
}

function EmptyCart() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 text-center bg-[#EDE6DA]">
      <div className="bg-white p-12 rounded-3xl shadow-lg max-w-md border border-[#D4AF37]/20">
        <ShoppingBag size={80} className="mx-auto mb-6 text-[#D4AF37]" />
        <h2 className="text-3xl font-bold mb-3 text-[#3B0D16]">Seu carrinho está vazio</h2>
        <p className="mb-8 text-[#5A1522]/60">Que tal dar uma olhada em nossos produtos?</p>
        <Link
          to="/"
          className="inline-block px-8 py-4 rounded-full font-semibold transition-all hover:scale-105 shadow-md"
          style={{
            background: "linear-gradient(135deg, #D4AF37 0%, #C99F2E 100%)",
            color: "#3B0D16"
          }}
        >
          Continuar comprando
        </Link>
      </div>
    </div>
  );
}

function CartItemRow({ item, onIncrement, onDecrement, onRemove }: any) {
  const price = Number(item.unitPrice) || 0;
  const qty = item.quantity || 1;
  const itemTotal = price * qty;

  return (
    <div
      className="p-5 sm:p-6 flex flex-col sm:flex-row gap-5 border-b last:border-b-0 hover:bg-[#EDE6DA]/30 transition"
      style={{ borderColor: "#D4AF37/20" }}
    >
      <div
        className="w-28 h-28 sm:w-32 sm:h-32 flex-shrink-0 rounded-lg overflow-hidden border-2"
        style={{ borderColor: "#D4AF37/30" }}
      >
        <img
          src={item.imageUrl || "/placeholder-product.jpg"}
          alt={item.name}
          className="w-full h-full object-cover"
          loading="lazy"
          onError={(e) => (e.currentTarget.src = "/placeholder-product.jpg")}
        />
      </div>

      <div className="flex-1 min-w-0">
        <h3 className="font-semibold text-lg mb-1 text-[#3B0D16]">{item.name}</h3>
        {item.variation && (
          <p className="text-sm mb-2 text-[#D4AF37]">
            {item.variation.label}: {item.variation.value}
          </p>
        )}
        <p className="text-sm mb-3 text-[#5A1522]/60">R$ {price.toFixed(2)} / un</p>

        <div className="flex items-center gap-6">
          <div className="flex items-center rounded-lg overflow-hidden border" style={{ borderColor: "#D4AF37/30" }}>
            <button
              onClick={onDecrement}
              disabled={qty <= 1}
              aria-label="Diminuir quantidade"
              className="w-10 h-10 flex items-center justify-center hover:bg-[#D4AF37]/10 disabled:opacity-50 transition"
              style={{ backgroundColor: "#D4AF37/20", color: "#3B0D16" }}
            >
              −
            </button>
            <span className="w-12 text-center font-medium text-[#3B0D16]">{qty}</span>
            <button
              onClick={onIncrement}
              aria-label="Aumentar quantidade"
              className="w-10 h-10 flex items-center justify-center hover:bg-[#D4AF37]/10 transition"
              style={{ backgroundColor: "#D4AF37/20", color: "#3B0D16" }}
            >
              +
            </button>
          </div>

          <button
            onClick={onRemove}
            className="flex items-center gap-1 text-sm font-medium text-[#D4AF37] hover:opacity-80 transition"
          >
            <Trash2 size={16} />
            Remover
          </button>
        </div>
      </div>

      <div className="text-right font-bold text-lg self-center text-[#D4AF37] whitespace-nowrap">
        R$ {itemTotal.toFixed(2)}
      </div>
    </div>
  );
}

function CupomSection({ cupom, setCupom, aplicarCupom }: any) {
  return (
    <div>
      <label className="flex items-center gap-2 text-sm font-medium mb-2 text-[#3B0D16]">
        <Tag size={16} className="text-[#D4AF37]" />
        Cupom de desconto
      </label>
      <div className="flex gap-3">
        <input
          type="text"
          value={cupom}
          onChange={(e) => setCupom(e.target.value.toUpperCase())}
          placeholder="Digite seu cupom"
          className="flex-1 px-4 py-3 rounded-lg border border-[#D4AF37]/30 outline-none focus:ring-2 focus:ring-[#D4AF37] transition text-[#3B0D16] placeholder:text-[#5A1522]/40"
        />
        <button
          onClick={aplicarCupom}
          disabled={!cupom.trim()}
          className="px-6 py-3 rounded-lg font-medium transition disabled:opacity-50 disabled:cursor-not-allowed"
          style={{
            background: "linear-gradient(135deg, #D4AF37 0%, #C99F2E 100%)",
            color: "#3B0D16"
          }}
        >
          Aplicar
        </button>
      </div>
    </div>
  );
}

function ObservacaoSection({ observacao, setObservacao }: any) {
  return (
    <div>
      <label className="flex items-center gap-2 text-sm font-medium mb-2 text-[#3B0D16]">
        <MessageSquare size={16} className="text-[#D4AF37]" />
        Observação
      </label>
      <textarea
        value={observacao}
        onChange={(e) => setObservacao(e.target.value)}
        rows={3}
        placeholder="Ex: trocar tamanho, embrulhar para presente, horário de entrega..."
        className="w-full px-4 py-3 rounded-lg border border-[#D4AF37]/30 outline-none focus:ring-2 focus:ring-[#D4AF37] transition resize-none text-[#3B0D16] placeholder:text-[#5A1522]/40"
      />
    </div>
  );
}

function OrderSummary({ subtotal, total, cupom }: any) {
  return (
    <>
      <div className="space-y-4 pb-6 border-b" style={{ borderColor: "#D4AF37/20" }}>
        <div className="flex justify-between text-[#5A1522]/80">
          <span>Subtotal</span>
          <span className="font-medium">R$ {subtotal.toFixed(2)}</span>
        </div>
        <div className="flex justify-between text-[#5A1522]/80">
          <span>Frete</span>
          <span className="font-medium text-green-600">Grátis</span>
        </div>
        {cupom && (
          <div className="flex justify-between text-sm text-[#5A1522]/60">
            <span>Cupom aplicado</span>
            <span className="font-medium text-[#D4AF37]">{cupom}</span>
          </div>
        )}
      </div>

      <div className="flex justify-between items-center py-6 text-xl font-bold">
        <span className="text-[#3B0D16]">Total</span>
        <span className="text-[#D4AF37]">R$ {total.toFixed(2)}</span>
      </div>
    </>
  );
}