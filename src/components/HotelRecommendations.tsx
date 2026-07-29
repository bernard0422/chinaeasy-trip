import { ExternalLink, Hotel, MapPin, ShieldAlert, Star } from 'lucide-react';
import { HotelRecommendation } from '../types/itinerary';

interface HotelRecommendationsProps {
  hotels: HotelRecommendation[];
  city: string;
  checkInDate?: string;
  checkOutDate?: string;
  notice?: string;
  source?: 'ai' | 'booking.com';
}

function buildBookingSearchUrl(hotelName: string, city: string, checkInDate?: string, checkOutDate?: string) {
  const parameters = new URLSearchParams({ ss: `${hotelName}, ${city}, China` });
  if (checkInDate) parameters.set('checkin', checkInDate);
  if (checkOutDate) parameters.set('checkout', checkOutDate);
  return `https://www.booking.com/searchresults.html?${parameters.toString()}`;
}

export function HotelRecommendations({ hotels, city, checkInDate, checkOutDate, notice, source }: HotelRecommendationsProps) {
  if (hotels.length === 0) return null;

  return (
    <section className="mt-8 mb-6" aria-labelledby="recommended-stays">
      <div className="flex items-end justify-between gap-4 mb-4">
        <div>
          <p className="text-sm font-semibold text-[#0071C2] uppercase tracking-wide">Where to stay</p>
          <h3 id="recommended-stays" className="text-2xl font-bold text-gray-900">Recommended stays</h3>
        </div>
        <span className="text-xs font-semibold px-3 py-1.5 rounded-full bg-blue-50 text-[#003B95]">
          {source === 'booking.com' ? 'Live availability' : 'AI suggestions'}
        </span>
      </div>

      {notice && (
        <div className="flex gap-3 bg-amber-50 border border-amber-200 text-amber-900 rounded-lg p-4 mb-4">
          <ShieldAlert className="w-5 h-5 flex-shrink-0 mt-0.5" />
          <p className="text-sm">{notice}</p>
        </div>
      )}

      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
        {hotels.map((hotel) => (
          <article key={`${hotel.name}-${hotel.area}`} className="bg-white rounded-lg shadow-md border border-gray-100 overflow-hidden flex flex-col">
            {hotel.imageUrl ? (
              <img src={hotel.imageUrl} alt={`${hotel.name} accommodation`} className="w-full h-40 object-cover" loading="lazy" />
            ) : (
              <div className="h-32 bg-gradient-to-br from-[#003B95] to-[#0071C2] flex items-center justify-center">
                <Hotel className="w-12 h-12 text-white/90" />
              </div>
            )}
            <div className="p-5 flex flex-col flex-1">
              <div className="flex justify-between gap-3">
                <div>
                  <h4 className="font-bold text-lg text-gray-900 leading-tight">{hotel.name}</h4>
                  <p className="flex items-center gap-1 text-sm text-gray-600 mt-1">
                    <MapPin className="w-3.5 h-3.5 text-[#0071C2]" /> {hotel.area}
                  </p>
                </div>
                {hotel.rating !== null && (
                  <span className="flex items-center gap-1 text-sm font-bold text-gray-800">
                    <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" /> {hotel.rating}
                  </span>
                )}
              </div>
              <span className="text-xs font-semibold text-[#0071C2] mt-3">{hotel.category}</span>
              <p className="text-sm text-gray-700 leading-relaxed mt-2 flex-1">{hotel.description}</p>
              <div className="mt-4 pt-4 border-t border-gray-100 flex items-center justify-between gap-3">
                <div>
                  {hotel.price !== null ? (
                    <>
                      <span className="font-bold text-lg text-gray-900">{hotel.currency} {hotel.price.toLocaleString()}</span>
                      <span className="block text-xs text-gray-500">available offer</span>
                    </>
                  ) : <span className="text-sm text-gray-500">Price not verified</span>}
                </div>
                <div className="flex items-center gap-2">
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${hotel.name}, ${city}, China`)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#0071C2] hover:underline"
                  >
                    Map <MapPin className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href={hotel.bookingUrl && hotel.availabilityVerified
                      ? hotel.bookingUrl
                      : buildBookingSearchUrl(hotel.name, city, checkInDate, checkOutDate)}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 bg-[#0071C2] text-white text-xs font-semibold px-3 py-2 rounded-md hover:bg-[#003B95]"
                  >
                    Search <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
