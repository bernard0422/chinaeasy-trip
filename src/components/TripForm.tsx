import React, { useState, useRef, useEffect } from 'react';
import { Search, Calendar, MapPin, ChevronDown } from 'lucide-react';
import { citiesData, CityInfo } from '../data/cities';

interface TripFormProps {
  onSubmit: (city: string, days: number) => void;
  isLoading: boolean;
}

export const TripForm: React.FC<TripFormProps> = ({ onSubmit, isLoading }) => {
  const [selectedCity, setSelectedCity] = useState('');
  const [selectedDays, setSelectedDays] = useState(5);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const dropdownRef = useRef<HTMLDivElement>(null);
  const canSubmit = !isLoading && selectedCity !== '' && searchQuery === selectedCity;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (canSubmit) {
      onSubmit(selectedCity, selectedDays);
    }
  };

  const daysOptions = Array.from({ length: 30 }, (_, i) => i + 1);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Get grouped cities with search filter
  const getGroupedCities = () => {
    const grouped: Array<{
      region: string;
      provinces: Array<{
        province: string;
        cities: Array<{ city: CityInfo; province: string; region: string }>;
      }>;
    }> = [];

    Object.entries(citiesData).forEach(([region, provinces]) => {
      const filteredProvinces: Array<{
        province: string;
        cities: Array<{ city: CityInfo; province: string; region: string }>;
      }> = [];

      Object.entries(provinces).forEach(([province, cities]) => {
        const filteredCities = cities
          .filter((city) => {
            if (!searchQuery) return true;
            const query = searchQuery.toLowerCase();
            return (
              city.name.toLowerCase().includes(query) ||
              province.toLowerCase().includes(query) ||
              region.toLowerCase().includes(query)
            );
          })
          .map((city) => ({ city, province, region }));

        if (filteredCities.length > 0) {
          filteredProvinces.push({ province, cities: filteredCities });
        }
      });

      if (filteredProvinces.length > 0) {
        grouped.push({ region, provinces: filteredProvinces });
      }
    });

    return grouped;
  };

  const handleCitySelect = (cityName: string) => {
    setSelectedCity(cityName);
    setSearchQuery(cityName);
    setIsDropdownOpen(false);
  };

  const groupedCities = getGroupedCities();
  const hasResults = groupedCities.length > 0;

  return (
    <div className="bg-white rounded-lg shadow-md">
      <div className="bg-gradient-to-r from-[#003B95] to-[#0071C2] px-6 py-4 rounded-t-lg">
        <h2 className="text-xl font-bold text-white">Search for your trip</h2>
        <p className="text-sm text-blue-100 mt-1">Discover amazing destinations in China</p>
      </div>

      <form onSubmit={handleSubmit} className="p-6">
        <div className="grid md:grid-cols-2 gap-4">
          {/* City Selection with Option Groups */}
          <div ref={dropdownRef} className="relative z-50">
            <label htmlFor="city" className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
              <MapPin className="w-4 h-4" />
              Destination
            </label>
            
            <div className="relative">
              <input
                id="city"
                type="text"
                aria-describedby="city-help"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setSelectedCity('');
                  setIsDropdownOpen(true);
                }}
                onFocus={() => setIsDropdownOpen(true)}
                placeholder="Where are you going?"
                className="w-full px-4 py-3 pr-10 border-2 border-gray-300 rounded-md focus:outline-none focus:border-[#0071C2] text-gray-900 bg-white transition-colors"
                required
              />
              <ChevronDown className={`absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} />
            </div>
            <p id="city-help" className="mt-1 text-sm text-gray-600">
              Choose a city from the suggestions.
            </p>

            {/* Custom Dropdown with Option Groups */}
            {isDropdownOpen && (
              <div className="absolute z-[100] w-full mt-2 bg-white border-2 border-gray-200 rounded-md shadow-xl max-h-96 overflow-y-auto">
                {!hasResults ? (
                  <div className="px-4 py-3 text-gray-500 text-center">No cities found</div>
                ) : (
                  groupedCities.map(({ region, provinces }) => (
                    <div key={region} className="border-b border-gray-200 last:border-b-0">
                      {/* Region Header */}
                      <div className="sticky top-0 bg-gradient-to-r from-[#003B95] to-[#0071C2] px-4 py-2 z-10">
                        <h3 className="text-sm font-bold text-white">{region}</h3>
                      </div>

                      {/* Provinces and Cities */}
                      {provinces.map(({ province, cities }) => (
                        <div key={`${region}-${province}`}>
                          {/* Province Subheader */}
                          <div className="bg-gray-50 px-4 py-1.5 border-b border-gray-200">
                            <h4 className="text-xs font-semibold text-gray-600 uppercase tracking-wide">
                              {province}
                            </h4>
                          </div>

                          {/* Cities */}
                          {cities.map(({ city }) => (
                            <button
                              key={`${province}-${city.name}`}
                              type="button"
                              onClick={() => handleCitySelect(city.name)}
                              className="w-full flex items-center gap-3 px-4 py-3 hover:bg-blue-50 transition-colors text-left border-b border-gray-100 last:border-b-0"
                            >
                              <img
                                src={city.imageUrl}
                                alt={city.name}
                                className="w-16 h-12 object-cover rounded flex-shrink-0"
                                loading="lazy"
                              />
                              <div className="flex-1 min-w-0">
                                <div className="font-semibold text-gray-900 truncate">{city.name}</div>
                                <div className="text-sm text-gray-500 truncate">{province}</div>
                              </div>
                            </button>
                          ))}
                        </div>
                      ))}
                    </div>
                  ))
                )}
              </div>
            )}
          </div>

          {/* Days Selection */}
          <div className="relative z-10">
            <label htmlFor="days" className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
              <Calendar className="w-4 h-4" />
              Duration
            </label>
            <select
              id="days"
              value={selectedDays}
              onChange={(e) => setSelectedDays(Number(e.target.value))}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-md focus:outline-none focus:border-[#0071C2] text-gray-900 bg-white transition-colors"
              required
            >
              {daysOptions.map((day) => (
                <option key={day} value={day}>
                  {day} {day === 1 ? 'day' : 'days'}
                </option>
              ))}
            </select>
          </div>
        </div>

        <button
          type="submit"
          disabled={!canSubmit}
          className="mt-6 w-full bg-[#0071C2] hover:bg-[#003B95] text-white font-semibold py-3.5 px-6 rounded-md transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 text-base"
        >
          {isLoading ? (
            <>
              <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent"></div>
              Searching...
            </>
          ) : (
            <>
              <Search className="w-5 h-5" />
              Search
            </>
          )}
        </button>
      </form>
    </div>
  );
};
