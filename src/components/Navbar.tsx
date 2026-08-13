import React, { useState, useEffect } from 'react';
import { Menu, X, Sun, Compass, Calendar, ChevronDown, Globe, Phone } from 'lucide-react';
import { Currency } from '../types';
import { CURRENCIES } from '../data/resortData';
import { AudioPlayer } from './AudioPlayer';

interface NavbarProps {
  currentCurrency: Currency;
  onCurrencyChange: (currency: Currency) => void;
  onOpenBooking: () => void;
  activeSection: string;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentCurrency,
  onCurrencyChange,
  onOpenBooking,
  activeSection
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCurrencyDropdownOpen, setIsCurrencyDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Início', href: '#hero' },
    { name: 'O Resort', href: '#overview' },
    { name: 'Suítes & Vilas', href: '#suites' },
    { name: 'Experiências', href: '#experiences' },
    { name: 'Gastronomia', href: '#gastronomy' },
    { name: 'Spa & Bem-Estar', href: '#spa' },
    { name: 'Mapa do Resort', href: '#map' },
    { name: 'Tour Virtual 360°', href: '#tour' },
    { name: 'Galeria', href: '#gallery' },
    { name: 'Contato', href: '#contact' },
  ];

  return (
    <>
      {/* Top Banner Bar for Resort Ambient Stats */}
      <div className="bg-[#0C1B33] text-[#F5F2ED]/90 text-[11px] tracking-widest uppercase border-b border-white/10 py-1.5 px-4 sm:px-8 flex justify-between items-center z-50 relative">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5 text-[#B39359]">
            <Sun className="w-3.5 h-3.5 animate-spin-slow" />
            <span className="font-mono">28°C SOL</span>
          </div>
          <span className="hidden md:inline text-white/20">•</span>
          <span className="hidden md:inline text-[#F5F2ED]/80">Amalfi Cove, Costa Mediterrânea</span>
          <span className="hidden lg:inline text-white/20">•</span>
          <span className="hidden lg:inline text-[#B39359]">08:45 AM (GMT+2)</span>
        </div>

        <div className="flex items-center gap-4 sm:gap-6">
          <a href="tel:+390818781200" className="hidden sm:flex items-center gap-1.5 hover:text-[#B39359] transition-colors">
            <Phone className="w-3 h-3 text-[#B39359]" />
            <span>Concierge: +39 081 878 1200</span>
          </a>

          {/* Currency Dropdown */}
          <div className="relative">
            <button
              onClick={() => setIsCurrencyDropdownOpen(!isCurrencyDropdownOpen)}
              className="flex items-center gap-1 hover:text-[#B39359] transition-colors font-mono cursor-pointer"
            >
              <Globe className="w-3 h-3 text-[#B39359]" />
              <span>{currentCurrency}</span>
              <ChevronDown className="w-3 h-3 text-[#B39359]" />
            </button>

            {isCurrencyDropdownOpen && (
              <div className="absolute right-0 mt-2 w-32 bg-white rounded-md shadow-2xl z-50 py-1 overflow-hidden border border-[#0C1B33]/15">
                {CURRENCIES.map((curr) => (
                  <button
                    key={curr.code}
                    onClick={() => {
                      onCurrencyChange(curr.code);
                      setIsCurrencyDropdownOpen(false);
                    }}
                    className={`w-full text-left px-3 py-1.5 text-xs font-mono transition-colors flex items-center justify-between ${
                      currentCurrency === curr.code ? 'bg-[#0C1B33] text-white font-bold' : 'text-[#0C1B33]/80 hover:bg-[#F5F2ED]'
                    }`}
                  >
                    <span>{curr.code}</span>
                    <span className="text-[10px] text-[#B39359]">{curr.symbol}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <AudioPlayer />
        </div>
      </div>

      {/* Main Sticky Navbar */}
      <header
        className={`sticky top-0 z-40 transition-all duration-500 ${
          isScrolled
            ? 'bg-[#F5F2ED]/95 backdrop-blur-md py-3.5 border-b border-[#0C1B33]/10 shadow-sm'
            : 'bg-[#F5F2ED]/90 backdrop-blur-sm py-5 border-b border-[#0C1B33]/5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo Brand */}
          <a href="#hero" className="group flex items-center gap-3 focus:outline-none">
            <div className="w-9 h-9 rounded-full border border-[#0C1B33] flex items-center justify-between p-1.5 group-hover:border-[#B39359] transition-colors relative overflow-hidden bg-white">
              <Compass className="w-full h-full text-[#0C1B33] group-hover:rotate-45 transition-transform duration-700" />
            </div>
            <div className="flex flex-col">
              <span className="font-cinzel text-lg sm:text-xl font-bold tracking-[0.2em] text-[#0C1B33] group-hover:text-[#B39359] transition-colors leading-none">
                AURELIA
              </span>
              <span className="text-[9px] tracking-[0.35em] text-[#B39359] uppercase font-medium mt-1">
                Sanctuary & Resort
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden xl:flex items-center gap-6 text-[11px] uppercase tracking-[0.18em] font-medium text-[#0C1B33]/80">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="hover:text-[#B39359] transition-colors py-1 relative group"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-[#B39359] group-hover:w-full transition-all duration-300"></span>
              </a>
            ))}
          </nav>

          {/* Right Action Button */}
          <div className="flex items-center gap-3">
            <button
              onClick={onOpenBooking}
              className="px-5 py-2.5 bg-[#0C1B33] text-white font-cinzel text-xs font-medium tracking-[0.2em] uppercase hover:bg-[#B39359] transition-colors shadow-sm cursor-pointer flex items-center gap-2"
            >
              <Calendar className="w-3.5 h-3.5 text-[#B39359]" />
              <span>Reservar Suíte</span>
            </button>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="xl:hidden p-2 rounded-lg text-[#0C1B33] hover:text-[#B39359] focus:outline-none border border-[#0C1B33]/20 bg-white cursor-pointer"
              aria-label="Abrir Menu de Navegação"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Slide-out Menu Drawer */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 xl:hidden bg-[#F5F2ED] flex flex-col justify-between p-6 transition-all duration-300 border-l border-[#0C1B33]/20">
          <div className="flex items-center justify-between pb-6 border-b border-[#0C1B33]/15">
            <div className="flex items-center gap-2">
              <Compass className="w-6 h-6 text-[#0C1B33]" />
              <span className="font-cinzel text-lg font-bold tracking-widest text-[#0C1B33]">AURELIA</span>
            </div>
            <button
              onClick={() => setIsMobileMenuOpen(false)}
              className="p-2 rounded-full text-[#0C1B33] hover:text-[#B39359] border border-[#0C1B33]/20"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <nav className="flex flex-col gap-4 my-auto py-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="font-serif-display text-2xl italic font-light text-[#0C1B33] hover:text-[#B39359] transition-colors py-1 flex items-center justify-between border-b border-[#0C1B33]/10"
              >
                <span>{link.name}</span>
                <span className="text-xs text-[#B39359] font-sans uppercase">→</span>
              </a>
            ))}
          </nav>

          <div className="pt-6 border-t border-[#0C1B33]/15 flex flex-col gap-4">
            <div className="flex items-center justify-between text-xs text-[#0C1B33]/80">
              <span>Moeda Selecionada:</span>
              <div className="flex gap-2">
                {CURRENCIES.map((curr) => (
                  <button
                    key={curr.code}
                    onClick={() => onCurrencyChange(curr.code)}
                    className={`px-2 py-1 rounded text-xs font-mono ${
                      currentCurrency === curr.code ? 'bg-[#0C1B33] text-white font-bold' : 'bg-white text-[#0C1B33]/70 border border-[#0C1B33]/10'
                    }`}
                  >
                    {curr.code}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                onOpenBooking();
              }}
              className="w-full py-3.5 bg-[#0C1B33] text-white font-cinzel text-xs font-semibold tracking-[0.2em] uppercase text-center hover:bg-[#B39359] transition-colors shadow-md"
            >
              Reservar Agora
            </button>
          </div>
        </div>
      )}
    </>
  );
};
