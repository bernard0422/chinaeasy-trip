import React, { useEffect, useRef, useState } from 'react';
import { Calendar, ChevronDown, Hotel, MapPin, Search, Users } from 'lucide-react';
import { citiesData, CityInfo } from '../data/cities';
import { BudgetLevel, Currency, TripSearchInput } from '../types/itinerary';

interface TripFormProps {
  onSubmit: (input: TripSearchInput) => void;
  isLoading: boolean;
}

function toDateInputValue(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function futureDate(daysFromToday: number): string {
  const date = new Date();
  date.setHours(12, 0, 0, 0);
  date.setDate(date.getDate() + daysFromToday);
  return toDateInputValue(date);
}

export function TripForm({ onSubmit, isLoading }: TripFormProps) {
  const [selectedCity, setSelectedCity] = useState('');
  const [selectedDays, setSelectedDays] = useState(5);
  const [checkInDate, setCheckInDate] = useState(() => futureDate(30));
  const [checkOutDate, setCheckOutDate] = useState(() => futureDate(35));
  const [budget, setBudget] = useState<BudgetLevel>('mid-range');
  const [adults, setAdults] = useState(2);
  const [rooms, setRooms] = useState(1);
  const [currency, setCurrency] = useState<Currency>('MYR');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const dropdownRef = useRef<HTMLDivElement>(null);

  const today = toDateInputValue(new Date());
  const stayDays = checkInDate && checkOutDate
    ? Math.round((new Date(`${checkOutDate}T12:00:00`).getTime() - new Date(`${checkInDate}T12:00:00`).getTime()) / 86400000)
    : 0;
  const dateError = checkInDate < today
    ? 'Check-in cannot be in the past.'
    : stayDays < 1
      ? 'Check-out must be after check-in.'
      : '';
  const durationDiffers = stayDays > 0 && selectedDays !== stayDays + 1;

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!selectedCity || dateError || rooms > adults) return;
    onSubmit({
      city: selectedCity,
      days: selectedDays,
      checkInDate,
      checkOutDate,
      budget,
      adults,
      rooms,
      currency,
    });
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const groupedCities = Object.entries(citiesData).flatMap(([region, provinces]) => {
    const filteredProvinces = Object.entries(provinces).map(([province, cities]) => ({
      province,
      cities: cities
        .filter((city: CityInfo) => {
          if (!searchQuery) return true;
          const query = searchQuery.toLowerCase();
          return city.name.toLowerCase().includes(query)
            || province.toLowerCase().includes(query)
            || region.toLowerCase().includes(query);
        })
        .map((city: CityInfo) => ({ city, province, region })),
    })).filter(({ cities }) => cities.length > 0);
    return filteredProvinces.length > 0 ? [{ region, provinces: filteredProvinces }] : [];
  });

  const handleCitySelect = (cityName: string) => {
    setSelectedCity(cityName);
    setSearchQuery(cityName);
    setIsDropdownOpen(false);
  };

  return (
    <div className="bg-white rounded-lg shadow-md">
      <div className="bg-gradient-to-r from-[#003B95] to-[#0071C2] px-6 py-4 rounded-t-lg">
        <h2 className="text-xl font-bold text-white">Search for your trip</h2>
        <p className="text-sm text-blue-100 mt-1">Plan your itinerary and find a great place to stay</p>
      </div>

      <form onSubmit={handleSubmit} className="p-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div ref={dropdownRef} className="relative z-50 lg:col-span-2">
            <label htmlFor="city-search" className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
              <MapPin className="w-4 h-4" /> Destination
            </label>
            <div className="relative">
              <input
                id="city-search"
                type="text"
                value={searchQuery}
                onChange={(event) => {
                  setSearchQuery(event.target.value);
                  setSelectedCity('');
                  setIsDropdownOpen(true);
                }}
                onFocus={() => setIsDropdownOpen(true)}
                placeholder="Where are you going?"
                className="w-full px-4 py-3 pr-10 border-2 border-gray-300 rounded-md focus:outline-none focus:border-[#0071C2]"
                autoComplete="off"
                required
              />
              <ChevronDown className={`absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 ${isDropdownOpen ? 'rotate-180' : ''}`} />
            </div>
            {isDropdownOpen && (
              <div className="absolute z-[100] w-full mt-2 bg-white border-2 border-gray-200 rounded-md shadow-xl max-h-96 overflow-y-auto">
                {groupedCities.length === 0 ? (
                  <div className="px-4 py-3 text-gray-500 text-center">No cities found</div>
                ) : groupedCities.map(({ region, provinces }) => (
                  <div key={region} className="border-b border-gray-200 last:border-b-0">
                    <div className="sticky top-0 bg-gradient-to-r from-[#003B95] to-[#0071C2] px-4 py-2 z-10">
                      <h3 className="text-sm font-bold text-white">{region}</h3>
                    </div>
                    {provinces.map(({ province, cities }) => (
                      <div key={`${region}-${province}`}>
                        <div className="bg-gray-50 px-4 py-1.5 border-b border-gray-200">
                          <h4 className="text-xs font-semibold text-gray-600 uppercase tracking-wide">{province}</h4>
                        </div>
                        {cities.map(({ city }) => (
                          <button
                            key={`${province}-${city.name}`}
                            type="button"
                            onClick={() => handleCitySelect(city.name)}
                            className="w-full flex items-center gap-3 px-4 py-3 hover:bg-blue-50 text-left border-b border-gray-100"
                          >
                            <img src={city.imageUrl} alt="" className="w-16 h-12 object-cover rounded flex-shrink-0" loading="lazy" />
                            <span>
                              <span className="block font-semibold text-gray-900">{city.name}</span>
                              <span className="block text-sm text-gray-500">{province}</span>
                            </span>
                          </button>
                        ))}
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            )}
          </div>

          <Field label="Check-in" icon={<Calendar className="w-4 h-4" />}>
            <input type="date" value={checkInDate} min={today} onChange={(event) => setCheckInDate(event.target.value)} className="field-control" required />
          </Field>
          <Field label="Check-out" icon={<Calendar className="w-4 h-4" />}>
            <input type="date" value={checkOutDate} min={checkInDate || today} onChange={(event) => setCheckOutDate(event.target.value)} className="field-control" required />
          </Field>

          <Field label="Itinerary duration" icon={<Calendar className="w-4 h-4" />}>
            <select value={selectedDays} onChange={(event) => setSelectedDays(Number(event.target.value))} className="field-control">
              {Array.from({ length: 30 }, (_, index) => index + 1).map((day) => <option key={day} value={day}>{day} {day === 1 ? 'day' : 'days'}</option>)}
            </select>
          </Field>
          <Field label="Budget" icon={<Hotel className="w-4 h-4" />}>
            <select value={budget} onChange={(event) => setBudget(event.target.value as BudgetLevel)} className="field-control">
              <option value="economy">Economy</option>
              <option value="mid-range">Mid-range</option>
              <option value="luxury">Luxury</option>
            </select>
          </Field>
          <Field label="Adults" icon={<Users className="w-4 h-4" />}>
            <select value={adults} onChange={(event) => {
              const value = Number(event.target.value);
              setAdults(value);
              setRooms((current) => Math.min(current, value));
            }} className="field-control">
              {Array.from({ length: 10 }, (_, index) => index + 1).map((value) => <option key={value} value={value}>{value}</option>)}
            </select>
          </Field>
          <Field label="Rooms" icon={<Hotel className="w-4 h-4" />}>
            <select value={rooms} onChange={(event) => setRooms(Number(event.target.value))} className="field-control">
              {Array.from({ length: Math.min(5, adults) }, (_, index) => index + 1).map((value) => <option key={value} value={value}>{value}</option>)}
            </select>
          </Field>
          <Field label="Currency" icon={<span className="font-bold text-xs">FX</span>}>
            <select value={currency} onChange={(event) => setCurrency(event.target.value as Currency)} className="field-control">
              {(['MYR', 'CNY', 'USD', 'SGD'] as Currency[]).map((value) => <option key={value} value={value}>{value}</option>)}
            </select>
          </Field>
        </div>

        {dateError && <p className="mt-4 text-sm text-red-600" role="alert">{dateError}</p>}
        {!dateError && durationDiffers && (
          <p className="mt-4 text-sm text-amber-700 bg-amber-50 border border-amber-200 rounded-md p-3">
            Your {selectedDays}-day itinerary differs from the {stayDays + 1} calendar days covered by the hotel stay.
          </p>
        )}

        <button type="submit" disabled={isLoading || !selectedCity || Boolean(dateError)} className="mt-6 w-full bg-[#0071C2] hover:bg-[#003B95] text-white font-semibold py-3.5 px-6 rounded-md disabled:opacity-50 flex items-center justify-center gap-2">
          {isLoading ? <><span className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent" /> Planning...</> : <><Search className="w-5 h-5" /> Build trip plan</>}
        </button>
      </form>
    </div>
  );
}

interface FieldProps {
  label: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}

function Field({ label, icon, children }: FieldProps) {
  return (
    <label className="block">
      <span className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">{icon}{label}</span>
      {children}
    </label>
  );
}
