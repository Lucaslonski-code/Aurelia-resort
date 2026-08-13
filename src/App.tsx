import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ResortOverview } from './components/ResortOverview';
import { SuitesSection } from './components/SuitesSection';
import { InteractiveMap } from './components/InteractiveMap';
import { VirtualTour } from './components/VirtualTour';
import { GastronomySection } from './components/GastronomySection';
import { SpaSection } from './components/SpaSection';
import { ExperiencesSection } from './components/ExperiencesSection';
import { PoolsBeachSection } from './components/PoolsBeachSection';
import { EventsWeddingsSection } from './components/EventsWeddingsSection';
import { GallerySection } from './components/GallerySection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { BookingModal } from './components/BookingModal';
import { Currency, SuiteCategory } from './types';

export default function App() {
  const [currentCurrency, setCurrentCurrency] = useState<Currency>('USD');
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [bookingInitialSuiteId, setBookingInitialSuiteId] = useState<string | undefined>();
  const [bookingCheckIn, setBookingCheckIn] = useState<string>('2026-09-10');
  const [bookingCheckOut, setBookingCheckOut] = useState<string>('2026-09-17');
  const [bookingGuests, setBookingGuests] = useState<number>(2);

  const handleOpenBooking = () => {
    setIsBookingModalOpen(true);
  };

  const handleSelectSuiteToBook = (suiteId: string) => {
    setBookingInitialSuiteId(suiteId);
    setIsBookingModalOpen(true);
  };

  const handleOpenBookingWithDetails = (
    category?: SuiteCategory,
    checkIn?: string,
    checkOut?: string,
    guests?: number
  ) => {
    if (checkIn) setBookingCheckIn(checkIn);
    if (checkOut) setBookingCheckOut(checkOut);
    if (guests) setBookingGuests(guests);
    setIsBookingModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#09131F] text-[#EAE6DF] font-sans selection:bg-[#C5A059] selection:text-[#09131F] overflow-x-hidden relative">
      
      {/* Sticky Navigation Header */}
      <Navbar
        currentCurrency={currentCurrency}
        onCurrencyChange={setCurrentCurrency}
        onOpenBooking={handleOpenBooking}
        activeSection="hero"
      />

      {/* Main Content Sections */}
      <main className="relative z-10 space-y-0">
        <Hero onOpenBookingWithDetails={handleOpenBookingWithDetails} />
        <ResortOverview />
        <SuitesSection
          currentCurrency={currentCurrency}
          onSelectSuiteToBook={handleSelectSuiteToBook}
        />
        <InteractiveMap />
        <VirtualTour />
        <GastronomySection currentCurrency={currentCurrency} />
        <SpaSection
          currentCurrency={currentCurrency}
          onOpenBooking={handleOpenBooking}
        />
        <ExperiencesSection
          currentCurrency={currentCurrency}
          onOpenBooking={handleOpenBooking}
        />
        <PoolsBeachSection currentCurrency={currentCurrency} />
        <EventsWeddingsSection currentCurrency={currentCurrency} />
        <GallerySection />
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer
        currentCurrency={currentCurrency}
        onCurrencyChange={setCurrentCurrency}
        onOpenBooking={handleOpenBooking}
      />

      {/* Step-by-Step Multi-step Luxury Booking Modal */}
      <BookingModal
        isOpen={isBookingModalOpen}
        onClose={() => setIsBookingModalOpen(false)}
        currentCurrency={currentCurrency}
        initialSuiteId={bookingInitialSuiteId}
        initialCheckIn={bookingCheckIn}
        initialCheckOut={bookingCheckOut}
        initialGuests={bookingGuests}
      />
    </div>
  );
}
