import { Itinerary, DayPlan, Activity } from '@/types';

// Helper to extract days count from prompt
function extractDuration(prompt: string): number {
  const match = prompt.match(/(\d+)\s*(?:-|–|\s)?\s*(?:day|days|d\b)/i);
  if (match && match[1]) {
    const num = parseInt(match[1], 10);
    return Math.min(Math.max(num, 2), 14);
  }
  return 7;
}

// Helper to extract destination
function extractDestination(prompt: string): { name: string; country: string; cover: string } {
  const lower = prompt.toLowerCase();
  if (lower.includes('japan') || lower.includes('tokyo') || lower.includes('kyoto') || lower.includes('osaka')) {
    return {
      name: 'Japan (Kyoto, Tokyo & Hakone)',
      country: 'Japan',
      cover: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=1200&auto=format&fit=crop',
    };
  }
  if (lower.includes('italy') || lower.includes('amalfi') || lower.includes('rome') || lower.includes('florence') || lower.includes('venice')) {
    return {
      name: 'Italy (Amalfi Coast & Rome)',
      country: 'Italy',
      cover: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?q=80&w=1200&auto=format&fit=crop',
    };
  }
  if (lower.includes('switzerland') || lower.includes('swiss') || lower.includes('alps') || lower.includes('zermatt') || lower.includes('grindelwald')) {
    return {
      name: 'Switzerland (Grindelwald, Interlaken & Zermatt)',
      country: 'Switzerland',
      cover: 'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?q=80&w=1200&auto=format&fit=crop',
    };
  }
  if (lower.includes('greece') || lower.includes('santorini') || lower.includes('athens') || lower.includes('mykonos') || lower.includes('milos')) {
    return {
      name: 'Greece (Santorini, Milos & Athens)',
      country: 'Greece',
      cover: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?q=80&w=1200&auto=format&fit=crop',
    };
  }
  if (lower.includes('bali') || lower.includes('indonesia') || lower.includes('ubud')) {
    return {
      name: 'Bali (Ubud, Sidemen & Uluwatu)',
      country: 'Indonesia',
      cover: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=1200&auto=format&fit=crop',
    };
  }
  if (lower.includes('iceland') || lower.includes('reykjavik')) {
    return {
      name: 'Iceland (South Coast & Golden Circle)',
      country: 'Iceland',
      cover: 'https://images.unsplash.com/photo-1504893524553-b855bce32c67?q=80&w=1200&auto=format&fit=crop',
    };
  }
  if (lower.includes('france') || lower.includes('paris') || lower.includes('provence')) {
    return {
      name: 'France (Paris & Provence)',
      country: 'France',
      cover: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=1200&auto=format&fit=crop',
    };
  }
  if (lower.includes('peru') || lower.includes('machu picchu') || lower.includes('cusco')) {
    return {
      name: 'Peru (Cusco, Sacred Valley & Machu Picchu)',
      country: 'Peru',
      cover: 'https://images.unsplash.com/photo-1587595431973-160d0d94add1?q=80&w=1200&auto=format&fit=crop',
    };
  }
  if (lower.includes('spain') || lower.includes('barcelona') || lower.includes('seville') || lower.includes('madrid')) {
    return {
      name: 'Spain (Barcelona & Seville)',
      country: 'Spain',
      cover: 'https://images.unsplash.com/photo-1583422409516-2895a77efded?q=80&w=1200&auto=format&fit=crop',
    };
  }
  if (lower.includes('thailand') || lower.includes('bangkok') || lower.includes('chiang mai')) {
    return {
      name: 'Thailand (Chiang Mai & Krabi)',
      country: 'Thailand',
      cover: 'https://images.unsplash.com/photo-1528181304800-259b08848526?q=80&w=1200&auto=format&fit=crop',
    };
  }

  // Fallback / Custom Destination extractor
  const words = prompt.split(' ');
  const possiblePlace = words.find((w) => w.length > 3 && /^[A-Z]/.test(w)) || 'Kyoto, Japan';
  return {
    name: `${possiblePlace} & Scenic Environs`,
    country: possiblePlace,
    cover: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=1200&auto=format&fit=crop',
  };
}

// Generate Day Plans
function generateDaysForDestination(destName: string, duration: number, prompt: string): DayPlan[] {
  const lower = destName.toLowerCase();

  if (lower.includes('japan')) {
    const baseJapanDays: DayPlan[] = [
      {
        dayNumber: 1,
        title: 'Arrival in Kyoto & Quiet Historic Alleys',
        theme: 'Traditional Atmosphere & Zen Temples',
        vibe: 'Peaceful & Atmospheric',
        diningHighlight: 'Artisanal Handmade Soba at Matsuba & matcha soft serve in Gion',
        stayRecommendation: 'Boutique Machiya Townhouse near Higashiyama',
        activities: [
          {
            id: 'j1-1',
            time: '08:30 AM',
            title: 'Early Morning Serenity at Kennin-ji Temple',
            location: 'Higashiyama, Kyoto',
            description: 'Visit Kyoto’s oldest Zen temple before tour buses arrive. Wander through the rock garden and twin dragon ceiling painting in profound quiet.',
            tag: 'Morning',
            category: 'Culture',
            costEstimate: '¥600 ($4)',
            tips: 'Arrive right at opening to experience monks raking the pebble gravel.',
          },
          {
            id: 'j1-2',
            time: '01:30 PM',
            title: 'Hidden Kissaten Cafe & Soba Lunch in Shirakawa',
            location: 'Shirakawa Canal, Kyoto',
            description: 'Enjoy vintage siphon coffee and handmade cold soba noodles seated along the stone-paved canal bordered by willows.',
            tag: 'Afternoon',
            category: 'Food',
            costEstimate: '¥1,800 ($12)',
            tips: 'Ask for the counter seat looking over the canal stream.',
          },
          {
            id: 'j1-3',
            time: '06:00 PM',
            title: 'Twilight Stroll through Pontocho Alley & Izakaya Dining',
            location: 'Pontocho Alley, Kyoto',
            description: 'Navigate the narrow lantern-lit alleyways to discover intimate 8-seat yakitori bars and seasonal obanzai Kyoto delicacies.',
            tag: 'Evening',
            category: 'Food',
            costEstimate: '¥4,500 ($30)',
            tips: 'Reserve or step into alleys slightly off the main street for local pricing.',
          },
        ],
      },
      {
        dayNumber: 2,
        title: 'Bamboo Forests & Scenic Mountain Trails',
        theme: 'Nature Escapes & Hidden Pavilions',
        vibe: 'Scenic & Rejuvenating',
        diningHighlight: 'Shojin Ryori (Zen vegetarian banquet) at Shigetsu inside Tenryu-ji',
        stayRecommendation: 'Boutique Machiya Townhouse near Higashiyama',
        activities: [
          {
            id: 'j2-1',
            time: '07:00 AM',
            title: 'Sunrise Walk Through Arashiyama & Okochi Sanso Garden',
            location: 'Arashiyama, Kyoto',
            description: 'Walk through the towering bamboo grove during the golden hour with zero crowds, then explore the secluded hill gardens of Okochi Sanso with panoramic city vistas.',
            tag: 'Morning',
            category: 'Nature',
            costEstimate: '¥1,000 ($7)',
            tips: 'Includes complimentary hot green tea and sweet wagashi treat.',
          },
          {
            id: 'j2-2',
            time: '01:00 PM',
            title: 'Romantic Sagano Scenic Train along Hozugawa Gorge',
            location: 'Kameoka to Saga-Arashiyama',
            description: 'Open-air vintage diesel locomotive tracing the winding emerald river through forested mountains dressed in vibrant seasonal foliage.',
            tag: 'Afternoon',
            category: 'Sightseeing',
            costEstimate: '¥880 ($6)',
            tips: 'Book Car No. 5 ("The Rich Car") with open glass ceiling if available.',
          },
          {
            id: 'j2-3',
            time: '06:30 PM',
            title: 'Kamogawa Riverbank Sunset & Craft Beer Tasting',
            location: 'Kamogawa River, Kyoto',
            description: 'Sit along the gentle riverbanks like locals before exploring microbreweries serving Japanese yuzu IPAs and seasonal small plates.',
            tag: 'Evening',
            category: 'Relaxation',
            costEstimate: '¥3,200 ($22)',
            tips: 'Bring a light sweater for the gentle evening breeze.',
          },
        ],
      },
      {
        dayNumber: 3,
        title: 'Torii Gates at Dawn & Artisanal Tea Masters',
        theme: 'Sacred Trails & Matcha Heritage',
        vibe: 'Spiritual & Immersive',
        diningHighlight: 'Tofu Kaiseki Dinner overlooking garden cascades in Nanzen-ji',
        stayRecommendation: 'Boutique Machiya Townhouse near Higashiyama',
        activities: [
          {
            id: 'j3-1',
            time: '06:30 AM',
            title: 'Hike the Upper Peak of Fushimi Inari Shrine',
            location: 'Fushimi Ward, Kyoto',
            description: 'Climb through thousands of vermilion torii gates up Mount Inari. While lower paths get crowded later, the upper loop remains serene and mystical.',
            tag: 'Morning',
            category: 'Nature',
            costEstimate: 'Free',
            tips: 'Bring water; stop at the Yotsutsuji intersection for city views.',
          },
          {
            id: 'j3-2',
            time: '02:00 PM',
            title: 'Uji Tea Farm & Traditional Matcha Whisking Workshop',
            location: 'Uji, Kyoto Prefecture',
            description: 'Take a short 20-minute train to the birthplace of Japanese green tea. Grind fresh tencha leaves on stone mills into ceremonial grade matcha.',
            tag: 'Afternoon',
            category: 'Culture',
            costEstimate: '¥2,500 ($17)',
            tips: 'Taste Uji matcha soba noodles and matcha parfaits at Byodoin Omotesando.',
          },
          {
            id: 'j3-3',
            time: '07:30 PM',
            title: 'Hidden Listening Bar & Vinyl Jazz Session',
            location: 'Kawaramachi, Kyoto',
            description: 'Relax in an intimate, low-lit audiophile bar with vintage tube amplifiers, sipping Japanese single malt whisky.',
            tag: 'Evening',
            category: 'Hidden Gem',
            costEstimate: '¥2,000 ($14)',
            tips: 'Whisper-quiet appreciation of vintage jazz and classical records.',
          },
        ],
      },
      {
        dayNumber: 4,
        title: 'Shinkansen to Hakone & Hot Spring Onsen Haven',
        theme: 'Ryokan Hospitality & Mount Fuji Views',
        vibe: 'Luxurious & Restorative',
        diningHighlight: 'Multi-course Kaiseki in your private tatami dining quarters',
        stayRecommendation: 'Traditional Luxury Ryokan with private open-air onsen bath',
        activities: [
          {
            id: 'j4-1',
            time: '09:00 AM',
            title: 'Bullet Train Journey with Mount Fuji Window Views',
            location: 'Kyoto to Odawara',
            description: 'Ride the high-speed Tokaido Shinkansen, catching breathtaking sights of snow-capped Mount Fuji on the left side of the train.',
            tag: 'Morning',
            category: 'Sightseeing',
            costEstimate: '¥12,500 ($85)',
            tips: 'Reserve Seat E (or D in Green Car) for prime Fuji visibility.',
          },
          {
            id: 'j4-2',
            time: '02:00 PM',
            title: 'Hakone Open-Air Museum & Forest Sculpture Walk',
            location: 'Ninotaira, Hakone',
            description: 'World-renowned outdoor sculpture park nestled in green valleys with masterpieces by Picasso and Henry Moore plus a natural foot-bath stream.',
            tag: 'Afternoon',
            category: 'Culture',
            costEstimate: '¥1,600 ($11)',
            tips: 'Dip your feet into the citrus mineral footbath after walking the grounds.',
          },
          {
            id: 'j4-3',
            time: '06:00 PM',
            title: 'Mineral Hot Spring Soak & Multi-Course Ryokan Banquet',
            location: 'Gora, Hakone',
            description: 'Slip into natural volcanic hot spring waters surrounded by cedar woods, followed by an elaborate feast of seasonal mountain and coastal delicacies.',
            tag: 'Evening',
            category: 'Relaxation',
            costEstimate: 'Included with Ryokan stay',
            tips: 'Follow onsen etiquette: wash thoroughly before entering the hot spring.',
          },
        ],
      },
      {
        dayNumber: 5,
        title: 'Lake Ashi Pirate Ship & Transition to Tokyo Neon',
        theme: 'Crater Lakes & Modern Metropolis',
        vibe: 'Dynamic & Contrasting',
        diningHighlight: 'Golden Gai secret Ramen bar & Tsukemen in Shinjuku',
        stayRecommendation: 'Design Hotel in Shibuya / Aoyama',
        activities: [
          {
            id: 'j5-1',
            time: '09:00 AM',
            title: 'Hakone Ropeway over Owakudani Volcanic Valley',
            location: 'Owakudani, Hakone',
            description: 'Glide in cable cars above smoking sulfur vents and sample legendary black eggs (kuro-tamago) boiled in volcanic spring water.',
            tag: 'Morning',
            category: 'Sightseeing',
            costEstimate: '¥1,500 ($10)',
            tips: 'Legend says eating one black egg adds seven years to your life!',
          },
          {
            id: 'j5-2',
            time: '02:30 PM',
            title: 'Shinkansen Arrival in Tokyo & Check-in at Shibuya',
            location: 'Shibuya, Tokyo',
            description: 'Arrive into the vibrant energy of Tokyo. Experience Shibuya Crossing from a quiet mezzanine cafe and wander tree-lined Cat Street.',
            tag: 'Afternoon',
            category: 'Sightseeing',
            costEstimate: 'Free',
            tips: 'Explore back alleys behind Miyashita Park for independent fashion boutiques.',
          },
          {
            id: 'j5-3',
            time: '07:00 PM',
            title: 'Omoide Yokocho (Memory Lane) Charcoal Skewers',
            location: 'Shinjuku, Tokyo',
            description: 'Atmospheric post-war alley of miniature open-grill stalls serving smoky yakitori, grilled shiitake, and cold draft beer.',
            tag: 'Evening',
            category: 'Food',
            costEstimate: '¥3,500 ($24)',
            tips: 'Cash only in most historic food stalls.',
          },
        ],
      },
      {
        dayNumber: 6,
        title: 'Hidden Tokyo: Yanaka Old Town & Specialty Coffee',
        theme: 'Vintage Shitamachi & Modern Coffee Artistry',
        vibe: 'Hipster & Nostalgic',
        diningHighlight: 'Omakase Sushi counter in Tsukiji / Ginza',
        stayRecommendation: 'Design Hotel in Shibuya / Aoyama',
        activities: [
          {
            id: 'j6-1',
            time: '09:00 AM',
            title: 'Yanaka Ginza: Tokyo’s Best Preserved Edo Quarter',
            location: 'Taito Ward, Tokyo',
            description: 'A quiet, low-rise residential neighborhood that survived WW2. Browse handcrafted wooden crafts, vintage ceramics, and cat-themed bakeries.',
            tag: 'Morning',
            category: 'Hidden Gem',
            costEstimate: 'Free',
            tips: 'Visit Kayaba Coffee, a 1938 wooden kissaten famous for egg sandwiches.',
          },
          {
            id: 'j6-2',
            time: '02:00 PM',
            title: 'Kiyosumi-Shirakawa Artisanal Coffee Roasters Crawl',
            location: 'Koto Ward, Tokyo',
            description: 'Wander Tokyo’s premier coffee district converted from old lumber warehouses. Taste single-origin pourovers and cold brews.',
            tag: 'Afternoon',
            category: 'Food',
            costEstimate: '¥1,500 ($10)',
            tips: 'Visit ARiSE Coffee Roasters and Allpress Espresso.',
          },
          {
            id: 'j6-3',
            time: '07:30 PM',
            title: 'Rooftop Shibuya Sky 360-Degree Night Vista',
            location: 'Shibuya Scramble Square, Tokyo',
            description: 'Stand on the open-air glass rooftop observatory 229 meters above Tokyo looking out over the endless illuminated sea of city lights.',
            tag: 'Evening',
            category: 'Sightseeing',
            costEstimate: '¥2,200 ($15)',
            tips: 'Book sunset time slots in advance online.',
          },
        ],
      },
      {
        dayNumber: 7,
        title: 'Meiji Shrine Forest & Final Souvenir Exploration',
        theme: 'Sacred Forest Oasis & Departure',
        vibe: 'Reflective & Satisfying',
        diningHighlight: 'Tonkatsu Maisen in an authentic converted bathhouse in Omotesando',
        stayRecommendation: 'Flight Departure from Haneda / Narita',
        activities: [
          {
            id: 'j7-1',
            time: '08:30 AM',
            title: 'Meiji Jingu Shrine Sacred Evergreen Forest Walk',
            location: 'Shibuya, Tokyo',
            description: 'Walk the wide gravel pathways flanked by 100,000 trees donated from across Japan, offering a tranquil sanctuary in the center of Tokyo.',
            tag: 'Morning',
            category: 'Culture',
            costEstimate: 'Free',
            tips: 'Write an Ema wooden prayer tablet with your wish and hang it by the sacred camphor tree.',
          },
          {
            id: 'j7-2',
            time: '12:30 PM',
            title: 'Kappabashi Kitchenware Street & Hand-forged Knife Shopping',
            location: 'Asakusa / Ueno, Tokyo',
            description: 'The historic hub for chefs with over 170 specialized stores selling hand-hammered Japanese kitchen knives, ceramics, and chopsticks.',
            tag: 'Afternoon',
            category: 'Sightseeing',
            costEstimate: 'Varies',
            tips: 'Many knife shops offer free name engraving in Japanese kanji.',
          },
          {
            id: 'j7-3',
            time: '04:30 PM',
            title: 'Departure & Airport Express with Fond Memories',
            location: 'Narita Express / Tokyo Monorail',
            description: 'Enjoy a smooth express train ride to the airport with bento box treats, reflecting on a magical week in Japan.',
            tag: 'Evening',
            category: 'Relaxation',
            costEstimate: '¥3,000 ($20)',
            tips: 'Pick up Tokyo Banana and Royce nama chocolates at duty free.',
          },
        ],
      },
    ];

    return baseJapanDays.slice(0, duration);
  }

  // Generic generator for other destinations
  const days: DayPlan[] = [];
  const titles = [
    { t: 'Arrival & Historic Old Town Discovery', theme: 'Orientation & Local Welcome', vibe: 'Charming & Exciting' },
    { t: 'Hidden Viewpoints & Coastal / Mountain Trail', theme: 'Nature Immersion & Panoramic Views', vibe: 'Active & Breathtaking' },
    { t: 'Artisanal Food Markets & Cooking Masterclass', theme: 'Culinary Heritage & Wine Tasting', vibe: 'Flavorsome & Immersive' },
    { t: 'Off-the-Beaten-Path Villages & Heritage Sights', theme: 'Ancient Ruins & Craft Workshops', vibe: 'Inspiring & Unique' },
    { t: 'Private Boat / Scenic Train & Sunset Serenity', theme: 'Waterways & Golden Hour Magic', vibe: 'Romantic & Relaxing' },
    { t: 'Neighborhood Cafes, Art Galleries & Vintage Shops', theme: 'Modern Culture & Boutique Exploration', vibe: 'Artistic & Leisurely' },
    { t: 'Celebration Farewell Dinner & Lookout Point', theme: 'Memories & Fond Departures', vibe: 'Reflective & Uplifting' },
    { t: 'Countryside Vineyard & Farm-to-Table Retreat', theme: 'Rustic Gastronomy', vibe: 'Peaceful' },
    { t: 'Volcanic Springs & Spa Wellness Day', theme: 'Deep Rejuvenation', vibe: 'Zen' },
    { t: 'Hidden Coves & Cliffside Farewell', theme: 'Ocean Bliss', vibe: 'Adventurous' },
  ];

  for (let i = 1; i <= duration; i++) {
    const info = titles[(i - 1) % titles.length];
    days.push({
      dayNumber: i,
      title: `Day ${i}: ${info.t}`,
      theme: info.theme,
      vibe: info.vibe,
      diningHighlight: `Local signature tasting menu featuring farm-fresh regional specialties at a family-run tavern`,
      stayRecommendation: `Boutique Heritage Hotel or Eco-Lodge in central ${destName}`,
      activities: [
        {
          id: `gen-${i}-1`,
          time: '08:30 AM',
          title: `Morning Exploration & Scenic Viewpoint in ${destName}`,
          location: `Historic Quarter, ${destName}`,
          description: `Early morning walking route to beat midday crowds. Discover quiet cobblestone lanes, landmark architectural monuments, and panoramic viewpoints.`,
          tag: 'Morning',
          category: 'Sightseeing',
          costEstimate: '$15–$25',
          tips: 'Start early for crisp golden morning light and quiet photo opportunities.',
        },
        {
          id: `gen-${i}-2`,
          time: '01:30 PM',
          title: `Hidden Artisanal Cafe & Regional Culinary Discovery`,
          location: `Artisans District, ${destName}`,
          description: `Sample authentic local delicacies prepared using generational family recipes, accompanied by specialty single-origin coffee or locally pressed juices.`,
          tag: 'Afternoon',
          category: 'Food',
          costEstimate: '$20–$35',
          tips: 'Ask the host for the day’s unlisted chef special.',
        },
        {
          id: `gen-${i}-3`,
          time: '06:30 PM',
          title: `Sunset Lookout & Atmospheric Evening Dining`,
          location: `Panoramic Promenade, ${destName}`,
          description: `Watch the sunset cast warm tones over the landscape, followed by a cozy dinner at an authentic neighborhood bistro with live acoustic music.`,
          tag: 'Evening',
          category: 'Relaxation',
          costEstimate: '$40–$65',
          tips: 'Reserve an outdoor terrace table for optimal sunset atmosphere.',
        },
      ],
    });
  }

  return days;
}

export function generateItineraryFromPrompt(prompt: string, attachmentName?: string | null): Itinerary {
  const duration = extractDuration(prompt);
  const dest = extractDestination(prompt);
  const days = generateDaysForDestination(dest.name, duration, prompt);

  const baseTotal = duration * 180;
  const stay = Math.round(baseTotal * 0.45);
  const food = Math.round(baseTotal * 0.28);
  const activities = Math.round(baseTotal * 0.17);
  const transport = Math.round(baseTotal * 0.10);

  return {
    id: `itin-${Date.now()}`,
    destination: dest.name,
    country: dest.country,
    durationDays: duration,
    seasonOrMonth: prompt.toLowerCase().includes('october')
      ? 'October (Autumn Foliage)'
      : prompt.toLowerCase().includes('summer') || prompt.toLowerCase().includes('june') || prompt.toLowerCase().includes('july')
      ? 'Summer (Vibrant & Warm)'
      : prompt.toLowerCase().includes('spring') || prompt.toLowerCase().includes('april') || prompt.toLowerCase().includes('may')
      ? 'Spring (Blossom Season)'
      : 'Optimal Shoulder Season',
    travelStyle: ['Food & Gastronomy', 'Hidden Cafes', 'Scenic Nature', 'Crowd Avoidance'],
    summary: `A carefully curated ${duration}-day immersive travel plan in ${dest.name}, crafted to balance legendary highlights with secret local neighborhoods, authentic culinary gems, scenic nature hikes, and crowd-free morning timings.${attachmentName ? ` Styled in harmony with your uploaded inspiration: "${attachmentName}".` : ''}`,
    coverImage: dest.cover,
    estimatedBudget: {
      currency: 'USD',
      total: stay + food + activities + transport,
      stay,
      food,
      activities,
      transport,
    },
    days,
    packingTips: [
      'Comfortable lightweight hiking shoes broken in before travel',
      'Universal power adapter & compact portable power bank (10,000mAh)',
      'Breathable layered rain shell jacket for varied mountain/coastal weather',
      'Small reusable tote bag for market finds and daily essentials',
      'Slip-on shoes for frequent temple/ryokan/traditional home entries',
    ],
    insiderAdvice: [
      'Download offline Google Maps and transit apps before departure.',
      'Carry cash (small bills) as many historic food stalls, shrines, and vintage cafes are cash-only.',
      'Book popular sunrise viewpoints and high-speed rail passes 2–3 weeks in advance.',
      'Respect quiet zones on public transit and refrain from eating while actively walking on crowded streets.',
    ],
    createdAt: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
  };
}
