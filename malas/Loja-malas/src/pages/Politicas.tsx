// src/pages/PoliticaPrivacidade.tsx
import { Link } from 'react-router-dom';
import { Shield, Mail, Phone, MapPin, ChevronRight } from 'lucide-react';

export default function PoliticaPrivacidade() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
            <Link to="/" className="hover:text-[#C9948B]">Home</Link>
            <ChevronRight size={14} />
            <span className="text-[#C9948B]">Política de Privacidade</span>
          </div>
          
          <div className="flex items-center gap-3 mb-2">
            <Shield size={32} className="text-[#C9948B]" />
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
              Política de Privacidade
            </h1>
          </div>
          <p className="text-gray-500">Última atualização: 18 de maio de 2026</p>
        </div>

        {/* Conteúdo */}
        <div className="space-y-8">
          <Section title="1. Introdução">
            <p className="text-gray-700 leading-relaxed">
              A <strong className="text-[#C9948B]">Sofisticada Moda</strong> valoriza sua privacidade e está 
              comprometida em proteger seus dados pessoais. Esta Política de Privacidade explica como coletamos, 
              usamos, armazenamos e protegemos suas informações quando você utiliza nossa loja virtual.
            </p>
            <p className="text-gray-700 leading-relaxed mt-3">
              Ao acessar ou usar nosso site, você concorda com os termos desta política.
            </p>
          </Section>

          <Section title="2. Informações que Coletamos">
            <SubSection title="2.1 Informações fornecidas por você">
              <ul className="list-disc pl-6 space-y-1 text-gray-700">
                <li><strong className="text-gray-900">Dados cadastrais:</strong> Nome completo, CPF, e-mail, telefone, data de nascimento</li>
                <li><strong className="text-gray-900">Endereços:</strong> Endereço de entrega e cobrança, CEP, cidade, estado</li>
                <li><strong className="text-gray-900">Dados de pagamento:</strong> Informações de cartão de crédito (processadas por terceiros seguros)</li>
                <li><strong className="text-gray-900">Comunicações:</strong> Mensagens enviadas via formulário de contato, e-mail ou chat</li>
              </ul>
            </SubSection>

            <SubSection title="2.2 Informações coletadas automaticamente">
              <ul className="list-disc pl-6 space-y-1 text-gray-700">
                <li><strong className="text-gray-900">Dados de navegação:</strong> IP, tipo de navegador, dispositivo, páginas visitadas, tempo de visita</li>
                <li><strong className="text-gray-900">Cookies:</strong> Preferências de navegação, itens no carrinho, histórico de produtos vistos</li>
                <li><strong className="text-gray-900">Localização aproximada:</strong> Baseada no endereço de IP</li>
              </ul>
            </SubSection>
          </Section>

          <Section title="3. Como Usamos Suas Informações">
            <div className="grid md:grid-cols-2 gap-4">
              {[
                'Processar pedidos e entregas',
                'Comunicação sobre status de pedidos',
                'Atendimento ao cliente',
                'Melhoria do site e experiência',
                'Prevenção de fraudes',
                'Cumprimento de obrigações legais',
                'Marketing (com seu consentimento)'
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-2 text-gray-700">
                  <div className="w-2 h-2 bg-[#C9948B] rounded-full" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </Section>

          <Section title="4. Base Legal para Processamento (LGPD)">
            <div className="space-y-3">
              <LegalItem title="Consentimento" description="Para marketing e cookies não essenciais" />
              <LegalItem title="Contrato" description="Para execução da compra" />
              <LegalItem title="Obrigação legal" description="Para cumprir leis fiscais" />
              <LegalItem title="Interesse legítimo" description="Para prevenir fraudes e melhorar serviços" />
            </div>
          </Section>

          <Section title="5. Seus Direitos (LGPD)">
            <p className="text-gray-700 mb-3">Como titular dos dados, você tem direito a:</p>
            <div className="grid sm:grid-cols-2 gap-2 mb-4">
              {[
                'Confirmação do tratamento',
                'Acesso aos seus dados',
                'Correção de dados incorretos',
                'Anonimização de dados desnecessários',
                'Portabilidade de dados',
                'Eliminação de dados',
                'Revogação de consentimento',
                'Oposição ao tratamento para marketing'
              ].map((right, i) => (
                <div key={i} className="flex items-center gap-2 text-gray-700">
                  <CheckIcon />
                  <span className="text-sm">{right}</span>
                </div>
              ))}
            </div>
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
              <p className="text-amber-800 text-sm">
                <strong>📧 Para exercer seus direitos:</strong> envie um e-mail para{' '}
                <a href="mailto:suporte@sofisticadamoda.com.br" className="text-[#C9948B] hover:underline">
                  suporte@sofisticadamoda.com.br
                </a>
              </p>
            </div>
          </Section>

          <Section title="6. Cookies e Tecnologias de Rastreamento">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-gray-100">
                    <th className="border border-gray-200 p-3 text-left text-sm font-semibold">Tipo</th>
                    <th className="border border-gray-200 p-3 text-left text-sm font-semibold">Finalidade</th>
                    <th className="border border-gray-200 p-3 text-left text-sm font-semibold">Duração</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { type: 'Essenciais', purpose: 'Funcionamento básico (carrinho, login)', duration: 'Sessão' },
                    { type: 'Preferências', purpose: 'Lembrar suas configurações', duration: '1 ano' },
                    { type: 'Análise', purpose: 'Entender como você usa o site (Google Analytics)', duration: '14 meses' },
                    { type: 'Marketing', purpose: 'Exibir anúncios relevantes', duration: '6 meses' }
                  ].map((cookie, i) => (
                    <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                      <td className="border border-gray-200 p-3 text-sm font-medium">{cookie.type}</td>
                      <td className="border border-gray-200 p-3 text-sm text-gray-600">{cookie.purpose}</td>
                      <td className="border border-gray-200 p-3 text-sm text-gray-600">{cookie.duration}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Section>

          <Section title="7. Compartilhamento de Dados">
            <p className="text-gray-700 mb-3">Compartilhamos dados apenas com parceiros essenciais:</p>
            <ul className="list-disc pl-6 space-y-1 text-gray-700 mb-4">
              <li><strong className="text-gray-900">Provedores de pagamento:</strong> Processamento de transações</li>
              <li><strong className="text-gray-900">Transportadoras:</strong> Entregas dos produtos</li>
              <li><strong className="text-gray-900">Plataformas de marketing:</strong> Com seu consentimento</li>
            </ul>
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <p className="text-red-700 text-sm">
                <strong>⚠️ Importante:</strong> Nunca vendemos seus dados pessoais para terceiros.
              </p>
            </div>
          </Section>

          <Section title="8. Segurança dos Dados">
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {[
                'Criptografia SSL',
                'Controle de acesso restrito',
                'Monitoramento de segurança',
                'Backups regulares',
                'Treinamento da equipe',
                'Auditorias periódicas'
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-2 bg-gray-50 rounded-lg p-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full" />
                  <span className="text-sm text-gray-700">{item}</span>
                </div>
              ))}
            </div>
          </Section>

          <Section title="9. Retenção de Dados">
            <div className="space-y-3">
              {[
                { data: 'Pedidos', period: '5 anos', reason: 'Obrigação fiscal' },
                { data: 'Dados cadastrais', period: 'Conta ativa + 6 meses', reason: 'Relacionamento' },
                { data: 'Navegação', period: '14 meses', reason: 'Análise' }
              ].map((item, i) => (
                <div key={i} className="flex justify-between items-center py-2 border-b border-gray-100">
                  <span className="font-medium text-gray-800">{item.data}</span>
                  <span className="text-[#C9948B] font-medium">{item.period}</span>
                  <span className="text-sm text-gray-500">{item.reason}</span>
                </div>
              ))}
            </div>
          </Section>

          <Section title="10. Contato">
            <div className="bg-gray-50 rounded-xl p-6 space-y-4">
              <ContactItem icon={<Mail size={18} />} label="E-mail" value="suporte@sofisticadamoda.com.br" />
              <ContactItem icon={<Mail size={18} />} label="Privacidade" value="suporte@sofisticadamoda.com.br" isLink />
              <ContactItem icon={<Phone size={18} />} label="WhatsApp" value="(31) 99168-3340" />
              <ContactItem icon={<MapPin size={18} />} label="Endereço" value="Betim - MG" />
            </div>
          </Section>

          <Section title="11. Encarregado de Proteção de Dados (DPO)">
            <div className="bg-[#C9948B]/5 rounded-xl p-6 border border-[#C9948B]/20">
              <p className="text-gray-700 mb-2">
                <strong className="text-[#C9948B]">Nome:</strong> Rosilene Soares de Jesus
              </p>
              <p className="text-gray-700 mb-2">
                <strong className="text-[#C9948B]">E-mail:</strong>{' '}
                <a href="mailto:suporte@sofisticadamoda.com.br" className="text-[#C9948B] hover:underline">
                  suporte@sofisticadamoda.com.br
                </a>
              </p>
              <p className="text-gray-700">
                <strong className="text-[#C9948B]">Telefone:</strong> (31) 99168-3340
              </p>
            </div>
          </Section>

          <div className="pt-6 mt-6 border-t border-gray-200 text-center">
            <p className="text-sm text-gray-500">© 2026 Sofisticada Moda - Todos os direitos reservados.</p>
            <p className="text-xs text-gray-400 mt-2">
              Esta Política de Privacidade está em conformidade com a Lei Geral de Proteção de Dados (LGPD - Lei 13.709/2018).
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

// Componentes auxiliares
interface SectionProps { title: string; children: React.ReactNode; }
function Section({ title, children }: SectionProps) {
  return (
    <section className="scroll-mt-20" id={title.toLowerCase().replace(/\s+/g, '-')}>
      <h2 className="text-xl md:text-2xl font-bold text-gray-800 mb-4 pb-2 border-b border-[#C9948B]/30">
        {title}
      </h2>
      {children}
    </section>
  );
}

interface SubSectionProps { title: string; children: React.ReactNode; }
function SubSection({ title, children }: SubSectionProps) {
  return (
    <div className="mt-4">
      <h3 className="text-lg font-semibold text-gray-800 mb-2">{title}</h3>
      {children}
    </div>
  );
}

interface LegalItemProps { title: string; description: string; }
function LegalItem({ title, description }: LegalItemProps) {
  return (
    <div className="flex items-start gap-3">
      <div className="w-5 h-5 bg-[#C9948B]/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
        <div className="w-2 h-2 bg-[#C9948B] rounded-full" />
      </div>
      <div><strong className="text-gray-800">{title}:</strong><span className="text-gray-600 ml-1">{description}</span></div>
    </div>
  );
}

function CheckIcon() {
  return (
    <svg className="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
    </svg>
  );
}

interface ContactItemProps { icon: React.ReactNode; label: string; value: string; isLink?: boolean; }
function ContactItem({ icon, label, value, isLink }: ContactItemProps) {
  return (
    <div className="flex items-center gap-3">
      <div className="w-8 h-8 bg-[#C9948B]/10 rounded-full flex items-center justify-center text-[#C9948B]">{icon}</div>
      <div>
        <p className="text-xs text-gray-500">{label}</p>
        {isLink ? (
          <a href={`mailto:${value}`} className="text-gray-800 hover:text-[#C9948B] transition">{value}</a>
        ) : (
          <p className="text-gray-800">{value}</p>
        )}
      </div>
    </div>
  );
}