// src/pages/PagamentoConcluido.tsx
import { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { getOrdersByEmail, type Order } from '../services/orderServices';
import { useAuth } from '../../context/AuthContext';
import { useGTM } from '../hooks/useGTM';
import { CheckCircle, Package, ArrowRight, CreditCard, ExternalLink, MessageCircle } from 'lucide-react';

function PagamentoConcluido() {
  const [searchParams] = useSearchParams();
  const { user } = useAuth();
  const { trackPurchase, trackCustomEvent } = useGTM();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [purchaseTracked, setPurchaseTracked] = useState(false);

  const orderNsuFromUrl = searchParams.get('order_nsu');
  const receiptUrlFromUrl = searchParams.get('receipt_url');
  const slugFromUrl = searchParams.get('slug');
  const captureMethodFromUrl = searchParams.get('capture_method');
  const transactionNsuFromUrl = searchParams.get('transaction_nsu');

  // Formatação de moeda
  const formatCurrency = (value: number) => {
    return value.toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    });
  };

  // Formatação de data
  const formatDate = (dateStr?: string) => {
    if (!dateStr) return '—';
    
    const date = new Date(dateStr);
    date.setHours(date.getHours() - 3);
    
    return date.toLocaleString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };
  
  const getPaymentMethodLabel = (method?: string) => {
    if (!method) return '—';
    const methods: Record<string, string> = {
      pix: 'PIX',
      credit_card: 'Cartão de Crédito',
      boleto: 'Boleto Bancário'
    };
    return methods[method] || method;
  };

  // 🔥 DISPARO 1: Tenta disparar IMEDIATAMENTE do localStorage (mais rápido)
  useEffect(() => {
    if (purchaseTracked) return;

    const localOrder = localStorage.getItem('current_order');
    console.log('🔍 [DEBUG] Verificando localStorage:', localOrder);

    if (localOrder && !purchaseTracked) {
      try {
        const order = JSON.parse(localOrder);
        console.log('🎯 [GTM] Disparando PURCHASE do localStorage para:', order.order_nsu);
        
        const items = order.items || [];
        
        trackPurchase({
          transaction_id: order.order_nsu,
          total: order.total,
          items: items.map((item: any) => ({
            item_id: item.id || item.item_id,
            item_name: item.name || item.item_name,
            item_category: item.category || 'default',
            price: Number(item.price) || 0,
            quantity: item.quantity || 1
          })),
          tax: 0,
          shipping: 0,
          coupon: order.cupom || '',
          affiliation: 'Sofisticada Moda'
        });
        
        trackCustomEvent('purchase_success_local', {
          event: 'purchase_success_local',
          transaction_id: order.order_nsu,
          value: order.total,
          source: 'localStorage'
        });
        
        setPurchaseTracked(true);
      } catch (err) {
        console.error('Erro ao processar localStorage:', err);
      }
    }
  }, [trackPurchase, trackCustomEvent, purchaseTracked]);

  useEffect(() => {
    const email = user?.email;

    if (!email) {
      setError('Usuário não autenticado.');
      setLoading(false);
      return;
    }

    setError(null);
    setLoading(true);

    async function fetchOrders() {
      try {
        const data = await getOrdersByEmail(email as string);
        const sorted = [...data].sort(
          (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
        );
        
        console.log('=== DADOS BRUTOS DO PEDIDO ===');
        sorted.forEach(order => {
          console.log(`Pedido ${order.order_nsu}: amount = ${order.amount}, status = ${order.status}`);
        });
        
        setOrders(sorted);
      } catch (err: any) {
        setError(err.message || 'Erro ao carregar pedidos');
      } finally {
        setLoading(false);
      }
    }

    fetchOrders();
  }, [user?.email]);

  // 🔥 DISPARO 2: Tenta disparar quando os pedidos são carregados
  useEffect(() => {
    if (purchaseTracked) return;
    
    const currentOrder = orderNsuFromUrl 
      ? orders.find((o) => o.order_nsu === orderNsuFromUrl)
      : orders[0];

    console.log('🔍 [DEBUG] Verificando pedido carregado:', {
      hasOrder: !!currentOrder,
      orderNsu: currentOrder?.order_nsu,
      status: currentOrder?.status,
      purchaseTracked
    });

    if (currentOrder && !purchaseTracked) {
      console.log('🎯 [GTM] Disparando PURCHASE para o pedido:', {
        transaction_id: currentOrder.order_nsu,
        total: currentOrder.amount,
        items_count: currentOrder.items?.length || 0,
        status: currentOrder.status
      });

      trackPurchase({
        transaction_id: currentOrder.order_nsu,
        total: currentOrder.amount,
        items: (currentOrder.items || []).map((item: any) => ({
          item_id: item.id || item.product_id,
          item_name: item.description || item.name,
          item_category: item.category || 'default',
          price: Number(item.price) || Number(item.unit_price) || 0,
          quantity: item.quantity || 1
        })),
        tax: 0,
        shipping: 0,
        coupon: '',
        affiliation: 'Sofisticada Moda'
      });

      trackCustomEvent('purchase_success_api', {
        event: 'purchase_success_api',
        transaction_id: currentOrder.order_nsu,
        value: currentOrder.amount,
        currency: 'BRL',
        payment_method: captureMethodFromUrl || 'unknown',
        user_logged_in: !!user,
        order_status: currentOrder.status
      });

      setPurchaseTracked(true);
      
      localStorage.removeItem('current_order');
      localStorage.removeItem('pending_checkout');
    }
  }, [orders, orderNsuFromUrl, purchaseTracked, trackPurchase, trackCustomEvent, user, captureMethodFromUrl]);

  // Loading
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#C9948B] mx-auto mb-4" />
          <p className="text-gray-500">Carregando informações do pedido...</p>
        </div>
      </div>
    );
  }

  // Error
  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
        <div className="bg-white border rounded-2xl p-8 text-center shadow-sm max-w-md">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-3xl text-red-500">!</span>
          </div>
          <p className="text-red-600 mb-4">{error}</p>
          <Link to="/" className="inline-block bg-[#C9948B] text-white px-6 py-3 rounded-lg hover:bg-[#B87A72] transition">
            Voltar para loja
          </Link>
        </div>
      </div>
    );
  }

  const highlightedOrder = orderNsuFromUrl
    ? orders.find((o) => o.order_nsu === orderNsuFromUrl)
    : orders[0];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Hero Success */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 text-center mb-6">
          <div className="w-20 h-20 mx-auto flex items-center justify-center rounded-full bg-green-100 mb-4">
            <CheckCircle size={40} className="text-green-600" />
          </div>
          
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
            Pagamento aprovado!
          </h1>
          
          <p className="text-gray-500">
            Seu pedido foi confirmado com sucesso.
          </p>

          <div className="flex flex-wrap gap-3 justify-center mt-6">
            <Link
              to="/meus-pedidos"
              className="inline-flex items-center gap-2 bg-[#C9948B] text-white px-6 py-3 rounded-xl font-semibold hover:bg-[#B87A72] transition shadow-sm"
            >
              <Package size={18} />
              Meus pedidos
            </Link>
            <Link
              to="/"
              className="inline-flex items-center gap-2 border border-gray-300 px-6 py-3 rounded-xl font-semibold hover:bg-gray-50 transition"
            >
              Continuar comprando
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>


        {/* Detalhes do Pagamento */}
        {(slugFromUrl || captureMethodFromUrl || transactionNsuFromUrl || receiptUrlFromUrl) && (
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-5 mb-6">
            <div className="flex items-center gap-2 mb-3">
              <CreditCard size={18} className="text-blue-600" />
              <h3 className="font-semibold text-blue-800">Detalhes da transação</h3>
            </div>
            <div className="grid sm:grid-cols-2 gap-3 text-sm">
              {slugFromUrl && (
                <div>
                  <p className="text-blue-600 text-xs">Fatura</p>
                  <p className="text-gray-700 font-mono text-xs">{slugFromUrl}</p>
                </div>
              )}
              {captureMethodFromUrl && (
                <div>
                  <p className="text-blue-600 text-xs">Método</p>
                  <p className="text-gray-700">{getPaymentMethodLabel(captureMethodFromUrl)}</p>
                </div>
              )}
              {transactionNsuFromUrl && (
                <div>
                  <p className="text-blue-600 text-xs">ID Transação</p>
                  <p className="text-gray-700 font-mono text-xs">{transactionNsuFromUrl}</p>
                </div>
              )}
              {receiptUrlFromUrl && (
                <div>
                  <p className="text-blue-600 text-xs">Comprovante</p>
                  <a href={receiptUrlFromUrl} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline text-sm inline-flex items-center gap-1">
                    Visualizar <ExternalLink size={12} />
                  </a>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Pedido Principal */}
        {highlightedOrder && (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 mb-6 overflow-hidden">
            <div className="bg-gradient-to-r from-gray-50 to-white p-5 border-b flex flex-wrap justify-between items-center gap-3">
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h2 className="font-bold text-gray-800">Pedido #{highlightedOrder.order_nsu}</h2>
                  <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                    highlightedOrder.status === 'paid'
                      ? 'bg-green-100 text-green-700'
                      : 'bg-yellow-100 text-yellow-700'
                  }`}>
                    {highlightedOrder.status === 'paid' ? 'Pago' : 'Pendente'}
                  </span>
                </div>
                <p className="text-xs text-gray-400 mt-1">
                  {formatDate(highlightedOrder.created_at)}
                </p>
              </div>
              <div className="text-right">
                <p className="text-xs text-gray-400">Total</p>
                <p className="text-xl font-bold text-[#C9948B]">{formatCurrency(highlightedOrder.amount)}</p>
              </div>
            </div>

            <div className="p-5">
              {highlightedOrder.items?.length > 0 && (
                <div>
                  <p className="text-sm font-medium text-gray-500 mb-3">Itens do pedido</p>
                  <div className="space-y-2">
                    {highlightedOrder.items.map((item: any, i: number) => {
                      const itemPrice = item.price || item.unit_price || 0;
                      const itemTotal = itemPrice * (item.quantity || 1);
                      const variationText = item.variation || [item.color, item.size].filter(Boolean).join(' - ');
                      
                      return (
                        <div key={i} className="flex justify-between items-center py-2 border-b border-gray-100 last:border-0">
                          <div className="flex-1">
                            <p className="font-medium text-gray-800 text-sm">{item.description || item.name}</p>
                            {variationText && <p className="text-xs text-gray-400">{variationText}</p>}
                            <p className="text-xs text-gray-400">Qtd: {item.quantity || 1}</p>
                          </div>
                          <div className="text-right">
                            <p className="text-sm font-semibold text-gray-800">
                              {formatCurrency(itemPrice)}
                            </p>
                            <p className="text-xs text-gray-400">
                              Total: {formatCurrency(itemTotal)}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Botão WhatsApp */}
        {highlightedOrder && (
          <div className="bg-green-50 border border-green-200 rounded-xl p-5 mb-6 text-center">
            <div className="flex items-center justify-center gap-3 mb-3">
              <MessageCircle size={24} className="text-green-600" />
              <h3 className="font-semibold text-green-800">Acompanhamento pelo WhatsApp</h3>
            </div>
            <p className="text-sm text-green-700 mb-4">
              Número do pedido: <strong>{highlightedOrder.order_nsu}</strong>
              <br />
              Valor: <strong>{formatCurrency(highlightedOrder.amount)}</strong>
            </p>
            <button
              onClick={() => {
                const msg = `Olá! Gostaria de acompanhar meu pedido #${highlightedOrder.order_nsu} no valor de ${formatCurrency(highlightedOrder.amount)}`;
                window.open(`https://wa.me/5531991683340?text=${encodeURIComponent(msg)}`, '_blank');
              }}
              className="inline-flex items-center gap-2 bg-green-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-green-700 transition"
            >
              <MessageCircle size={18} />
              Falar sobre o pedido #{highlightedOrder.order_nsu}
            </button>
          </div>
        )}

        {/* Histórico */}
        {orders.length > 1 && (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
            <h3 className="font-semibold text-gray-800 mb-4">Seus últimos pedidos</h3>
            <div className="space-y-2">
              {orders.slice(0, 5).map((order) => (
                <Link
                  key={order.id}
                  to={`/pagamento-concluido?order_nsu=${order.order_nsu}`}
                  className="flex justify-between items-center p-3 rounded-xl border border-gray-100 hover:border-[#C9948B] transition group"
                >
                  <div>
                    <p className="font-mono text-sm font-medium">#{order.order_nsu}</p>
                    <p className="text-xs text-gray-400">{formatDate(order.created_at)}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold">{formatCurrency(order.amount)}</p>
                    <p className={`text-xs ${order.status === 'paid' ? 'text-green-600' : 'text-yellow-600'}`}>
                      {order.status === 'paid' ? 'Pago' : 'Pendente'}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="text-center mt-8">
          <p className="text-xs text-gray-400">
            Em caso de dúvidas, entre em contato com nosso suporte.
          </p>
          <div className="flex justify-center gap-4 mt-2">
            <Link to="/politica-privacidade" className="text-xs text-gray-400 hover:text-[#C9948B] transition">
              Política de Privacidade
            </Link>
            <Link to="/termos-de-uso" className="text-xs text-gray-400 hover:text-[#C9948B] transition">
              Termos de Uso
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PagamentoConcluido;