import React, { useState } from 'react';
import { X, Search, Sparkles, Star, Calendar, ArrowRight, Compass } from 'lucide-react';
import { DISCOVER_PLACES } from '@/data/discoverData';
import { DiscoverPlace } from '@/types';

interface DiscoverModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectPlace: (place: DiscoverPlace) => void;
}

const REGIONS = ['All', 'Asia', 'Europe', 'Americas'];

export default function DiscoverModal({
  isOpen,
  onClose,
  onSelectPlace,
}: DiscoverModalProps) {
  if (!isOpen) return null;

  const [selectedRegion, setSelectedRegion] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredPlaces = DISCOVER_PLACES.filter((place) => {
    const matchesRegion = selectedRegion === 'All' || place.region === selectedRegion;
    const matchesSearch =
      place.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
      place.country.toLowerCase().includes(searchQuery.toLowerCase()) ||
      place.tag.toLowerCase().includes(searchQuery.toLowerCase()) ||
      place.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesRegion && matchesSearch;
  });

  return (
    <div
      id="discover-modal-overlay"
      className="fixed inset-0 z-50 overflow-y-auto bg-black/65 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 md:p-8 animate-fadeIn"
      onClick={onClose}
    >
      <div
        id="discover-container"
        className="relative w-full max-w-6xl bg-white rounded-[32px] shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col border border-gray-100"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header */}
        <div className="p-6 sm:p-8 border-b border-gray-100 bg-[#fbf9f7] flex-shrink-0">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-wandor-prompt mb-1.5">
                <Compass className="w-4 h-4" /> Global Travel Destinations
              </div>
              <h2 className="font-sans text-2xl sm:text-3xl font-bold text-wandor-text">
                Discover Curated Journeys
              </h2>
              <p className="text-sm text-wandor-muted mt-1 max-w-2xl">
                Explore handpicked destinations across diverse countries. Select any destination to generate a customized AI itinerary in seconds.
              </p>
            </div>

            <button
              id="close-discover-btn"
              type="button"
              onClick={onClose}
              className="w-10 h-10 bg-white hover:bg-gray-100 rounded-full flex items-center justify-center shadow-sm border border-gray-200 transition-all hover:scale-105"
              aria-label="Close discover"
            >
              <X className="w-5 h-5 text-wandor-text" />
            </button>
          </div>

          {/* Search & Filter bar */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-6">
            {/* Search Input */}
            <div className="relative w-full sm:w-80">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search city, country, or vibe..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-white border border-gray-200 rounded-full text-sm text-wandor-text placeholder:text-gray-400 focus:outline-none focus:border-wandor-prompt focus:ring-1 focus:ring-wandor-prompt"
              />
            </div>

            {/* Region Filter Pills */}
            <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0">
              {REGIONS.map((region) => (
                <button
                  key={region}
                  type="button"
                  onClick={() => setSelectedRegion(region)}
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all whitespace-nowrap ${
                    selectedRegion === region
                      ? 'bg-wandor-dark text-white shadow-sm'
                      : 'bg-white text-wandor-muted hover:text-wandor-text border border-gray-200'
                  }`}
                >
                  {region}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Place Cards Grid (Scrollable) */}
        <div className="flex-1 overflow-y-auto p-6 sm:p-8 bg-[#fafafa]">
          {filteredPlaces.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-base font-medium text-wandor-muted">
                No destinations found matching "{searchQuery}".
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedRegion('All');
                }}
                className="mt-3 text-xs text-wandor-prompt font-semibold hover:underline"
              >
                Clear all filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPlaces.map((place) => (
                <div
                  key={place.id}
                  className="bg-white rounded-2xl overflow-hidden border border-gray-200/90 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group"
                >
                  {/* Card Image Container */}
                  <div className="relative h-48 sm:h-52 w-full overflow-hidden bg-gray-100">
                    <img
                      src={place.image}
                      alt={`${place.city}, ${place.country}`}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />

                    {/* Top Badges */}
                    <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                      <span className="px-2.5 py-1 bg-black/50 backdrop-blur-md rounded-full text-[11px] font-semibold text-white">
                        {place.tag}
                      </span>
                      <div className="flex items-center gap-1 px-2 py-0.5 bg-white/90 backdrop-blur-md rounded-full text-xs font-bold text-wandor-text">
                        <Star className="w-3 h-3 text-amber-500 fill-amber-500" />
                        <span>{place.rating}</span>
                      </div>
                    </div>

                    {/* Bottom Title on Image */}
                    <div className="absolute bottom-3 left-3 right-3 text-white">
                      <p className="text-xs font-medium uppercase tracking-wider text-amber-300">
                        {place.country}
                      </p>
                      <h3 className="text-lg font-bold leading-snug">
                        {place.city}
                      </h3>
                    </div>
                  </div>

                  {/* Card Content Body */}
                  <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-4">
                    <div>
                      {/* Meta Info */}
                      <div className="flex items-center justify-between text-xs text-gray-500 pb-2.5 border-b border-gray-100">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5 text-wandor-prompt" />
                          {place.recommendedDuration}
                        </span>
                        <span className="truncate max-w-[130px]" title={place.bestSeason}>
                          Best: {place.bestSeason}
                        </span>
                      </div>

                      <p className="text-xs sm:text-sm text-gray-600 mt-3 line-clamp-2 leading-relaxed">
                        {place.description}
                      </p>

                      {/* Highlight Chips */}
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {place.highlights.slice(0, 2).map((h, i) => (
                          <span
                            key={i}
                            className="text-[11px] px-2 py-0.5 bg-[#f6f2ee] text-[#7a4825] rounded-md font-medium"
                          >
                            • {h}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* CTA Button */}
                    <button
                      type="button"
                      onClick={() => onSelectPlace(place)}
                      className="w-full mt-2 py-2.5 px-4 bg-black hover:bg-wandor-prompt text-white rounded-xl text-xs font-semibold uppercase tracking-wider transition-colors flex items-center justify-center gap-2 group-hover:bg-wandor-prompt"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Plan This Trip</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 bg-white border-t border-gray-100 flex items-center justify-between text-xs text-wandor-muted flex-shrink-0">
          <span>Displaying {filteredPlaces.length} destination itineraries</span>
          <button
            type="button"
            onClick={onClose}
            className="font-semibold text-wandor-text hover:text-wandor-prompt"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
