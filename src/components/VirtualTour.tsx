import React, { useState } from 'react';
import { VIRTUAL_TOUR_SPOTS } from '../data/resortData';
import { Eye, Sun, Moon, Sparkles, Volume2, Info, ArrowRight } from 'lucide-react';

export const VirtualTour: React.FC = () => {
  const [activeSpotIndex, setActiveSpotIndex] = useState(0);
  const [isNightMode, setIsNightMode] = useState(false);
  const [selectedHotspotInfo, setSelectedHotspotInfo] = useState<{ label: string; info: string } | null>(null);

  const currentSpot = VIRTUAL_TOUR_SPOTS[activeSpotIndex];

  return (
    <section id="tour" className="py-24 bg-[#F5F2ED] relative border-b border-[#0C1B33]/10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-[#B39359]/30 bg-white mb-4">
            <Eye className="w-3.5 h-3.5 text-[#B39359]" />
            <span className="font-cinzel text-[10px] tracking-[0.3em] text-[#B39359] uppercase font-semibold">
              EXPERIÊNCIA IMERSIVA 360°
            </span>
          </div>

          <h2 className="font-serif-display text-3xl sm:text-5xl font-light text-[#0C1B33] leading-tight mb-4">
            Tour Virtual Interativo & Alternância Dia/Noite
          </h2>

          <p className="text-sm text-[#0C1B33]/75 font-light">
            Sinta a atmosfera do resort em tempo real. Alterne entre o sol radiante do meio-dia e o espetáculo estelar noturno.
          </p>
        </div>

        {/* Spot Switcher & Day/Night Toggle */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8 bg-white p-4 rounded-2xl border border-[#0C1B33]/12 shadow-sm">
          
          {/* Area Tabs */}
          <div className="flex flex-wrap gap-2">
            {VIRTUAL_TOUR_SPOTS.map((spot, idx) => (
              <button
                key={spot.id}
                onClick={() => {
                  setActiveSpotIndex(idx);
                  setSelectedHotspotInfo(null);
                }}
                className={`px-4 py-2 rounded-xl text-xs font-cinzel font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                  activeSpotIndex === idx
                    ? 'bg-[#0C1B33] text-white shadow-md'
                    : 'bg-[#F5F2ED] text-[#0C1B33]/70 hover:text-[#0C1B33]'
                }`}
              >
                {spot.title}
              </button>
            ))}
          </div>

          {/* Day / Night Mode Toggle */}
          <button
            onClick={() => setIsNightMode(!isNightMode)}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#F5F2ED] hover:bg-white text-xs font-cinzel font-bold text-[#0C1B33] border border-[#0C1B33]/20 transition-all cursor-pointer shadow-sm"
          >
            {isNightMode ? (
              <>
                <Moon className="w-4 h-4 text-[#B39359]" />
                <span>Modo Noturno (Ativo)</span>
              </>
            ) : (
              <>
                <Sun className="w-4 h-4 text-amber-500" />
                <span>Modo Diurno (Ativo)</span>
              </>
            )}
          </button>
        </div>

        {/* Panorama Viewer Frame */}
        <div className="relative rounded-3xl overflow-hidden bg-[#0C1B33] border border-[#0C1B33]/20 shadow-xl h-[480px] sm:h-[600px] group">
          
          {/* Background Panorama Image */}
          <img
            src={isNightMode ? currentSpot.imageNight : currentSpot.imageDay}
            alt={currentSpot.title}
            className="w-full h-full object-cover transition-all duration-1000 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0C1B33]/70 via-transparent to-black/20 pointer-events-none" />

          {/* Interactive Hotspots on Panorama */}
          {currentSpot.hotspots.map((hp, i) => (
            <div
              key={i}
              style={{ left: `${hp.x}%`, top: `${hp.y}%` }}
              className="absolute -translate-x-1/2 -translate-y-1/2 z-20"
            >
              <button
                onClick={() => setSelectedHotspotInfo(hp)}
                onMouseEnter={() => setSelectedHotspotInfo(hp)}
                className="relative group/hp p-3 rounded-full bg-[#B39359] text-white hover:bg-[#0C1B33] transition-all shadow-2xl cursor-pointer"
              >
                <Sparkles className="w-4 h-4 animate-spin-slow" />
                
                {/* Ping animation */}
                <span className="absolute inset-0 rounded-full bg-[#B39359] animate-ping opacity-75" />

                {/* Hotspot Label */}
                <span className="absolute left-full ml-3 top-1/2 -translate-y-1/2 whitespace-nowrap bg-[#0C1B33] text-white text-xs font-cinzel font-semibold px-3 py-1.5 rounded-lg border border-[#B39359]/40 shadow-xl opacity-0 group-hover/hp:opacity-100 transition-opacity">
                  {hp.label}
                </span>
              </button>
            </div>
          ))}

          {/* Top Title Overlay */}
          <div className="absolute top-6 left-6 right-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pointer-events-none">
            <div className="bg-white/95 backdrop-blur-md p-4 rounded-2xl border border-[#0C1B33]/15 max-w-md pointer-events-auto text-[#0C1B33]">
              <span className="text-[10px] font-cinzel text-[#B39359] uppercase tracking-widest font-bold block mb-1">
                {currentSpot.subtitle}
              </span>
              <h3 className="font-serif-display text-2xl font-light text-[#0C1B33]">
                {currentSpot.title}
              </h3>
              <p className="text-xs text-[#0C1B33]/75 font-light mt-1">
                {currentSpot.description}
              </p>
            </div>
          </div>

          {/* Selected Hotspot Details Box */}
          {selectedHotspotInfo && (
            <div className="absolute bottom-6 left-6 right-6 sm:left-auto sm:right-6 sm:max-w-sm bg-white p-5 rounded-2xl border border-[#0C1B33]/20 shadow-2xl z-30 text-[#0C1B33]">
              <div className="flex items-center gap-2 mb-2 text-[#B39359]">
                <Info className="w-4 h-4" />
                <span className="font-cinzel text-xs font-bold uppercase tracking-wider">
                  {selectedHotspotInfo.label}
                </span>
              </div>
              <p className="text-xs text-[#0C1B33]/85 font-light leading-relaxed">
                {selectedHotspotInfo.info}
              </p>
              <button
                onClick={() => setSelectedHotspotInfo(null)}
                className="mt-3 text-[10px] font-cinzel text-[#B39359] uppercase tracking-wider hover:underline block font-semibold"
              >
                Fechar
              </button>
            </div>
          )}

        </div>

      </div>
    </section>
  );
};
