import React, { useState } from 'react';
import {
  X,
  Calendar,
  MapPin,
  Clock,
  DollarSign,
  Utensils,
  Home,
  CheckCircle2,
  Share2,
  Printer,
  Bookmark,
  Sparkles,
  ArrowRight,
  Sun,
  Sunset,
  Moon,
  Lightbulb,
  Check,
} from 'lucide-react';
import { Itinerary, DayPlan } from '@/types';

interface ItineraryModalProps {
  itinerary: Itinerary | null;
  isOpen: boolean;
  onClose: () => void;
  onSaveTrip?: (itinerary: Itinerary) => void;
  isSaved?: boolean;
}

export default function ItineraryModal({
  itinerary,
  isOpen,
  onClose,
  onSaveTrip,
  isSaved = false,
}: ItineraryModalProps) {
  if (!isOpen || !itinerary) return null;

  const [activeDayIndex, setActiveDayIndex] = useState<number>(0);
  const [copied, setCopied] = useState(false);
  const [checkedPacking, setCheckedPacking] = useState<Record<number, boolean>>({});

  const togglePackingItem = (idx: number) => {
    setCheckedPacking((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const handleCopy = () => {
    const textSummary = `✨ Wandor Itinerary: ${itinerary.destination} (${itinerary.durationDays} Days)\n${itinerary.summary}\n\n` +
      itinerary.days
        .map(
          (d) =>
            `Day ${d.dayNumber}: ${d.title}\n` +
            d.activities.map((a) => `• [${a.time}] ${a.title} (${a.location})`).join('\n')
        )
        .join('\n\n');

    navigator.clipboard.writeText(textSummary);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handlePrint = () => {
    window.print();
  };

  const currentDay: DayPlan = itinerary.days[activeDayIndex] || itinerary.days[0];

  return (
    <div
      id="itinerary-modal-overlay"
      className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 md:p-8 animate-fadeIn"
      onClick={onClose}
    >
      <div
        id="itinerary-container"
        className="relative w-full max-w-5xl bg-white rounded-[32px] shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col border border-gray-100"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Floating Close Button */}
        <button
          id="close-itinerary-btn"
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-10 h-10 bg-white/80 hover:bg-white backdrop-blur-md rounded-full flex items-center justify-center shadow-md transition-all hover:scale-105"
          aria-label="Close itinerary"
        >
          <X className="w-5 h-5 text-wandor-text" />
        </button>

        {/* Hero Header Banner */}
        <div className="relative h-64 sm:h-72 w-full flex-shrink-0 overflow-hidden bg-wandor-dark">
          <img
            src={itinerary.coverImage}
            alt={itinerary.destination}
            className="w-full h-full object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />

          {/* Destination badges & Title */}
          <div className="absolute bottom-6 left-6 right-6 text-white flex flex-col gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-xs font-semibold uppercase tracking-wider text-white border border-white/30 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-amber-300" /> Wandor AI Itinerary
              </span>
              <span className="px-3 py-1 bg-amber-500/80 backdrop-blur-md rounded-full text-xs font-semibold text-white">
                {itinerary.durationDays} Days
              </span>
              <span className="px-3 py-1 bg-white/10 backdrop-blur-md rounded-full text-xs text-white/90">
                {itinerary.seasonOrMonth}
              </span>
            </div>

            <h2 className="font-sans text-2xl sm:text-4xl font-bold tracking-tight text-white">
              {itinerary.destination}
            </h2>

            <p className="text-sm sm:text-base text-gray-200 line-clamp-2 max-w-3xl font-normal">
              {itinerary.summary}
            </p>
          </div>
        </div>

        {/* Action Toolbar */}
        <div className="px-6 py-3.5 bg-[#faf9f8] border-b border-gray-200 flex flex-wrap items-center justify-between gap-3 flex-shrink-0">
          {/* Day Navigation Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-1">
            {itinerary.days.map((day, idx) => (
              <button
                key={day.dayNumber}
                type="button"
                onClick={() => setActiveDayIndex(idx)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all whitespace-nowrap ${
                  activeDayIndex === idx
                    ? 'bg-wandor-dark text-white shadow-sm'
                    : 'bg-white text-wandor-muted hover:text-wandor-text hover:bg-gray-100 border border-gray-200'
                }`}
              >
                Day {day.dayNumber}
              </button>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopy}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-white hover:bg-gray-50 border border-gray-200 rounded-full text-xs font-medium text-wandor-text transition-colors shadow-sm"
              title="Copy itinerary summary"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-green-600" /> : <Share2 className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied!' : 'Share'}</span>
            </button>

            <button
              type="button"
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-white hover:bg-gray-50 border border-gray-200 rounded-full text-xs font-medium text-wandor-text transition-colors shadow-sm"
              title="Print itinerary"
            >
              <Printer className="w-3.5 h-3.5" />
              <span className="max-sm:hidden">Print</span>
            </button>

            {onSaveTrip && (
              <button
                type="button"
                onClick={() => onSaveTrip(itinerary)}
                className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all shadow-sm ${
                  isSaved
                    ? 'bg-[#e8f5e9] text-[#2e7d32] border border-[#a5d6a7]'
                    : 'bg-wandor-prompt text-white hover:bg-[#7b4623]'
                }`}
              >
                <Bookmark className="w-3.5 h-3.5 fill-current" />
                <span>{isSaved ? 'Saved in Profile' : 'Save Trip'}</span>
              </button>
            )}
          </div>
        </div>

        {/* Main Content Area (Scrollable) */}
        <div className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-8 bg-white">
          {/* Active Day Overview Card */}
          <div className="bg-[#fcfaf8] border border-[#f0e8e0] rounded-2xl p-5 sm:p-6 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#ebdcd0] pb-4 mb-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-wandor-prompt">
                  Day {currentDay.dayNumber} of {itinerary.durationDays}
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-wandor-text mt-0.5">
                  {currentDay.title}
                </h3>
              </div>
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 bg-white border border-[#e5d4c5] rounded-full text-xs font-medium text-[#7a4825]">
                  ✨ {currentDay.vibe}
                </span>
              </div>
            </div>

            <p className="text-sm text-wandor-muted mb-4">
              <strong>Theme:</strong> {currentDay.theme}
            </p>

            {/* Activities Timeline */}
            <div className="space-y-4 mt-6">
              {currentDay.activities.map((activity, aIdx) => {
                const getPeriodIcon = () => {
                  if (activity.tag === 'Morning') return <Sun className="w-4 h-4 text-amber-500" />;
                  if (activity.tag === 'Afternoon') return <Sunset className="w-4 h-4 text-orange-500" />;
                  return <Moon className="w-4 h-4 text-indigo-500" />;
                };

                return (
                  <div
                    key={activity.id || aIdx}
                    className="relative pl-6 sm:pl-8 border-l-2 border-amber-200/80 hover:border-wandor-prompt transition-colors group"
                  >
                    {/* Timeline circle node */}
                    <div className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-white border-2 border-wandor-prompt group-hover:scale-110 transition-transform" />

                    <div className="bg-white border border-gray-100 rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                        <div className="flex items-center gap-2">
                          <span className="flex items-center gap-1 text-xs font-bold uppercase text-wandor-prompt bg-[#fdf5f0] px-2.5 py-0.5 rounded-md">
                            {getPeriodIcon()}
                            {activity.tag} • {activity.time}
                          </span>
                          <span className="text-xs px-2 py-0.5 bg-gray-100 text-gray-700 rounded-md font-medium">
                            {activity.category}
                          </span>
                        </div>
                        {activity.costEstimate && (
                          <span className="text-xs font-medium text-gray-500 flex items-center gap-0.5">
                            <DollarSign className="w-3 h-3 text-green-600" /> {activity.costEstimate}
                          </span>
                        )}
                      </div>

                      <h4 className="text-base font-semibold text-wandor-text mb-1">
                        {activity.title}
                      </h4>

                      <div className="flex items-center gap-1 text-xs text-gray-500 mb-2">
                        <MapPin className="w-3.5 h-3.5 text-wandor-prompt flex-shrink-0" />
                        <span>{activity.location}</span>
                      </div>

                      <p className="text-sm text-gray-600 leading-relaxed">
                        {activity.description}
                      </p>

                      {activity.tips && (
                        <div className="mt-3 flex items-start gap-2 bg-[#fbf8f5] p-2.5 rounded-lg border border-[#fae8dc] text-xs text-[#8c5028]">
                          <Lightbulb className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
                          <span>
                            <strong>Insider Tip:</strong> {activity.tips}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Daily Stay & Food highlights */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6 pt-4 border-t border-[#ebdcd0]">
              <div className="flex items-start gap-3 bg-white p-3.5 rounded-xl border border-gray-100">
                <div className="p-2 bg-amber-50 rounded-lg text-amber-700">
                  <Utensils className="w-4 h-4" />
                </div>
                <div>
                  <h5 className="text-xs font-bold uppercase text-wandor-muted">
                    Curated Dining Highlight
                  </h5>
                  <p className="text-xs sm:text-sm text-wandor-text font-medium mt-0.5">
                    {currentDay.diningHighlight}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 bg-white p-3.5 rounded-xl border border-gray-100">
                <div className="p-2 bg-blue-50 rounded-lg text-blue-700">
                  <Home className="w-4 h-4" />
                </div>
                <div>
                  <h5 className="text-xs font-bold uppercase text-wandor-muted">
                    Recommended Accommodation
                  </h5>
                  <p className="text-xs sm:text-sm text-wandor-text font-medium mt-0.5">
                    {currentDay.stayRecommendation}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Budget Breakdown & Packing Essentials */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Estimated Budget Card */}
            <div className="bg-[#fafafa] border border-gray-200 rounded-2xl p-5">
              <h4 className="text-base font-bold text-wandor-text mb-1 flex items-center gap-2">
                <DollarSign className="w-4 h-4 text-emerald-600" />
                Estimated Trip Budget ({itinerary.durationDays} Days)
              </h4>
              <p className="text-xs text-wandor-muted mb-4">
                Approximate per-person estimates based on boutique comfort tier.
              </p>

              <div className="space-y-2.5">
                <div className="flex justify-between items-center text-sm py-1 border-b border-gray-200">
                  <span className="text-gray-600">Accommodations / Stays</span>
                  <span className="font-semibold text-wandor-text">
                    ${itinerary.estimatedBudget.stay.toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between items-center text-sm py-1 border-b border-gray-200">
                  <span className="text-gray-600">Dining & Culinary</span>
                  <span className="font-semibold text-wandor-text">
                    ${itinerary.estimatedBudget.food.toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between items-center text-sm py-1 border-b border-gray-200">
                  <span className="text-gray-600">Activities & Tickets</span>
                  <span className="font-semibold text-wandor-text">
                    ${itinerary.estimatedBudget.activities.toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between items-center text-sm py-1 border-b border-gray-200">
                  <span className="text-gray-600">Local Rail & Transit</span>
                  <span className="font-semibold text-wandor-text">
                    ${itinerary.estimatedBudget.transport.toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between items-center text-base pt-2 font-bold text-wandor-dark">
                  <span>Total Estimated Cost</span>
                  <span className="text-wandor-prompt text-lg">
                    ${itinerary.estimatedBudget.total.toLocaleString()} USD
                  </span>
                </div>
              </div>
            </div>

            {/* Packing Checklist */}
            <div className="bg-[#fafafa] border border-gray-200 rounded-2xl p-5">
              <h4 className="text-base font-bold text-wandor-text mb-1 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-wandor-prompt" />
                Curated Packing Checklist
              </h4>
              <p className="text-xs text-wandor-muted mb-4">
                Recommended gear tailored for {itinerary.country}.
              </p>

              <div className="space-y-2.5">
                {itinerary.packingTips.map((tip, idx) => (
                  <label
                    key={idx}
                    className="flex items-start gap-2.5 text-xs sm:text-sm text-gray-700 cursor-pointer select-none group"
                    onClick={() => togglePackingItem(idx)}
                  >
                    <input
                      type="checkbox"
                      checked={!!checkedPacking[idx]}
                      onChange={() => {}}
                      className="mt-0.5 rounded border-gray-300 text-wandor-prompt focus:ring-wandor-prompt"
                    />
                    <span
                      className={`transition-all ${
                        checkedPacking[idx] ? 'line-through text-gray-400' : 'group-hover:text-black'
                      }`}
                    >
                      {tip}
                    </span>
                  </label>
                ))}
              </div>
            </div>
          </div>

          {/* Local Etiquette & Advice */}
          <div className="bg-[#fff9f5] border border-[#f5e3d7] rounded-2xl p-5">
            <h4 className="text-sm font-bold uppercase tracking-wider text-wandor-prompt mb-2 flex items-center gap-2">
              <Lightbulb className="w-4 h-4" /> Local Etiquette & Insider Wisdom
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {itinerary.insiderAdvice.map((advice, idx) => (
                <div key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-gray-700">
                  <span className="text-wandor-prompt font-bold">•</span>
                  <span>{advice}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer CTA */}
        <div className="p-4 sm:p-6 bg-white border-t border-gray-200 flex flex-wrap items-center justify-between gap-4 flex-shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="text-xs sm:text-sm font-medium text-wandor-muted hover:text-black"
          >
            ← Modify prompt & re-generate
          </button>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 bg-black hover:bg-[#333] text-white rounded-full text-xs sm:text-sm font-medium uppercase tracking-wider transition-all active:scale-95"
            >
              Done Exploring
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
