export interface GalleryItem {
  id: string;
  title: string;
  category: 'weddings' | 'food' | 'live' | 'celebrations' | 'traditions' | 'desserts';
  image: string;
  caption: string;
  aspectRatio: 'vertical' | 'horizontal' | 'square';
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Hyderabadi Wedding Dum Biryani Handi',
    category: 'food',
    image: '/images/hero_hyderabad_feast.png',
    caption: 'Copper handis sealed with dough for authentic dum cooking at a 2000-guest Nikah reception.',
    aspectRatio: 'horizontal'
  },
  {
    id: 'gal-2',
    title: 'Telangana Traditional Banana Leaf Spread',
    category: 'traditions',
    image: '/images/telangana_banana_leaf_feast.png',
    caption: 'Authentic Telugu Pelli feast served on fresh green banana leaves with homemade ghee and pickles.',
    aspectRatio: 'vertical'
  },
  {
    id: 'gal-3',
    title: 'Plated Hyderabadi Dum Biryani',
    category: 'food',
    image: '/images/deccan_biryani_editorial.png',
    caption: 'Fragrant saffron rice, juicy mutton piece, barista onions and Mirchi Ka Salan.',
    aspectRatio: 'square'
  },
  {
    id: 'gal-4',
    title: 'Live Dosa Counter Experience',
    category: 'live',
    image: '/images/live_counter_dosa.png',
    caption: 'Artisanal paper dosas prepared sizzling hot live at a luxury Sangeet evening.',
    aspectRatio: 'horizontal'
  },
  {
    id: 'gal-5',
    title: 'Qubani & Double Ka Meetha',
    category: 'desserts',
    image: '/images/hyderabadi_desserts.png',
    caption: 'Slow-cooked stewed apricot dessert paired with saffron-infused Shahi Double Ka Meetha.',
    aspectRatio: 'square'
  },
  {
    id: 'gal-6',
    title: 'Culinary Craft & Spices',
    category: 'food',
    image: '/images/chef_dum_seal_craft.png',
    caption: 'Master chef garnishing hand-pounded spices, mint, and saffron before coal sealing.',
    aspectRatio: 'vertical'
  },
  {
    id: 'gal-7',
    title: 'Mutton Haleem & Marag Broth',
    category: 'food',
    image: '/images/mutton_haleem_marag.png',
    caption: 'Slow-pounded Mutton Haleem with barista onions paired with rich aromatic Marag broth.',
    aspectRatio: 'horizontal'
  }
];
