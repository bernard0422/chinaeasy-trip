import React, { useState } from 'react';
import { TripForm } from './components/TripForm';
import { ItineraryDisplay } from './components/ItineraryDisplay';
import { EmptyState } from './components/EmptyState';
import { ErrorState } from './components/ErrorState';
import { generateItinerary } from './services/api';
import { ItineraryOutput, TripSearchInput } from './types/itinerary';
import { MapPin } from 'lucide-react';

function App() {
  const [itinerary, setItinerary] = useState<ItineraryOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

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

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="booking-blue shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-3">
            <div className="bg-white p-2 rounded-lg">
              <MapPin className="w-7 h-7 text-[#003B95]" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">ChinaEasy Trip</h1>
              <p className="text-sm text-blue-100">Plan your perfect China adventure</p>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Search Form */}
        <TripForm onSubmit={handleSubmit} isLoading={isLoading} />

        {/* Content States */}
        {isLoading && (
          <div className="mt-8 bg-white rounded-lg shadow-md p-12 text-center">
            <div className="flex flex-col items-center gap-4">
              <div className="w-16 h-16 border-4 border-[#0071C2] border-t-transparent rounded-full animate-spin"></div>
              <h3 className="text-xl font-semibold text-gray-900">Creating your itinerary...</h3>
              <p className="text-gray-600">This will only take a moment</p>
            </div>
          </div>
        )}

        {!isLoading && error && <ErrorState message={error} />}
        {!isLoading && !error && !itinerary && <EmptyState />}
        {!isLoading && !error && itinerary && <ItineraryDisplay itinerary={itinerary} />}

        {/* Footer */}
        <footer className="mt-12 text-center text-sm text-gray-600">
          <p>© 2024 ChinaEasy Trip. Built with ❤️ for travelers exploring China.</p>
        </footer>
      </div>
    </div>
  );
}

export default App;
