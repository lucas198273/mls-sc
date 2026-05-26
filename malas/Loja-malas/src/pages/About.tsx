// src/pages/Sobre.tsx
import { Link } from 'react-router-dom';
import { 
  ChevronRight, Heart, Truck, Shield, 
  Award, Globe, Users, ShoppingBag,
  Star, MapPin, CreditCard,
  Sparkles, TrendingUp, Package, Headphones
} from 'lucide-react';

export default function About() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#EDE6DA] to-[#F3E9DA]">
      
      {/* Hero Section */}
      <div className="relative bg-[#D4AF37]/5 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-[#D4AF37]/10 to-transparent" />
        <div className="max-w-6xl mx-auto px-4 py-16 md:py-24 relative">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 text-sm text-[#5A1522]/70 mb-4">
              <Link to="/" className="hover:text-[#D4AF37] transition">Home</Link>
              <ChevronRight size={14} />
              <span className="text-[#D4AF37]">Sobre Nós</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#3B0D16] mb-4">
              Sua Moda com 
              <span className="text-[#D4AF37]"> Propósito</span>
            </h1>
            <p className="text-xl text-[#5A1522]/70 leading-relaxed">
              Reunimos os melhores fornecedores do Brasil em um só lugar, 
              oferecendo moda de qualidade com os melhores preços.
            </p>
          </div>
        </div>
      </div>

      {/* Missão */}
      <div className="max-w-6xl mx-auto px-4 py-16">
        <div className="grid md:grid-cols-3 gap-8">
          <MissionCard 
            icon={<Heart size={28} />}
            title="Missão"
            description="Oferecer moda de qualidade a preços acessíveis, conectando os melhores fornecedores brasileiros a clientes exigentes."
          />
          <MissionCard 
            icon={<Globe size={28} />}
            title="Visão"
            description="Ser referência nacional em moda online, reconhecida pela curadoria de produtos e relacionamento com clientes."
          />
          <MissionCard 
            icon={<Award size={28} />}
            title="Valores"
            description="Qualidade, transparência, compromisso com o cliente e valorização do empreendedorismo brasileiro."
          />
        </div>
      </div>

      {/* História */}
      <div className="bg-white/50 backdrop-blur-sm py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-[#D4AF37] text-sm font-semibold uppercase tracking-wide">Nossa História</span>
              <h2 className="text-3xl font-bold text-[#3B0D16] mt-2 mb-4">
                Um sonho que virou realidade
              </h2>
              <div className="space-y-4 text-[#5A1522]/70 leading-relaxed">
                <p>
                  A <strong className="text-[#D4AF37]">Sofisticada Moda</strong> nasceu da ideia de que 
                  moda de qualidade não precisa ser inacessível. Percebemos que existiam excelentes 
                  fornecedores espalhados por todo o Brasil, mas faltava um lugar que os reunisse 
                  em um só lugar.
                </p>
                <p>
                  Foi assim que começamos: visitando fornecedores, entendendo seus processos e 
                  selecionando as melhores peças para nossa curadoria. Hoje, trabalhamos com 
                  parceiros de todo o país, do Sul ao Nordeste, garantindo variedade e preços competitivos.
                </p>
                <p>
                  Cada peça em nossa loja é cuidadosamente selecionada, priorizando qualidade, 
                  conforto e estilo. Nosso compromisso é oferecer uma experiência de compra 
                  completa, do clique à entrega.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-[#D4AF37]/20 to-[#D4AF37]/5 rounded-2xl p-8">
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white rounded-xl p-4 shadow-sm text-center">
                    <p className="text-3xl font-bold text-[#D4AF37]">50+</p>
                    <p className="text-sm text-[#5A1522]/60">Fornecedores</p>
                  </div>
                  <div className="bg-white rounded-xl p-4 shadow-sm text-center">
                    <p className="text-3xl font-bold text-[#D4AF37]">5k+</p>
                    <p className="text-sm text-[#5A1522]/60">Clientes felizes</p>
                  </div>
                  <div className="bg-white rounded-xl p-4 shadow-sm text-center">
                    <p className="text-3xl font-bold text-[#D4AF37]">15+</p>
                    <p className="text-sm text-[#5A1522]/60">Estados atendidos</p>
                  </div>
                  <div className="bg-white rounded-xl p-4 shadow-sm text-center">
                    <p className="text-3xl font-bold text-[#D4AF37]">100%</p>
                    <p className="text-sm text-[#5A1522]/60">Produtos originais</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Diferenciais */}
      <div className="py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <span className="text-[#D4AF37] text-sm font-semibold uppercase tracking-wide">Por que escolher a gente</span>
            <h2 className="text-3xl font-bold text-[#3B0D16] mt-2">
              Nossos Diferenciais
            </h2>
            <p className="text-[#5A1522]/60 mt-2 max-w-2xl mx-auto">
              Trabalhamos para oferecer a melhor experiência de compra online
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <DifferentialCard 
              icon={<Truck size={24} />}
              title="Entrega Rápida"
              description="Parceria com as melhores transportadoras para entregar seu pedido com agilidade"
            />
            <DifferentialCard 
              icon={<Shield size={24} />}
              title="Compra Segura"
              description="Site seguro com criptografia SSL e políticas de proteção ao consumidor"
            />
            <DifferentialCard 
              icon={<Headphones size={24} />}
              title="Atendimento Humanizado"
              description="Equipe pronta para tirar dúvidas e ajudar na sua escolha"
            />
            <DifferentialCard 
              icon={<CreditCard size={24} />}
              title="Melhor Preço"
              description="Reunimos vários fornecedores para oferecer o melhor custo-benefício"
            />
          </div>
        </div>
      </div>

      {/* Fornecedores */}
      <div className="bg-[#D4AF37]/5 py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white rounded-xl p-6 text-center shadow-sm">
                  <Package size={32} className="text-[#D4AF37] mx-auto mb-3" />
                  <h3 className="font-semibold text-[#3B0D16]">Moda Praia</h3>
                  <p className="text-sm text-[#5A1522]/60">Fornecedores do Nordeste</p>
                </div>
                <div className="bg-white rounded-xl p-6 text-center shadow-sm mt-4">
                  <ShoppingBag size={32} className="text-[#D4AF37] mx-auto mb-3" />
                  <h3 className="font-semibold text-[#3B0D16]">Esportivo</h3>
                  <p className="text-sm text-[#5A1522]/60">Fornecedores do Sudeste</p>
                </div>
                <div className="bg-white rounded-xl p-6 text-center shadow-sm">
                  <Star size={32} className="text-[#D4AF37] mx-auto mb-3" />
                  <h3 className="font-semibold text-[#3B0D16]">Vestuário</h3>
                  <p className="text-sm text-[#5A1522]/60">Fornecedores do Sul</p>
                </div>
                <div className="bg-white rounded-xl p-6 text-center shadow-sm mt-4">
                  <TrendingUp size={32} className="text-[#D4AF37] mx-auto mb-3" />
                  <h3 className="font-semibold text-[#3B0D16]">Infantil</h3>
                  <p className="text-sm text-[#5A1522]/60">Fornecedores de todo Brasil</p>
                </div>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <span className="text-[#D4AF37] text-sm font-semibold uppercase tracking-wide">Rede de Parceiros</span>
              <h2 className="text-3xl font-bold text-[#3B0D16] mt-2 mb-4">
                Fornecedores de todo o Brasil
              </h2>
              <div className="space-y-4 text-[#5A1522]/70 leading-relaxed">
                <p>
                  Nos orgulhamos de trabalhar com fornecedores de diferentes regiões do país. 
                  Do artesanato do Nordeste à tecnologia de produção do Sul, unimos o melhor 
                  do Brasil em nossa loja.
                </p>
                <p>
                  Essa diversidade geográfica nos permite oferecer produtos exclusivos, 
                  com preços competitivos e qualidade garantida. Cada peça conta uma 
                  história de empreendedorismo brasileiro.
                </p>
                <div className="flex items-center gap-2 text-[#D4AF37]">
                  <MapPin size={18} />
                  <span className="text-sm font-medium">Presente em 15+ estados</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Compromissos */}
      <div className="py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <span className="text-[#D4AF37] text-sm font-semibold uppercase tracking-wide">Nossos Compromissos</span>
            <h2 className="text-3xl font-bold text-[#3B0D16] mt-2">
              Compromissos com você
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <CommitmentCard 
              number="01"
              title="Transparência"
              description="Informações claras sobre produtos, preços, prazos e políticas."
            />
            <CommitmentCard 
              number="02"
              title="Qualidade"
              description="Curadoria rigorosa de produtos antes de chegar até você."
            />
            <CommitmentCard 
              number="03"
              title="Agilidade"
              description="Processamento rápido e envio em até 24h úteis após aprovação."
            />
            <CommitmentCard 
              number="04"
              title="Segurança"
              description="Dados protegidos e pagamentos seguros com criptografia."
            />
            <CommitmentCard 
              number="05"
              title="Atendimento"
              description="Suporte humanizado antes, durante e após sua compra."
            />
            <CommitmentCard 
              number="06"
              title="Sustentabilidade"
              description="Incentivo a práticas sustentáveis na cadeia produtiva."
            />
          </div>
        </div>
      </div>

      {/* Depoimento */}
      <div className="bg-gradient-to-r from-[#D4AF37] to-[#C99F2E] py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <Sparkles size={32} className="text-[#3B0D16]/80 mx-auto mb-6" />
          <p className="text-[#3B0D16] text-xl md:text-2xl leading-relaxed mb-6 font-medium">
            "A Sofisticada Moda transformou nossa forma de comprar. 
            Produtos de qualidade, entrega rápida e um atendimento que realmente 
            se importa com o cliente."
          </p>
          <div className="flex items-center justify-center gap-2 text-[#3B0D16]/90">
            <div className="w-10 h-10 bg-[#3B0D16]/20 rounded-full flex items-center justify-center">
              <Users size={20} />
            </div>
            <div className="text-left">
              <p className="font-semibold">Ana Carolina</p>
              <p className="text-sm text-[#3B0D16]/70">Cliente desde 2019</p>
            </div>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-[#3B0D16] mb-4">
            Pronta para se inspirar?
          </h2>
          <p className="text-[#5A1522]/70 mb-8 max-w-2xl mx-auto">
            Conheça nossa coleção e descubra por que somos a escolha certa 
            para quem busca moda de qualidade com os melhores preços.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link 
              to="/catalogo" 
              className="px-8 py-3 rounded-lg font-semibold transition shadow-md hover:shadow-lg"
              style={{
                background: "linear-gradient(135deg, #D4AF37 0%, #C99F2E 100%)",
                color: "#3B0D16"
              }}
            >
              Ver Catálogo
            </Link>
           
          </div>
        </div>
      </div>

     
    </div>
  );
}

// ============================================
// COMPONENTES AUXILIARES
// ============================================

interface MissionCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

function MissionCard({ icon, title, description }: MissionCardProps) {
  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 shadow-sm border border-[#D4AF37]/20 text-center hover:shadow-md transition">
      <div className="w-14 h-14 bg-[#D4AF37]/10 rounded-full flex items-center justify-center text-[#D4AF37] mx-auto mb-4">
        {icon}
      </div>
      <h3 className="text-xl font-bold text-[#3B0D16] mb-2">{title}</h3>
      <p className="text-[#5A1522]/60 text-sm leading-relaxed">{description}</p>
    </div>
  );
}

interface DifferentialCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

function DifferentialCard({ icon, title, description }: DifferentialCardProps) {
  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 shadow-sm border border-[#D4AF37]/20 hover:shadow-md transition group">
      <div className="w-12 h-12 bg-[#D4AF37]/10 rounded-lg flex items-center justify-center text-[#D4AF37] mb-4 group-hover:bg-[#D4AF37] group-hover:text-[#3B0D16] transition">
        {icon}
      </div>
      <h3 className="font-bold text-[#3B0D16] mb-2">{title}</h3>
      <p className="text-[#5A1522]/60 text-sm">{description}</p>
    </div>
  );
}

interface CommitmentCardProps {
  number: string;
  title: string;
  description: string;
}

function CommitmentCard({ number, title, description }: CommitmentCardProps) {
  return (
    <div className="flex gap-4">
      <div className="w-10 h-10 bg-[#D4AF37]/10 rounded-full flex items-center justify-center text-[#D4AF37] font-bold text-sm flex-shrink-0">
        {number}
      </div>
      <div>
        <h3 className="font-semibold text-[#3B0D16] mb-1">{title}</h3>
        <p className="text-[#5A1522]/60 text-sm">{description}</p>
      </div>
    </div>
  );
}