export interface Activity {
  id: string;
  time: string;
  title: string;
  location: string;
  description: string;
  tag: 'Morning' | 'Afternoon' | 'Evening';
  category: 'Food' | 'Sightseeing' | 'Nature' | 'Culture' | 'Relaxation' | 'Hidden Gem';
  costEstimate?: string;
  tips?: string;
}

export interface DayPlan {
  dayNumber: number;
  title: string;
  theme: string;
  vibe: string;
  activities: Activity[];
  diningHighlight: string;
  stayRecommendation: string;
}

export interface Itinerary {
  id: string;
  destination: string;
  country: string;
  durationDays: number;
  seasonOrMonth: string;
  travelStyle: string[];
  summary: string;
  coverImage: string;
  estimatedBudget: {
    currency: string;
    total: number;
    stay: number;
    food: number;
    activities: number;
    transport: number;
  };
  days: DayPlan[];
  packingTips: string[];
  insiderAdvice: string[];
  createdAt: string;
}

export interface DiscoverPlace {
  id: string;
  city: string;
  country: string;
  region: string;
  countryCode: string;
  image: string;
  tag: string;
  recommendedDuration: string;
  bestSeason: string;
  description: string;
  highlights: string[];
  samplePrompt: string;
  rating: number;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'General' | 'Planning' | 'Pricing' | 'Features';
}

export interface UserProfile {
  name: string;
  email: string;
  avatarUrl: string;
  savedTripsCount: number;
}
