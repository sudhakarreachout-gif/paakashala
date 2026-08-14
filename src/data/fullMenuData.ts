export interface CompleteMenuItem {
  id: string;
  name: string;
  teluguName?: string;
  diet: 'veg' | 'non-veg';
  category: string; // e.g. 'BREAKFAST', 'VEG SNACKS', 'MUTTON CURRIES', etc.
  description?: string;
  image?: string;
  tags?: string[];
  occasions?: string[];
}

export interface MenuCategoryDef {
  id: string;
  title: string;
  diet: 'veg' | 'non-veg';
  items: string[];
}

export const VEG_CATEGORY_DEFS: MenuCategoryDef[] = [
  {
    id: 'veg-breakfast',
    title: 'BREAKFAST',
    diet: 'veg',
    items: [
      'Idli', 'Wada', 'Thatte Idli', 'Button Idli', 'Button Vada', 'Vegetable Idli',
      'Kanchipuram Idli', 'Appam', 'Steam Dosa', 'Assorted Dosa', 'Pesarattu',
      'Italian Appam', 'Fried Idli', 'Mysore Bonda', 'Rava Bonda', 'Rava Idli',
      'Rava Dosa', 'Utappam', 'Set Dosa', 'Cocktail Utappam', 'Tomato Utappam',
      'Gunta Ponganalu', 'Pizza'
    ]
  },
  {
    id: 'veg-snacks',
    title: 'VEG SNACKS',
    diet: 'veg',
    items: [
      'Dragon Roll', 'Cheese Corn Kebab', 'Spinach Roll', 'Crispy Baby Corn', 'Crispy Corn',
      'Onion Rings', 'Veg Bullets', 'Gold Coin', 'Alu 65', 'Gobi 65', 'Veg 65',
      'Baby Corn Majestic', 'Baby Corn 65', 'Veg Manchurian', 'Bhutani Veg', 'Shanghai Roll',
      'Gobi Manchurian', 'Baby Corn Pakoda', 'Paneer Manchurian', 'Paneer Tikka', 'Paneer Stick',
      'Veg Stick', 'Harabara Kebab', 'Chilli Paneer', 'Bread Cheese Roll', 'Irani Samosa',
      'Corn Samosa', 'Swiss Roll', 'Mini Samosa', 'Corn Pakoda', 'Veg Spring Roll',
      'Cheese Balls', 'Paneer Malai Kabab'
    ]
  },
  {
    id: 'chinese-veg',
    title: 'CHINESE VEG',
    diet: 'veg',
    items: [
      'Veg Corn Soup', 'Sweet Corn Soup', 'Veg Manchow Soup', 'Tomato Soup', 'Hot & Sour Soup',
      'Veg Fried Rice', 'Schezwan Rice', 'Hot Garlic Sauce', 'American Chopsuey Veg',
      'Singapore Noodles', 'Thai Noodles', 'Hakka Noodles', 'Hongkong Noodles',
      'Veg Soft Noodles', 'Mix Noodles & Rice', 'Veg Schezwan Stick', 'Paneer Schezwan Stick',
      'Singapore Fried Rice'
    ]
  },
  {
    id: 'roti',
    title: 'ROTI',
    diet: 'veg',
    items: [
      'Plain Puri', 'Palak Puri', 'Masala Puri', 'Tandoori Roti', 'Plain Naan',
      'Butter Naan', 'Masala Kulcha', 'Paneer Kulcha', 'Rumali Roti', 'Plain Parota',
      'Aloo Parota', 'Pulka'
    ]
  },
  {
    id: 'hot-items',
    title: 'HOT ITEMS',
    diet: 'veg',
    items: [
      'Mirchi Bajji', 'Cut Mirchi', 'Aratikaya Bajji', 'Pan Bajji', 'Aloo Bajji',
      'Palak Pakoda', 'Onion Pakoda', 'Aloo Bonda', 'Masala Vada', 'Pesara Garelu',
      'Minapa Garelu', 'Aloo Samosa', 'Irani Samosa'
    ]
  },
  {
    id: 'dal',
    title: 'DAL',
    diet: 'veg',
    items: [
      'Palak Pappu', 'Palak Mango Dal', 'Tomato Pappu', 'Mango Pappu', 'Mudda Pappu',
      'Thota Kura Pappu', 'Rajma Dal', 'Dal Fry', 'Dal Makhani', 'Dal Tadka', 'Methi Dal'
    ]
  },
  {
    id: 'veg-rice',
    title: 'VEG RICE',
    diet: 'veg',
    items: [
      'Veg Dum Biryani', 'Panasakaya Biryani', 'Mushroom Biryani', 'Bagara Rice',
      'Paneer Mutter Pulav', 'Veg Pulao', 'Peas Pulao', 'Kaju Pulao', 'Jeera Rice',
      'Kashmiri Pulao', 'Corn Pulao', 'Tiranga Pulao', 'Avakai Rice', 'Palak Rice',
      'Pudina Rice', 'Lemon Rice', 'Karivepaku Rice', 'Coconut Rice', 'Tomato Rice',
      'Bisi Bele Bath', 'Pulihora', 'Mango Pulihora', 'Sambar Rice', 'Curd Rice'
    ]
  },
  {
    id: 'veg-fry',
    title: 'VEG FRY',
    diet: 'veg',
    items: [
      'Aloo Methi Fry', 'Aloo Mutter Fry', 'Aloo Gobi Fry', 'Bhindi Peanut Fry',
      'Donda Kaju Fry', 'Aratikaya Fry', 'Chamagadda Fry', 'Kakarakaya Fry', 'Sorakaya Fry',
      'Chikkudu Fry', 'Gokarkaya Fry', 'Cabbage Fry', 'Paneer Mushroom Fry', 'Nutrela Kaju Fry',
      'Alu Fry', 'Mixed Vegetable Fry', 'Vankaya Pakoda', 'Dondakaya Pakoda', 'Gobi 65',
      'Aloo 65', 'Veg 65'
    ]
  },
  {
    id: 'south-indian-curries',
    title: 'SOUTH INDIAN CURRIES',
    diet: 'veg',
    items: [
      'Bagara Baingan', 'Capsicum Masala', 'Tomato Masala', 'Mirchi Tomato Masala',
      'Capsicum Tomato Masala', 'Dondakaya Masala', 'Sorakaya Masala', 'Munakkaya Tomato Kaju',
      'Vankaya Pulusu', 'Bhindi Pulusu', 'Aloo Palak', 'Chikkudu Tomato Aloo',
      'Vankaya Tomato Aloo', 'Dosakaya Tomato', 'Mixed Veg Kurma', 'Paneer Veg Kurma',
      'Navratan Korma', 'Baby Corn Veg Kurma', 'Mushroom Veg Kurma', 'Aloo Gobi Kurma',
      'Alu Munakaya Tomato', 'Alu Chole'
    ]
  },
  {
    id: 'north-indian-curries',
    title: 'NORTH INDIAN CURRIES',
    diet: 'veg',
    items: [
      'Paneer Butter Masala', 'Paneer Tikka Masala', 'Paneer Baby Corn', 'Methi Chaman',
      'Paneer Chat', 'Pata Paneer Kaju', 'Achari Paneer', 'Palak Paneer', 'Chole Paneer',
      'Kadai Paneer', 'Chilli Paneer', 'Ginger Paneer', 'Baby Corn Masala', 'Baby Corn Ginger',
      'Methi Malai Mutter', 'Shahi Paneer', 'Mutter Paneer', 'Peshawari Kofta',
      'Peshawari Paneer', 'Dahi Wale Aloo', 'Makhana Masala', 'Bhindi Do Pyaza', 'Dum Aloo',
      'Dum Aloo Kashmiri', 'Veg Kofta Curry', 'Palak Kofta Curry', 'Kaddu Kofta Curry',
      'Chole Masala', 'Corn Palak', 'Tawa Vegetable', 'Veg Chatpata', 'Veg Kolhapuri'
    ]
  },
  {
    id: 'raitha-rasam',
    title: 'RAITHA / RASAM',
    diet: 'veg',
    items: [
      'Onion Raitha', 'Mixed Raitha', 'Keera Raitha', 'Plain Raitha', 'Veg Dalcha',
      'Tomato Charu', 'Tomato Rasam', 'Miriyala Rasam', 'Pachi Pulusu', 'Majjiga Pulusu'
    ]
  },
  {
    id: 'sweets',
    title: 'SWEETS',
    diet: 'veg',
    items: [
      'Gulab Jamun', 'Kala Jamun', 'Badusha', 'Motichur Laddu', 'Boondi Laddu', 'Rava Laddu',
      'Mysore Pak', 'Milk Mysore Pak', 'Kaja', 'Madatha Kaja', 'Kakinada Kaja', 'Jhangri',
      'Mini Kaja', 'Kesar Jalebi', 'Mini Jalebi', 'Dry Fruit Barfi', 'Kaju Barfi',
      'Kaju Katli', 'Malai Roll', 'Anjeer Roll', 'Rasgulla', 'Angoori Rasgulla', 'Bobbatlu',
      'Poornam Boorelu', 'Ariselu', 'Pan Petha', 'Chocolate Barfi', 'Fruit Salad (Custard)',
      'Kaddu-Ki-Kheer', 'Kaddu-Ki-Halwa', 'Carrot Halwa', 'Double Ka Meetha', 'Phirni',
      'Apricot Delight', 'Chekkara Pongali', 'Tava Milai', 'Tava Jamun', 'Rabdi with Jalebi',
      'Mango Rabdi', 'Dry Fruit Rabdi', 'Fruit Rabdi', 'Angoori Rasmalai', 'Litchi Gulla',
      'Hot Kalakand', 'Fruit Halwa', 'Kaju Pistha Roll', 'Moongdal Halwa', 'Chocolate Roll'
    ]
  },
  {
    id: 'bakery',
    title: 'BAKERY',
    diet: 'veg',
    items: [
      'Cup Cakes', 'Pastries', 'Muffins', 'Chocolate Brownie', 'Soufflés', 'Caramel Custard',
      'Puddings'
    ]
  },
  {
    id: 'pickles-chutneys',
    title: 'PICKLES / CHUTNEYS / PODULU',
    diet: 'veg',
    items: [
      'Dosa Avakaya', 'Gobi Avakaya', 'Donda Avakaya', 'Mango Avakaya', 'Fresh Mango',
      'Lime Pickle', 'Mixed Veg Pickle', 'Gongura Pickle', 'Tomato Pachadi', 'Tomato Green Chilli',
      'Pandu Mirchi', 'Pudina Pachadi', 'Pudina Coconut', 'Palak Pachadi', 'Kothimeera Pachadi',
      'Kandi Podi', 'Nallakaram Podi', 'Karivepak Podi', 'Putnala Podi', 'Kobbari Kaarm Podi'
    ]
  },
  {
    id: 'salads',
    title: 'SALADS',
    diet: 'veg',
    items: [
      'Green Salad', 'Sprouts Salad', 'Aloo Chana Chat', 'Chana Chat', 'Pasta Salad',
      'Russian Salad', 'Cheese Macaroni Salad', 'Pineapple Salad', 'Three Bean Salad',
      'Hawaiian Salad'
    ]
  },
  {
    id: 'ice-cream',
    title: 'ICE CREAM',
    diet: 'veg',
    items: [
      'Scooping', 'Single Sundae', 'Double Sundae', 'Cones', 'Mini Cones', 'Sticks', 'Kulfi'
    ]
  }
];

export const NONVEG_CATEGORY_DEFS: MenuCategoryDef[] = [
  {
    id: 'chicken-snacks',
    title: 'CHICKEN SNACKS',
    diet: 'non-veg',
    items: [
      'Chicken 65', 'Chilli Chicken', 'Chicken Manchurian', 'Chicken Drumsticks', 'Chicken Tikka',
      'Chicken Malai Kebab', 'Chicken Garlic Kebab', 'Chicken Reshmi Kebab', 'Chicken Hariyali Kebab',
      'Chicken Pakoda', 'Pepper Chicken', 'Chicken Majestic', 'Chicken Sweet-N-Sour',
      'Chicken Kali Mirchi Kebab', 'Chicken Seekh Kebab', 'Schezwan Chicken', 'Chicken Satay',
      'Grilled Chicken Boneless', 'Chicken in Olive Sauce', 'Chicken in Barbecue Sauce',
      'Chicken Afghani Kebab', 'Chicken Spring Roll', 'Chicken in Black Pepper', 'Bhitani Chicken',
      'Cornflake Chicken', 'Dragon Chicken', 'Hunan Chicken', 'Chilli Chicken Pakoda',
      'Crispy Chilli Chicken', 'Chilli Chicken with Bone', 'Chicken 65 with Bone'
    ]
  },
  {
    id: 'mutton-snacks',
    title: 'MUTTON SNACKS',
    diet: 'non-veg',
    items: [
      'Keema Samosa', 'Chilli Mutton', 'Pepper Mutton', 'Keema Balls', 'Mutton Shami Kebab',
      'Seekh Kebab', 'Mutton Fry (Boneless)', 'Boti Chana Fry', 'Pathar-Ka-Gosht',
      'Nalgonda Mutton Fry', 'Mutton Fry Andhra Style', 'Mutton Chops'
    ]
  },
  {
    id: 'seafood',
    title: 'SEAFOOD',
    diet: 'non-veg',
    items: [
      'Fish Fry', 'Finger Fish', 'Apollo Fish', 'Ginger Fish', 'Fish Tikka', 'Grilled Fish',
      'Fish Majestic', 'Loose Prawns', 'Chilli Prawns', 'Golden Fried Prawns', 'Prawns Pakoda',
      'Ginger Prawns', 'Grilled Prawns', 'Royyala Vepudu', 'Pepper Prawns', 'Schezwan Prawns',
      'Butter Garlic Prawns'
    ]
  },
  {
    id: 'chicken-curries',
    title: 'CHICKEN CURRIES',
    diet: 'non-veg',
    items: [
      'Chicken', 'Dum-Ka-Chicken', 'Ginger Chicken', 'Methi Chicken', 'Palak Chicken',
      'Gongura Chicken', 'Country Chicken', 'Butter Chicken', 'Kothmira Chicken', 'Kodi Kura',
      'Natukodi Kura / Pulusu', 'Roasted Chicken', 'Chicken Kali Mirch', 'Chicken Saagwala',
      'Chicken Nawabi'
    ]
  },
  {
    id: 'fish-prawn-curries',
    title: 'FISH & PRAWN CURRIES',
    diet: 'non-veg',
    items: [
      'Fish Pulusu', 'Bommidala Pulusu', 'Prawns Iguru', 'Prawns Butter Masala',
      'Prawns Vepudu', 'Mango Prawns'
    ]
  },
  {
    id: 'mutton-curries',
    title: 'MUTTON CURRIES',
    diet: 'non-veg',
    items: [
      'Telangana Mutton Curry', 'Mutton Kurma', 'Mutton Masala', 'Mutton Pasanda',
      'Mutton Roganjosh', 'Gongura Mutton', 'Liver Fry', 'Nalgonda Mutton', 'Mutton Dalcha',
      'Boti Dalcha', 'Talakaya Kura'
    ]
  },
  {
    id: 'nonveg-biryani',
    title: 'NON-VEG BIRYANI / PULAV',
    diet: 'non-veg',
    items: [
      'Mutton Dum Biryani', 'Chicken Dum Biryani', 'Nalli Ghost Biryani', 'Egg Biryani',
      'Prawns Biryani', 'Rajugari Kodi Pulav', 'Chitti Royyala Pulav', 'Kodi Pulav', 'Prawns Pulav'
    ]
  },
  {
    id: 'egg',
    title: 'EGG',
    diet: 'non-veg',
    items: [
      'Egg Boiled', 'Egg Oil Fry', 'Egg Pulusu', 'Egg Curry'
    ]
  }
];

// Helper to generate concise authentic culinary descriptions based on item name and category
const getCulinaryDescription = (dishName: string, category: string): string => {
  // Direct bespoke matches for signature & traditional items
  const bespoke: Record<string, string> = {
    'Idli': 'Soft, steamed rice-and-lentil cakes with a delicate fluffy texture, served with chutneys and freshly prepared sambar.',
    'Wada': 'Crispy golden fried lentil donuts seasoned with black pepper, curry leaves, and ginger.',
    'Thatte Idli': 'Traditional Karnataka-style large plate steamed rice cake, exceptionally soft and served with spiced podi and ghee.',
    'Button Idli': 'Bite-sized miniature steamed idlis tossed in warm aromatic ghee and spicy karam podi.',
    'Button Vada': 'Crispy miniature lentil vadas soaked in hot fragrant sambar and garnished with fresh coriander.',
    'Vegetable Idli': 'Steamed rice cakes infused with finely diced carrots, green peas, and mild tempering.',
    'Kanchipuram Idli': 'Fragrant steamed idlis seasoned with black pepper, cumin, ginger, and curry leaves.',
    'Appam': 'Lacy, fermented rice batter crepes with a soft spongy centre and thin crispy edges.',
    'Steam Dosa': 'Light, oil-free steamed rice crepe cooked gently on a heated griddle.',
    'Assorted Dosa': 'Variety of handcrafted dosas featuring ghee roast, masala, and podi varieties.',
    'Pesarattu': 'Earthy green-gram lentil crepes seasoned with cumin and ginger, cooked golden crisp.',
    'Italian Appam': 'Fusion appam topped with melted cheese, bell peppers, and Mediterranean herb drizzle.',
    'Fried Idli': 'Crispy deep-fried idli cubes tossed in tempered mustard seeds, curry leaves, and podi.',
    'Mysore Bonda': 'Fluffy golden fried flour dumplings with a soft pillowy interior, served with coconut chutney.',
    'Rava Bonda': 'Crispy semolina fritters spiced with green chillies, ginger, and chopped cashews.',
    'Rava Idli': 'Steamed semolina cakes tempered with mustard seeds, chana dal, cashews, and coriander.',
    'Rava Dosa': 'Lacy, wafer-thin semolina crepe studded with crushed black pepper and cumin seeds.',
    'Utappam': 'Thick savoury rice pancake cooked with onions, green chillies, and fresh coriander.',
    'Set Dosa': 'Trio of ultra-soft, spongy rice dosas cooked without oil on a traditional tawa.',
    'Cocktail Utappam': 'Miniature thick utappams featuring assorted toppings of tomato, onion, and podi.',
    'Tomato Utappam': 'Thick rice crepe topped with tangy spiced tomatoes and fresh green herbs.',
    'Gunta Ponganalu': 'Crispy spherical rice dumplings cooked in a traditional iron pan with mustard tempering.',
    'Pizza': 'Miniature baked flatbread topped with spiced tomato passata, vegetables, and melted cheese.',

    'Dragon Roll': 'Crispy fried vegetable spring rolls tossed in a spicy garlic chili sauce.',
    'Cheese Corn Kebab': 'Golden crisp patties filled with sweet corn kernels and melted cheese.',
    'Spinach Roll': 'Crispy rolls stuffed with seasoned blanched spinach and cottage cheese.',
    'Crispy Baby Corn': 'Tender baby corn spears batter-fried crisp and tossed in chili garlic seasoning.',
    'Crispy Corn': 'Crispy deep-fried sweet corn kernels tossed with black pepper and green onions.',
    'Onion Rings': 'Crispy batter-coated onion rings fried golden and served with dip.',
    'Veg Bullets': 'Spiced minced vegetable croquettes fried golden crisp.',
    'Gold Coin': 'Fried bread rounds topped with sesame seeds and spiced vegetable mash.',
    'Alu 65': 'Potato cubes fried crisp and tossed in a spicy yoghurt curry leaf reduction.',
    'Gobi 65': 'Cauliflower florets marinated in spiced batter, fried crisp with curry leaves.',
    'Veg 65': 'Assorted crisp fried vegetable fritters tossed in classic 65 spices.',
    'Baby Corn Majestic': 'Crispy baby corn tossed in a rich garlic, soy, and yoghurt emulsion.',
    'Baby Corn 65': 'Crispy fried baby corn tossed with curry leaves, yoghurt, and red chilli paste.',
    'Veg Manchurian': 'Fried vegetable balls simmered in a tangy soy ginger coriander glaze.',
    'Bhutani Veg': 'Crispy vegetables coated in a sweet, sour, and fiery spice reduction.',
    'Shanghai Roll': 'Crispy fried spring rolls stuffed with Indo-Chinese seasoned noodles.',
    'Gobi Manchurian': 'Crispy cauliflower florets tossed in a dark soy garlic sauce.',
    'Baby Corn Pakoda': 'Crispy baby corn fritters dipped in spiced chickpea batter.',
    'Paneer Manchurian': 'Cubes of cottage cheese fried crisp and tossed in Manchurian sauce.',
    'Paneer Tikka': 'Chargrilled cottage cheese marinated in yoghurt, mustard oil, and spices.',
    'Paneer Stick': 'Crispy paneer skewers coated in crushed papad and green chilli rub.',
    'Veg Stick': 'Golden vegetable croquettes served on skewers with mint chutney.',
    'Harabara Kebab': 'Pan-fried patties made of minced spinach, green peas, and cottage cheese.',
    'Chilli Paneer': 'Cubes of cottage cheese tossed with bell peppers and chili soy sauce.',
    'Bread Cheese Roll': 'Crispy fried bread rolls stuffed with spiced vegetables and cheese.',
    'Irani Samosa': 'Crispy mini triangular samosas filled with spiced onion and poha.',
    'Corn Samosa': 'Crispy pastry triangles stuffed with spiced sweet corn and coriander.',
    'Swiss Roll': 'Savory pinwheel pastry filled with melted cheese and bell peppers.',
    'Mini Samosa': 'Bite-sized flaky samosas filled with potato and pea masala.',
    'Corn Pakoda': 'Sweet corn fritters dipped in spiced gram flour and fried crisp.',
    'Veg Spring Roll': 'Thin crispy pastry rolls packed with wok-tossed julienned vegetables.',
    'Cheese Balls': 'Crispy golden spheres with a molten melted cheese core.',
    'Paneer Malai Kabab': 'Soft cottage cheese marinated in cream, cashew paste, and cardamom.',

    'Mutton Dum Biryani': 'Long-grain basmati rice and marinated lamb slow-cooked under sealed dum over hot coals.',
    'Chicken Dum Biryani': 'Fragrant saffron basmati rice layered with juicy chicken and herbs cooked under sealed dum.',
    'Nalli Ghost Biryani': 'Royal biryani featuring slow-braised lamb shanks and spiced basmati rice.',
    'Egg Biryani': 'Fragrant basmati rice cooked with boiled eggs and caramelized onion gravy.',
    'Prawns Biryani': 'Juicy prawns layered with spiced basmati rice and mint coriander herbs.',
    'Rajugari Kodi Pulav': 'Rich Andhra-style chicken pulav cooked with pure ghee and whole spices.',
    'Chitti Royyala Pulav': 'Flavorful pulav cooked with small sweet prawns, cashew nuts, and spices.',
    'Kodi Pulav': 'Traditional Telugu country chicken pulav cooked with herbs and spices.',
    'Prawns Pulav': 'Fragrant rice cooked with prawns, coconut milk, and green chillies.',

    'Chicken 65': 'Iconic fried chicken morsels tossed in yoghurt, curry leaves, and chilli garlic emulsion.',
    'Chilli Chicken': 'Crispy chicken cubes wok-tossed with capsicum, onions, and soy chilli sauce.',
    'Chicken Manchurian': 'Crispy chicken nuggets simmered in a garlic soy ginger glaze.',
    'Chicken Drumsticks': 'Juicy chicken drumsticks fried crisp and served with spicy dip.',
    'Chicken Tikka': 'Clay-oven roasted chicken chunks marinated in yoghurt and tikka spices.',
    'Chicken Malai Kebab': 'Tender chicken skewers marinated in clotted cream, cashews, and green cardamom.',
    'Chicken Garlic Kebab': 'Chargrilled chicken skewers infused with roasted garlic and green herbs.',
    'Chicken Reshmi Kebab': 'Silky chicken kebabs coated in egg white batter and mild spices.',
    'Chicken Hariyali Kebab': 'Juicy chicken kebabs marinated in fresh mint, coriander, and spinach paste.',
    'Chicken Pakoda': 'Deep-fried chicken fritters seasoned with carom seeds and green chillies.',
    'Pepper Chicken': 'South Indian stir-fried chicken tossed with freshly crushed black pepper.',
    'Chicken Majestic': 'Thin strips of chicken tossed in yoghurt, garlic, soy, and curry leaves.',
    'Chicken Sweet-N-Sour': 'Crispy chicken tossed in a tangy pineapple tomato glaze.',
    'Chicken Kali Mirchi Kebab': 'Juicy chicken skewers marinated in crushed black peppercorns and yoghurt.',
    'Chicken Seekh Kebab': 'Minced chicken skewers seasoned with mint and coriander, grilled in tandoor.',
    'Schezwan Chicken': 'Spicy wok-tossed chicken in fiery Schezwan chilli pepper sauce.',
    'Chicken Satay': 'Grilled chicken skewers served with a rich peanut dip.',
    'Grilled Chicken Boneless': 'Tender boneless chicken breasts grilled with herb butter and black pepper.',
    'Chicken in Olive Sauce': 'Pan-seared chicken breast cooked in a Mediterranean olive herb reduction.',
    'Chicken in Barbecue Sauce': 'Smoky grilled chicken tossed in sweet and tangy barbecue glaze.',
    'Chicken Afghani Kebab': 'Creamy chicken kebabs marinated in cashew paste and melon seeds.',
    'Chicken Spring Roll': 'Crispy rolls packed with wok-tossed minced chicken and vegetables.',
    'Chicken in Black Pepper': 'Succulent chicken stir-fried with crushed black pepper and bell peppers.',
    'Bhitani Chicken': 'Fiery Asian chicken starter tossed with green chillies and garlic.',
    'Cornflake Chicken': 'Crispy fried chicken strips coated in crunchy cornflake batter.',
    'Dragon Chicken': 'Thin chicken strips tossed with cashews, chili paste, and spring onions.',
    'Hunan Chicken': 'Wok-tossed chicken in spicy Hunan chilli paste and black beans.',
    'Chilli Chicken Pakoda': 'Crispy chicken fritters tossed in chilli sauce.',
    'Crispy Chilli Chicken': 'Double-fried crisp chicken strips tossed with red chillies.',
    'Chilli Chicken with Bone': 'Bone-in chicken pieces tossed in traditional spicy chilli sauce.',
    'Chicken 65 with Bone': 'Bone-in chicken fried crisp with curry leaves and yoghurt.',

    'Keema Samosa': 'Crispy triangular pastries stuffed with spiced minced mutton.',
    'Chilli Mutton': 'Tender mutton strips tossed with green chillies and soy sauce.',
    'Pepper Mutton': 'Dry-fried mutton cubes tossed with crushed black pepper and curry leaves.',
    'Keema Balls': 'Crispy deep-fried meatballs made of spiced minced mutton.',
    'Mutton Shami Kebab': 'Melt-in-mouth pan-fried patties made of ground mutton and chana dal.',
    'Seekh Kebab': 'Minced mutton skewers seasoned with herbs and grilled in tandoor.',
    'Mutton Fry (Boneless)': 'Pan-roasted boneless mutton morsels cooked with Andhra spice mix.',
    'Boti Chana Fry': 'Pan-roasted mutton boti stir-fried with roasted chana dal and spices.',
    'Pathar-Ka-Gosht': 'Succulent lamb strips seared on a heated granite stone slab.',
    'Nalgonda Mutton Fry': 'Fiery Telangana-style mutton fry cooked with green chillies and garlic.',
    'Mutton Fry Andhra Style': 'Spicy mutton fry cooked with roasted poppy seeds and coconut.',
    'Mutton Chops': 'Tender lamb chops grilled with aromatic spices.',

    'Fish Fry': 'Crispy shallow-fried fish fillets coated in red chilli turmeric paste.',
    'Finger Fish': 'Crispy batter-fried fish strips served with tartar sauce.',
    'Apollo Fish': 'Boneless fish fillets tossed in yoghurt, curry leaves, and green chillies.',
    'Ginger Fish': 'Fish fillets tossed in a zesty ginger soy reduction.',
    'Fish Tikka': 'Clay-oven grilled fish cubes marinated in mustard oil and spices.',
    'Grilled Fish': 'Pan-seared fish fillets seasoned with lemon and herbs.',
    'Fish Majestic': 'Crispy fish strips tossed in a garlic yoghurt sauce.',
    'Loose Prawns': 'Crispy batter-fried prawns tossed with spring onions and pepper.',
    'Chilli Prawns': 'Juicy prawns wok-tossed with green chillies and capsicum.',
    'Golden Fried Prawns': 'Deep-fried prawns in a golden crisp batter.',
    'Prawns Pakoda': 'Crispy prawn fritters seasoned with green chillies.',
    'Ginger Prawns': 'Prawns wok-tossed with minced ginger and soy glaze.',
    'Grilled Prawns': 'Jumbo prawns grilled with garlic herb butter.',
    'Royyala Vepudu': 'Spicy Andhra-style dry prawn fry with coconut and spices.',
    'Pepper Prawns': 'Juicy prawns tossed with black pepper and curry leaves.',
    'Schezwan Prawns': 'Prawns stir-fried in hot Schezwan chilli pepper sauce.',
    'Butter Garlic Prawns': 'Prawns sauteed in garlic butter and parsley.',

    'Telangana Mutton Curry': 'Slow-cooked regional mutton curry seasoned with roasted coriander and chillies.',
    'Mutton Kurma': 'Rich mutton curry simmered in a cashew and poppy seed gravy.',
    'Mutton Masala': 'Classic mutton curry cooked with onions, tomatoes, and whole spices.',
    'Mutton Pasanda': 'Tender flattened mutton steaks cooked in a rich almond cream gravy.',
    'Mutton Roganjosh': 'Traditional Kashmiri lamb curry flavored with alkanet root and fennel.',
    'Gongura Mutton': 'Fiery mutton curry cooked with sour sorrel leaves and spices.',
    'Liver Fry': 'Pan-roasted mutton liver tossed with black pepper and onions.',
    'Nalgonda Mutton': 'Fiery Telangana-style mutton curry cooked with fresh green chillies.',
    'Mutton Dalcha': 'Slow-cooked lentil and mutton stew flavored with bottle gourd and spices.',
    'Boti Dalcha': 'Lentil stew cooked with mutton boti and aromatic herbs.',
    'Talakaya Kura': 'Traditional rustic goat head curry cooked with Telangana spices.',

    'Gulab Jamun': 'Soft fried milk solid dumplings soaked in cardamom sugar syrup.',
    'Kala Jamun': 'Dark fried jamuns with a rich khoya core, soaked in rose syrup.',
    'Badusha': 'Flaky golden sweet fried pastry dipped in sugar glaze.',
    'Motichur Laddu': 'Sweet spheres made of tiny fried gram flour pearls and ghee.',
    'Boondi Laddu': 'Traditional sweet laddu made of spiced boondi pearls and cardamom.',
    'Rava Laddu': 'Sweet roasted semolina balls flavoured with ghee and dry fruits.',
    'Mysore Pak': 'Rich melt-in-mouth sweet made of chickpea flour, sugar, and ghee.',
    'Milk Mysore Pak': 'Creamy variation of Mysore pak enriched with condensed milk.',
    'Kaja': 'Flaky layered sweet pastry soaked in sugar syrup.',
    'Madatha Kaja': 'Traditional folded layered sweet pastry from Andhra.',
    'Kakinada Kaja': 'Juicy stuffed sweet pastry soaked in cardamom syrup.',
    'Jhangri': 'Crispy rosette sweet made of urad dal batter soaked in syrup.',
    'Mini Kaja': 'Bite-sized flaky sweet kajas soaked in saffron syrup.',
    'Kesar Jalebi': 'Crispy fried spiral sweet soaked in saffron sugar syrup.',
    'Mini Jalebi': 'Bite-sized crisp jalebi spirals served hot.',
    'Dry Fruit Barfi': 'Rich fudge made of dates, figs, cashews, and almonds.',
    'Kaju Barfi': 'Classic cashew fudge cut into silver diamond shapes.',
    'Kaju Katli': 'Thin diamond-shaped cashew fudge finished with edible silver leaf.',
    'Malai Roll': 'Creamy milk fudge rolls stuffed with pistachio paste.',
    'Anjeer Roll': 'Sweet fig rolls filled with chopped dry fruits.',
    'Rasgulla': 'Spongy chhana balls soaked in clear sugar syrup.',
    'Angoori Rasgulla': 'Miniature spongy rasgulla balls served chilled.',
    'Bobbatlu': 'Sweet handcrafted flatbread stuffed with lentil jaggery paste.',
    'Poornam Boorelu': 'Fried rice-batter spheres stuffed with sweet chana dal jaggery paste.',
    'Ariselu': 'Traditional fried rice-flour and jaggery sweet topped with sesame.',
    'Pan Petha': 'Translucent ash gourd sweet flavoured with betel leaf syrup.',
    'Chocolate Barfi': 'Layered fudge made of milk solids and cocoa.',
    'Fruit Salad (Custard)': 'Fresh seasonal fruits folded into chilled vanilla custard.',
    'Kaddu-Ki-Kheer': 'Hyderabadi dessert made of grated bottle gourd, milk, and khoya.',
    'Kaddu-Ki-Halwa': 'Rich bottle gourd halwa cooked with ghee, milk, and cashews.',
    'Carrot Halwa': 'Warm slow-cooked carrot pudding with ghee, milk, and nuts.',
    'Double Ka Meetha': 'Fried bread croutons soaked in saffron rabri and silver leaf.',
    'Phirni': 'Chilled ground rice pudding flavoured with saffron and cardamom.',
    'Apricot Delight': 'Layered dessert of apricot stew, sponge cake, and cream.',
    'Chekkara Pongali': 'Sweet rice pudding cooked with jaggery, ghee, and cashew nuts.',
    'Tava Milai': 'Warm sweet milk reduction served on a hot griddle.',
    'Tava Jamun': 'Hot gulab jamun served on a griddle with rabri.',
    'Rabdi with Jalebi': 'Crispy hot jalebis paired with thick chilled rabdi.',
    'Mango Rabdi': 'Thick condensed milk sweet flavoured with fresh mango pulp.',
    'Dry Fruit Rabdi': 'Rich condensed milk dessert studded with almonds and pistachios.',
    'Fruit Rabdi': 'Chilled rabdi folded with fresh seasonal fruit cubes.',
    'Angoori Rasmalai': 'Mini chhana balls soaked in saffron cardamom milk.',
    'Litchi Gulla': 'Spongy sweet balls infused with fresh litchi syrup.',
    'Hot Kalakand': 'Warm grainy milk cake flavoured with cardamom.',
    'Fruit Halwa': 'Rich sweet halwa made of cooked mixed fruit pulp and ghee.',
    'Kaju Pistha Roll': 'Double-layered roll of cashew and pistachio fudge.',
    'Moongdal Halwa': 'Rich warm halwa made of yellow lentils, ghee, and nuts.',
    'Chocolate Roll': 'Sweet milk solid rolls filled with dark chocolate fudge.'
  };

  if (bespoke[dishName]) {
    return bespoke[dishName];
  }

  // Fallback pattern generator based on category & dish name
  if (category.includes('CURRY') || category.includes('CURRIES')) {
    return `Authentic ${dishName.toLowerCase()} simmered in a fragrant spice gravy of onions, tomatoes, and green herbs.`;
  }
  if (category.includes('RICE') || category.includes('PULAV') || category.includes('BIRYANI')) {
    return `Fragrant long-grain rice cooked with ${dishName.toLowerCase()} and aromatic Deccani spices.`;
  }
  if (category.includes('SNACK') || category.includes('HOT')) {
    return `Crispy, hand-crafted starter of ${dishName.toLowerCase()} prepared fresh with authentic spices.`;
  }
  if (category.includes('FRY')) {
    return `Pan-roasted ${dishName.toLowerCase()} tossed with curry leaves, garlic, and freshly ground spices.`;
  }
  if (category.includes('DAL')) {
    return `Comforting lentil preparation featuring ${dishName.toLowerCase()} tempered with ghee and herbs.`;
  }
  if (category.includes('ROTI')) {
    return `Freshly baked Indian bread cooked on tawa or tandoor, perfect accompaniment for curries.`;
  }
  if (category.includes('PICKLE') || category.includes('CHUTNEY')) {
    return `Traditional homemade pickle or chutney prepared with authentic spices and fresh oil.`;
  }
  if (category.includes('SALAD')) {
    return `Fresh, crisp combination of ${dishName.toLowerCase()} with zesty house dressing.`;
  }
  if (category.includes('SWEET') || category.includes('ICE CREAM') || category.includes('BAKERY')) {
    return `Delightful traditional sweet specialty prepared with milk solids, nuts, and natural aromatics.`;
  }

  return `Traditional Paakashala specialty dish prepared fresh with authentic ingredients and regional spices.`;
};

// Build complete Master Item array
const buildMasterDatabase = (): CompleteMenuItem[] => {
  const master: CompleteMenuItem[] = [];

  const processCategory = (catDef: MenuCategoryDef) => {
    catDef.items.forEach((dishName) => {
      const slug = dishName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
      const desc = getCulinaryDescription(dishName, catDef.title);

      master.push({
        id: `${catDef.id}-${slug}`,
        name: dishName,
        diet: catDef.diet,
        category: catDef.title,
        description: desc,
        tags: [catDef.title, catDef.diet === 'veg' ? 'Vegetarian' : 'Non-Vegetarian']
      });
    });
  };

  VEG_CATEGORY_DEFS.forEach(processCategory);
  NONVEG_CATEGORY_DEFS.forEach(processCategory);

  return master;
};

export const MASTER_MENU_DATABASE: CompleteMenuItem[] = buildMasterDatabase();
