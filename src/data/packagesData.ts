export interface Package {
  id: string;
  title: string;
  category: 'romantic' | 'family' | 'adventure' | 'wellness';
  duration: string;
  originalPrice: number;
  salePrice?: number;
  features: string[];
  rating: number;
  reviewCount: number;
  isPopular: boolean;
  image: string;
  gallery: string[];
  itinerary: {
    day: number;
    title: string;
    description: string;
  }[];
  inclusions: string[];
  exclusions: string[];
  reviews: {
    author: string;
    rating: number;
    comment: string;
    date: string;
  }[];
  bestFor: string;
}
export const packages: Package[] = [{
  id: 'romantic-sunset',
  title: 'Romantic Sunset Getaway',
  category: 'romantic',
  duration: '3 Nights / 4 Days',
  originalPrice: 1200,
  salePrice: 899,
  features: ['Luxury beachfront villa accommodation', 'Private candlelit dinner on the beach', 'Couples spa treatment', 'Sunset cruise with champagne', 'Daily breakfast in bed'],
  rating: 4.8,
  reviewCount: 124,
  isPopular: true,
  image: 'https://images.unsplash.com/photo-1631596442193-e2b6422b392f?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170',
  gallery: ['https://images.unsplash.com/photo-1602002418679-43121356bf41?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1974&q=80', 'https://images.unsplash.com/photo-1602002418816-5c0aeef426aa?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1974&q=80', 'https://images.unsplash.com/photo-1540541338287-41700207dee6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1740&q=80'],
  itinerary: [{
    day: 1,
    title: 'Arrival & Welcome',
    description: 'Airport pickup, welcome drink, villa check-in, relaxation time, sunset welcome dinner on private terrace.'
  }, {
    day: 2,
    title: 'Spa & Beach Day',
    description: 'Breakfast in bed, couples massage treatment, private beach cabana, romantic lunch, sunset cocktails, stargazing dinner.'
  }, {
    day: 3,
    title: 'Adventure & Romance',
    description: 'Sunrise yoga, breakfast, private boat tour, secluded beach picnic, sunset champagne cruise, candlelit beach dinner.'
  }, {
    day: 4,
    title: 'Farewell',
    description: 'Final breakfast in bed, late checkout, departure gifts, airport transfer.'
  }],
  inclusions: ['Luxury accommodation', 'Daily breakfast', 'One private dinner', 'Couples spa treatment', 'Sunset cruise', 'Airport transfers', 'Welcome drinks', 'All taxes and service charges'],
  exclusions: ['Airfare', 'Travel insurance', 'Additional meals not specified', 'Personal expenses', 'Optional activities'],
  reviews: [{
    author: 'Sarah & James',
    rating: 5,
    comment: 'The perfect anniversary getaway. The sunset cruise was magical!',
    date: 'June 15, 2023'
  }, {
    author: 'Michael & Emma',
    rating: 4.5,
    comment: 'Beautiful resort and excellent service. The private dinner was unforgettable.',
    date: 'May 22, 2023'
  }, {
    author: 'David & Lisa',
    rating: 5,
    comment: 'Worth every penny. We felt like royalty during our entire stay.',
    date: 'April 10, 2023'
  }],
  bestFor: 'Couples celebrating special occasions'
}, {
  id: 'family-adventure',
  title: 'Family Beach Adventure',
  category: 'family',
  duration: '5 Nights / 6 Days',
  originalPrice: 2200,
  salePrice: 1899,
  features: ['Two-bedroom family suite', 'Kids club access', 'Family beach activities', 'Wildlife safari excursion', 'Daily breakfast buffet'],
  rating: 4.6,
  reviewCount: 87,
  isPopular: true,
  image: 'https://images.unsplash.com/photo-1602088113235-229c19758e9f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80',
  gallery: ['https://images.unsplash.com/photo-1540541338287-41700207dee6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1740&q=80', 'https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1740&q=80', 'https://images.unsplash.com/photo-1551918120-9739cb430c6d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1740&q=80'],
  itinerary: [{
    day: 1,
    title: 'Welcome to Paradise',
    description: 'Family welcome reception, suite check-in, resort orientation, kids welcome gifts, family dinner.'
  }, {
    day: 2,
    title: 'Beach Fun Day',
    description: 'Breakfast buffet, beach games, sandcastle building, swimming with instructors, family beach BBQ.'
  }, {
    day: 3,
    title: 'Wildlife Safari',
    description: 'Early breakfast, full-day wildlife safari, picnic lunch, animal spotting, return for dinner.'
  }, {
    day: 4,
    title: 'Water Adventures',
    description: 'Breakfast, snorkeling lessons (age appropriate), glass-bottom boat tour, free time, dinner.'
  }, {
    day: 5,
    title: 'Cultural Day',
    description: 'Breakfast, local village visit, craft workshop, cooking class, cultural dinner show.'
  }, {
    day: 6,
    title: 'Farewell',
    description: 'Breakfast, free morning, family photos, departure.'
  }],
  inclusions: ['Family suite accommodation', 'Daily breakfast', 'Kids club access', 'One family BBQ dinner', 'Wildlife safari excursion', 'Snorkeling lesson', 'Cultural village tour', 'Airport transfers'],
  exclusions: ['Airfare', 'Travel insurance', 'Additional activities', 'Personal expenses', 'Some meals'],
  reviews: [{
    author: 'The Johnson Family',
    rating: 5,
    comment: "Perfect for families with children of all ages. Our kids didn't want to leave!",
    date: 'July 3, 2023'
  }, {
    author: 'The Williams',
    rating: 4,
    comment: 'Great activities for the whole family. The safari was the highlight of our trip.',
    date: 'June 18, 2023'
  }, {
    author: 'The Garcia Family',
    rating: 4.5,
    comment: 'Spacious accommodations and friendly staff. Kids club was a lifesaver!',
    date: 'May 30, 2023'
  }],
  bestFor: 'Families with children ages 4-12'
}, {
  id: 'adventure-explorer',
  title: 'Adventure Explorer Package',
  category: 'adventure',
  duration: '4 Nights / 5 Days',
  originalPrice: 1500,
  features: ['Deluxe garden view room', 'Guided hiking expeditions', 'Water sports package', 'Zip-lining adventure', 'Daily breakfast'],
  rating: 4.7,
  reviewCount: 56,
  isPopular: false,
  image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80',
  gallery: ['https://images.unsplash.com/photo-1623718649591-311775a30c43?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80', 'https://images.unsplash.com/photo-1606820854416-439b3305ff39?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80', 'https://images.unsplash.com/photo-1504609813442-a8924e83f76e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80'],
  itinerary: [{
    day: 1,
    title: 'Arrival & Briefing',
    description: 'Welcome drink, adventure briefing, equipment fitting, light trek, welcome dinner.'
  }, {
    day: 2,
    title: 'Hiking Day',
    description: 'Breakfast, full-day guided hike through rainforest, waterfall swimming, packed lunch, evening relaxation.'
  }, {
    day: 3,
    title: 'Water Adventure',
    description: 'Breakfast, half-day water sports (kayaking, paddleboarding, jet skiing), lunch, afternoon snorkeling.'
  }, {
    day: 4,
    title: 'Zip-lining & Climbing',
    description: 'Breakfast, zip-lining course through jungle canopy, rock climbing experience, farewell dinner.'
  }, {
    day: 5,
    title: 'Departure',
    description: 'Breakfast, morning beach yoga, departure.'
  }],
  inclusions: ['Accommodation', 'Daily breakfast', 'Adventure equipment', 'Guided tours', 'Welcome and farewell dinners', 'Airport transfers', 'Activity insurance'],
  exclusions: ['Airfare', 'Travel insurance', 'Additional meals', 'Personal expenses', 'Optional activities'],
  reviews: [{
    author: 'Alex T.',
    rating: 5,
    comment: 'Absolutely thrilling! The zip-lining was incredible and the guides were very professional.',
    date: 'June 28, 2023'
  }, {
    author: 'Jessica M.',
    rating: 4.5,
    comment: 'Perfect mix of adventure and relaxation. Highly recommended for active travelers.',
    date: 'May 14, 2023'
  }, {
    author: 'Ryan K.',
    rating: 4,
    comment: 'Great package overall. Would have liked more water sports options.',
    date: 'April 22, 2023'
  }],
  bestFor: 'Active adventure seekers'
}, {
  id: 'wellness-retreat',
  title: 'Wellness & Spa Retreat',
  category: 'wellness',
  duration: '6 Nights / 7 Days',
  originalPrice: 2800,
  salePrice: 2399,
  features: ['Ocean view wellness suite', 'Daily yoga and meditation', 'Personalized wellness consultation', 'Daily spa treatment', 'Healthy gourmet meals'],
  rating: 4.9,
  reviewCount: 42,
  isPopular: false,
  image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1220&q=80',
  gallery: ['https://images.unsplash.com/photo-1600334129128-685c5582fd35?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80', 'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80', 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80'],
  itinerary: [{
    day: 1,
    title: 'Arrival & Wellness Assessment',
    description: 'Welcome herbal tea, wellness consultation, gentle yoga session, light dinner.'
  }, {
    day: 2,
    title: 'Mind & Body Balance',
    description: 'Sunrise yoga, breakfast, guided meditation, nutritional workshop, afternoon spa treatment, dinner.'
  }, {
    day: 3,
    title: 'Detox Day',
    description: 'Morning stretch, detox juices, body scrub and wrap treatment, relaxation time, evening restorative yoga.'
  }, {
    day: 4,
    title: 'Nature Healing',
    description: 'Beach yoga, breakfast, guided nature walk, organic farm visit, cooking class, dinner.'
  }, {
    day: 5,
    title: 'Deep Relaxation',
    description: 'Meditation, breakfast, full body massage, sound healing session, nutritious dinner.'
  }, {
    day: 6,
    title: 'Rejuvenation',
    description: 'Yoga, breakfast, facial treatment, personal wellness coaching, farewell dinner.'
  }, {
    day: 7,
    title: 'New Beginnings',
    description: 'Final yoga session, breakfast, departure wellness package, checkout.'
  }],
  inclusions: ['Wellness suite accommodation', 'All meals and detox juices', 'Daily yoga and meditation', 'Six spa treatments', 'Wellness consultation', 'Nutritional workshop', 'Cooking class', 'Wellness departure package'],
  exclusions: ['Airfare', 'Travel insurance', 'Additional treatments', 'Personal expenses', 'Premium wellness products'],
  reviews: [{
    author: 'Emma S.',
    rating: 5,
    comment: 'Life-changing experience. I left feeling completely renewed and with practical wellness habits.',
    date: 'July 10, 2023'
  }, {
    author: 'Thomas R.',
    rating: 5,
    comment: 'The perfect escape from stress. The therapists and yoga instructors were world-class.',
    date: 'June 5, 2023'
  }, {
    author: 'Linda M.',
    rating: 4.5,
    comment: 'Beautiful setting and excellent program. Would have liked more free time between activities.',
    date: 'May 12, 2023'
  }],
  bestFor: 'Stress relief and holistic wellness'
}, {
  id: 'honeymoon-bliss',
  title: 'Honeymoon Bliss',
  category: 'romantic',
  duration: '7 Nights / 8 Days',
  originalPrice: 3500,
  features: ['Luxury overwater villa', 'Champagne breakfast daily', 'Couples massage sessions', 'Private island picnic', 'Sunset photoshoot'],
  rating: 4.9,
  reviewCount: 78,
  isPopular: true,
  image: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170',
  gallery: ['https://unsplash.com/photos/brown-wooden-table-and-chairs-on-brown-wooden-deck-near-body-of-water-during-daytime-TAgGZWz6Qg8, https://unsplash.com/photos/two-woman-leaning-on-inground-pool-tile-RTrZvGlvlQc'],
  itinerary: [{
    day: 1,
    title: 'Romantic Welcome',
    description: 'VIP airport pickup, champagne check-in, villa decoration with rose petals, private dinner.'
  }, {
    day: 2,
    title: 'Relaxation Day',
    description: 'Champagne breakfast, couples massage, private pool time, sunset cocktails, romantic dinner.'
  }, {
    day: 3,
    title: 'Island Exploration',
    description: 'Breakfast, private island tour, secluded beach picnic, evening cruise.'
  }, {
    day: 4,
    title: 'Underwater Adventure',
    description: 'Breakfast, private snorkeling tour, beach lunch, free time, themed dinner.'
  }, {
    day: 5,
    title: 'Spa Day',
    description: 'Breakfast, full-day spa journey, romantic bath ritual, candlelit dinner.'
  }, {
    day: 6,
    title: 'Photography & Culture',
    description: 'Breakfast, professional photoshoot, cultural experience, gala dinner.'
  }, {
    day: 7,
    title: 'Private Paradise',
    description: 'Breakfast, day trip to private island, champagne picnic, farewell dinner.'
  }, {
    day: 8,
    title: 'Fond Farewell',
    description: 'Final breakfast, late checkout, departure gifts, airport transfer.'
  }],
  inclusions: ['Luxury villa accommodation', 'Daily champagne breakfast', 'Three romantic dinners', 'Two couples massage sessions', 'Private island picnic', 'Sunset photoshoot', 'VIP airport transfers', 'Honeymoon gifts'],
  exclusions: ['Airfare', 'Travel insurance', 'Additional activities', 'Premium alcoholic beverages', 'Personal expenses'],
  reviews: [{
    author: 'Mark & Julia',
    rating: 5,
    comment: 'The perfect honeymoon! Every detail was magical and the staff made us feel so special.',
    date: 'July 20, 2023'
  }, {
    author: 'Chris & Amy',
    rating: 5,
    comment: 'Worth every penny for our special celebration. The overwater villa was a dream come true.',
    date: 'June 12, 2023'
  }, {
    author: 'Robert & Kate',
    rating: 4.5,
    comment: 'Beautiful experience with amazing service. The private island picnic was unforgettable.',
    date: 'May 28, 2023'
  }],
  bestFor: 'Newlyweds and honeymooners'
}, {
  id: 'family-fun',
  title: 'Family Fun & Learning',
  category: 'family',
  duration: '4 Nights / 5 Days',
  originalPrice: 1800,
  salePrice: 1599,
  features: ['Family bungalow accommodation', 'Educational nature activities', 'Kids cooking classes', 'Family snorkeling trip', 'Cultural crafts workshop'],
  rating: 4.5,
  reviewCount: 63,
  isPopular: false,
  image: 'https://images.unsplash.com/photo-1596178065887-1198b6148b2b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80',
  gallery: ['https://images.unsplash.com/photo-1540555700478-4be289fbecef?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80', 'https://images.unsplash.com/photo-1565538810643-b5bdb714032a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80', 'https://images.unsplash.com/photo-1565538393939-8c329f6fc2f1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80'],
  itinerary: [{
    day: 1,
    title: 'Educational Welcome',
    description: 'Check-in, welcome pack with educational materials, resort scavenger hunt, family dinner.'
  }, {
    day: 2,
    title: 'Marine Biology Day',
    description: 'Breakfast, marine biology workshop, guided snorkeling trip, sea creature identification, dinner.'
  }, {
    day: 3,
    title: 'Cultural Immersion',
    description: 'Breakfast, local village visit, traditional crafts workshop, cultural dance lesson, themed dinner.'
  }, {
    day: 4,
    title: 'Culinary Adventure',
    description: 'Breakfast, herb garden tour, family cooking class, market visit, cooking competition dinner.'
  }, {
    day: 5,
    title: 'Nature Farewell',
    description: 'Breakfast, nature walk, departure with educational souvenirs.'
  }],
  inclusions: ['Family bungalow accommodation', 'All educational activities', 'Daily breakfast', 'Two special dinners', 'Snorkeling equipment', 'Cooking class materials', 'Educational souvenirs', 'Airport transfers'],
  exclusions: ['Airfare', 'Travel insurance', 'Additional meals', 'Personal expenses', 'Optional activities'],
  reviews: [{
    author: 'The Miller Family',
    rating: 4.5,
    comment: 'Our kids learned so much while having fun! The marine biology workshop was a highlight.',
    date: 'July 5, 2023'
  }, {
    author: 'The Thompson Family',
    rating: 4,
    comment: 'Great educational content. The cooking class was a hit with our picky eaters!',
    date: 'June 22, 2023'
  }, {
    author: 'The Anderson Family',
    rating: 5,
    comment: 'Perfect balance of learning and fun. Our children are still talking about it.',
    date: 'May 15, 2023'
  }],
  bestFor: 'Families seeking educational experiences'
}];