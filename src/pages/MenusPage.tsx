import React, { useState } from 'react';
import { Plus, Check, Search, ShoppingBag } from 'lucide-react';
import { FULL_MENU_DATABASE, type MenuItem } from '../data/menus';
import { useEnquiry } from '../context/EnquiryContext';

export const MenusPage: React.FC = () => {
  const { openDrawerItem, addItem, isItemAdded, selectedItems, openEnquiryModal } = useEnquiry();

  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [hoveredDish, setHoveredDish] = useState<MenuItem | null>(null);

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
    <div className="py-28 px-6 lg:px-16 bg-[#FAF7F0] text-[#1C1E21] min-h-screen space-y-16 animate-fade-in relative selection:bg-[#9E4731] selection:text-[#FAF7F0]">
      
      {/* Header */}
      <div className="max-w-4xl mx-auto text-center space-y-4">
        <span className="text-[10px] font-sans font-semibold tracking-[0.3em] text-[#9E4731] uppercase block">
          PHYSICAL MENU CATALOGUE
        </span>
        <h1 className="font-serif text-5xl sm:text-7xl font-bold uppercase tracking-tight text-[#1C1E21]">
          The Paakashala Menu.
        </h1>
        <p className="text-sm sm:text-base text-[#1C1E21]/80 font-sans max-w-xl mx-auto">
          Crafted with authentic Deccani & Telangana recipes. Click any item to view culinary details and add directly to your event enquiry menu.
        </p>
      </div>

      {/* Category Tabs & Search Bar */}
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Search */}
        <div className="relative max-w-md mx-auto">
          <Search className="absolute left-3.5 top-3.5 w-4 h-4 text-[#1C1E21]/40" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search dishes (e.g. Biryani, Haleem, Gongura)..."
            className="w-full bg-[#F3ECE1] border border-[#E2D9C5] text-[#1C1E21] pl-10 pr-4 py-3 text-xs font-sans focus:border-[#12291D] focus:outline-none"
          />
        </div>

        {/* Category Navigation */}
        <div className="flex flex-wrap items-center justify-center gap-3 border-b border-[#E2D9C5] pb-6">
          {categories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setActiveCategory(cat.value)}
              className={`text-xs font-sans font-semibold tracking-wider px-5 py-2.5 transition-all ${
                activeCategory === cat.value
                  ? 'bg-[#12291D] text-[#FAF7F0]'
                  : 'bg-[#F3ECE1] text-[#1C1E21]/75 hover:text-[#1C1E21] border border-[#E2D9C5]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Selected Items Floating Bar */}
      {selectedItems.length > 0 && (
        <div className="max-w-4xl mx-auto p-4 bg-[#12291D] text-[#FAF7F0] shadow-xl flex items-center justify-between animate-fade-in">
          <div className="flex items-center space-x-3">
            <ShoppingBag className="w-5 h-5 text-[#A88C4B]" />
            <span className="font-semibold text-xs tracking-wider uppercase font-sans">
              {selectedItems.length} dish{selectedItems.length > 1 ? 'es' : ''} added to your enquiry menu
            </span>
          </div>
          <button
            onClick={() => openEnquiryModal()}
            className="bg-[#FAF7F0] text-[#12291D] hover:bg-[#F3ECE1] font-semibold px-4 py-2 text-xs tracking-widest uppercase transition-colors"
          >
            Proceed to Enquiry &rarr;
          </button>
        </div>
      )}

      {/* Physical Luxury Menu Layout (Unboxed, Breathing Naturally) */}
      <div className="max-w-5xl mx-auto py-8 space-y-12">
        
        {/* Menu Sub-Header */}
        <div className="text-center space-y-1 pb-6 border-b border-[#E2D9C5]">
          <span className="font-serif text-2xl sm:text-3xl font-bold tracking-widest text-[#1C1E21]">
            PAAKASHALA CATERERS
          </span>
          <span className="text-[10px] font-sans font-semibold tracking-[0.3em] text-[#9E4731] uppercase block">
            HYDERABAD & TELANGANA CULINARY SELECTION
          </span>
        </div>

        {/* Menu Items List */}
        {filteredDishes.length > 0 ? (
          <div className="space-y-10">
            {filteredDishes.map((item) => {
              const added = isItemAdded(item.id);
              return (
                <div
                  key={item.id}
                  className="space-y-2 group relative"
                  onMouseEnter={() => setHoveredDish(item)}
                  onMouseLeave={() => setHoveredDish(null)}
                >
                  <div className="flex items-baseline justify-between">
                    <div
                      className="flex items-center space-x-3 cursor-pointer"
                      onClick={() => openDrawerItem(item)}
                    >
                      <span
                        className={`w-2 h-2 rounded-full shrink-0 ${
                          item.diet === 'veg' ? 'bg-emerald-700' : 'bg-rose-800'
                        }`}
                      />
                      <h3 className="font-serif text-xl sm:text-3xl font-bold text-[#1C1E21] group-hover:text-[#9E4731] transition-colors">
                        {item.name}
                      </h3>
                      {item.teluguName && (
                        <span className="font-serif text-sm text-[#9E4731] font-normal hidden sm:inline">
                          ({item.teluguName})
                        </span>
                      )}
                    </div>

                    {/* Dot Leader */}
                    <div className="menu-leader hidden sm:block" />

                    {/* Actions */}
                    <div className="flex items-center space-x-4 shrink-0 pl-2">
                      <button
                        onClick={() => openDrawerItem(item)}
                        className="text-[11px] font-sans font-semibold text-[#12291D] hover:underline uppercase tracking-wider"
                      >
                        Inspect
                      </button>

                      <button
                        onClick={() => addItem(item)}
                        className={`px-3 py-1 text-[11px] font-sans font-semibold uppercase tracking-wider transition-all border ${
                          added
                            ? 'bg-emerald-800 border-emerald-800 text-white'
                            : 'border-[#1C1E21]/30 text-[#1C1E21] hover:border-[#12291D]'
                        }`}
                      >
                        {added ? <Check className="w-3 h-3 inline mr-1" /> : <Plus className="w-3 h-3 inline mr-1" />}
                        {added ? 'Added' : 'Add'}
                      </button>
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-[#1C1E21]/70 font-sans leading-relaxed pl-5 max-w-3xl">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="py-16 text-center space-y-3">
            <h3 className="font-serif text-2xl text-[#1C1E21]">
              "No dishes match your selected filter."
            </h3>
            <button
              onClick={() => {
                setActiveCategory('all');
                setSearchQuery('');
              }}
              className="text-xs font-sans font-semibold text-[#9E4731] hover:underline uppercase"
            >
              Reset Filters &rarr;
            </button>
          </div>
        )}

      </div>

      {/* Desktop Floating Hover Image Preview (180px) */}
      {hoveredDish && (
        <div className="hidden lg:block fixed bottom-12 right-12 z-30 w-52 h-36 bg-[#F3ECE1] border border-[#E2D9C5] shadow-2xl p-2 animate-fade-in pointer-events-none">
          <img
            src={hoveredDish.image}
            alt={hoveredDish.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute bottom-3 left-3 right-3 bg-[#1C1E21]/80 text-[#FAF7F0] p-1.5 text-center text-[10px] font-serif font-bold">
            {hoveredDish.name}
          </div>
        </div>
      )}

    </div>
  );
};
