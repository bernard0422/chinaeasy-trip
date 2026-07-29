export interface Activity {
  time: string;
  place: string;
  description: string;
}

export interface DayPlan {
  day: number;
  date?: string;
  summary: string;
  activities: Activity[];
}

export type BudgetLevel = 'economy' | 'mid-range' | 'luxury';
export type Currency = 'MYR' | 'CNY' | 'USD' | 'SGD';

export interface TripSearchInput {
  city: string;
  days: number;
  checkInDate: string;
  checkOutDate: string;
  budget: BudgetLevel;
  adults: number;
  rooms: number;
  currency: Currency;
}

export interface HotelRecommendation {
  name: string;
  area: string;
  category: string;
  description: string;
  price: number | null;
  currency: Currency;
  rating: number | null;
  imageUrl: string | null;
  bookingUrl: string | null;
  availabilityVerified: boolean;
}

export interface DestinationImage {
  id: number | string;
  imageUrl: string;
  thumbnailUrl?: string;
  alt: string;
  photographer?: string;
  photographerUrl?: string;
  sourceUrl?: string;
  source: 'pexels' | 'curated';
}

export interface ItineraryOutput {
  city: string;
  days: number;
  checkInDate?: string;
  checkOutDate?: string;
  nights?: number;
  plan: DayPlan[];
  hotelSource?: 'ai' | 'booking.com';
  hotelNotice?: string;
  hotels?: HotelRecommendation[];
  destinationImages?: DestinationImage[];
  imageSource?: 'pexels' | 'curated-fallback';
  imageAttribution?: string | null;
}

export interface ApiResponse {
  output: ItineraryOutput;
}
