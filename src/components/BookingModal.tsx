import React, { useState } from 'react';
import { SUITES_DATA, CURRENCIES } from '../data/resortData';
import { Currency, SuiteCategory, BookingDetails } from '../types';
import { X, Calendar, Users, ShieldCheck, Check, Sparkles, Printer, ArrowRight, ArrowLeft } from 'lucide-react';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentCurrency: Currency;
  initialSuiteId?: string;
  initialCheckIn?: string;
  initialCheckOut?: string;
  initialGuests?: number;
}

const VIP_ADDONS = [
  { id: 'helicopter-transfer', name: 'Transfer Privativo de Helicóptero (Airbus H130)', priceUSD: 1600, desc: 'Recepção VIP na pista do aeroporto com voo panorâmico direto para a vila' },
  { id: 'butler-24h', name: 'Mordomo Dedicado Exclusivo 24h', priceUSD: 600, desc: 'Atendimento personalizado por mordomo treinado pela Guilda Real' },
  { id: 'champagne-domperignon', name: 'Garrafa de Champagne Dom Pérignon Vintage no Balde de Gelo', priceUSD: 450, desc: 'Aguardando gelada no terraço da sua vila no momento do check-in' },
  { id: 'welcome-spa-massage', name: 'Massagem de Boas-Vindas nas Falésias (60 min p/ casal)', priceUSD: 520, desc: 'Tratamento relaxante para desfazer o cansaço da viagem na chegada' },
];

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  onClose,
  currentCurrency,
  initialSuiteId,
  initialCheckIn = '2026-09-10',
  initialCheckOut = '2026-09-17',
  initialGuests = 2,
}) => {
  const [step, setStep] = useState<number>(1);

  // Form State
  const [checkIn, setCheckIn] = useState(initialCheckIn);
  const [checkOut, setCheckOut] = useState(initialCheckOut);
  const [guests, setGuests] = useState(initialGuests);
  const [selectedSuiteId, setSelectedSuiteId] = useState(initialSuiteId || SUITES_DATA[0].id);
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);
  const [guestName, setGuestName] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [specialRequests, setSpecialRequests] = useState('');

  const [confirmationCode, setConfirmationCode] = useState('');

  if (!isOpen) return null;

  const currencyConfig = CURRENCIES.find((c) => c.code === currentCurrency) || CURRENCIES[0];

  const formatPrice = (priceUSD: number) => {
    const converted = Math.round(priceUSD * currencyConfig.rateToUSD);
    return `${currencyConfig.symbol}${converted.toLocaleString()}`;
  };

  const selectedSuite = SUITES_DATA.find((s) => s.id === selectedSuiteId) || SUITES_DATA[0];

  // Calculate nights
  const date1 = new Date(checkIn);
  const date2 = new Date(checkOut);
  const diffTime = Math.abs(date2.getTime() - date1.getTime());
  const nightsCount = Math.max(1, Math.ceil(diffTime / (1000 * 60 * 60 * 24)));

  // Total price
  const suiteTotalUSD = selectedSuite.pricePerNight * nightsCount;
  const addonsTotalUSD = selectedAddons.reduce((sum, addonId) => {
    const addon = VIP_ADDONS.find((a) => a.id === addonId);
    return sum + (addon ? addon.priceUSD : 0);
  }, 0);
  const totalUSD = suiteTotalUSD + addonsTotalUSD;

  const handleToggleAddon = (addonId: string) => {
    if (selectedAddons.includes(addonId)) {
      setSelectedAddons(selectedAddons.filter((id) => id !== addonId));
    } else {
      setSelectedAddons([...selectedAddons, addonId]);
    }
  };

  const handleConfirmReservation = (e: React.FormEvent) => {
    e.preventDefault();
    const code = `AUR-${Math.floor(10000 + Math.random() * 90000)}`;
    setConfirmationCode(code);
    setStep(4);
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#0C1B33]/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      <div className="bg-[#F5F2ED] max-w-4xl w-full rounded-3xl overflow-hidden shadow-2xl border border-[#0C1B33]/20 relative my-8 max-h-[92vh] flex flex-col text-[#0C1B33]">
        
        {/* Top Header Wizard Bar */}
        <div className="bg-[#0C1B33] p-6 text-white border-b border-[#0C1B33]/20 flex justify-between items-center shrink-0">
          <div>
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#B39359]" />
              <span className="font-cinzel text-xs font-semibold text-[#B39359] uppercase tracking-[0.2em]">
                RESERVA EXCLUSIVA AURELIA SANCTUARY
              </span>
            </div>
            <h3 className="font-serif-display text-2xl font-light">
              {step === 4 ? 'Confirmação de Reserva' : `Etapa ${step} de 3 - Escolha de Experiência`}
            </h3>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Wizard Progress Bar */}
        {step < 4 && (
          <div className="bg-white px-6 py-3 border-b border-[#0C1B33]/10 flex justify-between text-xs font-cinzel font-semibold text-[#0C1B33]">
            <span className={step >= 1 ? 'text-[#B39359]' : 'opacity-40'}>1. Datas & Hóspedes</span>
            <span className={step >= 2 ? 'text-[#B39359]' : 'opacity-40'}>2. Suíte & Upgrades VIP</span>
            <span className={step >= 3 ? 'text-[#B39359]' : 'opacity-40'}>3. Dados Pessoais</span>
          </div>
        )}

        {/* Modal Scrollable Body */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
          
          {/* STEP 1: Dates & Guests */}
          {step === 1 && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-cinzel font-semibold text-[#0C1B33] uppercase mb-1">
                    Check-in
                  </label>
                  <input
                    type="date"
                    value={checkIn}
                    onChange={(e) => setCheckIn(e.target.value)}
                    className="w-full bg-white border border-[#0C1B33]/20 rounded-xl px-3.5 py-2.5 text-xs text-[#0C1B33] font-mono"
                  />
                </div>

                <div>
                  <label className="block text-xs font-cinzel font-semibold text-[#0C1B33] uppercase mb-1">
                    Check-out
                  </label>
                  <input
                    type="date"
                    value={checkOut}
                    onChange={(e) => setCheckOut(e.target.value)}
                    className="w-full bg-white border border-[#0C1B33]/20 rounded-xl px-3.5 py-2.5 text-xs text-[#0C1B33] font-mono"
                  />
                </div>

                <div>
                  <label className="block text-xs font-cinzel font-semibold text-[#0C1B33] uppercase mb-1">
                    Hóspedes VIP
                  </label>
                  <select
                    value={guests}
                    onChange={(e) => setGuests(Number(e.target.value))}
                    className="w-full bg-white border border-[#0C1B33]/20 rounded-xl px-3.5 py-2.5 text-xs text-[#0C1B33]"
                  >
                    <option value={1}>1 Hóspede VIP</option>
                    <option value={2}>2 Hóspedes (Casal)</option>
                    <option value={4}>4 Hóspedes (Família)</option>
                    <option value={8}>8 Hóspedes (Vila Completa)</option>
                  </select>
                </div>
              </div>

              {/* Select Suite List */}
              <div className="space-y-3">
                <span className="text-xs font-cinzel font-semibold text-[#0C1B33] uppercase tracking-wider block">
                  Escolha a Acomodação
                </span>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {SUITES_DATA.map((suite) => (
                    <div
                      key={suite.id}
                      onClick={() => setSelectedSuiteId(suite.id)}
                      className={`p-4 rounded-2xl border cursor-pointer transition-all flex gap-4 ${
                        selectedSuiteId === suite.id
                          ? 'bg-white border-[#B39359] ring-2 ring-[#B39359]/30 shadow-md'
                          : 'bg-white border-[#0C1B33]/12 hover:border-[#B39359]'
                      }`}
                    >
                      <img
                        src={suite.images[0]}
                        alt={suite.name}
                        className="w-20 h-20 rounded-xl object-cover"
                      />
                      <div className="flex flex-col justify-between">
                        <div>
                          <h4 className="font-serif-display text-lg font-normal text-[#0C1B33] leading-snug">
                            {suite.name}
                          </h4>
                          <span className="text-[10px] text-[#0C1B33]/60 block">
                            {suite.areaSqm} m² • Até {suite.maxGuests} Hóspedes
                          </span>
                        </div>
                        <span className="font-serif-display text-sm font-bold text-[#B39359]">
                          {formatPrice(suite.pricePerNight)} /noite
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-[#0C1B33]/10 flex justify-between items-center">
                <div>
                  <span className="text-xs text-[#0C1B33]/60">Duração Estimada: {nightsCount} Noite(s)</span>
                </div>
                <button
                  onClick={() => setStep(2)}
                  className="px-8 py-3 rounded-full bg-[#0C1B33] text-white font-cinzel text-xs font-semibold uppercase hover:bg-[#B39359] transition-colors shadow-md flex items-center gap-2 cursor-pointer"
                >
                  <span>Próximo: Upgrades VIP</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 2: VIP Upgrades */}
          {step === 2 && (
            <div className="space-y-6">
              <div>
                <h4 className="font-serif-display text-2xl font-light text-[#0C1B33]">
                  Personalize sua Estada com Serviços Exclusivos
                </h4>
                <p className="text-xs text-[#0C1B33]/70 font-light">
                  Selecione os mimos adicionais para elevar a experiência da sua hospedagem no Aurelia.
                </p>
              </div>

              <div className="space-y-3">
                {VIP_ADDONS.map((addon) => {
                  const isChecked = selectedAddons.includes(addon.id);
                  return (
                    <div
                      key={addon.id}
                      onClick={() => handleToggleAddon(addon.id)}
                      className={`p-4 rounded-2xl border cursor-pointer transition-all flex items-center justify-between gap-4 ${
                        isChecked
                          ? 'bg-white border-[#B39359] ring-2 ring-[#B39359]/30 shadow-md'
                          : 'bg-white border-[#0C1B33]/12 hover:border-[#B39359]'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-5 h-5 rounded-md border flex items-center justify-center ${
                          isChecked ? 'bg-[#0C1B33] text-white border-[#0C1B33]' : 'border-[#0C1B33]/30'
                        }`}>
                          {isChecked && <Check className="w-3.5 h-3.5" />}
                        </div>
                        <div>
                          <h5 className="font-serif-display text-base text-[#0C1B33]">
                            {addon.name}
                          </h5>
                          <p className="text-xs text-[#0C1B33]/70 font-light">
                            {addon.desc}
                          </p>
                        </div>
                      </div>

                      <span className="font-serif-display text-sm font-bold text-[#B39359] shrink-0">
                        +{formatPrice(addon.priceUSD)}
                      </span>
                    </div>
                  );
                })}
              </div>

              <div className="pt-4 border-t border-[#0C1B33]/10 flex justify-between items-center">
                <button
                  onClick={() => setStep(1)}
                  className="px-6 py-2.5 rounded-full border border-[#0C1B33]/30 text-xs font-cinzel font-semibold text-[#0C1B33] flex items-center gap-2 cursor-pointer hover:bg-white"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Voltar</span>
                </button>

                <button
                  onClick={() => setStep(3)}
                  className="px-8 py-3 rounded-full bg-[#0C1B33] text-white font-cinzel text-xs font-semibold uppercase hover:bg-[#B39359] transition-colors shadow-md flex items-center gap-2 cursor-pointer"
                >
                  <span>Próximo: Dados do Hóspede</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: Personal Details Form */}
          {step === 3 && (
            <form onSubmit={handleConfirmReservation} className="space-y-6">
              <div>
                <h4 className="font-serif-display text-2xl font-light text-[#0C1B33]">
                  Informações de Contato do Hóspede Principal
                </h4>
                <p className="text-xs text-[#0C1B33]/70 font-light">
                  Preencha os dados abaixo para receber a confirmação da sua suíte e o contato do seu mordomo dedicado.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <label className="block font-cinzel font-semibold text-[#0C1B33] mb-1">
                    Nome Completo
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Ex: Alexander von Humboldt"
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    className="w-full bg-white border border-[#0C1B33]/20 rounded-xl px-3.5 py-2.5 text-xs text-[#0C1B33]"
                  />
                </div>

                <div>
                  <label className="block font-cinzel font-semibold text-[#0C1B33] mb-1">
                    E-mail Principal
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="alexander@luxury.com"
                    value={guestEmail}
                    onChange={(e) => setGuestEmail(e.target.value)}
                    className="w-full bg-white border border-[#0C1B33]/20 rounded-xl px-3.5 py-2.5 text-xs text-[#0C1B33]"
                  />
                </div>

                <div>
                  <label className="block font-cinzel font-semibold text-[#0C1B33] mb-1">
                    Telefone / WhatsApp com DDD
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+55 11 99999-8888"
                    value={guestPhone}
                    onChange={(e) => setGuestPhone(e.target.value)}
                    className="w-full bg-white border border-[#0C1B33]/20 rounded-xl px-3.5 py-2.5 text-xs text-[#0C1B33]"
                  />
                </div>

                <div>
                  <label className="block font-cinzel font-semibold text-[#0C1B33] mb-1">
                    Preferências Alimentares / Pedidos Especiais
                  </label>
                  <input
                    type="text"
                    placeholder="Ex: Alergia a frutos do mar, comemoração de aniversário"
                    value={specialRequests}
                    onChange={(e) => setSpecialRequests(e.target.value)}
                    className="w-full bg-white border border-[#0C1B33]/20 rounded-xl px-3.5 py-2.5 text-xs text-[#0C1B33]"
                  />
                </div>
              </div>

              {/* Price Summary Box */}
              <div className="p-4 bg-white rounded-2xl border border-[#0C1B33]/15 space-y-2 text-xs">
                <div className="flex justify-between text-[#0C1B33]/80">
                  <span>Acomodação ({selectedSuite.name} x {nightsCount} noites):</span>
                  <span className="font-bold">{formatPrice(suiteTotalUSD)}</span>
                </div>
                {selectedAddons.length > 0 && (
                  <div className="flex justify-between text-[#B39359]">
                    <span>Upgrades VIP Selecionados ({selectedAddons.length}):</span>
                    <span className="font-bold">+{formatPrice(addonsTotalUSD)}</span>
                  </div>
                )}
                <div className="pt-2 border-t border-[#0C1B33]/10 flex justify-between items-center text-sm font-bold text-[#0C1B33]">
                  <span>Total Estimado:</span>
                  <span className="text-xl text-[#B39359]">{formatPrice(totalUSD)}</span>
                </div>
              </div>

              <div className="pt-2 flex justify-between items-center">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="px-6 py-2.5 rounded-full border border-[#0C1B33]/30 text-xs font-cinzel font-semibold text-[#0C1B33] flex items-center gap-2 cursor-pointer hover:bg-white"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Voltar</span>
                </button>

                <button
                  type="submit"
                  className="px-8 py-3 rounded-full bg-[#0C1B33] text-white font-cinzel text-xs font-semibold uppercase hover:bg-[#B39359] transition-colors shadow-md flex items-center gap-2 cursor-pointer"
                >
                  <span>Emitir Confirmação de Reserva</span>
                  <Check className="w-4 h-4" />
                </button>
              </div>
            </form>
          )}

          {/* STEP 4: Success & Printable Confirmation Voucher */}
          {step === 4 && (
            <div className="space-y-6 text-center py-4">
              <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-800 flex items-center justify-center mx-auto border border-emerald-500">
                <Check className="w-8 h-8" />
              </div>

              <div className="space-y-1">
                <span className="text-xs font-cinzel font-semibold text-[#B39359] uppercase tracking-widest">
                  Reserva Garantida no Aurelia Sanctuary
                </span>
                <h3 className="font-serif-display text-3xl font-light text-[#0C1B33]">
                  Sua Estada Foi Solicitada com Sucesso!
                </h3>
                <span className="font-mono text-sm font-bold text-[#B39359] block pt-1">
                  Código de Confirmação: #{confirmationCode}
                </span>
              </div>

              {/* Printable Voucher Card */}
              <div id="printable-voucher" className="p-6 bg-white rounded-2xl border border-[#0C1B33]/15 text-left space-y-4 text-xs">
                <div className="flex justify-between items-center border-b border-[#0C1B33]/10 pb-3">
                  <div>
                    <span className="font-cinzel text-lg font-bold text-[#0C1B33] block">
                      AURELIA SANCTUARY & RESORT
                    </span>
                    <span className="text-[10px] text-[#0C1B33]/60 uppercase">Voucher Oficial de Hospedagem VIP</span>
                  </div>
                  <span className="font-mono font-bold text-[#B39359] text-sm">#{confirmationCode}</span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-[#0C1B33]">
                  <div>
                    <span className="text-[10px] text-[#0C1B33]/60 uppercase block">Hóspede</span>
                    <span className="font-bold">{guestName || 'Alexander von Humboldt'}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-[#0C1B33]/60 uppercase block">Acomodação</span>
                    <span className="font-bold">{selectedSuite.name}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-[#0C1B33]/60 uppercase block">Período</span>
                    <span className="font-bold">{checkIn} até {checkOut} ({nightsCount} noites)</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-[#0C1B33]/60 uppercase block">Valor Total</span>
                    <span className="font-bold text-[#B39359]">{formatPrice(totalUSD)}</span>
                  </div>
                </div>

                {selectedAddons.length > 0 && (
                  <div className="pt-2 border-t border-[#0C1B33]/10 text-[11px] text-[#0C1B33]/80">
                    <span className="font-semibold block text-[#0C1B33]">Serviços Inclusos no Voucher:</span>
                    {selectedAddons.map((id) => {
                      const add = VIP_ADDONS.find((a) => a.id === id);
                      return <div key={id}>• {add?.name}</div>;
                    })}
                  </div>
                )}
              </div>

              <div className="flex justify-center gap-4 pt-2">
                <button
                  onClick={() => window.print()}
                  className="px-6 py-2.5 rounded-full border border-[#0C1B33]/30 text-xs font-cinzel font-semibold text-[#0C1B33] flex items-center gap-2 hover:bg-white transition-colors cursor-pointer"
                >
                  <Printer className="w-4 h-4" />
                  <span>Imprimir Voucher</span>
                </button>

                <button
                  onClick={onClose}
                  className="px-8 py-2.5 rounded-full bg-[#0C1B33] text-white font-cinzel text-xs font-semibold uppercase hover:bg-[#B39359] transition-colors shadow-md cursor-pointer"
                >
                  Concluir
                </button>
              </div>
            </div>
          )}

        </div>

      </div>
    </div>
  );
};
