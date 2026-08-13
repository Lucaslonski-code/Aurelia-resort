import React, { useState } from 'react';
import { Compass, Leaf, Award, ShieldCheck, CheckCircle2, ArrowRight } from 'lucide-react';
import { RESORT_STATS } from '../data/resortData';

export const ResortOverview: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'architecture' | 'gastronomy' | 'sustainability' | 'butler'>('architecture');

  const tabContents = {
    architecture: {
      title: 'Arquitetura Orgânica Bioclimática',
      subtitle: 'Fusão Perfeita entre Estrutura e Natureza',
      description: 'Projetado pelos mais aclamados arquitetos sustentáveis da Europa, o Aurelia Sanctuary utiliza pedras locais de quarzito, madeiras certificadas e grandes aberturas de vidro duplo para criar uma transição invisível entre o ambiente interno e a vastidão do oceano.',
      image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=85',
      points: [
        'Ventilação cruzada natural alimentada pelas brisas marinhas',
        'Piscinas de pedra vulcânica aquecidas por energia solar integrada',
        'Telhados verdes com vegetação nativa mediterrânea'
      ]
    },
    gastronomy: {
      title: 'Gastronomia Autoral & Curadoria Sommelier',
      subtitle: 'Uma Odisséia de Sabores com Insumos Raros',
      description: 'Oferecemos 4 restaurantes internos independentes, reunindo a expertise de chefs premiados com estrelas Michelin. Da cozinha japonesa Omakase Kaiseki aos jantares românticos em grutas marinhas iluminadas a velas.',
      image: 'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=1200&q=85',
      points: [
        'Peixes e frutos do mar pescados de forma sustentável no mesmo dia',
        'Adega climatizada subterrânea com mais de 3.500 rótulos raros',
        'Horta orgânica privativa no resort para ervas e vegetais'
      ]
    },
    sustainability: {
      title: 'Compromisso de Sustentabilidade & Carbono Neutro',
      subtitle: 'Preservando a Beleza Marítima para as Futuras Gerações',
      description: 'Operamos com 100% de energia renovável e compensação de emissões. Nosso programa ativo de preservação de corais permite que os hóspedes participem diretamente do plantio de novos viveiros no recife.',
      image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1200&q=85',
      points: [
        'Zero plástico de uso único em todo o complexo',
        'Uso de dessalinização por osmose reversa alimentada por painéis solares',
        'Fundação Aurelia Coral Reef dedicada ao santuário marinho'
      ]
    },
    butler: {
      title: 'Serviço de Mordomia & Concierge de Elite 24h',
      subtitle: 'Antecipando Cada Necessidade Antes de ser Expressa',
      description: 'Cada vila possui um mordomo treinado pela Guilda Internacional de Mordomos Reais. Da arrumação de malas ao agendamento de transfer em helicóptero privativo, sua estada é customizada sem nenhum esforço.',
      image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=85',
      points: [
        'Atendimento dedicado por WhatsApp / Concierge App',
        'Check-in privativo diretamente no terraço da sua vila',
        'Organização de itinerários sob medida para experiências memoráveis'
      ]
    }
  };

  return (
    <section id="overview" className="py-24 bg-[#F5F2ED] relative overflow-hidden border-b border-[#0C1B33]/10">
      {/* Subtle Background Accent */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#B39359]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-[#B39359]/30 bg-white mb-4">
            <Compass className="w-3.5 h-3.5 text-[#B39359]" />
            <span className="font-cinzel text-[10px] tracking-[0.3em] text-[#B39359] uppercase font-semibold">
              O MANIFESTO AURELIA
            </span>
          </div>

          <h2 className="font-serif-display text-3xl sm:text-5xl lg:text-6xl font-light text-[#0C1B33] leading-tight mb-6">
            Um Santuário Marítimo Onde a Arquitetura Respira com o Oceano
          </h2>

          <p className="text-sm sm:text-base text-[#0C1B33]/75 leading-relaxed font-light">
            O Aurelia Sanctuary foi concebido não como um simples hotel, mas como uma obra de arte viva. Cada curva, pedra e horizonte foi planejado para proporcionar uma sensação de refúgio absoluto, onde a exclusividade e a natureza coexistem em total harmonia.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-24">
          {RESORT_STATS.map((stat) => (
            <div
              key={stat.label}
              className="bg-white p-6 sm:p-8 rounded-2xl border border-[#0C1B33]/10 hover:border-[#B39359]/50 transition-all text-center group hover:-translate-y-1 duration-300 shadow-sm"
            >
              <span className="font-serif-display text-4xl sm:text-6xl font-bold text-[#B39359] block mb-2 group-hover:scale-105 transition-transform">
                {stat.value}
              </span>
              <h3 className="font-cinzel text-xs font-semibold tracking-wider text-[#0C1B33] uppercase mb-1">
                {stat.label}
              </h3>
              <p className="text-[11px] text-[#0C1B33]/65 font-light leading-snug">
                {stat.description}
              </p>
            </div>
          ))}
        </div>

        {/* Interactive Pillars Tab Switcher */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-[#0C1B33]/10 shadow-sm">
          {/* Tab Buttons */}
          <div className="flex flex-wrap gap-3 pb-6 border-b border-[#0C1B33]/10 justify-center mb-8">
            <button
              onClick={() => setActiveTab('architecture')}
              className={`px-5 py-2.5 rounded-full text-xs font-cinzel font-semibold tracking-widest uppercase transition-all cursor-pointer ${
                activeTab === 'architecture'
                  ? 'bg-[#0C1B33] text-white shadow-md'
                  : 'bg-[#F5F2ED] text-[#0C1B33]/70 hover:text-[#0C1B33] border border-[#0C1B33]/10'
              }`}
            >
              Arquitetura
            </button>
            <button
              onClick={() => setActiveTab('gastronomy')}
              className={`px-5 py-2.5 rounded-full text-xs font-cinzel font-semibold tracking-widest uppercase transition-all cursor-pointer ${
                activeTab === 'gastronomy'
                  ? 'bg-[#0C1B33] text-white shadow-md'
                  : 'bg-[#F5F2ED] text-[#0C1B33]/70 hover:text-[#0C1B33] border border-[#0C1B33]/10'
              }`}
            >
              Gastronomia
            </button>
            <button
              onClick={() => setActiveTab('sustainability')}
              className={`px-5 py-2.5 rounded-full text-xs font-cinzel font-semibold tracking-widest uppercase transition-all cursor-pointer ${
                activeTab === 'sustainability'
                  ? 'bg-[#0C1B33] text-white shadow-md'
                  : 'bg-[#F5F2ED] text-[#0C1B33]/70 hover:text-[#0C1B33] border border-[#0C1B33]/10'
              }`}
            >
              Sustentabilidade
            </button>
            <button
              onClick={() => setActiveTab('butler')}
              className={`px-5 py-2.5 rounded-full text-xs font-cinzel font-semibold tracking-widest uppercase transition-all cursor-pointer ${
                activeTab === 'butler'
                  ? 'bg-[#0C1B33] text-white shadow-md'
                  : 'bg-[#F5F2ED] text-[#0C1B33]/70 hover:text-[#0C1B33] border border-[#0C1B33]/10'
              }`}
            >
              Mordomia 24h
            </button>
          </div>

          {/* Active Tab Panel */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <span className="text-xs font-cinzel tracking-widest text-[#B39359] uppercase font-bold block">
                {tabContents[activeTab].subtitle}
              </span>
              <h3 className="font-serif-display text-3xl sm:text-4xl text-[#0C1B33] leading-snug">
                {tabContents[activeTab].title}
              </h3>
              <p className="text-sm text-[#0C1B33]/75 leading-relaxed font-light">
                {tabContents[activeTab].description}
              </p>

              <div className="space-y-3 pt-2">
                {tabContents[activeTab].points.map((pt, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-[#B39359] shrink-0 mt-0.5" />
                    <span className="text-xs sm:text-sm text-[#0C1B33]">{pt}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 relative rounded-2xl overflow-hidden border border-[#0C1B33]/10 shadow-lg group">
              <img
                src={tabContents[activeTab].image}
                alt={tabContents[activeTab].title}
                className="w-full h-[360px] sm:h-[420px] object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0C1B33]/70 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md p-4 rounded-xl border border-[#0C1B33]/10">
                <span className="text-[11px] font-cinzel text-[#B39359] uppercase tracking-wider block font-semibold">
                  Aurelia Sanctuary Standard
                </span>
                <span className="text-xs text-[#0C1B33] font-light">
                  Excelência reconhecida pelos mais criteriosos guias globais.
                </span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
