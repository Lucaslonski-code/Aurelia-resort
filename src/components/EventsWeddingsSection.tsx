import React, { useState } from 'react';
import { Heart, Users, Sparkles, Check, Calculator, Send } from 'lucide-react';
import { CURRENCIES } from '../data/resortData';
import { Currency } from '../types';

interface EventsWeddingsSectionProps {
  currentCurrency: Currency;
}

export const EventsWeddingsSection: React.FC<EventsWeddingsSectionProps> = ({ currentCurrency }) => {
  const [eventType, setEventType] = useState<'wedding' | 'corporate' | 'buyout'>('wedding');
  const [guestCount, setGuestCount] = useState<number>(50);
  const [durationDays, setDurationDays] = useState<number>(3);
  const [packageTier, setPackageTier] = useState<'gold' | 'platinum' | 'royal'>('platinum');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const currencyConfig = CURRENCIES.find((c) => c.code === currentCurrency) || CURRENCIES[0];

  const formatPrice = (priceUSD: number) => {
    const converted = Math.round(priceUSD * currencyConfig.rateToUSD);
    return `${currencyConfig.symbol}${converted.toLocaleString()}`;
  };

  const calculateEstimate = () => {
    let baseDayRate = 25000; // base event venue & buyout
    if (eventType === 'buyout') baseDayRate = 95000; // full 45 villas resort buyout per day
    if (eventType === 'wedding') baseDayRate = 35000;

    let perGuestRate = 450;
    if (packageTier === 'platinum') perGuestRate = 750;
    if (packageTier === 'royal') perGuestRate = 1200;

    const total = (baseDayRate * durationDays) + (guestCount * perGuestRate * durationDays);
    return total;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
    }, 4000);
  };

  return (
    <section id="events" className="py-24 bg-[#F5F2ED] relative border-b border-[#0C1B33]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-[#B39359]/30 bg-white mb-4">
            <Heart className="w-3.5 h-3.5 text-[#B39359]" />
            <span className="font-cinzel text-[10px] tracking-[0.3em] text-[#B39359] uppercase font-semibold">
              CASAMENTOS & BUYOUTS EXCLUSIVOS
            </span>
          </div>

          <h2 className="font-serif-display text-3xl sm:text-5xl font-light text-[#0C1B33] leading-tight mb-4">
            O Cenário Perfeito para Inesquecíveis Casamentos & Eventos
          </h2>

          <p className="text-sm text-[#0C1B33]/75 font-light">
            Celebre momentos monumentais com o resort inteiramente reservado para os seus convidados. Cerimônias de casamento no pôr do sol das falésias com flores raras e gastronomia autoral.
          </p>
        </div>

        {/* Interactive Event Calculator */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-[#0C1B33]/12 shadow-md text-[#0C1B33]">
          <div className="flex items-center gap-2 mb-8 pb-4 border-b border-[#0C1B33]/10">
            <Calculator className="w-5 h-5 text-[#B39359]" />
            <h3 className="font-serif-display text-2xl text-[#0C1B33]">
              Simulador de Buyout Privativo & Estimativa Instantânea
            </h3>
          </div>

          {isSubmitted ? (
            <div className="text-center py-12 space-y-4">
              <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-800 flex items-center justify-center mx-auto border border-emerald-500">
                <Check className="w-8 h-8" />
              </div>
              <h4 className="font-serif-display text-3xl text-[#0C1B33]">
                Proposta Privativa Enviada!
              </h4>
              <p className="text-sm text-[#0C1B33]/80 max-w-md mx-auto font-light">
                O nosso Diretor de Eventos Privativos e Weddings entrará em contato em até 2 horas com o itinerário detalhado do seu Buyout.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              
              {/* Controls */}
              <div className="lg:col-span-7 space-y-6">
                
                {/* Event Type */}
                <div>
                  <label className="block text-xs font-cinzel text-[#B39359] uppercase tracking-wider mb-2 font-semibold">
                    1. Tipo de Evento Celebração
                  </label>
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { id: 'wedding', label: 'Casamento de Luxo' },
                      { id: 'corporate', label: 'Retiro Executivo' },
                      { id: 'buyout', label: 'Buyout Total Resort' },
                    ].map((t) => (
                      <button
                        type="button"
                        key={t.id}
                        onClick={() => setEventType(t.id as any)}
                        className={`p-3 rounded-xl text-xs font-cinzel text-center transition-all cursor-pointer border ${
                          eventType === t.id
                            ? 'bg-[#0C1B33] text-white font-bold border-[#0C1B33]'
                            : 'bg-[#F5F2ED] text-[#0C1B33]/70 border-[#0C1B33]/10 hover:text-[#0C1B33]'
                        }`}
                      >
                        {t.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Guest Count Slider */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="text-xs font-cinzel text-[#B39359] uppercase tracking-wider font-semibold">
                      2. Número de Convidados VIP
                    </label>
                    <span className="font-serif-display text-xl text-[#B39359] font-bold">
                      {guestCount} Convidados
                    </span>
                  </div>
                  <input
                    type="range"
                    min={10}
                    max={150}
                    step={5}
                    value={guestCount}
                    onChange={(e) => setGuestCount(Number(e.target.value))}
                    className="w-full accent-[#0C1B33] cursor-pointer"
                  />
                </div>

                {/* Days */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="text-xs font-cinzel text-[#B39359] uppercase tracking-wider font-semibold">
                      3. Duração do Evento / Estada
                    </label>
                    <span className="font-serif-display text-xl text-[#B39359] font-bold">
                      {durationDays} Dias / Noites
                    </span>
                  </div>
                  <input
                    type="range"
                    min={2}
                    max={7}
                    step={1}
                    value={durationDays}
                    onChange={(e) => setDurationDays(Number(e.target.value))}
                    className="w-full accent-[#0C1B33] cursor-pointer"
                  />
                </div>

                {/* Package Tier */}
                <div>
                  <label className="block text-xs font-cinzel text-[#B39359] uppercase tracking-wider mb-2 font-semibold">
                    4. Nível do Serviço Gastronômico & Decoração
                  </label>
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { id: 'gold', label: 'Gold Selection' },
                      { id: 'platinum', label: 'Platinum All-Inclusive' },
                      { id: 'royal', label: 'Royal Imperial Prestige' },
                    ].map((p) => (
                      <button
                        type="button"
                        key={p.id}
                        onClick={() => setPackageTier(p.id as any)}
                        className={`p-3 rounded-xl text-xs font-cinzel text-center transition-all cursor-pointer border ${
                          packageTier === p.id
                            ? 'bg-[#0C1B33] text-white font-bold border-[#0C1B33]'
                            : 'bg-[#F5F2ED] text-[#0C1B33]/70 border-[#0C1B33]/10 hover:text-[#0C1B33]'
                        }`}
                      >
                        {p.label}
                      </button>
                    ))}
                  </div>
                </div>

              </div>

              {/* Estimate Summary Box */}
              <div className="lg:col-span-5 bg-[#F5F2ED] p-8 rounded-3xl border border-[#0C1B33]/15 shadow-sm space-y-6 text-[#0C1B33]">
                <span className="text-[10px] font-cinzel text-[#B39359] uppercase font-bold tracking-widest block">
                  ORÇAMENTO ILUSTRATIVO DE BUYOUT
                </span>

                <div>
                  <span className="text-xs text-[#0C1B33]/60 uppercase block mb-1">Investimento Total Estimado</span>
                  <span className="font-serif-display text-4xl font-bold text-[#B39359] block">
                    {formatPrice(calculateEstimate())}
                  </span>
                  <span className="text-[10px] text-[#0C1B33]/70 block mt-1">
                    Inclui hospedagem nas vilas, catering Michelin, segurança privativa e transfers em helicóptero.
                  </span>
                </div>

                <div className="space-y-2 pt-4 border-t border-[#0C1B33]/10 text-xs text-[#0C1B33]/80">
                  <div className="flex justify-between">
                    <span>Evento:</span>
                    <span className="font-semibold text-[#B39359] uppercase">{eventType}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Hóspedes / Convidados:</span>
                    <span className="font-semibold text-[#B39359]">{guestCount} Pessoas</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Duração:</span>
                    <span className="font-semibold text-[#B39359]">{durationDays} Noites</span>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-[#0C1B33] text-white font-cinzel text-xs font-semibold uppercase tracking-widest hover:bg-[#B39359] transition-colors flex items-center justify-center gap-2 shadow-sm cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Solicitar Proposta Concierge</span>
                </button>
              </div>

            </form>
          )}

        </div>

      </div>
    </section>
  );
};
