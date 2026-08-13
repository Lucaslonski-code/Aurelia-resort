import React, { useState } from 'react';
import { CABANAS_DATA, CURRENCIES } from '../data/resortData';
import { Currency, Cabana } from '../types';
import { Sun, Waves, Check, ShieldCheck, Sparkles, X, Calendar } from 'lucide-react';

interface PoolsBeachSectionProps {
  currentCurrency: Currency;
}

export const PoolsBeachSection: React.FC<PoolsBeachSectionProps> = ({ currentCurrency }) => {
  const [selectedCabana, setSelectedCabana] = useState<Cabana | null>(null);
  const [isCabanaSuccess, setIsCabanaSuccess] = useState(false);

  const currencyConfig = CURRENCIES.find((c) => c.code === currentCurrency) || CURRENCIES[0];

  const formatPrice = (priceUSD: number) => {
    const converted = Math.round(priceUSD * currencyConfig.rateToUSD);
    return `${currencyConfig.symbol}${converted.toLocaleString()}`;
  };

  const handleReserveCabana = (e: React.FormEvent) => {
    e.preventDefault();
    setIsCabanaSuccess(true);
    setTimeout(() => {
      setIsCabanaSuccess(false);
      setSelectedCabana(null);
    }, 2500);
  };

  return (
    <section id="pools" className="py-24 bg-[#F5F2ED] relative border-b border-[#0C1B33]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-[#B39359]/30 bg-white mb-4">
            <Waves className="w-3.5 h-3.5 text-[#B39359]" />
            <span className="font-cinzel text-[10px] tracking-[0.3em] text-[#B39359] uppercase font-semibold">
              PISCINAS INFINITAS & PRAIA PRIVATIVA
            </span>
          </div>

          <h2 className="font-serif-display text-3xl sm:text-5xl font-light text-[#0C1B33] leading-tight mb-4">
            Onde a Água Cristalina se Funde ao Horizonte Infinito
          </h2>

          <p className="text-sm text-[#0C1B33]/75 font-light">
            3 níveis de piscinas aquecidas de pedra vulcânica e 1.200 metros de praia privativa com areia fina e cabanas climatizadas com serviço de barman dedicado.
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="bg-white rounded-2xl overflow-hidden border border-[#0C1B33]/12 group shadow-sm text-[#0C1B33]">
            <div className="h-56 relative overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800&q=85"
                alt="Main Infinity Pool"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0C1B33]/70 via-transparent to-transparent" />
            </div>
            <div className="p-6 space-y-2">
              <h3 className="font-serif-display text-2xl text-[#0C1B33]">
                Piscina Principal de Borda Infinita
              </h3>
              <p className="text-xs text-[#0C1B33]/75 font-light leading-relaxed">
                Piscina multinível aquecida com iluminação noturna de fibra ótica simulando constelações.
              </p>
            </div>
          </div>

          <div className="bg-white rounded-2xl overflow-hidden border border-[#0C1B33]/12 group shadow-sm text-[#0C1B33]">
            <div className="h-56 relative overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=85"
                alt="Adults Pool"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0C1B33]/70 via-transparent to-transparent" />
            </div>
            <div className="p-6 space-y-2">
              <h3 className="font-serif-display text-2xl text-[#0C1B33]">
                Piscina Adultos-Only nas Falésias
              </h3>
              <p className="text-xs text-[#0C1B33]/75 font-light leading-relaxed">
                Ambiente silencioso com vista panorâmica do pôr do sol e cabanas VIP privativas.
              </p>
            </div>
          </div>

          <div className="bg-white rounded-2xl overflow-hidden border border-[#0C1B33]/12 group shadow-sm text-[#0C1B33]">
            <div className="h-56 relative overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1515443961218-a51367888e4b?auto=format&fit=crop&w=800&q=85"
                alt="Private Beach Cove"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0C1B33]/70 via-transparent to-transparent" />
            </div>
            <div className="p-6 space-y-2">
              <h3 className="font-serif-display text-2xl text-[#0C1B33]">
                Sabbia Beach Cove Privativa
              </h3>
              <p className="text-xs text-[#0C1B33]/75 font-light leading-relaxed">
                Praia protegida com águas calmas, espreguiçadeiras king-size e bar de champagne pé na areia.
              </p>
            </div>
          </div>
        </div>

        {/* Interactive Cabana Reservation Section */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-[#0C1B33]/12 shadow-md text-[#0C1B33]">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8 pb-6 border-b border-[#0C1B33]/10">
            <div>
              <span className="text-xs font-cinzel text-[#B39359] uppercase tracking-widest font-bold block mb-1">
                SISTEMA INTERATIVO DE CABANAS VIP
              </span>
              <h3 className="font-serif-display text-2xl sm:text-3xl text-[#0C1B33]">
                Selecione sua Cabana de Luxo para o Dia
              </h3>
            </div>
            <span className="text-xs text-[#0C1B33]/75 font-light">
              Inclui champagne, frutas tropicais e atendimento exclusivo por mordomo de praia.
            </span>
          </div>

          {/* Cabana Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CABANAS_DATA.map((cab) => (
              <div
                key={cab.id}
                className={`p-6 rounded-2xl border transition-all duration-300 flex flex-col justify-between space-y-4 ${
                  cab.status === 'reserved'
                    ? 'bg-gray-100 border-gray-200 opacity-60'
                    : 'bg-[#F5F2ED] border-[#0C1B33]/12 hover:border-[#B39359]'
                }`}
              >
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="font-serif-display text-2xl text-[#0C1B33]">
                      Cabana #{cab.number}
                    </span>
                    <span
                      className={`text-[10px] font-cinzel font-bold px-2.5 py-1 rounded-full uppercase ${
                        cab.status === 'available'
                          ? 'bg-emerald-500/20 text-emerald-800 border border-emerald-500/30'
                          : cab.status === 'premium'
                          ? 'bg-[#B39359]/20 text-[#B39359] border border-[#B39359]/40'
                          : 'bg-rose-500/20 text-rose-800'
                      }`}
                    >
                      {cab.status === 'available' ? 'Disponível' : cab.status === 'premium' ? 'Premium Cliffside' : 'Reservada'}
                    </span>
                  </div>

                  <span className="text-xs text-[#B39359] block font-semibold">
                    {cab.location} • Até {cab.capacity} Pessoas
                  </span>

                  <div className="space-y-1 pt-2">
                    {cab.features.map((f, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs text-[#0C1B33]/80">
                        <Check className="w-3.5 h-3.5 text-[#B39359]" />
                        <span>{f}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-[#0C1B33]/10 flex justify-between items-center">
                  <div>
                    <span className="text-[10px] text-[#0C1B33]/60 uppercase block">Diária</span>
                    <span className="font-serif-display text-xl font-bold text-[#B39359]">
                      {formatPrice(cab.pricePerDay)}
                    </span>
                  </div>

                  <button
                    disabled={cab.status === 'reserved'}
                    onClick={() => setSelectedCabana(cab)}
                    className={`px-4 py-2 rounded-xl font-cinzel text-xs font-semibold uppercase transition-all ${
                      cab.status === 'reserved'
                        ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                        : 'bg-[#0C1B33] text-white hover:bg-[#B39359] shadow-sm cursor-pointer'
                    }`}
                  >
                    {cab.status === 'reserved' ? 'Esgotada' : 'Reservar Cabana'}
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>

      {/* Cabana Reservation Modal Simulator */}
      {selectedCabana && (
        <div className="fixed inset-0 z-50 bg-[#0C1B33]/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-[#F5F2ED] max-w-md w-full rounded-3xl p-6 sm:p-8 border border-[#0C1B33]/20 relative shadow-2xl text-[#0C1B33]">
            
            <button
              onClick={() => setSelectedCabana(null)}
              className="absolute top-4 right-4 p-2 rounded-full bg-white/80 hover:bg-white cursor-pointer shadow-sm"
            >
              <X className="w-5 h-5 text-[#0C1B33]" />
            </button>

            {isCabanaSuccess ? (
              <div className="text-center py-8 space-y-4">
                <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-800 flex items-center justify-center mx-auto border border-emerald-500">
                  <Check className="w-8 h-8" />
                </div>
                <h3 className="font-serif-display text-3xl font-light">
                  Cabana #{selectedCabana.number} Reservada!
                </h3>
                <p className="text-xs text-[#0C1B33]/80">
                  Sua cabana VIP na {selectedCabana.location} foi confirmada com sucesso. Garrafa de champagne no gelo aguarda por você.
                </p>
              </div>
            ) : (
              <form onSubmit={handleReserveCabana} className="space-y-5">
                <div>
                  <span className="text-xs font-cinzel text-[#B39359] uppercase font-bold tracking-widest block">
                    Reserva de Cabana VIP
                  </span>
                  <h3 className="font-serif-display text-3xl font-light text-[#0C1B33]">
                    Cabana #{selectedCabana.number} ({selectedCabana.location})
                  </h3>
                </div>

                <div className="p-3 bg-white rounded-xl text-xs space-y-1 border border-[#0C1B33]/10">
                  <span className="font-semibold block">Inclusões:</span>
                  {selectedCabana.features.map((f, i) => (
                    <div key={i} className="text-[#0C1B33]/80">• {f}</div>
                  ))}
                </div>

                <div className="space-y-3 text-xs">
                  <div>
                    <label className="block font-cinzel font-semibold text-[#0C1B33] mb-1">
                      Data do Uso da Cabana
                    </label>
                    <input
                      type="date"
                      defaultValue="2026-09-12"
                      required
                      className="w-full bg-white border border-[#0C1B33]/20 rounded-xl px-3 py-2 text-xs text-[#0C1B33]"
                    />
                  </div>
                </div>

                <div className="pt-2 flex justify-between items-center border-t border-[#0C1B33]/10">
                  <div>
                    <span className="text-[10px] text-[#0C1B33]/60 uppercase block">Total</span>
                    <span className="font-serif-display text-2xl font-bold text-[#B39359]">
                      {formatPrice(selectedCabana.pricePerDay)}
                    </span>
                  </div>

                  <button
                    type="submit"
                    className="px-6 py-3 rounded-xl bg-[#0C1B33] text-white font-cinzel text-xs font-bold uppercase tracking-widest hover:bg-[#B39359] transition-colors shadow-md cursor-pointer"
                  >
                    Confirmar Cabana
                  </button>
                </div>
              </form>
            )}

          </div>
        </div>
      )}
    </section>
  );
};
