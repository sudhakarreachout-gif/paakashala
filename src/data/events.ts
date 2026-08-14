export interface EventCategory {
  id: string;
  title: string;
  slug: string;
  tagline: string;
  description: string;
  guestRange: string;
  heroImage: string;
  focalPoint?: string;
  highlights: string[];
  recommendedCuisines: string[];
  timeline?: {
    stage: string;
    description: string;
    foodFocus: string;
  }[];
}

export const EVENT_CATEGORIES: EventCategory[] = [
  {
    id: 'weddings',
    title: 'Weddings & Receptions',
    slug: 'weddings',
    tagline: 'Where legendary celebrations begin with timeless feasts.',
    description: 'From grand Telugu Pelli traditional lunches on fresh banana leaves to opulent royal Hyderabadi Nikah & Walima banquets, we curate dining experiences that guest generations remember.',
    guestRange: '250 – 5,000+ Guests',
    heroImage: '/images/wedding_catering_banquet.png',
    focalPoint: 'center 40%',
    highlights: [
      'Bespoke multi-day wedding menu planning',
      'Live cooking stations & artisanal counters',
      'Separate vegetarian & non-vegetarian execution teams',
      'Silverware, copper handi, and luxury presentation',
      'Experienced captain & hospitality butler service'
    ],
    recommendedCuisines: ['Hyderabadi Dum Biryani', 'Telugu Pelli Feast', 'Deccani Marag', 'Live Dosa & Chaat'],
    timeline: [
      {
        stage: 'HALDI / PELLI KUTURU',
        description: 'Vibrant daytime family gathering filled with laughter and traditional flavors.',
        foodFocus: 'Pachi Pulusu, Garelu, Punugulu, Fresh Fruit Coolers & Majjiga'
      },
      {
        stage: 'MEHENDI & SANGEET',
        description: 'Energetic evening celebration with music, dance, and interactive food counters.',
        foodFocus: 'Live Dosa Station, Dilli Chaat, Pathar Ka Gosht, Kebabs & Mocktails'
      },
      {
        stage: 'MUHURTHAM / NIKAH',
        description: 'Sacred wedding ceremony with solemn traditions and ceremonial dining.',
        foodFocus: 'Traditional Telugu Pelli Feast on Banana Leaf OR Royal Hyderabadi Dum Biryani'
      },
      {
        stage: 'RECEPTION & WALIMA',
        description: 'Grand evening banquet for family, friends, and honored guests.',
        foodFocus: 'Full Royal Nizami Spread, Mutton Marag, Dum Biryani, Shahi Desserts'
      }
    ]
  },
  {
    id: 'birthdays',
    title: 'Birthdays & Anniversaries',
    slug: 'birthdays',
    tagline: 'Intimate family warmth meets extraordinary culinary craft.',
    description: 'Whether celebrating a child’s milestone 1st birthday, a joyous 50th jubilee, or a golden wedding anniversary, we elevate home and banquet celebrations with customized live counters and fresh regional delicacies.',
    guestRange: '50 – 500 Guests',
    heroImage: '/images/live_counter_dosa.png',
    focalPoint: 'center 30%',
    highlights: [
      'Customized kid-friendly & adult gourmet live counters',
      'Mini Biryani & slider stations',
      'Interactive dessert & live Jalebi/Kulfi bar',
      'Seamless setup for villa, backyard, or club venues'
    ],
    recommendedCuisines: ['Mini Dum Biryanis', 'Pasta & Live Dosa', 'Pani Puri Hub', 'Kulfi & Dessert Bar']
  },
  {
    id: 'traditional',
    title: 'Traditional Ceremonies',
    slug: 'traditional',
    tagline: 'Honoring heritage, rituals, and sacred family milestones.',
    description: 'Dedicated catering for Gruhapravesham (Housewarming), Namakaranam (Naming Ceremony), Upanayanam (Thread Ceremony), and festive Pujas. Strictly traditional, pure, and prepared with reverent hygiene.',
    guestRange: '75 – 800 Guests',
    heroImage: '/images/traditional_puja_feast.png',
    focalPoint: 'center 35%',
    highlights: [
      'Pure Satvik vegetarian options without garlic/onion on request',
      'Traditional banana leaf service with trained waiters',
      'Authentic Telangana & Andhra family recipes',
      'Timely service aligned with auspicious muhurtham hours'
    ],
    recommendedCuisines: ['Nethi Mudda Pappu', 'Gutti Vankaya', 'Bobbatlu', 'Pulihora', 'Bellam Payasam']
  },
  {
    id: 'corporate',
    title: 'Corporate & VIP Galas',
    slug: 'corporate',
    tagline: 'Precision execution for high-profile business hospitality.',
    description: 'Impeccable catering for corporate annual galas, executive board lunches, product launches, and international delegate dinners in Hyderabad’s tech and business hubs.',
    guestRange: '100 – 2,000 Guests',
    heroImage: '/images/chef_dum_seal_craft.png',
    focalPoint: 'center 25%',
    highlights: [
      'Prompt, discreet executive butler service',
      'Pre-portioned individual gourmet plating or luxury buffet',
      'Dietary compliance (Gluten-free, Vegan, Jain options)',
      'GST billing and corporate compliance'
    ],
    recommendedCuisines: ['Executive Biryani Meal', 'Modern Fusion Starters', 'Artisanal Desserts']
  }
];
