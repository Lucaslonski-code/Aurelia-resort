import React, { useState, useEffect } from 'react';
import { ChevronDown, Calendar, Users, ShieldCheck, Play, Pause, ArrowRight, Sparkles } from 'lucide-react';
import { SuiteCategory } from '../types';

interface HeroProps {
  onOpenBookingWithDetails: (category?: SuiteCategory, checkIn?: string, checkOut?: string, guests?: number) => void;
}

const HERO_SLIDES = [
  {
    image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=2200&q=90',
    title: 'Onde o Tempo Para e o Luxo Encontra sua Alma',
    subtitle: 'Santuário marinho de tranquilidade, arquitetura orgânica e vilas com piscina de borda infinita sobre o Mediterrâneo.',
    tag: 'RESERVA EXCLUSIVA'
  },
  {
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=2200&q=90',
    title: 'Vilas Flutuantes sobre Águas Cristalinas',
    subtitle: 'Bungalows de alto padrão suspensos sobre o recife de coral com serviço de mordomo dedicado 24 horas.',
    tag: 'SUÍTES OVERWATER'
  },
  {
    image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=2200&q=90',
    title: 'Piscinas Infinitas Moldadas nas Falésias',
    subtitle: '3 níveis de hidroterapia aquecida que parecem flutuar no horizonte sem fim.',
    tag: 'BEN-ESTAR HOLÍSTICO'
  },
  {
    image: 'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=2200&q=90',
    title: 'Gastronomia 2 Estrelas Michelin ao Luar',
    subtitle: 'Sabores mediterrâneos autorais sob a batuta do Chef Jean-Luc Moreau em ambiente espetacular.',
    tag: 'ALTA GASTRONOMIA'
  }
];

export const Hero: React.FC<HeroProps> = ({ onOpenBookingWithDetails }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  // Quick booking state
  const [checkInDate, setCheckInDate] = useState('2026-09-10');
  const [checkOutDate, setCheckOutDate] = useState('2026-09-17');
  const [guestsCount, setGuestsCount] = useState(2);
  const [selectedCategory, setSelectedCategory] = useState<SuiteCategory>('all');

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => clearInterval(interval);
  }, [isPlaying]);

  const handleQuickSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onOpenBookingWithDetails(selectedCategory, checkInDate, checkOutDate, guestsCount);
  };

  return (
    <section id="hero" className="relative min-h-[92vh] lg:min-h-screen flex flex-col justify-between overflow-hidden pt-12 pb-8 bg-[#0C1B33]">
      {/* Background Image Slideshow with Parallax/Zoom */}
      <div className="absolute inset-0 z-0 bg-[#0C1B33]">
        {HERO_SLIDES.map((slide, index) => (
          <div
            key={slide.image}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              index === currentSlide ? 'opacity-100 scale-105' : 'opacity-0 scale-100 pointer-events-none'
            }`}
            style={{ transition: 'opacity 1.5s ease-in-out, transform 8s ease-out' }}
          >
            <img
              src={slide.image}
              alt={slide.title}
              className="w-full h-full object-cover object-center filter brightness-[0.7] contrast-[1.05]"
            />
            {/* Elegant Luxury Vignette Overlays */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0C1B33] via-[#0C1B33]/40 to-[#0C1B33]/60" />
            <div className="absolute inset-0 bg-radial from-transparent via-[#0C1B33]/20 to-[#0C1B33]/80" />
          </div>
        ))}
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 my-auto pt-16 pb-12 w-full flex flex-col items-center text-center">
        {/* Badge Tag */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0C1B33]/70 backdrop-blur-md border border-[#B39359]/40 mb-6">
          <Sparkles className="w-3.5 h-3.5 text-[#B39359]" />
          <span className="font-cinzel text-[10px] sm:text-xs font-medium tracking-[0.35em] text-[#B39359] uppercase">
            {HERO_SLIDES[currentSlide].tag}
          </span>
        </div>

        {/* Hero Title */}
        <h1 className="font-serif-display italic text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-light text-[#F5F2ED] tracking-tight leading-[1.08] max-w-5xl mb-6 drop-shadow-2xl">
          {HERO_SLIDES[currentSlide].title}
        </h1>

        {/* Hero Subtitle */}
        <p className="text-base sm:text-xl text-[#F5F2ED]/85 font-light max-w-2xl leading-relaxed mb-10 drop-shadow-md">
          {HERO_SLIDES[currentSlide].subtitle}
        </p>

        {/* Slide Controls & Play Pause */}
        <div className="flex items-center gap-4 mb-12">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="p-2.5 rounded-full bg-white/10 hover:bg-[#B39359]/20 text-[#B39359] transition-all cursor-pointer border border-white/20"
            title={isPlaying ? 'Pausar apresentação' : 'Iniciar apresentação'}
          >
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          </button>

          <div className="flex items-center gap-2">
            {HERO_SLIDES.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentSlide(idx)}
                className={`transition-all duration-500 rounded-full cursor-pointer h-2 ${
                  idx === currentSlide ? 'w-10 bg-[#B39359]' : 'w-2 bg-white/30 hover:bg-white/60'
                }`}
                aria-label={`Ir para slide ${idx + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Floating Quick Reservation Widget Bar */}
        <div className="w-full max-w-5xl bg-white text-[#0C1B33] rounded-2xl p-4 sm:p-6 shadow-2xl border border-[#0C1B33]/15">
          <form onSubmit={handleQuickSearch} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 items-end text-left">
            
            {/* Check in */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] uppercase font-cinzel tracking-[0.2em] text-[#B39359] flex items-center gap-1 font-semibold">
                <Calendar className="w-3 h-3 text-[#B39359]" />
                <span>Check-in</span>
              </label>
              <input
                type="date"
                value={checkInDate}
                onChange={(e) => setCheckInDate(e.target.value)}
                className="bg-[#F5F2ED] border border-[#0C1B33]/15 rounded-lg px-3 py-2 text-xs text-[#0C1B33] focus:outline-none focus:border-[#B39359]"
              />
            </div>

            {/* Check out */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] uppercase font-cinzel tracking-[0.2em] text-[#B39359] flex items-center gap-1 font-semibold">
                <Calendar className="w-3 h-3 text-[#B39359]" />
                <span>Check-out</span>
              </label>
              <input
                type="date"
                value={checkOutDate}
                onChange={(e) => setCheckOutDate(e.target.value)}
                className="bg-[#F5F2ED] border border-[#0C1B33]/15 rounded-lg px-3 py-2 text-xs text-[#0C1B33] focus:outline-none focus:border-[#B39359]"
              />
            </div>

            {/* Guests */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] uppercase font-cinzel tracking-[0.2em] text-[#B39359] flex items-center gap-1 font-semibold">
                <Users className="w-3 h-3 text-[#B39359]" />
                <span>Hóspedes</span>
              </label>
              <select
                value={guestsCount}
                onChange={(e) => setGuestsCount(Number(e.target.value))}
                className="bg-[#F5F2ED] border border-[#0C1B33]/15 rounded-lg px-3 py-2 text-xs text-[#0C1B33] focus:outline-none focus:border-[#B39359]"
              >
                <option value={1}>1 Hóspede VIP</option>
                <option value={2}>2 Hóspedes (Casal)</option>
                <option value={4}>4 Hóspedes (Família / Grupo)</option>
                <option value={8}>8 Hóspedes (Vila Completa)</option>
              </select>
            </div>

            {/* Suite Category */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] uppercase font-cinzel tracking-[0.2em] text-[#B39359] flex items-center gap-1 font-semibold">
                <ShieldCheck className="w-3 h-3 text-[#B39359]" />
                <span>Categoria</span>
              </label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value as SuiteCategory)}
                className="bg-[#F5F2ED] border border-[#0C1B33]/15 rounded-lg px-3 py-2 text-xs text-[#0C1B33] focus:outline-none focus:border-[#B39359]"
              >
                <option value="all">Todas as Categoria</option>
                <option value="overwater">Overwater Haven</option>
                <option value="cliffside">Cliffside Sanctuary</option>
                <option value="beachfront">Sabbia Beachfront</option>
                <option value="presidential">Royal Sanctuary Villa</option>
              </select>
            </div>

            {/* CTA Button */}
            <button
              type="submit"
              className="w-full py-2.5 rounded-lg bg-[#0C1B33] text-white font-cinzel text-xs font-medium tracking-[0.2em] uppercase hover:bg-[#B39359] transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer group"
            >
              <span>Consultar</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </form>
        </div>
      </div>

      {/* Bottom Scroll Indicator */}
      <div className="relative z-10 flex flex-col items-center gap-2 text-center text-[#B39359] text-[10px] font-cinzel tracking-[0.2em] uppercase">
        <span>Explore a Experiência Aurelia</span>
        <a href="#overview" className="p-2 rounded-full border border-[#B39359]/40 animate-bounce hover:border-[#B39359] transition-colors">
          <ChevronDown className="w-4 h-4 text-[#B39359]" />
        </a>
      </div>
    </section>
  );
};
