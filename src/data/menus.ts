export interface MenuItem {
  id: string;
  name: string;
  teluguName?: string;
  cuisine: 'hyderabadi' | 'telangana' | 'telugu-feast' | 'modern' | 'dessert' | 'beverage';
  course: 'welcome' | 'starter' | 'main' | 'side' | 'rice' | 'bread' | 'dessert' | 'live';
  diet: 'veg' | 'non-veg';
  description: string;
  tags: string[];
  image: string;
  isSignature?: boolean;
  isSeasonal?: boolean;
  occasions: string[];
}

export interface FeastMenu {
  id: string;
  title: string;
  subTitle: string;
  cuisineType: string;
  description: string;
  bannerImage: string;
  courses: {
    categoryName: string;
    items: string[];
  }[];
}

export const SIGNATURE_DISHES: MenuItem[] = [
  {
    id: 'dum-biryani-mutton',
    name: 'Hyderabadi Mutton Dum Biryani',
    cuisine: 'hyderabadi',
    course: 'main',
    diet: 'non-veg',
    description: 'Long-grain fragrant basmati rice, tender spiced mutton marinated in yoghurt and raw papaya, slow-cooked sealed with dough (dum) over hot coals.',
    tags: ['Signature', 'Royal Nizami', 'Wedding Classic'],
    image: '/images/deccan_biryani_editorial.png',
    isSignature: true,
    occasions: ['Weddings', 'Nikah', 'Walima', 'Receptions', 'Grand Celebrations']
  },
  {
    id: 'mutton-haleem',
    name: 'Royal Mutton Haleem',
    cuisine: 'hyderabadi',
    course: 'main',
    diet: 'non-veg',
    description: 'Bespoke Deccani specialty prepared by pounding mutton, cracked wheat, lentils, and pure ghee for hours until silky smooth, garnished with barista and mint.',
    tags: ['Signature', 'Seasonal', 'Festive Special'],
    image: '/images/mutton_haleem_marag.png',
    isSignature: true,
    isSeasonal: true,
    occasions: ['Ramadan', 'Nikah', 'Winter Celebrations', 'VIP Banquets']
  },
  {
    id: 'telangana-pelli-thali',
    name: 'Telangana Traditional Pelli Spread',
    teluguName: 'తెలంగాణ పెళ్లి భోజనం',
    cuisine: 'telangana',
    course: 'main',
    diet: 'veg',
    description: 'Authentic banana leaf feast featuring Mudda Pappu, Mamidikaya Pappu, Pachi Pulusu, Gutti Vankaya, Garelu, Pulihora, and fresh homemade ghee.',
    tags: ['Heritage', 'Banana Leaf', 'Traditional Feast'],
    image: '/images/telangana_banana_leaf_feast.png',
    isSignature: true,
    occasions: ['Telugu Weddings', 'Engagements', 'Housewarmings', 'Half-Saree Ceremony']
  },
  {
    id: 'qubani-ka-meetha',
    name: 'Qubani Ka Meetha with Malai',
    cuisine: 'dessert',
    course: 'dessert',
    diet: 'veg',
    description: 'Slow-simmered dried Turkish apricots cooked in spiced sugar syrup, topped with rich clotted cream (malai) and almond kernels.',
    tags: ['Royal Dessert', 'Nizami Classic'],
    image: '/images/hyderabadi_desserts.png',
    isSignature: true,
    occasions: ['All Celebrations', 'Weddings', 'Receptions']
  },
  {
    id: 'live-dosa-station',
    name: 'Artisanal Live Dosa Counter',
    cuisine: 'modern',
    course: 'live',
    diet: 'veg',
    description: 'Paper-thin golden crisp dosas prepared live on griddles with artisanal fillings: Ghee Roast, Cheese Corn, Pudi Dosa, and 4 fresh chutneys.',
    tags: ['Live Counter', 'Guest Favourite'],
    image: '/images/live_counter_dosa.png',
    isSignature: true,
    occasions: ['Mehendi', 'Sangeet', 'Breakfast Feasts', 'Receptions']
  },
  {
    id: 'mutton-marag',
    name: 'Hyderabadi Mutton Marag',
    cuisine: 'hyderabadi',
    course: 'starter',
    diet: 'non-veg',
    description: 'Rich, thin aromatic mutton bone broth flavored with almonds, cashews, cardamom, and fresh green chillies.',
    tags: ['Royal Starter', 'Soup'],
    image: '/images/mutton_haleem_marag.png',
    isSignature: true,
    occasions: ['Nikah', 'Walima', 'VIP Dining']
  }
];

export const FULL_MENU_DATABASE: MenuItem[] = [
  ...SIGNATURE_DISHES,

  // HYDERABADI / DECCANI
  {
    id: 'hyderabad-chicken-biryani',
    name: 'Hyderabadi Chicken Dum Biryani',
    cuisine: 'hyderabadi',
    course: 'main',
    diet: 'non-veg',
    description: 'Fragrant saffron basmati rice layered with juicy chicken, green herbs, fried onions, and authentic spices cooked under sealed dum.',
    tags: ['Hyderabadi', 'Must Have'],
    image: '/images/deccan_biryani_editorial.png',
    occasions: ['Weddings', 'Receptions', 'Birthdays']
  },
  {
    id: 'zaffrani-biryani',
    name: 'Zaffrani Veg Dum Biryani',
    cuisine: 'hyderabadi',
    course: 'main',
    diet: 'veg',
    description: 'Premium Kashmiri saffron-infused basmati rice with farm-fresh vegetables, paneer, mint, and toasted dry fruits.',
    tags: ['Vegetarian', 'Saffron Special'],
    image: '/images/deccan_biryani_editorial.png',
    occasions: ['Vegetarian Weddings', 'Engagements', 'Family Gatherings']
  },
  {
    id: 'mirchi-ka-salan',
    name: 'Traditional Mirchi Ka Salan',
    cuisine: 'hyderabadi',
    course: 'side',
    diet: 'veg',
    description: 'Large roasted green chillies cooked in a rich, tangy gravy of peanuts, sesame seeds, coconut, and tamarind.',
    tags: ['Essential Side', 'Hyderabadi'],
    image: '/images/deccan_biryani_editorial.png',
    occasions: ['Biryani Side', 'All Banquets']
  },
  {
    id: 'bagara-baingan',
    name: 'Deccani Bagara Baingan',
    cuisine: 'hyderabadi',
    course: 'side',
    diet: 'veg',
    description: 'Small tender brinjal slit and simmered in an aromatic roasted spice and coconut gravy.',
    tags: ['Heritage', 'Vegetarian'],
    image: '/images/telangana_dishes_close.png',
    occasions: ['Biryani Side', 'Traditional Lunch']
  },
  {
    id: 'pathar-ka-gosht',
    name: 'Pathar Ka Gosht',
    cuisine: 'hyderabadi',
    course: 'starter',
    diet: 'non-veg',
    description: 'Succulent lamb strips marinated overnight and seared on a heated granite stone slab.',
    tags: ['Royal Starter', 'Live Special'],
    image: '/images/chef_dum_seal_craft.png',
    occasions: ['Sangeet', 'VIP Receptions']
  },
  {
    id: 'hyderabadi-lukhmi',
    name: 'Mutton / Veg Lukhmi',
    cuisine: 'hyderabadi',
    course: 'starter',
    diet: 'non-veg',
    description: 'Square flaky savory pastry filled with spiced minced lamb or potatoes, served piping hot.',
    tags: ['Traditional Starter', 'Hyderabadi'],
    image: '/images/chef_dum_seal_craft.png',
    occasions: ['Nikah High Tea', 'Mehendi']
  },
  {
    id: 'double-ka-meetha',
    name: 'Shahi Double Ka Meetha',
    cuisine: 'dessert',
    course: 'dessert',
    diet: 'veg',
    description: 'Fried bread croutons soaked in saffron rabri, cardamom syrup, and garnished with khoya and silver leaf.',
    tags: ['Classic Sweet', 'Hyderabadi'],
    image: '/images/hyderabadi_desserts.png',
    occasions: ['Weddings', 'Walima', 'Festivals']
  },

  // TELANGANA TRADITIONAL
  {
    id: 'pachi-pulusu',
    name: 'Telangana Pachi Pulusu',
    teluguName: 'పచ్చి పులుసు',
    cuisine: 'telangana',
    course: 'side',
    diet: 'veg',
    description: 'Uncooked roasted tamarind extract tempered with charred green chillies, onions, coriander, and sesame powder.',
    tags: ['Telangana Roots', 'Authentic'],
    image: '/images/telangana_banana_leaf_feast.png',
    occasions: ['Telugu Wedding Lunch', 'Housewarming']
  },
  {
    id: 'mudda-pappu-ghee',
    name: 'Mudda Pappu with Pure Ghee',
    teluguName: 'ముద్ద పప్పు నెయ్యి',
    cuisine: 'telangana',
    course: 'main',
    diet: 'veg',
    description: 'Thick creamy yellow toor dal cooked to perfection, served with steaming rice and aromatic buffalo ghee.',
    tags: ['Comfort Food', 'Wedding Essential'],
    image: '/images/telangana_banana_leaf_feast.png',
    occasions: ['Pelli Bhojanam', 'Namakaranam', 'Upanayanam']
  },
  {
    id: 'gongura-mutton',
    name: 'Telangana Gongura Mutton',
    teluguName: 'గోంగూర మటన్',
    cuisine: 'telangana',
    course: 'main',
    diet: 'non-veg',
    description: 'Fiery tender mutton curry cooked with sorrel leaves (gongura), garlic, and hand-pounded spices.',
    tags: ['Regional Specialty', 'Telangana'],
    image: '/images/telangana_dishes_close.png',
    occasions: ['Grand Dinner', 'Non-Veg Receptions']
  },
  {
    id: 'gutti-vankaya',
    name: 'Gutti Vankaya Kura',
    teluguName: 'గుత్తి వంకాయ కూర',
    cuisine: 'telangana',
    course: 'main',
    diet: 'veg',
    description: 'Stuffed small eggplants with roasted peanut, sesame, and coriander seed paste cooked on low flame.',
    tags: ['Heritage Dish', 'Veg Feast'],
    image: '/images/telangana_dishes_close.png',
    occasions: ['Traditional Wedding Lunch', 'Festive Feast']
  },
  {
    id: 'bobbatlu-holige',
    name: 'Nethuri Bobbatlu (Puran Poli)',
    teluguName: 'నేతి బొబ్బట్లు',
    cuisine: 'telangana',
    course: 'dessert',
    diet: 'veg',
    description: 'Thin handcrafted sweet flatbread stuffed with chana dal and jaggery paste, drizzled with hot ghee.',
    tags: ['Festive Sweet', 'Live Counter'],
    image: '/images/hyderabadi_desserts.png',
    occasions: ['Telugu Wedding', 'Housewarming', 'Upanayanam']
  },
  {
    id: 'sarva-pindi',
    name: 'Telangana Sarva Pindi & Garelu',
    teluguName: 'సర్వ పిండి & గారెలు',
    cuisine: 'telangana',
    course: 'starter',
    diet: 'veg',
    description: 'Crispy rice flour pan-pancake spiced with chana dal, peanuts, and sesame seeds alongside fresh lentil garelu.',
    tags: ['Snack Classic', 'Heritage'],
    image: '/images/telangana_banana_leaf_feast.png',
    occasions: ['High Tea', 'Mehendi', 'Haldi']
  },

  // MODERN CELEBRATION
  {
    id: 'paneer-tikka-apollo',
    name: 'Apollo Fish & Paneer 65',
    cuisine: 'modern',
    course: 'starter',
    diet: 'non-veg',
    description: 'Batter-fried boneless fish or cottage cheese tossed in curry leaves, yoghurt, garlic, and red pepper emulsion.',
    tags: ['Party Favorite', 'Starter'],
    image: '/images/live_counter_dosa.png',
    occasions: ['Cocktails', 'Sangeet', 'Receptions']
  },
  {
    id: 'live-chaat-station',
    name: 'Dilli & Banaras Live Chaat Hub',
    cuisine: 'modern',
    course: 'live',
    diet: 'veg',
    description: 'Live interactive counter offering Pani Puri (3 waters), Aloo Tikki Ragda, Dahi Bhalla, and Raj Kachori.',
    tags: ['Live Counter', 'Popular'],
    image: '/images/live_counter_dosa.png',
    occasions: ['Mehendi', 'Sangeet', 'Birthdays']
  }
];

export const FEATURED_FEAST_EXPERIENCES: FeastMenu[] = [
  {
    id: 'telugu-pelli-feast',
    title: 'The Telugu Pelli Feast',
    subTitle: 'తెలంగాణ సుందర వైభవం',
    cuisineType: 'Traditional Telangana & Telugu Heritage',
    description: 'A deeply sacred, authentic banana-leaf dining ritual that honors timeless wedding customs with handcrafted ghee dishes, regional pickles, and festive sweets.',
    bannerImage: '/images/telangana_banana_leaf_feast.png',
    courses: [
      {
        categoryName: 'WELCOME DRINKS',
        items: ['Cooling Panakam (Jaggery Cardamom Water)', 'Majjiga (Spiced Buttermilk)', 'Vadapappu with Cucumber']
      },
      {
        categoryName: 'CRISPY STARTERS',
        items: ['Crispy Medu Garelu', 'Andhra Mirchi Bajji with Onion Filling', 'Punugulu with Peanut Chutney']
      },
      {
        categoryName: 'DALS & TRADITIONAL CURRIES',
        items: ['Nethi Mudda Pappu', 'Mamidikaya Pappu', 'Gutti Vankaya Masala Kura', 'Dondakaya Cashew Fry']
      },
      {
        categoryName: 'ACCOMPANIMENTS & RICE',
        items: ['Fresh Gongura Pachadi', 'Avakaya Pickle', 'Pulihora Tamarind Rice', 'Bagara Rice', 'Hot Steamed Rice']
      },
      {
        categoryName: 'SWEET FINALE',
        items: ['Hot Nethi Bobbatlu', 'Ghee Boorelu', 'Bellam Payasam', 'Sweet Paan']
      }
    ]
  },
  {
    id: 'hyderabadi-nikah-walima',
    title: 'The Royal Hyderabadi Banquet',
    subTitle: 'دعوت حیدرآباد',
    cuisineType: 'Deccani & Royal Nizami Heritage',
    description: 'An extraordinary royal feast designed for grand weddings, Nikah, and Walima celebrations featuring authentic coal-dum Biryanis, slow-simmered Marag, and opulent desserts.',
    bannerImage: '/images/hero_hyderabad_feast.png',
    courses: [
      {
        categoryName: 'ROYAL WELCOME & APERITIFS',
        items: ['Chilled Badam Milk with Zafran', 'Rooh Afza Mint Sparkler', 'Irani Chai Station']
      },
      {
        categoryName: 'DECCANI APPETIZERS',
        items: ['Hyderabadi Mutton Lukhmi', 'Pathar Ka Gosht (Live Granite Grill)', 'Apollo Fish Curry Leaf Fry', 'Chicken 65 Original']
      },
      {
        categoryName: 'SOUPS & DUM MAINS',
        items: ['Aromatic Mutton Marag Broth', 'Hyderabadi Mutton Dum Biryani', 'Zaffrani Paneer Dum Biryani']
      },
      {
        categoryName: 'SALANS & BREADS',
        items: ['Mirchi Ka Salan', 'Bagara Baingan', 'Soft Sheermal', 'Rumali Roti']
      },
      {
        categoryName: 'NIZAMI SWEETS',
        items: ['Qubani Ka Meetha with Clotted Cream', 'Shahi Double Ka Meetha', 'Zafrani Phirni in Clay Pots']
      }
    ]
  }
];
