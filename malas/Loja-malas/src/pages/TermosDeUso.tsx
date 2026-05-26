// src/pages/TermosDeUso.tsx
import { Link } from 'react-router-dom';
import { 
  FileText, ChevronRight, AlertCircle, 
  ShoppingBag, Shield, CreditCard, Truck, 
  RefreshCw, Lock, Users, FileCheck 
} from 'lucide-react';

export default function TermosDeUso() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
            <Link to="/" className="hover:text-[#C9948B] transition">Home</Link>
            <ChevronRight size={14} />
            <span className="text-[#C9948B]">Termos de Uso</span>
          </div>
          
          <div className="flex items-center gap-3 mb-2">
            <FileText size={32} className="text-[#C9948B]" />
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
              Termos de Uso
            </h1>
          </div>
          <p className="text-gray-500">Última atualização: 15 de janeiro de 2025</p>
          <p className="text-sm text-gray-400 mt-1">Versão 2.0</p>
        </div>

        {/* Conteúdo */}
        <div className="space-y-8">
          {/* Aceitação */}
          <Section 
            title="1. Aceitação dos Termos" 
            icon={<FileCheck size={20} />}
          >
            <p className="text-gray-700 leading-relaxed">
              Ao acessar e utilizar o site <strong className="text-[#C9948B]">Sofisticada Moda</strong>, 
              você concorda em cumprir e estar vinculado a estes Termos de Uso, 
              bem como à nossa Política de Privacidade. Se você não concordar com qualquer parte destes termos, 
              por favor, não utilize nossos serviços.
            </p>
          </Section>

          {/* Cadastro */}
          <Section 
            title="2. Cadastro e Conta" 
            icon={<Users size={20} />}
          >
            <div className="space-y-3 text-gray-700">
              <p>
                Para realizar compras em nossa loja, você precisa criar uma conta fornecendo informações verdadeiras, 
                precisas e completas. Você é responsável por:
              </p>
              <ul className="list-disc pl-6 space-y-1">
                <li>Manter a confidencialidade de sua senha e dados de acesso</li>
                <li>Todas as atividades que ocorrerem em sua conta</li>
                <li>Notificar imediatamente qualquer uso não autorizado</li>
                <li>Fornecer informações verídicas e atualizadas</li>
              </ul>
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mt-3">
                <p className="text-yellow-800 text-sm flex items-start gap-2">
                  <AlertCircle size={18} className="flex-shrink-0 mt-0.5" />
                  <span>Menores de 18 anos só podem utilizar o site com assistência dos pais ou responsáveis legais.</span>
                </p>
              </div>
            </div>
          </Section>

          {/* Produtos e Preços */}
          <Section 
            title="3. Produtos e Preços" 
            icon={<ShoppingBag size={20} />}
          >
            <div className="space-y-3 text-gray-700">
              <p>
                Trabalhamos para garantir que todas as informações sobre produtos, incluindo descrições, 
                imagens e preços, sejam precisas e atualizadas. No entanto, podem ocorrer erros. 
                Nos reservamos o direito de:
              </p>
              <ul className="list-disc pl-6 space-y-1">
                <li>Corrigir erros, imprecisões ou omissões a qualquer momento</li>
                <li>Alterar ou atualizar informações sem aviso prévio</li>
                <li>Cancelar pedidos que contenham informações incorretas</li>
                <li>Recusar ou cancelar qualquer pedido a nosso critério</li>
              </ul>
              <p className="text-sm text-gray-500 mt-2">
                * As imagens dos produtos são meramente ilustrativas.
              </p>
            </div>
          </Section>

          {/* Preços e Pagamentos */}
          <Section 
            title="4. Preços e Pagamentos" 
            icon={<CreditCard size={20} />}
          >
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-gray-50 rounded-lg p-4">
                <h3 className="font-semibold text-gray-800 mb-2">Formas de Pagamento</h3>
                <ul className="space-y-1 text-sm text-gray-600">
                  <li>• Cartões de Crédito (Visa, Mastercard, Elo, American Express)</li>
                  <li>• Pix (pagamento instantâneo)</li>
                  <li>• Boleto Bancário</li>
                </ul>
              </div>
              <div className="bg-gray-50 rounded-lg p-4">
                <h3 className="font-semibold text-gray-800 mb-2">Política de Preços</h3>
                <ul className="space-y-1 text-sm text-gray-600">
                  <li>• Preços em reais (R$)</li>
                  <li>• Parcelamento com juros conforme bandeira</li>
                  <li>• Descontos não são cumulativos</li>
                  <li>• Reserva de estoque apenas após pagamento</li>
                </ul>
              </div>
            </div>
          </Section>

          {/* Entrega */}
          <Section 
            title="5. Política de Entrega" 
            icon={<Truck size={20} />}
          >
            <div className="space-y-3 text-gray-700">
              <p>
                Os prazos de entrega são informados no momento da compra e começam a contar 
                a partir da confirmação do pagamento.
              </p>
              <div className="grid sm:grid-cols-2 gap-3 mt-3">
                <DeliveryCard 
                  region="SP (Capital)"
                  time="1-3 dias úteis"
                />
                <DeliveryCard 
                  region="SP (Interior)"
                  time="2-5 dias úteis"
                />
                <DeliveryCard 
                  region="Sudeste"
                  time="3-7 dias úteis"
                />
                <DeliveryCard 
                  region="Demais regiões"
                  time="5-12 dias úteis"
                />
              </div>
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mt-3">
                <p className="text-blue-800 text-sm">
                  📦 Após a postagem, você receberá um código de rastreamento para acompanhar seu pedido.
                </p>
              </div>
            </div>
          </Section>

          {/* Trocas e Devoluções */}
          <Section 
            title="6. Trocas e Devoluções" 
            icon={<RefreshCw size={20} />}
          >
            <div className="space-y-4">
              <div className="bg-[#C9948B]/5 rounded-lg p-4 border border-[#C9948B]/20">
                <h3 className="font-semibold text-[#C9948B] mb-2">✅ Em até 7 dias corridos</h3>
                <p className="text-gray-700 text-sm">
                  Você pode desistir da compra e solicitar reembolso integral, conforme Código de Defesa do Consumidor.
                </p>
              </div>
              
              <div className="bg-[#C9948B]/5 rounded-lg p-4 border border-[#C9948B]/20">
                <h3 className="font-semibold text-[#C9948B] mb-2">🔄 Trocas por defeito</h3>
                <p className="text-gray-700 text-sm">
                  Produtos com defeito podem ser trocados em até 30 dias. Entre em contato com nosso suporte.
                </p>
              </div>
              
              <div className="bg-[#C9948B]/5 rounded-lg p-4 border border-[#C9948B]/20">
                <h3 className="font-semibold text-[#C9948B] mb-2">⚠️ Condições para troca</h3>
                <ul className="list-disc pl-5 text-sm text-gray-700 space-y-1">
                  <li>Produto não pode ter sido usado</li>
                  <li>Deve estar na embalagem original</li>
                  <li>Etiquetas devem estar intactas</li>
                  <li>Nota fiscal deve ser apresentada</li>
                </ul>
              </div>
            </div>
          </Section>

          {/* Propriedade Intelectual */}
          <Section 
            title="7. Propriedade Intelectual" 
            icon={<Lock size={20} />}
          >
            <p className="text-gray-700 leading-relaxed">
              Todo o conteúdo deste site, incluindo textos, imagens, logotipos, ícones, 
              design e código-fonte, é propriedade exclusiva da <strong>Sofisticada Moda</strong> 
              ou de seus licenciadores, protegido pelas leis de direitos autorais e propriedade intelectual. 
              É proibida a reprodução, cópia, distribuição ou uso não autorizado.
            </p>
          </Section>

          {/* Limitação de Responsabilidade */}
          <Section 
            title="8. Limitação de Responsabilidade" 
            icon={<Shield size={20} />}
          >
            <div className="space-y-3 text-gray-700">
              <p>
                A Sofisticada Moda não se responsabiliza por:
              </p>
              <ul className="list-disc pl-6 space-y-1">
                <li>Problemas técnicos fora de nosso controle</li>
                <li>Atrasos causados por transportadoras ou força maior</li>
                <li>Uso indevido das informações do site</li>
                <li>Danos decorrentes de mau uso dos produtos</li>
                <li>Interrupções temporárias para manutenção</li>
              </ul>
            </div>
          </Section>

          {/* Modificações */}
          <Section 
            title="9. Modificações nos Termos" 
            icon={<FileText size={20} />}
          >
            <p className="text-gray-700 leading-relaxed">
              Podemos revisar estes Termos de Uso periodicamente. A versão mais atualizada 
              estará sempre disponível em nosso site. O uso continuado do site após quaisquer 
              alterações constitui sua aceitação dos novos termos.
            </p>
          </Section>

          {/* Lei Aplicável */}
          <Section 
            title="10. Lei Aplicável e Foro" 
            icon={<AlertCircle size={20} />}
          >
            <p className="text-gray-700 leading-relaxed">
              Estes Termos são regidos pelas leis brasileiras. Fica eleito o foro da comarca de 
              São Paulo - SP para resolver quaisquer disputas, renunciando a qualquer outro, 
              por mais privilegiado que seja.
            </p>
          </Section>

          {/* Contato */}
          <Section 
            title="11. Contato" 
            icon={<Users size={20} />}
          >
            <div className="bg-gray-50 rounded-xl p-6 space-y-3">
              <p className="text-gray-700">
                Em caso de dúvidas sobre estes Termos de Uso, entre em contato:
              </p>
              <div className="space-y-2">
                <ContactInfo label="E-mail" value="suporte@sofisticadamoda.com.br" />
                <ContactInfo label="WhatsApp" value="(31) 99168-3340" />
                <ContactInfo label="Horário" value="Segunda a Sexta, 9h às 18h" />
              </div>
            </div>
          </Section>

          {/* Resumo */}
          <div className="bg-[#C9948B]/10 rounded-xl p-6 border border-[#C9948B]/20 mt-6">
            <h3 className="font-bold text-gray-800 mb-3 flex items-center gap-2">
              <CheckCircle size={20} className="text-green-500" />
              Resumo dos Termos
            </h3>
            <div className="grid sm:grid-cols-2 gap-3 text-sm">
              <div className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 bg-[#C9948B] rounded-full mt-2" />
                <span className="text-gray-600">Preços sujeitos a alteração</span>
              </div>
              <div className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 bg-[#C9948B] rounded-full mt-2" />
                <span className="text-gray-600">Prazo de entrega informado na compra</span>
              </div>
              <div className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 bg-[#C9948B] rounded-full mt-2" />
                <span className="text-gray-600">Trocas em até 30 dias</span>
              </div>
              <div className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 bg-[#C9948B] rounded-full mt-2" />
                <span className="text-gray-600">Desistência em até 7 dias</span>
              </div>
            </div>
          </div>

          {/* Rodapé */}
          <div className="pt-6 mt-6 border-t border-gray-200 text-center">
            <p className="text-sm text-gray-500">
              © 2025 Sofisticada Moda - Todos os direitos reservados.
            </p>
            <p className="text-xs text-gray-400 mt-2">
              Versão 2.0 - Em conformidade com o Código de Defesa do Consumidor (Lei 8.078/90)
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================
// COMPONENTES AUXILIARES
// ============================================

interface SectionProps {
  title: string;
  icon?: React.ReactNode;
  children: React.ReactNode;
}

function Section({ title, icon, children }: SectionProps) {
  return (
    <section className="scroll-mt-20">
      <h2 className="text-xl md:text-2xl font-bold text-gray-800 mb-4 pb-2 border-b border-[#C9948B]/30 flex items-center gap-2">
        {icon && <span className="text-[#C9948B]">{icon}</span>}
        {title}
      </h2>
      {children}
    </section>
  );
}

interface DeliveryCardProps {
  region: string;
  time: string;
}

function DeliveryCard({ region, time }: DeliveryCardProps) {
  return (
    <div className="border border-gray-200 rounded-lg p-3 bg-white">
      <p className="font-medium text-gray-800 text-sm">{region}</p>
      <p className="text-[#C9948B] text-xs">{time}</p>
    </div>
  );
}

interface ContactInfoProps {
  label: string;
  value: string;
}

function ContactInfo({ label, value }: ContactInfoProps) {
  return (
    <div className="flex items-center gap-3">
      <div className="w-8 h-8 bg-[#C9948B]/10 rounded-full flex items-center justify-center">
        <div className="w-1.5 h-1.5 bg-[#C9948B] rounded-full" />
      </div>
      <div>
        <p className="text-xs text-gray-500">{label}</p>
        <p className="text-gray-800 text-sm font-medium">{value}</p>
      </div>
    </div>
  );
}

function CheckCircle({ size = 20, className = "" }: { size?: number; className?: string }) {
  return (
    <svg 
      className={className}
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2"
      strokeLinecap="round" 
      strokeLinejoin="round"
    >
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
      <polyline points="22 4 12 14.01 9 11.01" />
    </svg>
  );
}