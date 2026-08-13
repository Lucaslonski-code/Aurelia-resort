import React, { useState } from 'react';
import { Mail, Phone, MapPin, Compass, Send, Check, ChevronDown, Clock, ShieldCheck } from 'lucide-react';

export const ContactSection: React.FC = () => {
  const [formName, setFormName] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formMessage, setFormMessage] = useState('');
  const [isSent, setIsSent] = useState(false);

  // Transfer calculator state
  const [arrivalMethod, setArrivalMethod] = useState<'helicopter' | 'yacht' | 'maybach'>('helicopter');
  const [originPoint, setOriginPoint] = useState<'NAP' | 'FCO' | 'CPR'>('NAP');

  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const faqs = [
    {
      q: 'Como funciona o transfer privativo de helicóptero até o resort?',
      a: 'A nossa equipe do Concierge VIP aguarda os hóspedes diretamente na pista de aterrissagem do aeroporto de Nápoles (NAP) ou Roma (FCO). A transferência para o heliponto das falésias do Aurelia dura cerca de 18 minutos em aeronave Airbus H130.'
    },
    {
      q: 'O resort aceita crianças ou possui áreas exclusivas para adultos?',
      a: 'O Aurelia foi projetado com zonas harmoniosas integradas. Possuímos vilas familiares e praia de águas calmas, bem como uma piscina panorâmica e o restaurante NAMI Omakase restritos exclusivamente para maiores de 18 anos.'
    },
    {
      q: 'Quais são as políticas de cancelamento para as vilas e suítes?',
      a: 'Cancelamentos realizados com até 14 dias de antecedência do check-in recebem reembolso integral. Para reservas com Buyout de resort ou recepções de casamento, aplicam-se termos específicos do contrato VIP Concierge.'
    },
    {
      q: 'É possível agendar menus personalizados com os chefs estrelados?',
      a: 'Sim. Antes da sua chegada, o seu Mordomo Pessoal entrará em contato para alinhar restrições alimentares, alergias e preferências de safras de vinhos para jantares privativos na sua vila.'
    }
  ];

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSent(true);
    setTimeout(() => {
      setIsSent(false);
      setFormName('');
      setFormEmail('');
      setFormMessage('');
    }, 3000);
  };

  return (
    <section id="contact" className="py-24 bg-[#F5F2ED] relative border-b border-[#0C1B33]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-[#B39359]/30 bg-white mb-4">
            <Compass className="w-3.5 h-3.5 text-[#B39359]" />
            <span className="font-cinzel text-[10px] tracking-[0.3em] text-[#B39359] uppercase font-semibold">
              ATENDIMENTO CONCIERGE DE ELITE
            </span>
          </div>

          <h2 className="font-serif-display text-3xl sm:text-5xl font-light text-[#0C1B33] leading-tight mb-4">
            Estamos Prontos para Planejar a sua Jornada
          </h2>

          <p className="text-sm text-[#0C1B33]/75 font-light">
            Entre em contato diretamente com a nossa equipe de recepção e mordomia VIP.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-20">
          
          {/* Left Form */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-10 border border-[#0C1B33]/12 shadow-sm space-y-6">
            <h3 className="font-serif-display text-2xl font-light text-[#0C1B33]">
              Mensagem Direta ao Concierge
            </h3>

            {isSent ? (
              <div className="text-center py-12 space-y-3">
                <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-800 flex items-center justify-center mx-auto border border-emerald-500">
                  <Check className="w-6 h-6" />
                </div>
                <h4 className="font-serif-display text-2xl text-[#0C1B33]">Mensagem Recebida</h4>
                <p className="text-xs text-[#0C1B33]/70">
                  O Concierge Head responderá ao seu contato em até 15 minutos.
                </p>
              </div>
            ) : (
              <form onSubmit={handleContactSubmit} className="space-y-4 text-xs">
                <div>
                  <label className="block font-cinzel text-[#0C1B33] uppercase tracking-wider mb-1 font-semibold">
                    Nome Completo
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Seu nome completo"
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                    className="w-full bg-[#F5F2ED] border border-[#0C1B33]/20 rounded-xl px-4 py-3 text-[#0C1B33] focus:outline-none focus:border-[#B39359]"
                  />
                </div>

                <div>
                  <label className="block font-cinzel text-[#0C1B33] uppercase tracking-wider mb-1 font-semibold">
                    E-mail Privado
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="seu.email@exemplo.com"
                    value={formEmail}
                    onChange={(e) => setFormEmail(e.target.value)}
                    className="w-full bg-[#F5F2ED] border border-[#0C1B33]/20 rounded-xl px-4 py-3 text-[#0C1B33] focus:outline-none focus:border-[#B39359]"
                  />
                </div>

                <div>
                  <label className="block font-cinzel text-[#0C1B33] uppercase tracking-wider mb-1 font-semibold">
                    Solicitação ou Dúvidas
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Como podemos tornar a sua futura estada inesquecível?"
                    value={formMessage}
                    onChange={(e) => setFormMessage(e.target.value)}
                    className="w-full bg-[#F5F2ED] border border-[#0C1B33]/20 rounded-xl px-4 py-3 text-[#0C1B33] focus:outline-none focus:border-[#B39359]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-[#0C1B33] text-white font-cinzel text-xs font-semibold uppercase tracking-widest hover:bg-[#B39359] transition-colors shadow-md flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Enviar ao Concierge Head</span>
                </button>
              </form>
            )}
          </div>

          {/* Right Arrival Transfer Calculator */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#0C1B33]/12 shadow-sm space-y-4">
              <span className="text-[10px] font-cinzel text-[#B39359] uppercase font-bold tracking-widest block">
                LOGÍSTICA DE CHEGADA VIP
              </span>
              <h3 className="font-serif-display text-2xl font-light text-[#0C1B33]">
                Calculadora de Tempo de Transfer
              </h3>

              <div className="space-y-3 text-xs">
                <div>
                  <label className="block font-cinzel text-[#0C1B33] uppercase mb-1 font-semibold">Ponto de Origem</label>
                  <select
                    value={originPoint}
                    onChange={(e) => setOriginPoint(e.target.value as any)}
                    className="w-full bg-[#F5F2ED] border border-[#0C1B33]/20 rounded-xl px-3 py-2 text-[#0C1B33]"
                  >
                    <option value="NAP">Aeroporto Nápoles (NAP) - 45km</option>
                    <option value="FCO">Aeroporto Roma Fiumicino (FCO) - 240km</option>
                    <option value="CPR">Atol Privativo Capri Marina - 18km</option>
                  </select>
                </div>

                <div>
                  <label className="block font-cinzel text-[#0C1B33] uppercase mb-1 font-semibold">Meio de Transporte</label>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { id: 'helicopter', label: 'Helicóptero' },
                      { id: 'yacht', label: 'Iate' },
                      { id: 'maybach', label: 'Maybach' },
                    ].map((m) => (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setArrivalMethod(m.id as any)}
                        className={`p-2 rounded-lg font-cinzel text-[10px] uppercase font-bold border transition-all cursor-pointer ${
                          arrivalMethod === m.id
                            ? 'bg-[#0C1B33] text-white border-[#0C1B33]'
                            : 'bg-[#F5F2ED] text-[#0C1B33]/70 border-[#0C1B33]/15 hover:border-[#B39359]'
                        }`}
                      >
                        {m.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="p-4 bg-[#F5F2ED] rounded-xl border border-[#B39359]/40 space-y-1">
                  <span className="text-[10px] text-[#0C1B33]/60 uppercase block">Tempo Estimado de Trajeto</span>
                  <span className="font-serif-display text-2xl font-bold text-[#B39359] block">
                    {arrivalMethod === 'helicopter' ? '18 Minutos' : arrivalMethod === 'yacht' ? '35 Minutos' : '50 Minutos'}
                  </span>
                  <p className="text-[10px] text-[#0C1B33]/80 font-light">
                    Com recepção na pista e transporte de bagagens automático para a sua suíte.
                  </p>
                </div>
              </div>
            </div>

            {/* Direct Contact Links */}
            <div className="bg-white p-6 rounded-2xl border border-[#0C1B33]/12 shadow-sm space-y-3 text-xs">
              <a href="tel:+390818781200" className="flex items-center gap-3 text-[#0C1B33] hover:text-[#B39359] transition-colors">
                <Phone className="w-4 h-4 text-[#B39359]" />
                <span>+39 081 878 1200 (24 Horas)</span>
              </a>
              <a href="mailto:concierge@aureliaresort.com" className="flex items-center gap-3 text-[#0C1B33] hover:text-[#B39359] transition-colors">
                <Mail className="w-4 h-4 text-[#B39359]" />
                <span>concierge@aureliaresort.com</span>
              </a>
              <div className="flex items-center gap-3 text-[#0C1B33]">
                <MapPin className="w-4 h-4 text-[#B39359]" />
                <span>Via del Santuário 88, Amalfi Cove, Itália</span>
              </div>
            </div>
          </div>

        </div>

        {/* FAQ Section Accordion */}
        <div className="max-w-4xl mx-auto space-y-4">
          <h3 className="font-serif-display text-2xl font-light text-[#0C1B33] text-center mb-6">
            Perguntas Frequentes dos Nossos Hóspedes
          </h3>

          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl border border-[#0C1B33]/12 shadow-sm overflow-hidden"
            >
              <button
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                className="w-full p-5 text-left flex justify-between items-center text-sm font-serif-display font-normal text-[#0C1B33] hover:text-[#B39359] cursor-pointer"
              >
                <span>{faq.q}</span>
                <ChevronDown className={`w-4 h-4 text-[#B39359] transition-transform ${openFaq === idx ? 'rotate-180' : ''}`} />
              </button>

              {openFaq === idx && (
                <div className="px-5 pb-5 text-xs text-[#0C1B33]/75 font-light leading-relaxed border-t border-[#0C1B33]/10 pt-3">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
