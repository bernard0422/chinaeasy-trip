import { BudgetLevel, Currency } from './itinerary';

export type PlannerStep = 'destination' | 'dates' | 'travellers' | 'style' | 'review';

export interface ExplorerDestination {
  id: string;
  city: string;
  province: string;
  region: string;
  tagline: string;
  highlights: string[];
  palette: string;
}

export interface ExplorerTripDraft {
  destination: ExplorerDestination | null;
  checkIn: string;
  checkOut: string;
  adults: number;
  children: number;
  rooms: number;
  budget: BudgetLevel;
  currency: Currency;
  interests: string[];
}

export interface ExplorerItineraryRequest {
  schemaVersion: '3.0';
  destination: {
    id: string;
    name: string;
    province: string;
    country: 'China';
  };
  checkIn: string;
  checkOut: string;
  days: number;
  nights: number;
  adults: number;
  children: number;
  rooms: number;
  budget: BudgetLevel;
  currency: Currency;
  interests: string[];
}

export interface ExplorerActivity {
  time: string;
  place: string;
  description: string;
}

export interface ExplorerDayPlan {
  day: number;
  date: string;
  summary: string;
  activities: ExplorerActivity[];
}

export interface ExplorerAccommodation {
  name: string;
  area: string;
  category: BudgetLevel;
  description: string;
  price: number | null;
  currency: Currency;
  rating: number | null;
  imageUrl: string | null;
  bookingUrl: string | null;
  availabilityVerified: false;
}

export interface ExplorerItineraryResponse {
  schemaVersion: '3.0';
  requestId: string;
  destination: ExplorerItineraryRequest['destination'];
  tripDetails: {
    checkIn: string;
    checkOut: string;
    days: number;
    nights: number;
    adults: number;
    children: number;
    rooms: number;
    budget: BudgetLevel;
    currency: Currency;
    interests: string[];
    summary: string;
    pace: string;
    practicalNotes: string[];
  };
  dailyPlan: ExplorerDayPlan[];
  accommodation: ExplorerAccommodation[];
  media: unknown[];
  mediaSource: 'pexels' | 'curated-fallback';
  warnings: string[];
  generatedAt: string;
}
