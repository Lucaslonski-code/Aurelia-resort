export type SuiteCategory = 'all' | 'overwater' | 'cliffside' | 'beachfront' | 'presidential';

export interface Suite {
  id: string;
  name: string;
  category: SuiteCategory;
  tagline: string;
  description: string;
  areaSqm: number;
  maxGuests: number;
  bedType: string;
  pricePerNight: number;
  images: string[];
  amenities: string[];
  features: string[];
  floorplanUrl?: string;
  highlight: string;
}

export type ExperienceCategory = 'all' | 'adventure' | 'wellness' | 'gastronomy' | 'romance' | 'exclusive';

export interface Experience {
  id: string;
  title: string;
  category: ExperienceCategory;
  subtitle: string;
  description: string;
  duration: string;
  price: number;
  image: string;
  included: string[];
  location: string;
}

export interface MenuItem {
  name: string;
  description: string;
  price: number;
  dietary?: string;
  pairing?: string;
}

export interface Restaurant {
  id: string;
  name: string;
  cuisine: string;
  tagline: string;
  description: string;
  chef: string;
  chefTitle: string;
  chefQuote: string;
  hours: string;
  dressCode: string;
  image: string;
  chefImage: string;
  menuCategories: {
    category: string;
    items: MenuItem[];
  }[];
}

export interface SpaTreatment {
  id: string;
  name: string;
  durationMinutes: number;
  price: number;
  description: string;
  category: 'massage' | 'facial' | 'body' | 'ritual';
  benefits: string[];
}

export interface MapHotspot {
  id: string;
  name: string;
  type: 'suite' | 'dining' | 'spa' | 'pool' | 'beach' | 'helipad' | 'marina' | 'yoga';
  xPercent: number; // For map positioning
  yPercent: number;
  description: string;
  image: string;
  highlights: string[];
}

export interface VirtualTourSpot {
  id: string;
  title: string;
  subtitle: string;
  imageDay: string;
  imageNight: string;
  description: string;
  ambientSound: 'waves' | 'spa' | 'lounge' | 'wind';
  hotspots: {
    label: string;
    info: string;
    x: number; // percentage
    y: number;
  }[];
}

export interface GalleryImage {
  id: string;
  title: string;
  category: 'architecture' | 'suites' | 'gastronomy' | 'nature' | 'experiences';
  url: string;
  caption: string;
  aspect: 'square' | 'wide' | 'tall';
}

export interface Cabana {
  id: string;
  number: number;
  location: 'Main Infinity Pool' | 'Adults Cliffside Pool' | 'Private Beach Cove';
  status: 'available' | 'reserved' | 'premium';
  pricePerDay: number;
  capacity: number;
  features: string[];
}

export interface BookingDetails {
  checkIn: string;
  checkOut: string;
  guests: number;
  suiteId: string;
  selectedAddons: string[];
  guestName: string;
  guestEmail: string;
  guestPhone: string;
  specialRequests: string;
  totalPrice: number;
  confirmationCode?: string;
}

export type Currency = 'USD' | 'EUR' | 'GBP' | 'BRL' | 'AED';

export interface CurrencyConfig {
  code: Currency;
  symbol: string;
  rateToUSD: number; // 1 USD in this currency
  label: string;
}
