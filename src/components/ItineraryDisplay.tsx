import React, { useEffect, useState } from 'react';
import {
  Calendar, ChevronDown, ChevronLeft, ChevronRight, ChevronUp, Clock, ExternalLink,
  MapPin, Maximize2, Navigation, Printer, RotateCcw, Share2, Star, X,
} from 'lucide-react';
import { citiesData } from '../data/cities';
import { DestinationImage, ItineraryOutput } from '../types/itinerary';
import { HotelRecommendations } from './HotelRecommendations';

interface ItineraryDisplayProps {
  itinerary: ItineraryOutput;
  onReset: () => void;
}

function getFallbackImage(cityName: string): DestinationImage[] {
  const city = Object.values(citiesData)
    .flatMap((provinces) => Object.values(provinces))
    .flat()
    .find((candidate) => candidate.name.toLowerCase() === cityName.toLowerCase());

  return city ? [{
    id: `fallback-${city.name}`,
    imageUrl: city.imageUrl.replace('w=400&h=300', 'w=1400&h=800'),
    thumbnailUrl: city.imageUrl,
    alt: `${city.name}, China scenic destination`,
    source: 'curated',
  }] : [];
}

export const ItineraryDisplay: React.FC<ItineraryDisplayProps> = ({ itinerary, onReset }) => {
  const [expandedDays, setExpandedDays] = useState<Set<number>>(new Set([1]));
  const [selectedImageUrl, setSelectedImageUrl] = useState<string | null>(null);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [shareStatus, setShareStatus] = useState('');
  const destinationImages = itinerary.destinationImages?.filter((image) => image.imageUrl) ?? [];
  const displayImages = destinationImages.length ? destinationImages : getFallbackImage(itinerary.city);
  const selectedImage = displayImages.find((image) => image.imageUrl === selectedImageUrl) ?? displayImages[0];
  const selectedImageIndex = Math.max(0, displayImages.findIndex((image) => image.imageUrl === selectedImage?.imageUrl));

  useEffect(() => {
    if (!isLightboxOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsLightboxOpen(false);
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isLightboxOpen]);

  const toggleDay = (day: number) => {
    setExpandedDays((current) => {
      const next = new Set(current);
      if (next.has(day)) next.delete(day);
      else next.add(day);
      return next;
    });
  };

  const selectAdjacentImage = (direction: number) => {
    const nextIndex = (selectedImageIndex + direction + displayImages.length) % displayImages.length;
    setSelectedImageUrl(displayImages[nextIndex].imageUrl);
  };

  const handleShare = async () => {
    const dayDetails = itinerary.plan.map((day) => {
      const activities = day.activities.map((activity) => `• ${activity.time} — ${activity.place}`).join('\n');
      return `Day ${day.day}${day.date ? ` · ${day.date}` : ''}: ${day.summary}\n${activities}`;
    }).join('\n\n');
    const hotelDetails = (itinerary.hotels ?? []).length
      ? `\n\nSuggested stays:\n${(itinerary.hotels ?? []).map((hotel) => `• ${hotel.name} — ${hotel.area}`).join('\n')}`
      : '';
    const itineraryText = `${itinerary.days}-day itinerary for ${itinerary.city}, China\n\n${dayDetails}${hotelDetails}`;
    const shareData = {
      title: `${itinerary.city} itinerary | ChinaEasy Trip`,
      text: itineraryText,
      url: window.location.href,
    };
    try {
      if (navigator.share) await navigator.share(shareData);
      else {
        await navigator.clipboard.writeText(`${shareData.title}\n${shareData.text}\n${shareData.url}`);
        setShareStatus('Link copied');
        window.setTimeout(() => setShareStatus(''), 2500);
      }
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') return;
      setShareStatus('Unable to share');
    }
  };

  const handlePrint = () => {
    setExpandedDays(new Set(itinerary.plan.map((day) => day.day)));
    window.setTimeout(() => window.print(), 150);
  };

  return (
    <div className="mt-8" id="trip-overview">
      <div className="no-print bg-white rounded-lg shadow-sm border border-gray-200 p-3 mb-6 flex flex-wrap items-center justify-between gap-3">
        <nav className="flex flex-wrap gap-2" aria-label="Trip result sections">
          <a href="#trip-overview" className="result-nav-link">Overview</a>
          <a href="#daily-itinerary" className="result-nav-link">Itinerary</a>
          {(itinerary.hotels?.length ?? 0) > 0 && <a href="#recommended-stays" className="result-nav-link">Hotels</a>}
        </nav>
        <div className="flex flex-wrap items-center gap-2">
          <button type="button" onClick={handleShare} className="result-action-button">
            <Share2 className="w-4 h-4" /> {shareStatus || 'Share'}
          </button>
          <button type="button" onClick={handlePrint} className="result-action-button">
            <Printer className="w-4 h-4" /> Print / PDF
          </button>
          <button type="button" onClick={onReset} className="result-action-button">
            <RotateCcw className="w-4 h-4" /> Start over
          </button>
        </div>
      </div>

      {selectedImage && (
        <section className="bg-white rounded-lg shadow-md overflow-hidden mb-6" aria-label={`${itinerary.city} photo gallery`}>
          <div className="relative bg-gray-100">
            <img
              src={selectedImage.imageUrl}
              alt={selectedImage.alt || `${itinerary.city}, China`}
              className="w-full h-64 sm:h-80 lg:h-[28rem] object-cover"
            />
            <div className="absolute top-4 inset-x-4 flex items-center justify-between no-print">
              <span className="bg-black/60 text-white text-xs font-semibold px-3 py-1.5 rounded-full">
                {selectedImageIndex + 1} of {displayImages.length}
              </span>
              <button
                type="button"
                onClick={() => setIsLightboxOpen(true)}
                className="bg-black/60 hover:bg-black/75 text-white p-2 rounded-full"
                aria-label="Open full-screen photo viewer"
              >
                <Maximize2 className="w-5 h-5" />
              </button>
            </div>
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent px-5 pt-16 pb-5">
              <p className="text-white text-2xl sm:text-3xl font-bold">{itinerary.city}</p>
              {selectedImage.source === 'pexels' && (
                <p className="text-white/90 text-xs sm:text-sm mt-1">
                  Photo by{' '}
                  {selectedImage.photographerUrl ? (
                    <a href={selectedImage.photographerUrl} target="_blank" rel="noreferrer" className="underline hover:text-white">
                      {selectedImage.photographer || 'Pexels contributor'}
                    </a>
                  ) : selectedImage.photographer || 'Pexels contributor'}
                  {' '}on{' '}
                  <a href={selectedImage.sourceUrl || 'https://www.pexels.com'} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 underline hover:text-white">
                    Pexels <ExternalLink className="w-3 h-3" aria-hidden="true" />
                  </a>
                </p>
              )}
            </div>
          </div>

          {displayImages.length > 1 && (
            <div className="p-3 sm:p-4">
              <div className="flex gap-3 overflow-x-auto pb-1" role="list" aria-label="Choose a destination photo">
                {displayImages.map((image, index) => {
                  const isSelected = image.imageUrl === selectedImage.imageUrl;
                  return (
                    <button
                      key={`${image.id}-${index}`}
                      type="button"
                      onClick={() => setSelectedImageUrl(image.imageUrl)}
                      className={`relative flex-none rounded-md overflow-hidden border-2 transition-all ${
                        isSelected ? 'border-[#0071C2] ring-2 ring-blue-100' : 'border-transparent hover:border-gray-300'
                      }`}
                      aria-label={`Show destination photo ${index + 1}`}
                      aria-pressed={isSelected}
                      role="listitem"
                    >
                      <img
                        src={image.thumbnailUrl || image.imageUrl}
                        alt=""
                        className="w-28 h-20 sm:w-36 sm:h-24 object-cover"
                        loading="lazy"
                      />
                    </button>
                  );
                })}
              </div>
              {itinerary.imageAttribution && (
                <p className="text-xs text-gray-500 mt-3">
                  <a href="https://www.pexels.com" target="_blank" rel="noreferrer" className="hover:text-[#0071C2] underline">
                    {itinerary.imageAttribution}
                  </a>
                </p>
              )}
            </div>
          )}
        </section>
      )}

      {/* Header Card */}
      <div className="bg-white rounded-lg shadow-md p-5 sm:p-6 mb-6">
        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <MapPin className="w-6 h-6 text-[#0071C2]" />
              <h2 className="text-3xl font-bold text-gray-900">{itinerary.city}</h2>
            </div>
            <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-start sm:items-center gap-3 sm:gap-4 text-gray-600">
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

      {/* Daily Itinerary */}
      <section id="daily-itinerary" className="space-y-4 scroll-mt-4" aria-label="Daily itinerary">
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
                aria-expanded={isExpanded}
                aria-controls={`day-${dayPlan.day}-activities`}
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
                <div id={`day-${dayPlan.day}-activities`} className="px-5 pb-5 space-y-3 border-t border-gray-100">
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
                          <a
                            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${activity.place}, ${itinerary.city}, China`)}`}
                            target="_blank"
                            rel="noreferrer"
                            className="no-print inline-flex items-center gap-1.5 mt-3 text-xs font-semibold text-[#0071C2] hover:underline"
                          >
                            View on map <Navigation className="w-3.5 h-3.5" />
                          </a>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </section>

      <HotelRecommendations
        hotels={itinerary.hotels ?? []}
        city={itinerary.city}
        checkInDate={itinerary.checkInDate}
        checkOutDate={itinerary.checkOutDate}
        notice={itinerary.hotelNotice}
        source={itinerary.hotelSource}
      />

      {isLightboxOpen && selectedImage && (
        <div
          className="no-print fixed inset-0 z-[200] bg-black/95 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={`${itinerary.city} full-screen photo viewer`}
        >
          <button
            type="button"
            onClick={() => setIsLightboxOpen(false)}
            className="absolute top-4 right-4 text-white bg-white/10 hover:bg-white/20 p-2 rounded-full"
            aria-label="Close full-screen photo viewer"
          >
            <X className="w-6 h-6" />
          </button>
          {displayImages.length > 1 && (
            <>
              <button
                type="button"
                onClick={() => selectAdjacentImage(-1)}
                className="absolute left-3 sm:left-6 text-white bg-white/10 hover:bg-white/20 p-2 rounded-full"
                aria-label="Previous destination photo"
              >
                <ChevronLeft className="w-7 h-7" />
              </button>
              <button
                type="button"
                onClick={() => selectAdjacentImage(1)}
                className="absolute right-3 sm:right-6 text-white bg-white/10 hover:bg-white/20 p-2 rounded-full"
                aria-label="Next destination photo"
              >
                <ChevronRight className="w-7 h-7" />
              </button>
            </>
          )}
          <figure className="max-w-6xl w-full text-center">
            <img src={selectedImage.imageUrl} alt={selectedImage.alt} className="max-h-[80vh] max-w-full mx-auto object-contain" />
            <figcaption className="text-white/90 text-sm mt-3">
              {selectedImageIndex + 1} of {displayImages.length}
              {selectedImage.photographer ? ` · Photo by ${selectedImage.photographer}` : ''}
            </figcaption>
          </figure>
        </div>
      )}

      {/* Info Banner */}
      <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
        <p className="text-sm text-gray-700">
          <span className="font-semibold">💡 Travel tip:</span> This itinerary is flexible! Feel free to adjust timings based on your pace and interests.
        </p>
      </div>
    </div>
  );
};
