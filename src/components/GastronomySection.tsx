import React, { useState } from 'react';
import { RESTAURANTS_DATA, CURRENCIES } from '../data/resortData';
import { Currency, Restaurant } from '../types';
import { Utensils, Award, Clock, Shirt, Sparkles, Check, ChevronRight, Calendar, X } from 'lucide-react';

interface GastronomySectionProps {
  currentCurrency: Currency;
}

export const GastronomySection: React.FC<GastronomySectionProps> = ({ currentCurrency }) => {
  const [selectedRestaurant, setSelectedRestaurant] = useState<Restaurant>(RESTAURANTS_DATA[0]);
  const [activeMenuCategoryIndex, setActiveMenuCategoryIndex] = useState(0);
  const [isTableModalOpen, setIsTableModalOpen] = useState(false);

  // Table reservation state
  const [tableDate, setTableDate] = useState('2026-09-12');
  const [tableTime, setTableTime] = useState('20:00');
  const [tableGuests, setTableGuests] = useState(2);
  const [isTableSuccess, setIsTableSuccess] = useState(false);

  const currencyConfig = CURRENCIES.find((c) => c.code === currentCurrency) || CURRENCIES[0];

  const formatPrice = (priceUSD: number) => {
    const converted = Math.round(priceUSD * currencyConfig.rateToUSD);
    return `${currencyConfig.symbol}${converted.toLocaleString()}`;
  };

  const handleBookTable = (e: React.FormEvent) => {
    e.preventDefault();
    setIsTableSuccess(true);
    setTimeout(() => {
      setIsTableSuccess(false);
      setIsTableModalOpen(false);
    }, 3000);
  };

  return (
    <section id="gastronomy" className="py-24 bg-[#09131F] relative border-b border-[#C5A059]/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-[#C5A059]/30 bg-[#0F223D]/50 mb-4">
            <Utensils className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span className="font-cinzel text-[10px] tracking-widest text-[#D4AF37] uppercase font-semibold">
              GASTRONOMIA DE CLASSE MUNDIAL
            </span>
          </div>

          <h2 className="font-serif-display text-3xl sm:text-5xl font-light text-[#FBF9F5] leading-tight mb-4">
            4 Destinos Culinários com Estrelas Michelin & Curadoria Autoral
          </h2>

          <p className="text-sm text-[#B3C0D1] font-light">
            Da essência mediterrânea ao balcão omakase exclusivo, cada restaurante do Aurelia foi projetado para elevar a culinária a uma jornada sensorial inesquecível.
          </p>
        </div>

        {/* Restaurant Selector Tabs */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-14">
          {RESTAURANTS_DATA.map((rest) => (
            <button
              key={rest.id}
              onClick={() => {
                setSelectedRestaurant(rest);
                setActiveMenuCategoryIndex(0);
              }}
              className={`p-5 rounded-2xl border text-left transition-all duration-300 cursor-pointer flex flex-col justify-between ${
                selectedRestaurant.id === rest.id
                  ? 'bg-gradient-to-b from-[#1E3A8A]/40 to-[#0F223D] border-[#D4AF37] shadow-2xl scale-[1.02]'
                  : 'glass-panel border-[#C5A059]/20 hover:border-[#C5A059]/60'
              }`}
            >
              <div>
                <span className="text-[10px] font-cinzel text-[#D4AF37] uppercase tracking-wider font-semibold block mb-1">
                  {rest.cuisine.split('(')[0]}
                </span>
                <h3 className="font-serif-display text-xl sm:text-2xl font-light text-[#FBF9F5]">
                  {rest.name}
                </h3>
              </div>
              <span className="text-[10px] text-[#B3C0D1] mt-3 block font-mono">
                {rest.hours}
              </span>
            </button>
          ))}
        </div>

        {/* Selected Restaurant Detail Showcase */}
        <div className="glass-panel rounded-3xl p-6 sm:p-10 border border-[#C5A059]/30 shadow-2xl space-y-12">
          
          {/* Main Info Header Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Image */}
            <div className="lg:col-span-6 relative rounded-2xl overflow-hidden border border-[#C5A059]/30 h-[360px] sm:h-[420px]">
              <img
                src={selectedRestaurant.image}
                alt={selectedRestaurant.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#07111E] via-transparent to-transparent" />
              
              <div className="absolute bottom-4 left-4 right-4 glass-panel p-4 rounded-xl border border-[#C5A059]/30">
                <div className="flex items-center gap-2 text-[#D4AF37] text-xs font-cinzel font-bold mb-1">
                  <Award className="w-4 h-4" />
                  <span>{selectedRestaurant.cuisine}</span>
                </div>
                <p className="text-xs text-[#EAE6DF] font-light">
                  {selectedRestaurant.tagline}
                </p>
              </div>
            </div>

            {/* Right Text Description & Chef Spotlight */}
            <div className="lg:col-span-6 space-y-6">
              <div>
                <span className="text-xs font-cinzel tracking-widest text-[#D4AF37] uppercase font-bold block mb-1">
                  {selectedRestaurant.cuisine}
                </span>
                <h3 className="font-serif-display text-3xl sm:text-5xl font-light text-[#FBF9F5]">
                  {selectedRestaurant.name}
                </h3>
              </div>

              <p className="text-sm text-[#B3C0D1] font-light leading-relaxed">
                {selectedRestaurant.description}
              </p>

              {/* Specs */}
              <div className="grid grid-cols-2 gap-4 py-4 border-y border-white/10 text-xs text-[#EAE6DF]">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#D4AF37]" />
                  <span>Horário: {selectedRestaurant.hours}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Shirt className="w-4 h-4 text-[#D4AF37]" />
                  <span>Dress Code: {selectedRestaurant.dressCode}</span>
                </div>
              </div>

              {/* Chef Card */}
              <div className="flex items-center gap-4 bg-[#07111E]/80 p-4 rounded-2xl border border-[#C5A059]/30">
                <img
                  src={selectedRestaurant.chefImage}
                  alt={selectedRestaurant.chef}
                  className="w-14 h-14 rounded-full object-cover border border-[#D4AF37]"
                />
                <div>
                  <h4 className="font-serif-display text-lg text-[#FBF9F5]">
                    Chef {selectedRestaurant.chef}
                  </h4>
                  <span className="text-[10px] font-cinzel text-[#D4AF37] uppercase block font-semibold">
                    {selectedRestaurant.chefTitle}
                  </span>
                  <p className="text-[11px] text-[#B3C0D1] italic mt-1">
                    "{selectedRestaurant.chefQuote}"
                  </p>
                </div>
              </div>

              {/* Table Reserve Trigger */}
              <button
                onClick={() => setIsTableModalOpen(true)}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#AA771C] text-[#07111E] font-cinzel text-xs font-bold uppercase tracking-widest hover:brightness-110 transition-all shadow-xl cursor-pointer"
              >
                Reservar Mesa no {selectedRestaurant.name}
              </button>
            </div>

          </div>

          {/* Interactive Menu Inspector */}
          <div className="pt-8 border-t border-[#C5A059]/20 space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <h4 className="font-serif-display text-2xl text-[#FBF9F5]">
                  Menu Degustação & Pratos Selecionados
                </h4>
                <p className="text-xs text-[#B3C0D1] font-light">
                  Preços convertidos em tempo real para {currentCurrency}
                </p>
              </div>

              {/* Category tabs */}
              <div className="flex flex-wrap gap-2">
                {selectedRestaurant.menuCategories.map((cat, idx) => (
                  <button
                    key={cat.category}
                    onClick={() => setActiveMenuCategoryIndex(idx)}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-cinzel transition-all cursor-pointer ${
                      activeMenuCategoryIndex === idx
                        ? 'bg-[#D4AF37] text-[#07111E] font-bold'
                        : 'bg-white/5 text-[#B3C0D1] hover:text-[#D4AF37]'
                    }`}
                  >
                    {cat.category}
                  </button>
                ))}
              </div>
            </div>

            {/* Menu Items List */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {selectedRestaurant.menuCategories[activeMenuCategoryIndex]?.items.map((item, i) => (
                <div key={i} className="bg-[#07111E]/60 p-5 rounded-2xl border border-white/5 hover:border-[#C5A059]/40 transition-colors flex justify-between items-start gap-4">
                  <div className="space-y-1">
                    <h5 className="font-serif-display text-lg text-[#FBF9F5]">
                      {item.name}
                    </h5>
                    <p className="text-xs text-[#B3C0D1] font-light leading-relaxed">
                      {item.description}
                    </p>
                    {item.pairing && (
                      <span className="text-[10px] text-[#D4AF37] font-mono block pt-1">
                        🍷 Sommelier Suggestion: {item.pairing}
                      </span>
                    )}
                  </div>
                  <span className="font-serif-display text-xl font-bold text-[#D4AF37] shrink-0">
                    {formatPrice(item.price)}
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

      {/* Table Reservation Modal Simulator */}
      {isTableModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="glass-panel-light max-w-md w-full rounded-3xl p-6 sm:p-8 border border-[#C5A059] relative shadow-2xl text-[#0F1C2D]">
            
            <button
              onClick={() => setIsTableModalOpen(false)}
              className="absolute top-4 right-4 p-2 rounded-full bg-[#0F1C2D]/10 hover:bg-[#0F1C2D]/20 cursor-pointer"
            >
              <X className="w-5 h-5 text-[#0F1C2D]" />
            </button>

            {isTableSuccess ? (
              <div className="text-center py-8 space-y-4">
                <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-700 flex items-center justify-center mx-auto border border-emerald-500">
                  <Check className="w-8 h-8" />
                </div>
                <h3 className="font-serif-display text-3xl font-light">
                  Mesa Reservada!
                </h3>
                <p className="text-xs text-[#334155]">
                  Sua solicitação para {selectedRestaurant.name} foi confirmada para {tableDate} às {tableTime}. O Maître aguarda sua presença.
                </p>
              </div>
            ) : (
              <form onSubmit={handleBookTable} className="space-y-5">
                <div>
                  <span className="text-xs font-cinzel text-[#AA771C] uppercase font-bold tracking-widest block">
                    Reserva de Mesa
                  </span>
                  <h3 className="font-serif-display text-3xl font-light text-[#0F1C2D]">
                    {selectedRestaurant.name}
                  </h3>
                </div>

                <div className="space-y-3 text-xs">
                  <div>
                    <label className="block font-cinzel font-semibold text-[#0F1C2D] mb-1">
                      Data da Reserva
                    </label>
                    <input
                      type="date"
                      value={tableDate}
                      onChange={(e) => setTableDate(e.target.value)}
                      required
                      className="w-full bg-[#F4EFE6] border border-[#C5A059]/40 rounded-xl px-3 py-2 text-xs text-[#0F1C2D]"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block font-cinzel font-semibold text-[#0F1C2D] mb-1">
                        Horário
                      </label>
                      <select
                        value={tableTime}
                        onChange={(e) => setTableTime(e.target.value)}
                        className="w-full bg-[#F4EFE6] border border-[#C5A059]/40 rounded-xl px-3 py-2 text-xs text-[#0F1C2D]"
                      >
                        <option value="19:00">19:00</option>
                        <option value="20:00">20:00</option>
                        <option value="21:00">21:00</option>
                        <option value="22:00">22:00</option>
                      </select>
                    </div>

                    <div>
                      <label className="block font-cinzel font-semibold text-[#0F1C2D] mb-1">
                        Pessoas
                      </label>
                      <select
                        value={tableGuests}
                        onChange={(e) => setTableGuests(Number(e.target.value))}
                        className="w-full bg-[#F4EFE6] border border-[#C5A059]/40 rounded-xl px-3 py-2 text-xs text-[#0F1C2D]"
                      >
                        <option value={1}>1 Pessoa</option>
                        <option value={2}>2 Pessoas</option>
                        <option value={4}>4 Pessoas</option>
                        <option value={6}>6 Pessoas (Mesa VIP)</option>
                      </select>
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#AA771C] text-[#07111E] font-cinzel text-xs font-bold uppercase tracking-widest hover:brightness-110 shadow-xl cursor-pointer"
                >
                  Confirmar Reserva de Mesa
                </button>
              </form>
            )}

          </div>
        </div>
      )}
    </section>
  );
};
