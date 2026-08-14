import React, { useState } from 'react';
import { Plus, Check, Search, ShoppingBag, Eye } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { FULL_MENU_DATABASE } from '../data/menus';
import { useEnquiry } from '../context/EnquiryContext';
import { HeritageFrame } from '../components/HeritageFrame';
import { RevealText } from '../components/RevealText';
import { HeritageDivider } from '../components/HeritageDivider';

export const MenusPage: React.FC = () => {
  const { openDrawerItem, addItem, isItemAdded, selectedItems, openEnquiryModal } = useEnquiry();

  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [hoveredItemId, setHoveredItemId] = useState<string | null>(null);

  const categories = [
    { label: 'ALL CUISINES', value: 'all' },
    { label: 'HYDERABADI & DECCANI', value: 'hyderabadi' },
    { label: 'TELANGANA HERITAGE', value: 'telangana' },
    { label: 'MODERN CELEBRATIONS', value: 'modern' },
    { label: 'ROYAL DESSERTS', value: 'dessert' }
  ];

  const filteredDishes = FULL_MENU_DATABASE.filter((item) => {
    const matchesCat = activeCategory === 'all' || item.cuisine === activeCategory;
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <div className="py-28 px-6 lg:px-16 bg-handmade-paper text-[#151513] min-h-screen space-y-14 relative selection:bg-[#A88A4A] selection:text-[#151513]">
      
      {/* Header */}
      <div className="max-w-4xl mx-auto text-center space-y-4 pt-4">
        <span className="text-[10px] font-sans font-semibold tracking-[0.4em] text-[#A88A4A] uppercase block">
          PHYSICAL MENU CATALOGUE
        </span>
        <RevealText type="clip" as="h1" className="font-serif text-5xl sm:text-7xl font-bold uppercase tracking-tight text-[#151513]">
          The Paakashala Menu.
        </RevealText>
        <p className="text-sm sm:text-base text-[#151513]/80 font-sans max-w-xl mx-auto font-light leading-relaxed">
          Crafted with authentic Deccani & Telangana recipes. Click any item to inspect culinary details and add directly to your event enquiry menu.
        </p>
        <HeritageDivider variant="brass" size="sm" />
      </div>

      {/* Category Tabs & Search Bar */}
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Search Input */}
        <div className="relative max-w-md mx-auto">
          <Search className="absolute left-3.5 top-3.5 w-4 h-4 text-[#151513]/40" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search dishes (e.g. Biryani, Haleem, Gongura)..."
            className="w-full bg-[#F5F0E6] border border-[#151513]/20 text-[#151513] pl-10 pr-4 py-3 text-xs font-sans focus:border-[#0B261C] focus:outline-none rounded-xs placeholder:text-[#151513]/40"
          />
        </div>

        {/* Category Navigation */}
        <div className="flex flex-wrap items-center justify-center gap-2 border-b border-[#151513]/15 pb-6">
          {categories.map((cat) => {
            const isActive = activeCategory === cat.value;
            return (
              <button
                key={cat.value}
                onClick={() => setActiveCategory(cat.value)}
                className={`relative text-xs font-sans font-semibold tracking-wider px-5 py-2.5 transition-colors border rounded-xs ${
                  isActive
                    ? 'border-[#0B261C] text-[#F5F0E6] bg-[#0B261C]'
                    : 'border-[#151513]/20 text-[#151513]/75 hover:text-[#151513] bg-[#F5F0E6] hover:border-[#151513]/40'
                }`}
              >
                {cat.label}
                {isActive && (
                  <motion.span
                    layoutId="activeCategoryBorder"
                    className="absolute inset-0 border border-[#A88A4A] pointer-events-none rounded-xs"
                    transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Items Floating Bar */}
      {selectedItems.length > 0 && (
        <div className="max-w-4xl mx-auto p-4 bg-[#0B261C] text-[#F5F0E6] shadow-2xl flex items-center justify-between border border-[#A88A4A]/40 rounded-xs animate-fade-in">
          <div className="flex items-center space-x-3">
            <ShoppingBag className="w-5 h-5 text-[#A88A4A]" />
            <span className="font-semibold text-xs tracking-wider uppercase font-sans">
              {selectedItems.length} dish{selectedItems.length > 1 ? 'es' : ''} added to your enquiry menu
            </span>
          </div>
          <button
            onClick={() => openEnquiryModal()}
            className="bg-[#F5F0E6] text-[#0B261C] hover:bg-[#E8DDC9] font-semibold px-4 py-2 text-xs tracking-widest uppercase transition-colors rounded-xs"
          >
            Proceed to Enquiry &rarr;
          </button>
        </div>
      )}

      {/* Physical Luxury Menu Layout */}
      <div className="max-w-5xl mx-auto py-6 space-y-10">
        
        {/* Sub-Header Frame */}
        <HeritageFrame innerPadding="p-5" className="text-center bg-[#F5F0E6]">
          <span className="font-serif text-2xl sm:text-3xl font-bold tracking-widest text-[#151513] block">
            PAAKASHALA CATERERS
          </span>
          <span className="text-[10px] font-sans font-semibold tracking-[0.35em] text-[#A88A4A] uppercase block mt-1">
            HYDERABAD & TELANGANA CULINARY SELECTION
          </span>
        </HeritageFrame>

        {/* Menu Items List with attached row hover interactions */}
        {filteredDishes.length > 0 ? (
          <div className="space-y-4">
            {filteredDishes.map((item) => {
              const added = isItemAdded(item.id);
              const isHovered = hoveredItemId === item.id;

              return (
                <motion.div
                  key={item.id}
                  layout
                  onMouseEnter={() => setHoveredItemId(item.id)}
                  onMouseLeave={() => setHoveredItemId(null)}
                  className={`group relative p-4 sm:p-5 border transition-all duration-300 rounded-xs space-y-2 ${
                    isHovered
                      ? 'border-[#A88A4A]/50 bg-[#E8DDC9]/40 shadow-sm'
                      : 'border-transparent hover:border-[#A88A4A]/30'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div
                      className="flex items-center space-x-3 cursor-pointer group-hover:translate-x-1 transition-transform duration-300"
                      onClick={() => openDrawerItem(item)}
                    >
                      <span
                        className={`w-2 h-2 rounded-full shrink-0 transition-colors duration-300 ${
                          item.diet === 'veg'
                            ? 'bg-emerald-700 group-hover:bg-[#A88A4A]'
                            : 'bg-rose-800 group-hover:bg-[#A88A4A]'
                        }`}
                      />
                      <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#151513] group-hover:text-[#A88A4A] transition-colors">
                        {item.name}
                      </h3>
                      {item.teluguName && (
                        <span className="font-serif text-sm text-[#A88A4A] font-normal hidden sm:inline">
                          ({item.teluguName})
                        </span>
                      )}
                    </div>

                    {/* Dot Leader */}
                    <div className="menu-leader hidden sm:block" />

                    {/* Attached Hover Thumbnail Preview */}
                    <AnimatePresence>
                      {isHovered && item.image && (
                        <motion.div
                          initial={{ opacity: 0, scale: 0.9, x: -8 }}
                          animate={{ opacity: 1, scale: 1, x: 0 }}
                          exit={{ opacity: 0, scale: 0.9, x: -8 }}
                          transition={{ duration: 0.25 }}
                          className="hidden md:flex items-center space-x-2 shrink-0 mr-3 overflow-hidden rounded-xs border border-[#A88A4A]/50 shadow-md bg-[#151513]"
                        >
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-16 h-12 object-cover"
                          />
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Action Controls */}
                    <div className="flex items-center space-x-4 shrink-0 pl-2">
                      <button
                        onClick={() => openDrawerItem(item)}
                        className="text-[11px] font-sans font-semibold text-[#151513]/70 group-hover:text-[#0B261C] group-hover:underline uppercase tracking-wider transition-colors inline-flex items-center"
                      >
                        <Eye className="w-3.5 h-3.5 mr-1 text-[#A88A4A]" />
                        Inspect
                      </button>

                      <button
                        onClick={() => addItem(item)}
                        className={`px-3 py-1 text-[11px] font-sans font-semibold uppercase tracking-wider transition-all border rounded-xs ${
                          added
                            ? 'bg-[#0B261C] border-[#0B261C] text-[#F5F0E6]'
                            : 'border-[#151513]/30 text-[#151513] hover:border-[#0B261C] hover:bg-[#0B261C] hover:text-[#F5F0E6]'
                        }`}
                      >
                        {added ? <Check className="w-3 h-3 inline mr-1" /> : <Plus className="w-3 h-3 inline mr-1" />}
                        {added ? 'Added' : 'Add'}
                      </button>
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-[#151513]/75 font-sans leading-relaxed pl-5 max-w-3xl font-light group-hover:text-[#151513] transition-colors">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        ) : (
          <div className="py-16 text-center space-y-3 bg-[#F5F0E6] border border-[#151513]/15">
            <h3 className="font-serif text-2xl text-[#151513]">
              "No dishes match your selected filter."
            </h3>
            <button
              onClick={() => {
                setActiveCategory('all');
                setSearchQuery('');
              }}
              className="text-xs font-sans font-semibold text-[#A88A4A] hover:underline uppercase tracking-widest"
            >
              Reset Filters &rarr;
            </button>
          </div>
        )}

      </div>

    </div>
  );
};
