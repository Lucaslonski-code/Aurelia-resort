import React, { useState } from 'react';
import { Compass, Globe, Check, ArrowRight, Sparkles } from 'lucide-react';
import { CURRENCIES } from '../data/resortData';
import { Currency } from '../types';

interface FooterProps {
  currentCurrency: Currency;
  onCurrencyChange: (currency: Currency) => void;
  onOpenBooking: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  currentCurrency,
  onCurrencyChange,
  onOpenBooking,
}) => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [isNewsletterSubscribed, setIsNewsletterSubscribed] = useState(false);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    setIsNewsletterSubscribed(true);
  };

  return (
    <footer className="bg-[#0C1B33] text-white border-t border-[#0C1B33]/20 pt-20 pb-10 relative overflow-hidden">
      
      {/* Background Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-[#B39359]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-16">
        
        {/* Newsletter Banner */}
        <div className="bg-white/5 backdrop-blur-md p-8 sm:p-12 rounded-3xl border border-white/15 shadow-2xl flex flex-col lg:flex-row justify-between items-center gap-8">
          <div className="space-y-2 max-w-xl text-center lg:text-left">
            <span className="text-xs font-cinzel text-[#B39359] uppercase font-semibold tracking-[0.2em] block">
              CLUBE PRIVADO AURELIA SANCTUARY
            </span>
            <h3 className="font-serif-display text-3xl sm:text-4xl font-light text-white">
              Assine para Receber Convites Privativos & Benefícios Exclusivos
            </h3>
            <p className="text-xs text-white/70 font-light">
              Receba ofertas antecipadas de abertura de temporada e convites para degustações Michelin.
            </p>
          </div>

          <div className="w-full lg:w-auto min-w-[320px]">
            {isNewsletterSubscribed ? (
              <div className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/50 p-4 rounded-2xl text-center text-xs space-y-1">
                <div className="flex items-center justify-center gap-2 font-bold font-cinzel">
                  <Check className="w-4 h-4" />
                  <span>Bem-vindo ao Clube Privado!</span>
                </div>
                <p className="text-[11px] text-emerald-200">
                  Enviamos o seu voucher de 10% de Crédito no Spa para o seu e-mail.
                </p>
              </div>
            ) : (
              <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-2">
                <input
                  type="email"
                  required
                  placeholder="Seu e-mail privativo"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  className="bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-xs text-white placeholder:text-white/40 focus:outline-none focus:border-[#B39359] grow"
                />
                <button
                  type="submit"
                  className="px-6 py-3 rounded-xl bg-[#B39359] text-white font-cinzel text-xs font-semibold uppercase tracking-wider hover:bg-white hover:text-[#0C1B33] transition-colors shadow-md shrink-0 cursor-pointer"
                >
                  Cadastrar
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Main Footer Links Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 text-xs">
          
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full border border-[#B39359] flex items-center justify-center p-1.5 bg-[#0C1B33]">
                <Compass className="w-full h-full text-[#B39359]" />
              </div>
              <div className="flex flex-col">
                <span className="font-cinzel text-xl font-bold tracking-widest text-white">
                  AURELIA
                </span>
                <span className="text-[9px] tracking-[0.3em] text-[#B39359] uppercase font-light">
                  Sanctuary & Resort
                </span>
              </div>
            </div>

            <p className="text-white/70 font-light leading-relaxed max-w-sm">
              Um santuário costeiro de luxo, arquitetura orgânica e alta gastronomia situado sobre as falésias do Mediterrâneo.
            </p>

            {/* Currency Switcher */}
            <div className="pt-2">
              <span className="text-[10px] font-cinzel text-[#B39359] uppercase block mb-1">
                Moeda Exibida
              </span>
              <div className="flex flex-wrap gap-2">
                {CURRENCIES.map((curr) => (
                  <button
                    key={curr.code}
                    onClick={() => onCurrencyChange(curr.code)}
                    className={`px-3 py-1 rounded-lg text-[10px] font-mono transition-colors cursor-pointer ${
                      currentCurrency === curr.code
                        ? 'bg-[#B39359] text-white font-bold'
                        : 'bg-white/10 text-white/70 hover:text-white'
                    }`}
                  >
                    {curr.code} ({curr.symbol})
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Nav Column 1 */}
          <div className="space-y-3">
            <h4 className="font-cinzel text-xs font-semibold uppercase tracking-[0.2em] text-[#B39359]">
              O Resort
            </h4>
            <ul className="space-y-2 text-white/70 font-light">
              <li><a href="#overview" className="hover:text-[#B39359] transition-colors">Manifesto Aurelia</a></li>
              <li><a href="#suites" className="hover:text-[#B39359] transition-colors">Suítes Overwater</a></li>
              <li><a href="#suites" className="hover:text-[#B39359] transition-colors">Vila Presidencial</a></li>
              <li><a href="#tour" className="hover:text-[#B39359] transition-colors">Tour Virtual 360°</a></li>
              <li><a href="#map" className="hover:text-[#B39359] transition-colors">Mapa do Resort</a></li>
            </ul>
          </div>

          {/* Nav Column 2 */}
          <div className="space-y-3">
            <h4 className="font-cinzel text-xs font-semibold uppercase tracking-[0.2em] text-[#B39359]">
              Experiências
            </h4>
            <ul className="space-y-2 text-white/70 font-light">
              <li><a href="#gastronomy" className="hover:text-[#B39359] transition-colors">L'Étoile Michelin</a></li>
              <li><a href="#gastronomy" className="hover:text-[#B39359] transition-colors">NAMI Omakase</a></li>
              <li><a href="#spa" className="hover:text-[#B39359] transition-colors">Spa Sanctuary</a></li>
              <li><a href="#experiences" className="hover:text-[#B39359] transition-colors">Iate Privativo</a></li>
              <li><a href="#pools" className="hover:text-[#B39359] transition-colors">Cabanas VIP</a></li>
            </ul>
          </div>

          {/* Nav Column 3 */}
          <div className="space-y-3">
            <h4 className="font-cinzel text-xs font-semibold uppercase tracking-[0.2em] text-[#B39359]">
              Eventos & Contato
            </h4>
            <ul className="space-y-2 text-white/70 font-light">
              <li><a href="#events" className="hover:text-[#B39359] transition-colors">Casamentos nas Falésias</a></li>
              <li><a href="#events" className="hover:text-[#B39359] transition-colors">Buyout Total de Resort</a></li>
              <li><a href="#contact" className="hover:text-[#B39359] transition-colors">Concierge Head</a></li>
              <li><a href="#contact" className="hover:text-[#B39359] transition-colors">Transfer de Helicóptero</a></li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4 text-[11px] text-white/60 font-light">
          <p>© 2026 Aurelia Sanctuary & Resort. Todos os direitos reservados. Projeto Showroom de Demonstração Comercial de Alta Performance.</p>
          <div className="flex items-center gap-4">
            <span className="text-[#B39359] font-mono">Zero External APIs • Front-end 100% Interativo</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
