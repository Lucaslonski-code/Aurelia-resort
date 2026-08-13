import React, { useState } from 'react';
import { SPA_TREATMENTS_DATA, CURRENCIES } from '../data/resortData';
import { Currency } from '../types';
import { Heart, Clock, Sparkles, Check, Flower2, Sliders, ArrowRight } from 'lucide-react';

interface SpaSectionProps {
  currentCurrency: Currency;
  onOpenBooking: () => void;
}

export const SpaSection: React.FC<SpaSectionProps> = ({ currentCurrency, onOpenBooking }) => {
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'massage' | 'facial' | 'body' | 'ritual'>('all');

  // Customizer state
  const [focusArea, setFocusArea] = useState<'relax' | 'antiaging' | 'detox'>('relax');
  const [duration, setDuration] = useState<number>(90);
  const [aromaOil, setAromaOil] = useState<'jasmine' | 'marine' | 'gold'>('gold');

  const currencyConfig = CURRENCIES.find((c) => c.code === currentCurrency) || CURRENCIES[0];

  const formatPrice = (priceUSD: number) => {
    const converted = Math.round(priceUSD * currencyConfig.rateToUSD);
    return `${currencyConfig.symbol}${converted.toLocaleString()}`;
  };

  const calculateCustomPrice = () => {
    let base = 250;
    if (duration === 90) base += 120;
    if (duration === 180) base += 450;
    if (aromaOil === 'gold') base += 80;
    return base;
  };

  const filteredTreatments = SPA_TREATMENTS_DATA.filter((t) => {
    if (selectedCategory === 'all') return true;
    return t.category === selectedCategory;
  });

  return (
    <section id="spa" className="py-24 bg-[#F5F2ED] relative border-b border-[#0C1B33]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-[#B39359]/30 bg-white mb-4">
            <Flower2 className="w-3.5 h-3.5 text-[#B39359]" />
            <span className="font-cinzel text-[10px] tracking-[0.3em] text-[#B39359] uppercase font-semibold">
              AURELIA CLIFFSIDE SPA SANCTUARY
            </span>
          </div>

          <h2 className="font-serif-display text-3xl sm:text-5xl font-light text-[#0C1B33] leading-tight mb-4">
            Santuário Holístico de Regeneração & Bem-Estar Marinho
          </h2>

          <p className="text-sm text-[#0C1B33]/75 font-light">
            Inspirado na sabedoria das antigas terapias marinhas e na biotecnologia celular moderna. Cabines abertas para o oceano com hidroterapia e óleos botânicos orgânicos.
          </p>
        </div>

        {/* Interactive Customizer Tool */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-[#0C1B33]/12 shadow-md mb-16 text-[#0C1B33]">
          <div className="flex items-center gap-2 mb-6 border-b border-[#0C1B33]/10 pb-4">
            <Sliders className="w-5 h-5 text-[#B39359]" />
            <h3 className="font-serif-display text-2xl text-[#0C1B33]">
              Personalizador de Ritual Holístico sob Medida
            </h3>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
            
            {/* Customizer Controls */}
            <div className="space-y-5 lg:col-span-2">
              
              {/* Focus */}
              <div>
                <label className="block text-xs font-cinzel text-[#B39359] uppercase tracking-wider mb-2 font-semibold">
                  1. Foco do Tratamento
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { id: 'relax', label: 'Relaxamento Músculo-Mental' },
                    { id: 'antiaging', label: 'Rejuvenescimento Facial 24K' },
                    { id: 'detox', label: 'Desintoxicação Linfática' },
                  ].map((f) => (
                    <button
                      key={f.id}
                      onClick={() => setFocusArea(f.id as any)}
                      className={`p-3 rounded-xl text-xs font-cinzel text-center transition-all cursor-pointer border ${
                        focusArea === f.id
                          ? 'bg-[#0C1B33] text-white font-bold border-[#0C1B33]'
                          : 'bg-[#F5F2ED] text-[#0C1B33]/70 border-[#0C1B33]/10 hover:text-[#0C1B33]'
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Duration */}
              <div>
                <label className="block text-xs font-cinzel text-[#B39359] uppercase tracking-wider mb-2 font-semibold">
                  2. Duração da Sessão
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { mins: 60, label: '60 Minutos' },
                    { mins: 90, label: '90 Minutos (Recomendado)' },
                    { mins: 180, label: '180 Minutos (Ritual Real)' },
                  ].map((d) => (
                    <button
                      key={d.mins}
                      onClick={() => setDuration(d.mins)}
                      className={`p-3 rounded-xl text-xs font-cinzel text-center transition-all cursor-pointer border ${
                        duration === d.mins
                          ? 'bg-[#0C1B33] text-white font-bold border-[#0C1B33]'
                          : 'bg-[#F5F2ED] text-[#0C1B33]/70 border-[#0C1B33]/10 hover:text-[#0C1B33]'
                      }`}
                    >
                      {d.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Essential Oil */}
              <div>
                <label className="block text-xs font-cinzel text-[#B39359] uppercase tracking-wider mb-2 font-semibold">
                  3. Elixir Botânico
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { id: 'jasmine', label: 'Sândalo & Jasmim Silvestre' },
                    { id: 'marine', label: 'Brisa Marinha & Extrato de Algas' },
                    { id: 'gold', label: 'Infusão de Ouro 24K & Alfazema' },
                  ].map((o) => (
                    <button
                      key={o.id}
                      onClick={() => setAromaOil(o.id as any)}
                      className={`p-3 rounded-xl text-xs font-cinzel text-center transition-all cursor-pointer border ${
                        aromaOil === o.id
                          ? 'bg-[#0C1B33] text-white font-bold border-[#0C1B33]'
                          : 'bg-[#F5F2ED] text-[#0C1B33]/70 border-[#0C1B33]/10 hover:text-[#0C1B33]'
                      }`}
                    >
                      {o.label}
                    </button>
                  ))}
                </div>
              </div>

            </div>

            {/* Generated Prescription Card */}
            <div className="bg-[#F5F2ED] p-6 rounded-2xl border border-[#0C1B33]/15 space-y-4 shadow-sm text-[#0C1B33]">
              <span className="text-[10px] font-cinzel text-[#B39359] uppercase font-bold tracking-widest block">
                Prescrição de Bem-Estar Gerada
              </span>
              <h4 className="font-serif-display text-2xl text-[#0C1B33]">
                Ritual Bio-Sincronizado {duration}min
              </h4>
              <p className="text-xs text-[#0C1B33]/75 font-light">
                Iniciando com hidromassagem mineral nas falésias e aromaterapia personalizada.
              </p>

              <div className="pt-2 border-t border-[#0C1B33]/10 flex justify-between items-center">
                <div>
                  <span className="text-[10px] text-[#0C1B33]/60 uppercase block">Investimento</span>
                  <span className="font-serif-display text-2xl font-bold text-[#B39359]">
                    {formatPrice(calculateCustomPrice())}
                  </span>
                </div>
                <button
                  onClick={onOpenBooking}
                  className="px-5 py-2.5 rounded-xl bg-[#0C1B33] text-white font-cinzel text-xs font-semibold uppercase hover:bg-[#B39359] transition-colors shadow-sm cursor-pointer"
                >
                  Agendar Spa
                </button>
              </div>
            </div>

          </div>
        </div>

        {/* Regular Treatments List Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredTreatments.map((t) => (
            <div
              key={t.id}
              className="bg-white p-6 rounded-2xl border border-[#0C1B33]/12 hover:border-[#B39359] transition-all flex flex-col justify-between space-y-4 shadow-sm text-[#0C1B33]"
            >
              <div>
                <div className="flex justify-between items-start gap-4 mb-2">
                  <h3 className="font-serif-display text-2xl font-light text-[#0C1B33]">
                    {t.name}
                  </h3>
                  <span className="font-serif-display text-2xl font-bold text-[#B39359] shrink-0">
                    {formatPrice(t.price)}
                  </span>
                </div>

                <div className="flex items-center gap-2 text-xs text-[#B39359] mb-3">
                  <Clock className="w-3.5 h-3.5" />
                  <span>Duração: {t.durationMinutes} minutos</span>
                </div>

                <p className="text-xs text-[#0C1B33]/75 font-light leading-relaxed mb-4">
                  {t.description}
                </p>

                <div className="space-y-1.5 border-t border-[#0C1B33]/10 pt-3">
                  {t.benefits.map((b, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-[#0C1B33]/80">
                      <Check className="w-3.5 h-3.5 text-[#B39359]" />
                      <span>{b}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button
                onClick={onOpenBooking}
                className="w-full py-2.5 rounded-xl border border-[#0C1B33]/20 bg-[#F5F2ED] hover:bg-[#0C1B33] hover:text-white text-xs font-cinzel font-semibold text-[#0C1B33] transition-all cursor-pointer"
              >
                Incluir na Reserva
              </button>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
