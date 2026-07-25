import React from 'react';
import { Compass } from 'lucide-react';

export const EmptyState: React.FC = () => {
  return (
    <div className="mt-8 bg-white rounded-lg shadow-md p-12 text-center">
      <div className="flex flex-col items-center gap-4">
        <div className="bg-blue-50 p-6 rounded-full">
          <Compass className="w-16 h-16 text-[#0071C2]" />
        </div>
        <h3 className="text-2xl font-bold text-gray-900">Ready to explore China?</h3>
        <p className="text-gray-600 max-w-md">
          Select your destination and trip duration above to get a personalized itinerary crafted just for you.
        </p>
      </div>
    </div>
  );
};
