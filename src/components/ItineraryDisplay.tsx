import React, { useState } from 'react';
import { MapPin, Clock, ChevronDown, ChevronUp, Calendar, Star } from 'lucide-react';
import { ItineraryOutput } from '../types/itinerary';
import { HotelRecommendations } from './HotelRecommendations';

interface ItineraryDisplayProps {
  itinerary: ItineraryOutput;
}

export const ItineraryDisplay: React.FC<ItineraryDisplayProps> = ({ itinerary }) => {
  const [expandedDays, setExpandedDays] = useState<Set<number>>(new Set([1]));

  const toggleDay = (day: number) => {
    const newExpanded = new Set(expandedDays);
    if (newExpanded.has(day)) {
      newExpanded.delete(day);
    } else {
      newExpanded.add(day);
    }
    setExpandedDays(newExpanded);
  };

  return (
    <div className="mt-8">
      {/* Header Card */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <MapPin className="w-6 h-6 text-[#0071C2]" />
              <h2 className="text-3xl font-bold text-gray-900">{itinerary.city}</h2>
            </div>
            <div className="flex items-center gap-4 text-gray-600">
              <div className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                <span className="text-sm font-medium">{itinerary.days} days</span>
              </div>
              {itinerary.checkInDate && itinerary.checkOutDate && (
                <div className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  <span className="text-sm font-medium">
                    {itinerary.checkInDate} – {itinerary.checkOutDate}
                    {itinerary.nights ? ` · ${itinerary.nights} nights` : ''}
                  </span>
                </div>
              )}
              <div className="flex items-center gap-1">
                <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                <span className="text-sm font-medium">Curated itinerary</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <HotelRecommendations
        hotels={itinerary.hotels ?? []}
        notice={itinerary.hotelNotice}
        source={itinerary.hotelSource}
      />

      {/* Daily Itinerary */}
      <div className="space-y-4">
        {itinerary.plan.map((dayPlan) => {
          const isExpanded = expandedDays.has(dayPlan.day);
          
          return (
            <div
              key={dayPlan.day}
              className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow"
            >
              <button
                onClick={() => toggleDay(dayPlan.day)}
                className="w-full p-5 flex items-center justify-between hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className="bg-[#0071C2] text-white font-bold text-lg w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0">
                    {dayPlan.day}
                  </div>
                  <div className="text-left">
                    <h3 className="text-lg font-bold text-gray-900">
                      Day {dayPlan.day}{dayPlan.date ? ` · ${dayPlan.date}` : ''}
                    </h3>
                    <p className="text-sm text-gray-600 mt-0.5">{dayPlan.summary}</p>
                  </div>
                </div>
                {isExpanded ? (
                  <ChevronUp className="w-5 h-5 text-gray-400 flex-shrink-0" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-gray-400 flex-shrink-0" />
                )}
              </button>

              {isExpanded && (
                <div className="px-5 pb-5 space-y-3 border-t border-gray-100">
                  {dayPlan.activities.map((activity, actIndex) => (
                    <div
                      key={actIndex}
                      className="bg-gray-50 p-4 rounded-lg hover:bg-gray-100 transition-colors"
                    >
                      <div className="flex items-start gap-3">
                        <div className="bg-white p-2 rounded-md border border-gray-200 flex-shrink-0">
                          <Clock className="w-4 h-4 text-[#0071C2]" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-3 mb-2 flex-wrap">
                            <span className="font-semibold text-sm text-gray-900">{activity.time}</span>
                            <div className="flex items-center gap-1.5 text-gray-700">
                              <MapPin className="w-4 h-4 text-[#0071C2]" />
                              <span className="font-semibold text-sm">{activity.place}</span>
                            </div>
                          </div>
                          <p className="text-sm text-gray-700 leading-relaxed">{activity.description}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Info Banner */}
      <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
        <p className="text-sm text-gray-700">
          <span className="font-semibold">💡 Travel tip:</span> This itinerary is flexible! Feel free to adjust timings based on your pace and interests.
        </p>
      </div>
    </div>
  );
};
