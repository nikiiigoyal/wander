import React, { useState, useEffect } from 'react';
import { User, Bookmark, Sparkles } from 'lucide-react';
import PromptCard from '@/components/PromptCard';
import ItineraryModal from '@/components/ItineraryModal';
import DiscoverModal from '@/components/DiscoverModal';
import FaqsModal from '@/components/FaqsModal';
import PricingModal from '@/components/PricingModal';
import AuthModal from '@/components/AuthModal';
import { generateItineraryFromPrompt } from '@/data/itineraryGenerator';
import { Itinerary, DiscoverPlace, UserProfile } from '@/types';

interface NavButtonProps {
  id?: string;
  label: string;
  onClick?: () => void;
}

export function NavButton({ id, label, onClick }: NavButtonProps) {
  return (
    <button
      id={id}
      type="button"
      onClick={onClick}
      className="bg-transparent border-none cursor-pointer font-sans text-[15px] font-medium uppercase text-wandor-text tracking-[0.04em] transition-opacity hover:opacity-55"
    >
      {label}
    </button>
  );
}

export default function Hero() {
  const [prompt, setPrompt] = useState<string>(
    "I'm planning a 7-day trip to Japan in October. I love food, hidden cafes, scenic hikes, and want to avoid crowds...."
  );
  const [selectedFile, setSelectedFile] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  // Modals state
  const [itinerary, setItinerary] = useState<Itinerary | null>(null);
  const [isItineraryOpen, setIsItineraryOpen] = useState<boolean>(false);
  const [isDiscoverOpen, setIsDiscoverOpen] = useState<boolean>(false);
  const [isFaqsOpen, setIsFaqsOpen] = useState<boolean>(false);
  const [isPricingOpen, setIsPricingOpen] = useState<boolean>(false);
  const [isAuthOpen, setIsAuthOpen] = useState<boolean>(false);

  // User & Saved Trips state
  const [user, setUser] = useState<UserProfile | null>(() => {
    try {
      const saved = localStorage.getItem('wandor_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [savedTrips, setSavedTrips] = useState<Itinerary[]>(() => {
    try {
      const saved = localStorage.getItem('wandor_saved_trips');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      if (user) {
        localStorage.setItem('wandor_user', JSON.stringify(user));
      } else {
        localStorage.removeItem('wandor_user');
      }
    } catch (e) {
      console.error(e);
    }
  }, [user]);

  useEffect(() => {
    try {
      localStorage.setItem('wandor_saved_trips', JSON.stringify(savedTrips));
    } catch (e) {
      console.error(e);
    }
  }, [savedTrips]);

  const handlePlanTrip = () => {
    if (!prompt.trim()) return;

    setIsLoading(true);
    // Simulate smart AI synthesis delay
    setTimeout(() => {
      const generated = generateItineraryFromPrompt(prompt, selectedFile);
      setItinerary(generated);
      setIsLoading(false);
      setIsItineraryOpen(true);
    }, 700);
  };

  const handleSelectDiscoverPlace = (place: DiscoverPlace) => {
    setPrompt(place.samplePrompt);
    setIsDiscoverOpen(false);
    setIsLoading(true);
    setTimeout(() => {
      const generated = generateItineraryFromPrompt(place.samplePrompt, null);
      setItinerary(generated);
      setIsLoading(false);
      setIsItineraryOpen(true);
    }, 700);
  };

  const handleSaveTrip = (tripToSave: Itinerary) => {
    setSavedTrips((prev) => {
      const exists = prev.some((t) => t.id === tripToSave.id);
      if (exists) {
        return prev.filter((t) => t.id !== tripToSave.id);
      }
      return [tripToSave, ...prev];
    });
  };

  const handleDeleteSavedTrip = (tripId: string) => {
    setSavedTrips((prev) => prev.filter((t) => t.id !== tripId));
  };

  const handleOpenSavedTrip = (savedTrip: Itinerary) => {
    setItinerary(savedTrip);
    setIsItineraryOpen(true);
  };

  const isCurrentTripSaved = itinerary ? savedTrips.some((t) => t.id === itinerary.id) : false;

  return (
    <section id="hero-section" className="relative min-h-svh w-full overflow-hidden bg-[#F7EFE5]">
      {/* Background video (z-0) */}
      <video
        id="hero-background-video"
        className="absolute inset-0 w-full h-full object-cover object-center z-0"
        src="/wandor_travel.mp4"
        autoPlay
        muted
        loop
        playsInline
      />

      {/* Top soft gradient overlay (z-1) */}
      <div
        id="hero-gradient-overlay"
        className="absolute inset-x-0 top-0 h-[480px] pointer-events-none z-[1]"
        style={{
          background:
            'linear-gradient(180deg, rgba(247,239,229,0.75) 0%, rgba(247,239,229,0.3) 50%, rgba(247,239,229,0) 100%)',
        }}
      />

      {/* Content wrapper (z-2) */}
      <div className="relative z-[2] max-w-[1360px] mx-auto">
        {/* Navigation bar */}
        <nav
          id="wandor-nav"
          className="flex items-center justify-between px-20 pt-6 pb-4 max-md:px-6 max-md:pt-5"
        >
          {/* Left: Wordmark */}
          <button
            type="button"
            onClick={() => {
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            id="brand-logo"
            className="font-display text-[40px] max-md:text-[32px] text-black leading-none select-none bg-transparent border-none cursor-pointer p-0 text-left"
          >
            wandor
          </button>

          {/* Center: Centered links (hidden on mobile) */}
          <div className="absolute left-1/2 -translate-x-1/2 flex gap-8 max-md:hidden">
            <NavButton id="nav-discover" label="Discover" onClick={() => setIsDiscoverOpen(true)} />
            <NavButton id="nav-pricing" label="Pricing" onClick={() => setIsPricingOpen(true)} />
            <NavButton id="nav-faqs" label="FAQs" onClick={() => setIsFaqsOpen(true)} />
          </div>

          {/* Right: Actions */}
          <div className="flex items-center gap-4 sm:gap-8">
            {user ? (
              <button
                id="nav-user-profile"
                type="button"
                onClick={() => setIsAuthOpen(true)}
                className="flex items-center gap-2 bg-white/70 hover:bg-white backdrop-blur-md px-3 py-1.5 rounded-full border border-white/80 shadow-sm transition-all"
                title="View Profile & Saved Trips"
              >
                <img
                  src={user.avatarUrl}
                  alt={user.name}
                  className="w-6 h-6 rounded-full bg-gray-200"
                />
                <span className="text-xs font-semibold text-wandor-text max-sm:hidden">
                  {user.name}
                </span>
                {savedTrips.length > 0 && (
                  <span className="px-1.5 py-0.2 bg-wandor-prompt text-white text-[10px] rounded-full font-bold">
                    {savedTrips.length}
                  </span>
                )}
              </button>
            ) : (
              <button
                id="nav-login"
                type="button"
                onClick={() => setIsAuthOpen(true)}
                className="max-md:hidden bg-transparent border-none cursor-pointer font-sans text-[15px] font-semibold uppercase text-[#292929] tracking-[0.04em] transition-opacity hover:opacity-55"
              >
                Login
              </button>
            )}

            <button
              id="nav-plan-trip"
              type="button"
              onClick={handlePlanTrip}
              className="bg-wandor-dark text-[#fafafa] border-none cursor-pointer font-sans text-[15px] font-medium uppercase tracking-[0.04em] px-5 py-3.5 rounded-full transition-all hover:bg-[#333] active:scale-95 shadow-sm"
            >
              Plan My Trip
            </button>
          </div>
        </nav>

        {/* Hero body */}
        <div className="flex flex-col items-center px-6 pt-16 pb-24 text-center">
          {/* Headline */}
          <h1
            id="hero-headline"
            className="font-sans text-[clamp(40px,6vw,68px)] font-medium text-wandor-text leading-[1.05] tracking-[-0.04em] max-w-[820px] mb-5"
          >
            Where will you go next?
          </h1>

          {/* Subtitle */}
          <p
            id="hero-subtitle"
            className="font-sans text-xl font-medium text-wandor-muted leading-relaxed max-w-[500px] mb-10"
          >
            Tell our AI where you're going and what you love. We'll create a personalized itinerary for you.
          </p>

          {/* Liquid glass interactive prompt card */}
          <PromptCard
            prompt={prompt}
            setPrompt={setPrompt}
            selectedFile={selectedFile}
            setSelectedFile={setSelectedFile}
            onPlanTrip={handlePlanTrip}
            isLoading={isLoading}
          />
        </div>
      </div>

      {/* Modals & Full Views */}
      <ItineraryModal
        itinerary={itinerary}
        isOpen={isItineraryOpen}
        onClose={() => setIsItineraryOpen(false)}
        onSaveTrip={handleSaveTrip}
        isSaved={isCurrentTripSaved}
      />

      <DiscoverModal
        isOpen={isDiscoverOpen}
        onClose={() => setIsDiscoverOpen(false)}
        onSelectPlace={handleSelectDiscoverPlace}
      />

      <FaqsModal
        isOpen={isFaqsOpen}
        onClose={() => setIsFaqsOpen(false)}
      />

      <PricingModal
        isOpen={isPricingOpen}
        onClose={() => setIsPricingOpen(false)}
      />

      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        user={user}
        onLogin={(loggedInUser) => setUser(loggedInUser)}
        onLogout={() => setUser(null)}
        savedTrips={savedTrips}
        onOpenSavedTrip={handleOpenSavedTrip}
        onDeleteSavedTrip={handleDeleteSavedTrip}
      />
    </section>
  );
}
