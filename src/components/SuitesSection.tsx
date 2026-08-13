import React, { useState } from 'react';
import { Suite, SuiteCategory, Currency } from '../types';
import { SUITES_DATA, CURRENCIES } from '../data/resortData';
import { Maximize2, Users, Bed, ChevronLeft, ChevronRight, Check, Sparkles, X, ShieldCheck, ArrowRight, Compass } from 'lucide-react';

interface SuitesSectionProps {
  currentCurrency: Currency;
  onSelectSuiteToBook: (suiteId: string) => void;
}

export const SuitesSection: React.FC<SuitesSectionProps> = ({
  currentCurrency,
  onSelectSuiteToBook
}) => {
  const [selectedCategory, setSelectedCategory] = useState<SuiteCategory>('all');
  const [activeSuiteModal, setActiveSuiteModal] = useState<Suite | null>(null);
  const [imageIndices, setImageIndices] = useState<{ [key: string]: number }>({});

  const currencyConfig = CURRENCIES.find((c) => c.code === currentCurrency) || CURRENCIES[0];

  const formatPrice = (priceUSD: number) => {
    const converted = Math.round(priceUSD * currencyConfig.rateToUSD);
    return `${currencyConfig.symbol}${converted.toLocaleString()}`;
  };

  const filteredSuites = SUITES_DATA.filter((suite) => {
    if (selectedCategory === 'all') return true;
    return suite.category === selectedCategory;
  });

  const handleNextImage = (e: React.MouseEvent, suiteId: string, max: number) => {
    e.stopPropagation();
    setImageIndices((prev) => ({
      ...prev,
      [suiteId]: ((prev[suiteId] || 0) + 1) % max
    }));
  };

  const handlePrevImage = (e: React.MouseEvent, suiteId: string, max: number) => {
    e.stopPropagation();
    setImageIndices((prev) => ({
      ...prev,
      [suiteId]: ((prev[suiteId] || 0) - 1 + max) % max
    }));
  };

  return (
    <section id="suites" className="py-24 bg-[#F5F2ED] relative border-b border-[#0C1B33]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-[#B39359]/30 bg-white mb-4">
            <Sparkles className="w-3.5 h-3.5 text-[#B39359]" />
            <span className="font-cinzel text-[10px] tracking-[0.3em] text-[#B39359] uppercase font-semibold">
              ACOMODAÇÕES REAIS
            </span>
          </div>

          <h2 className="font-serif-display text-3xl sm:text-5xl lg:text-6xl font-light text-[#0C1B33] leading-tight mb-4">
            Suítes & Vilas com Piscina de Borda Infinita Privativa
          </h2>

          <p className="text-sm sm:text-base text-[#0C1B33]/75 font-light">
            Cada refúgio foi escavado na paisagem para garantir total privacidade, panoramas irrestritos do horizonte marítimo e acabamentos em mármore raro e madeira nobre.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-14">
          {[
            { id: 'all', label: 'Todas as Suítes' },
            { id: 'overwater', label: 'Overwater Haven' },
            { id: 'cliffside', label: 'Cliffside Sanctuary' },
            { id: 'beachfront', label: 'Sabbia Beachfront' },
            { id: 'presidential', label: 'Royal Sanctuary Villa' }
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id as SuiteCategory)}
              className={`px-6 py-2.5 rounded-full text-xs font-cinzel font-semibold tracking-widest uppercase transition-all cursor-pointer ${
                selectedCategory === cat.id
                  ? 'bg-[#0C1B33] text-white shadow-md scale-105'
                  : 'bg-white text-[#0C1B33]/80 hover:text-[#0C1B33] border border-[#0C1B33]/15 hover:border-[#B39359]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Suites Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredSuites.map((suite) => {
            const currentImgIndex = imageIndices[suite.id] || 0;
            return (
              <div
                key={suite.id}
                className="bg-white rounded-2xl overflow-hidden border border-[#0C1B33]/12 hover:border-[#B39359] transition-all duration-500 shadow-sm flex flex-col justify-between group hover:-translate-y-1.5"
              >
                <div>
                  {/* Interactive Photo Slider Container */}
                  <div className="relative h-64 sm:h-72 overflow-hidden bg-[#0C1B33]">
                    <img
                      src={suite.images[currentImgIndex]}
                      alt={suite.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0C1B33]/80 via-transparent to-black/20" />

                    {/* Image Navigation Arrows */}
                    {suite.images.length > 1 && (
                      <>
                        <button
                          onClick={(e) => handlePrevImage(e, suite.id, suite.images.length)}
                          className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/80 hover:bg-[#0C1B33] hover:text-white text-[#0C1B33] opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer shadow-md"
                        >
                          <ChevronLeft className="w-4 h-4" />
                        </button>
                        <button
                          onClick={(e) => handleNextImage(e, suite.id, suite.images.length)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/80 hover:bg-[#0C1B33] hover:text-white text-[#0C1B33] opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer shadow-md"
                        >
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      </>
                    )}

                    {/* Category Badge */}
                    <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-cinzel font-semibold text-[#B39359] uppercase tracking-wider border border-[#0C1B33]/10">
                      {suite.category}
                    </div>

                    {/* Image Dots */}
                    <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5 z-10">
                      {suite.images.map((_, idx) => (
                        <span
                          key={idx}
                          className={`h-1.5 rounded-full transition-all ${
                            idx === currentImgIndex ? 'w-5 bg-[#B39359]' : 'w-1.5 bg-white/50'
                          }`}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Suite Info Content */}
                  <div className="p-6 sm:p-7 space-y-4">
                    <span className="text-[11px] font-cinzel tracking-[0.2em] text-[#B39359] uppercase block font-semibold">
                      {suite.tagline}
                    </span>

                    <h3 className="font-serif-display text-2xl font-light text-[#0C1B33] group-hover:text-[#B39359] transition-colors">
                      {suite.name}
                    </h3>

                    {/* Specs Icons */}
                    <div className="grid grid-cols-3 gap-2 pt-2 pb-3 border-y border-[#0C1B33]/10 text-xs text-[#0C1B33]/80">
                      <div className="flex items-center gap-1.5">
                        <Maximize2 className="w-3.5 h-3.5 text-[#B39359]" />
                        <span>{suite.areaSqm} m²</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Users className="w-3.5 h-3.5 text-[#B39359]" />
                        <span>Até {suite.maxGuests} Pessoas</span>
                      </div>
                      <div className="flex items-center gap-1.5 col-span-3 sm:col-span-1">
                        <Bed className="w-3.5 h-3.5 text-[#B39359]" />
                        <span className="truncate">{suite.bedType.split(' ')[0]} King</span>
                      </div>
                    </div>

                    {/* Highlights */}
                    <p className="text-xs text-[#0C1B33]/70 font-light line-clamp-2">
                      {suite.description}
                    </p>

                    {/* Amenities pills */}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {suite.amenities.slice(0, 3).map((a, i) => (
                        <span key={i} className="text-[10px] bg-[#F5F2ED] px-2.5 py-1 rounded-md text-[#B39359] border border-[#0C1B33]/10 font-mono">
                          ✓ {a}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Card Footer Price & Actions */}
                <div className="p-6 sm:p-7 pt-0 border-t border-[#0C1B33]/5 mt-4 flex items-center justify-between gap-3">
                  <div>
                    <span className="text-[10px] font-cinzel text-[#0C1B33]/60 uppercase tracking-wider block">
                      A partir de
                    </span>
                    <span className="font-serif-display text-2xl font-bold text-[#B39359]">
                      {formatPrice(suite.pricePerNight)}
                    </span>
                    <span className="text-[10px] text-[#0C1B33]/60"> /noite</span>
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() => setActiveSuiteModal(suite)}
                      className="px-3.5 py-2 rounded-xl bg-[#F5F2ED] hover:bg-[#0C1B33] hover:text-white text-xs font-cinzel font-medium text-[#0C1B33] border border-[#0C1B33]/15 transition-all cursor-pointer"
                    >
                      Detalhes
                    </button>
                    <button
                      onClick={() => onSelectSuiteToBook(suite.id)}
                      className="px-4 py-2 rounded-xl bg-[#0C1B33] text-white text-xs font-cinzel font-semibold uppercase hover:bg-[#B39359] transition-all cursor-pointer shadow-sm"
                    >
                      Reservar
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>

      {/* Detailed Suite Modal */}
      {activeSuiteModal && (
        <div className="fixed inset-0 z-50 bg-[#0C1B33]/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          <div className="bg-[#F5F2ED] max-w-4xl w-full rounded-3xl overflow-hidden shadow-2xl border border-[#0C1B33]/20 relative my-8 max-h-[90vh] flex flex-col text-[#0C1B33]">
            
            {/* Modal Header */}
            <div className="relative h-72 sm:h-96 shrink-0 overflow-hidden">
              <img
                src={activeSuiteModal.images[0]}
                alt={activeSuiteModal.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0C1B33] via-[#0C1B33]/30 to-transparent" />
              
              <button
                onClick={() => setActiveSuiteModal(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-white/90 text-[#0C1B33] hover:text-[#B39359] border border-[#0C1B33]/20 cursor-pointer shadow-md"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="absolute bottom-6 left-6 right-6 text-white">
                <span className="text-xs font-cinzel tracking-[0.2em] text-[#B39359] uppercase font-bold block mb-1">
                  {activeSuiteModal.tagline}
                </span>
                <h3 className="font-serif-display text-3xl sm:text-5xl font-light">
                  {activeSuiteModal.name}
                </h3>
              </div>
            </div>

            {/* Modal Body */}
            <div className="p-6 sm:p-10 overflow-y-auto space-y-8 text-[#0C1B33]">
              <p className="text-sm sm:text-base leading-relaxed text-[#0C1B33]/85 font-light">
                {activeSuiteModal.description}
              </p>

              {/* Specs Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 bg-white p-4 rounded-2xl border border-[#0C1B33]/10 text-center text-xs">
                <div>
                  <span className="text-[10px] font-cinzel text-[#B39359] uppercase block font-semibold">Área Privativa</span>
                  <span className="font-serif-display text-xl font-bold text-[#0C1B33]">{activeSuiteModal.areaSqm} m²</span>
                </div>
                <div>
                  <span className="text-[10px] font-cinzel text-[#B39359] uppercase block font-semibold">Capacidade</span>
                  <span className="font-serif-display text-xl font-bold text-[#0C1B33]">{activeSuiteModal.maxGuests} Hóspedes</span>
                </div>
                <div>
                  <span className="text-[10px] font-cinzel text-[#B39359] uppercase block font-semibold">Configuração</span>
                  <span className="font-serif-display text-sm font-bold text-[#0C1B33] truncate block">{activeSuiteModal.bedType}</span>
                </div>
                <div>
                  <span className="text-[10px] font-cinzel text-[#B39359] uppercase block font-semibold">Tarifa Ilustrativa</span>
                  <span className="font-serif-display text-xl font-bold text-[#B39359]">{formatPrice(activeSuiteModal.pricePerNight)}/noite</span>
                </div>
              </div>

              {/* Gallery Preview Thumbnails */}
              <div>
                <h4 className="font-cinzel text-xs font-bold uppercase tracking-wider text-[#0C1B33] mb-3">
                  Galeria de Fotos da Acomodação
                </h4>
                <div className="grid grid-cols-3 gap-3">
                  {activeSuiteModal.images.map((img, idx) => (
                    <img key={idx} src={img} alt="Preview" className="w-full h-28 object-cover rounded-xl border border-[#0C1B33]/15" />
                  ))}
                </div>
              </div>

              {/* Amenities List */}
              <div>
                <h4 className="font-cinzel text-xs font-bold uppercase tracking-wider text-[#0C1B33] mb-3">
                  Comodidades Exclusivas Incluídas
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#0C1B33]/80">
                  {activeSuiteModal.amenities.map((am, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-[#B39359] shrink-0" />
                      <span>{am}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-6 border-t border-[#0C1B33]/10 flex flex-col sm:flex-row justify-between items-center gap-4">
                <div>
                  <span className="text-xs text-[#0C1B33]/60 block">Valor Total Estimado para a Estada</span>
                  <span className="font-serif-display text-3xl font-bold text-[#B39359]">
                    {formatPrice(activeSuiteModal.pricePerNight)}
                  </span>
                  <span className="text-xs text-[#0C1B33]/60"> / noite</span>
                </div>

                <div className="flex gap-3 w-full sm:w-auto">
                  <button
                    onClick={() => setActiveSuiteModal(null)}
                    className="flex-1 sm:flex-none px-6 py-3 rounded-full border border-[#0C1B33]/30 text-xs font-cinzel font-bold text-[#0C1B33] hover:bg-white transition-colors"
                  >
                    Fechar
                  </button>
                  <button
                    onClick={() => {
                      const id = activeSuiteModal.id;
                      setActiveSuiteModal(null);
                      onSelectSuiteToBook(id);
                    }}
                    className="flex-1 sm:flex-none px-8 py-3 rounded-full bg-[#0C1B33] text-white text-xs font-cinzel font-bold uppercase hover:bg-[#B39359] transition-all flex items-center justify-center gap-2 shadow-md"
                  >
                    <span>Confirmar Seleção</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

          </div>
        </div>
      )}
    </section>
  );
};
