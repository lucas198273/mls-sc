// src/pages/MeusPedidos.tsx
import { useEffect, useState, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { getOrdersByEmail, type Order } from '../services/orderServices';
import { useAuth } from '../../context/AuthContext';
import { Package, ArrowLeft, FileText, ExternalLink, Clock, CheckCircle, AlertCircle } from 'lucide-react';

// ============================================
// COMPONENTES UI
// ============================================
const StatusBadge = ({ status }: { status: string }) => {
  const config: Record<string, { label: string; className: string }> = {
    pending: { label: 'Pendente', className: 'bg-yellow-100 text-yellow-800' },
    paid: { label: 'Pago', className: 'bg-green-100 text-green-800' },
    canceled: { label: 'Cancelado', className: 'bg-red-100 text-red-800' },
  };
  const { label, className } = config[status] || { label: status, className: 'bg-gray-100' };
  return <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${className}`}>{label}</span>;
};

const LoadingSkeleton = () => (
  <div className="min-h-screen bg-[#EDE6DA] p-4">
    <div className="max-w-5xl mx-auto space-y-4">
      <div className="h-20 bg-white rounded-2xl animate-pulse" />
      <div className="grid gap-4">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="h-64 bg-white rounded-2xl animate-pulse" />
        ))}
      </div>
    </div>
  </div>
);

// ============================================
// COMPONENTE PRINCIPAL
// ============================================
export default function MeusPedidos() {
  const { user } = useAuth();
  const [searchParams] = useSearchParams();
  const highlightOrderNsu = searchParams.get('order_nsu');

  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // 🔥 CORRIGIDO: Valor já vem em REAIS do banco
  const formatCurrency = (value: number) => {
    return value.toLocaleString('pt-BR', { 
      style: 'currency', 
      currency: 'BRL' 
    });
  };
const formatDate = (dateStr?: string) => {
  if (!dateStr) return '—';
  
  try {
    const date = new Date(dateStr);
    if (isNaN(date.getTime())) return '—';
    
    // Subtrai 3 horas para converter para horário de Brasília (UTC-3)
    const brasiliaDate = new Date(date.getTime() - (3 * 60 * 60 * 1000));
    
    return brasiliaDate.toLocaleString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  } catch (error) {
    return '—';
  }
};

  // Extrai itens do JSONB
  const extractItems = (items: any): any[] => {
    if (!items) return [];
    if (Array.isArray(items)) return items;
    if (typeof items === 'string') {
      try { return JSON.parse(items); } catch { return []; }
    }
    return [];
  };

  // Buscar pedidos
  useEffect(() => {
    const email = user?.email;
    if (!email) {
      setError('Usuário não autenticado. Faça login para ver seus pedidos.');
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);

    const fetchOrders = async () => {
      try {
        const data = await getOrdersByEmail(email);
        const sorted = [...data].sort(
          (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
        );
        setOrders(sorted);
      } catch (err: any) {
        console.error('Erro ao carregar pedidos:', err);
        setError(err.message || 'Erro ao carregar pedidos');
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [user?.email]);

  const { pendingOrders, completedOrders } = useMemo(() => ({
    pendingOrders: orders.filter(o => o.status === 'pending'),
    completedOrders: orders.filter(o => o.status === 'paid')
  }), [orders]);

  if (loading) return <LoadingSkeleton />;

  if (error) {
    return (
      <div className="min-h-screen bg-[#EDE6DA] flex items-center justify-center px-4">
        <div className="max-w-md w-full bg-white rounded-2xl shadow-lg p-8 text-center border border-[#D4AF37]/20">
          <AlertCircle size={32} className="text-red-500 mx-auto mb-4" />
          <p className="text-red-600 font-medium mb-6">{error}</p>
          <Link to="/" className="inline-block bg-[#3B0D16] text-[#F3E9DA] px-6 py-2.5 rounded-lg hover:bg-[#5A1522] transition">
            Voltar para a loja
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#EDE6DA] to-[#F3E9DA] py-12 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-wrap justify-between items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-[#3B0D16] flex items-center gap-2">
              <Package className="text-[#D4AF37]" size={28} />
              Meus Pedidos
            </h1>
            <p className="text-[#5A1522]/60 mt-1">Acompanhe o status dos seus pedidos</p>
          </div>
          <Link to="/" className="inline-flex items-center gap-2 text-[#5A1522]/70 hover:text-[#D4AF37] transition group">
            <ArrowLeft size={18} className="group-hover:-translate-x-1 transition" />
            Voltar para a loja
          </Link>
        </div>

        {orders.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-sm p-12 text-center border border-[#D4AF37]/20">
            <div className="w-20 h-20 bg-[#D4AF37]/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Package size={40} className="text-[#D4AF37]" />
            </div>
            <h2 className="text-xl font-semibold text-[#3B0D16] mb-2">Nenhum pedido encontrado</h2>
            <p className="text-[#5A1522]/60 mb-6">Você ainda não realizou nenhuma compra.</p>
            <Link to="/" className="inline-block px-6 py-2.5 rounded-lg transition" style={{
              background: "linear-gradient(135deg, #D4AF37 0%, #C99F2E 100%)",
              color: "#3B0D16"
            }}>
              Começar a comprar
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            {pendingOrders.length > 0 && (
              <div>
                <h2 className="text-lg font-semibold text-[#3B0D16] mb-4 flex items-center gap-2">
                  <Clock size={20} className="text-yellow-500" />
                  Aguardando pagamento
                  <span className="text-sm font-normal text-[#5A1522]/60">({pendingOrders.length})</span>
                </h2>
                <div className="space-y-4">
                  {pendingOrders.map((order) => (
                    <OrderCard
                      key={order.id}
                      order={order}
                      formatDate={formatDate}
                      formatCurrency={formatCurrency}
                      isHighlighted={order.order_nsu === highlightOrderNsu}
                      extractItems={extractItems}
                    />
                  ))}
                </div>
              </div>
            )}

            {completedOrders.length > 0 && (
              <div>
                <h2 className="text-lg font-semibold text-[#3B0D16] mb-4 flex items-center gap-2">
                  <CheckCircle size={20} className="text-green-500" />
                  Pedidos concluídos
                  <span className="text-sm font-normal text-[#5A1522]/60">({completedOrders.length})</span>
                </h2>
                <div className="space-y-4">
                  {completedOrders.map((order) => (
                    <OrderCard
                      key={order.id}
                      order={order}
                      formatDate={formatDate}
                      formatCurrency={formatCurrency}
                      isHighlighted={order.order_nsu === highlightOrderNsu}
                      extractItems={extractItems}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

// ============================================
// COMPONENTE DE CARD DO PEDIDO - CORRIGIDO
// ============================================
const OrderCard = ({ 
  order, formatDate, formatCurrency, isHighlighted, extractItems
}: any) => {
  const isPending = order.status === 'pending';
  const items = extractItems(order.items);
  
  // 🔥 CORRIGIDO: Valor já vem em REAIS do banco
  const totalValue = order.amount || 0;
  
  const getPaymentMethodLabel = (method?: string) => {
    if (!method) return '—';
    const methods: Record<string, string> = {
      pix: 'PIX',
      credit_card: 'Cartão de Crédito',
      boleto: 'Boleto'
    };
    return methods[method] || method;
  };
  
  return (
    <div className={`bg-white rounded-2xl shadow-sm border transition-all hover:shadow-md p-6 ${
      isHighlighted 
        ? 'border-[#D4AF37] ring-2 ring-[#D4AF37]/20 bg-[#D4AF37]/5' 
        : isPending 
          ? 'border-yellow-200 bg-yellow-50/30' 
          : 'border-[#D4AF37]/20 hover:border-[#D4AF37]/40'
    }`}>
      {/* Header */}
      <div className="flex flex-wrap justify-between items-start gap-3 pb-4 border-b border-[#D4AF37]/20">
        <div>
          <div className="flex items-center gap-3 flex-wrap">
            <h2 className="text-lg font-bold text-[#3B0D16]">Pedido #{order.order_nsu}</h2>
            <StatusBadge status={order.status} />
          </div>
          <p className="text-sm text-[#5A1522]/60 mt-1">Realizado em {formatDate(order.created_at)}</p>
        </div>
        <div className="text-right">
          <p className="text-sm text-[#5A1522]/60">Valor total</p>
          <p className="text-xl font-bold text-[#D4AF37]">{formatCurrency(totalValue)}</p>
        </div>
      </div>

      {/* Informações adicionais */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-4 pb-4 border-b border-[#D4AF37]/20">
        {order.payment_method && (
          <div>
            <p className="text-xs text-[#5A1522]/50 uppercase tracking-wide">Pagamento</p>
            <p className="font-medium text-[#3B0D16]">{getPaymentMethodLabel(order.payment_method)}</p>
          </div>
        )}
        {order.paid_at && (
          <div>
            <p className="text-xs text-[#5A1522]/50 uppercase tracking-wide">Data de pagamento</p>
            <p className="font-medium text-[#3B0D16]">{formatDate(order.paid_at)}</p>
          </div>
        )}
        {order.transaction_nsu && (
          <div>
            <p className="text-xs text-[#5A1522]/50 uppercase tracking-wide">Transação</p>
            <p className="font-medium text-[#3B0D16] text-sm">{order.transaction_nsu}</p>
          </div>
        )}
      </div>

      {/* Itens */}
      {items.length > 0 && (
        <div className="mt-4">
          <p className="text-sm font-medium text-[#5A1522]/60 mb-2">Itens ({items.length})</p>
          <ul className="space-y-2">
            {items.map((item: any, idx: number) => {
              // 🔥 CORRIGIDO: Valor já vem em REAIS
              const itemPrice = item.price || item.unit_price || 0;
              const variationText = item.variation || [item.color, item.size].filter(Boolean).join(' - ');
              
              return (
                <li key={idx} className="flex items-center gap-3 p-2 bg-[#EDE6DA]/30 rounded-lg">
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-[#3B0D16] truncate">{item.description}</p>
                    <p className="text-sm text-[#5A1522]/60">
                      Qtd: {item.quantity || 1} x {formatCurrency(itemPrice)}
                      {variationText && <span className="ml-1 text-[#5A1522]/40">({variationText})</span>}
                    </p>
                  </div>
                  <p className="font-semibold text-[#D4AF37] flex-shrink-0">
                    {formatCurrency(itemPrice * (item.quantity || 1))}
                  </p>
                </li>
              );
            })}
          </ul>
        </div>
      )}

      {/* Ações */}
      <div className="flex flex-wrap justify-end gap-3 mt-5 pt-3 border-t border-[#D4AF37]/20">
        {order.receipt_url && !isPending && (
          <a 
            href={order.receipt_url} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="text-sm text-blue-600 hover:underline inline-flex items-center gap-1"
          >
            <FileText size={14} /> Ver comprovante
          </a>
        )}
        
        <Link 
          to={`/pagamento-concluido?order_nsu=${order.order_nsu}`} 
          className="text-sm text-[#5A1522]/70 hover:text-[#D4AF37] transition inline-flex items-center gap-1"
        >
          Ver detalhes <ExternalLink size={12} />
        </Link>
      </div>
    </div>
  );
};