import React, { useState } from 'react';
import { EXPERIENCES_DATA, CURRENCIES } from '../data/resortData';
import { Currency, ExperienceCategory } from '../types';
import { Compass, Clock, MapPin, Check, Sparkles, ArrowRight } from 'lucide-react';

interface ExperiencesSectionProps {
  currentCurrency: Currency;
  onOpenBooking: () => void;
}

export const ExperiencesSection: React.FC<ExperiencesSectionProps> = ({ currentCurrency, onOpenBooking }) => {
  const [activeCategory, setActiveCategory] = useState<ExperienceCategory>('all');

  const currencyConfig = CURRENCIES.find((c) => c.code === currentCurrency) || CURRENCIES[0];

  const formatPrice = (priceUSD: number) => {
    const converted = Math.round(priceUSD * currencyConfig.rateToUSD);
    return `${currencyConfig.symbol}${converted.toLocaleString()}`;
  };

  const filteredExperiences = EXPERIENCES_DATA.filter((exp) => {
    if (activeCategory === 'all') return true;
    return exp.category === activeCategory;
  });

  return (
    <section id="experiences" className="py-24 bg-[#F5F2ED] relative border-b border-[#0C1B33]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-[#B39359]/30 bg-white mb-4">
            <Compass className="w-3.5 h-3.5 text-[#B39359]" />
            <span className="font-cinzel text-[10px] tracking-[0.3em] text-[#B39359] uppercase font-semibold">
              EXPERIÊNCIAS MEMORÁVEIS
            </span>
          </div>

          <h2 className="font-serif-display text-3xl sm:text-5xl font-light text-[#0C1B33] leading-tight mb-4">
            Momentos Desenhados sob Medida para Despertar os Sentidos
          </h2>

          <p className="text-sm text-[#0C1B33]/75 font-light">
            Da navegação em iate privativo ao entardecer até sobrevoos de helicóptero sobre as falésias, cada vivência é desenhada exclusivamente para você.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-14">
          {[
            { id: 'all', label: 'Todas as Experiências' },
            { id: 'romance', label: 'Romance & Pôr do Sol' },
            { id: 'adventure', label: 'Aventura Marítima & Voo' },
            { id: 'gastronomy', label: 'Experiências Gastronômicas' },
            { id: 'wellness', label: 'Bem-Estar & Holismo' },
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id as ExperienceCategory)}
              className={`px-5 py-2.5 rounded-full text-xs font-cinzel font-semibold tracking-wider uppercase transition-all cursor-pointer ${
                activeCategory === cat.id
                  ? 'bg-[#0C1B33] text-white shadow-md scale-105'
                  : 'bg-white text-[#0C1B33]/80 border border-[#0C1B33]/15 hover:border-[#B39359]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Experiences Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredExperiences.map((exp) => (
            <div
              key={exp.id}
              className="bg-white rounded-2xl overflow-hidden border border-[#0C1B33]/12 hover:border-[#B39359] transition-all duration-500 shadow-sm flex flex-col justify-between group hover:-translate-y-1.5"
            >
              <div>
                <div className="relative h-60 overflow-hidden">
                  <img
                    src={exp.image}
                    alt={exp.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0C1B33]/70 via-transparent to-transparent" />
                  
                  <span className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-cinzel font-bold text-[#B39359] uppercase tracking-wider border border-[#0C1B33]/10">
                    {exp.category}
                  </span>
                </div>

                <div className="p-6 space-y-4">
                  <span className="text-[11px] font-cinzel text-[#B39359] uppercase block font-semibold">
                    {exp.subtitle}
                  </span>

                  <h3 className="font-serif-display text-2xl font-light text-[#0C1B33] group-hover:text-[#B39359] transition-colors">
                    {exp.title}
                  </h3>

                  <p className="text-xs text-[#0C1B33]/75 font-light leading-relaxed">
                    {exp.description}
                  </p>

                  <div className="flex items-center gap-4 text-xs text-[#0C1B33]/80 pt-2 border-t border-[#0C1B33]/10">
                    <div className="flex items-center gap-1 text-[#B39359]">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{exp.duration}</span>
                    </div>
                    <div className="flex items-center gap-1 text-[#B39359]">
                      <MapPin className="w-3.5 h-3.5" />
                      <span className="truncate">{exp.location}</span>
                    </div>
                  </div>

                  {/* Included list */}
                  <div className="space-y-1.5 pt-2">
                    {exp.included.map((inc, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs text-[#0C1B33]/80">
                        <Check className="w-3.5 h-3.5 text-[#B39359] shrink-0" />
                        <span>{inc}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-6 pt-0 border-t border-[#0C1B33]/5 mt-4 flex items-center justify-between gap-3">
                <div>
                  <span className="text-[10px] font-cinzel text-[#0C1B33]/60 uppercase block">
                    Investimento
                  </span>
                  <span className="font-serif-display text-2xl font-bold text-[#B39359]">
                    {formatPrice(exp.price)}
                  </span>
                </div>

                <button
                  onClick={onOpenBooking}
                  className="px-5 py-2.5 rounded-xl bg-[#0C1B33] text-white font-cinzel text-xs font-semibold uppercase hover:bg-[#B39359] transition-colors shadow-sm cursor-pointer"
                >
                  Reservar
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
