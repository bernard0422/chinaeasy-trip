import React, { useState } from 'react';
import { TripForm } from './components/TripForm';
import { ItineraryDisplay } from './components/ItineraryDisplay';
import { EmptyState } from './components/EmptyState';
import { ErrorState } from './components/ErrorState';
import { LoadingState } from './components/LoadingState';
import { generateItinerary } from './services/api';
import { ItineraryOutput, TripSearchInput } from './types/itinerary';

function App() {
  const [itinerary, setItinerary] = useState<ItineraryOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [formVersion, setFormVersion] = useState(0);

  const handleSubmit = async (input: TripSearchInput) => {
    setIsLoading(true);
    setError(null);
    setItinerary(null);

    try {
      const response = await generateItinerary(input);
      setItinerary(response.output);
    } catch (err) {
      console.error('Error generating itinerary:', err);
      setError(err instanceof Error ? err.message : 'An unexpected error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setItinerary(null);
    setError(null);
    setFormVersion((current) => current + 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="booking-blue shadow-sm no-print">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-3">
            <img src="/chinaeasy-trip-mark.svg" alt="" className="w-12 h-12 rounded-full shadow-sm" />
            <div>
              <h1 className="text-2xl font-bold text-white">ChinaEasy Trip</h1>
              <p className="text-sm text-blue-100">Plan your perfect China adventure</p>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Search Form */}
        <div className="no-print">
          <TripForm key={formVersion} onSubmit={handleSubmit} isLoading={isLoading} />
        </div>

        {/* Content States */}
        {isLoading && <LoadingState />}

        {!isLoading && error && <ErrorState message={error} />}
        {!isLoading && !error && !itinerary && <EmptyState />}
        {!isLoading && !error && itinerary && <ItineraryDisplay itinerary={itinerary} onReset={handleReset} />}

        {/* Footer */}
        <footer className="mt-12 text-center text-sm text-gray-600">
          <p>© {new Date().getFullYear()} ChinaEasy Trip. Made for travelers exploring China.</p>
        </footer>
      </div>
    </div>
  );
}

export default App;
