import React, { useState } from 'react';
import { MapPin, Compass, Navigation, ArrowRight, Sparkles, Eye } from 'lucide-react';
import { MAP_HOTSPOTS } from '../data/resortData';
import { MapHotspot } from '../types';

interface InteractiveMapProps {
  onSelectHotspotForAction?: (hotspot: MapHotspot) => void;
}

export const InteractiveMap: React.FC<InteractiveMapProps> = ({ onSelectHotspotForAction }) => {
  const [selectedHotspot, setSelectedHotspot] = useState<MapHotspot>(MAP_HOTSPOTS[0]);
  const [filterType, setFilterType] = useState<string>('all');

  const filteredSpots = MAP_HOTSPOTS.filter((spot) => {
    if (filterType === 'all') return true;
    return spot.type === filterType;
  });

  return (
    <section id="map" className="py-24 bg-[#F5F2ED] relative border-b border-[#0C1B33]/10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-[#B39359]/30 bg-white mb-4">
            <Compass className="w-3.5 h-3.5 text-[#B39359]" />
            <span className="font-cinzel text-[10px] tracking-[0.3em] text-[#B39359] uppercase font-semibold">
              MAPA ILUSTRATIVO DO RESORT
            </span>
          </div>

          <h2 className="font-serif-display text-3xl sm:text-5xl font-light text-[#0C1B33] leading-tight mb-4">
            Navegue pelo Nosso Santuário Marítimo
          </h2>

          <p className="text-sm text-[#0C1B33]/75 font-light">
            Passe o mouse ou clique nos pontos de interesse do resort para descobrir as vilas, praias privativas, restaurantes premiados e áreas de heliponto.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-2.5 mb-10">
          {[
            { id: 'all', label: 'Ver Todos os Pontos' },
            { id: 'suite', label: 'Suítes & Vilas' },
            { id: 'dining', label: 'Gastronomia Michelin' },
            { id: 'spa', label: 'Spa Sanctuary' },
            { id: 'pool', label: 'Piscinas Infinitas' },
            { id: 'beach', label: 'Praia Privativa' },
            { id: 'helipad', label: 'Heliponto & Marina' },
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setFilterType(cat.id)}
              className={`px-4 py-2 rounded-full text-xs font-cinzel font-semibold tracking-wider uppercase transition-all cursor-pointer ${
                filterType === cat.id
                  ? 'bg-[#0C1B33] text-white shadow-md'
                  : 'bg-white text-[#0C1B33]/80 border border-[#0C1B33]/15 hover:border-[#B39359]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Map Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Visual Map Canvas / Vector Canvas Simulation */}
          <div className="lg:col-span-8 relative rounded-3xl overflow-hidden bg-[#0C1B33] border border-[#0C1B33]/20 shadow-xl h-[420px] sm:h-[540px] group">
            
            {/* Aerial Oceanfront Backdrop */}
            <img
              src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1600&q=85"
              alt="Resort Aerial Map"
              className="w-full h-full object-cover filter brightness-[0.6] saturate-[1.1] group-hover:scale-105 transition-transform duration-1000"
            />
            
            {/* Illustrative Contour Map Overlay Lines */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-20" xmlns="http://www.w3.org/2000/svg">
              <path d="M0,150 Q300,100 600,250 T1200,200" fill="none" stroke="#B39359" strokeWidth="2" strokeDasharray="6 6" />
              <path d="M0,300 Q400,220 800,380 T1200,300" fill="none" stroke="#B39359" strokeWidth="1.5" />
              <circle cx="20%" cy="30%" r="80" fill="none" stroke="#B39359" strokeWidth="1" />
              <circle cx="60%" cy="70%" r="120" fill="none" stroke="#B39359" strokeWidth="1" />
            </svg>

            {/* Ocean Compass Rose Accent */}
            <div className="absolute top-6 left-6 p-3 rounded-full bg-white/80 backdrop-blur-md border border-[#0C1B33]/20 pointer-events-none hidden sm:block">
              <Compass className="w-8 h-8 text-[#0C1B33] animate-spin-slow" />
            </div>

            {/* Hotspot Pins */}
            {filteredSpots.map((spot) => {
              const isSelected = selectedHotspot.id === spot.id;
              return (
                <button
                  key={spot.id}
                  onClick={() => setSelectedHotspot(spot)}
                  onMouseEnter={() => setSelectedHotspot(spot)}
                  style={{ top: `${spot.yPercent}%`, left: `${spot.xPercent}%` }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 group/pin cursor-pointer focus:outline-none z-20"
                >
                  <div className="relative flex items-center justify-center">
                    {/* Ripple ring */}
                    <span className={`absolute inline-flex h-8 w-8 rounded-full bg-[#B39359] opacity-40 ${isSelected ? 'animate-ping' : ''}`} />
                    
                    {/* Pin Head */}
                    <div className={`p-2.5 rounded-full border transition-all duration-300 flex items-center justify-center shadow-xl ${
                      isSelected
                        ? 'bg-[#B39359] text-[#0C1B33] border-white scale-125'
                        : 'bg-[#0C1B33] text-[#B39359] border-[#B39359]/50 hover:bg-[#B39359] hover:text-[#0C1B33]'
                    }`}>
                      <MapPin className="w-4 h-4" />
                    </div>

                    {/* Tooltip Label on Hover */}
                    <span className="absolute top-full mt-1 whitespace-nowrap bg-[#0C1B33] text-white text-[10px] font-cinzel font-semibold px-2.5 py-1 rounded-md border border-[#B39359]/40 opacity-0 group-hover/pin:opacity-100 transition-opacity pointer-events-none shadow-xl">
                      {spot.name}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Hotspot Info Card */}
          <div className="lg:col-span-4">
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-[#0C1B33]/12 shadow-md relative space-y-6 text-[#0C1B33]">
              
              <div className="relative h-48 rounded-2xl overflow-hidden border border-[#0C1B33]/10">
                <img
                  src={selectedHotspot.image}
                  alt={selectedHotspot.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0C1B33]/70 via-transparent to-transparent" />
                <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-white/90 text-[10px] font-cinzel font-bold text-[#B39359] uppercase tracking-wider border border-[#0C1B33]/10">
                  {selectedHotspot.type}
                </span>
              </div>

              <div className="space-y-2">
                <h3 className="font-serif-display text-2xl font-light text-[#0C1B33]">
                  {selectedHotspot.name}
                </h3>
                <p className="text-xs text-[#0C1B33]/75 leading-relaxed font-light">
                  {selectedHotspot.description}
                </p>
              </div>

              {/* Highlights */}
              <div className="space-y-2 pt-2 border-t border-[#0C1B33]/10">
                <span className="text-[10px] font-cinzel text-[#B39359] uppercase tracking-wider font-semibold block">
                  Destaques da Localização
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {selectedHotspot.highlights.map((hl, i) => (
                    <span key={i} className="text-[10px] bg-[#F5F2ED] border border-[#0C1B33]/10 px-2.5 py-1 rounded-md text-[#0C1B33] font-mono">
                      • {hl}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-2">
                <a
                  href="#suites"
                  className="w-full py-3 rounded-xl bg-[#0C1B33] text-white font-cinzel text-xs font-semibold tracking-wider uppercase hover:bg-[#B39359] transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-md"
                >
                  <span>Explorar Acomodações Próximas</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
