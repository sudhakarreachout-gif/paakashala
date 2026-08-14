import React, { useState, useMemo } from 'react';
import { Search, ShoppingBag, Eye, Check, Plus } from 'lucide-react';
import { motion } from 'framer-motion';
import {
  MASTER_MENU_DATABASE,
  VEG_CATEGORY_DEFS,
  NONVEG_CATEGORY_DEFS,
  type CompleteMenuItem
} from '../data/fullMenuData';
import { useEnquiry } from '../context/EnquiryContext';
import { HeritageFrame } from '../components/HeritageFrame';
import { EditorialFrame } from '../components/EditorialFrame';
import { HeritageDivider } from '../components/HeritageDivider';
import { RevealText } from '../components/RevealText';

export const MenusPage: React.FC = () => {
  const { openDrawerItem, addItem, isItemAdded, selectedItems, openEnquiryModal } = useEnquiry();

  // Primary Dietary Filter: 'all' | 'veg' | 'non-veg'
  const [dietFilter, setDietFilter] = useState<'all' | 'veg' | 'non-veg'>('all');

  // Selected Sub-category filter (e.g., 'all' or 'BREAKFAST', 'CHICKEN CURRIES')
  const [activeCategory, setActiveCategory] = useState<string>('all');

  // Search query input
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Currently hovered dish for subtle line/preview effect
  const [, setHoveredItemId] = useState<string | null>(null);

  // Available categories based on active diet filter
  const availableCategoryDefs = useMemo(() => {
    if (dietFilter === 'veg') return VEG_CATEGORY_DEFS;
    if (dietFilter === 'non-veg') return NONVEG_CATEGORY_DEFS;
    return [...VEG_CATEGORY_DEFS, ...NONVEG_CATEGORY_DEFS];
  }, [dietFilter]);

  // Filtered master dishes
  const filteredDishes = useMemo(() => {
    return MASTER_MENU_DATABASE.filter((item) => {
      // Dietary filter
      if (dietFilter === 'veg' && item.diet !== 'veg') return false;
      if (dietFilter === 'non-veg' && item.diet !== 'non-veg') return false;

      // Sub-category filter
      if (activeCategory !== 'all' && item.category !== activeCategory) return false;

      // Search query filter
      if (searchQuery.trim() !== '') {
        const query = searchQuery.toLowerCase();
        const matchesName = item.name.toLowerCase().includes(query);
        const matchesCat = item.category.toLowerCase().includes(query);
        const matchesDesc = item.description ? item.description.toLowerCase().includes(query) : false;
        return matchesName || matchesCat || matchesDesc;
      }

      return true;
    });
  }, [dietFilter, activeCategory, searchQuery]);

  // Group filtered dishes by Category Name for chapter-like rendering
  const groupedDishes = useMemo(() => {
    const groups: { [catTitle: string]: CompleteMenuItem[] } = {};
    filteredDishes.forEach((dish) => {
      if (!groups[dish.category]) {
        groups[dish.category] = [];
      }
      groups[dish.category].push(dish);
    });
    return groups;
  }, [filteredDishes]);

  // Featured Spotlight Dishes
  const featuredSpotlight = useMemo(() => {
    return MASTER_MENU_DATABASE.filter((item) => item.image && item.description);
  }, []);

  return (
    <div className="py-28 px-6 lg:px-16 bg-handmade-paper text-[#151513] min-h-screen space-y-16 relative selection:bg-[#A88A4A] selection:text-[#151513]">
      
      {/* 1. EDITORIAL OPENING HEADER */}
      <div className="max-w-4xl mx-auto text-center space-y-5 pt-4">
        <span className="text-[10px] font-sans font-semibold tracking-[0.4em] text-[#A88A4A] uppercase block">
          THE PAAKASHALA REPERTOIRE
        </span>
        <RevealText type="clip" as="h1" className="font-serif text-5xl sm:text-7xl font-bold uppercase tracking-tight text-[#151513]">
          The Paakashala Menu.
        </RevealText>
        <p className="text-base sm:text-lg text-[#151513]/80 font-sans max-w-2xl mx-auto font-light leading-relaxed">
          "An extensive repertoire of Hyderabadi, Telangana, Deccani and contemporary culinary traditions."
        </p>
        <HeritageDivider variant="brass" size="sm" />
      </div>


      {/* 2. PRIMARY DIETARY FILTER & SEARCH SYSTEM */}
      <div className="max-w-4xl mx-auto space-y-8">
        
        {/* Primary Table Selector Tabs: ALL | VEGETARIAN | NON-VEGETARIAN */}
        <div className="flex items-center justify-center space-x-2 sm:space-x-4 border-b border-[#151513]/15 pb-4">
          {[
            { id: 'all', label: 'THE FULL REPERTOIRE' },
            { id: 'veg', label: 'THE VEGETARIAN TABLE' },
            { id: 'non-veg', label: 'THE NON-VEGETARIAN TABLE' }
          ].map((tab) => {
            const isActive = dietFilter === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  setDietFilter(tab.id as 'all' | 'veg' | 'non-veg');
                  setActiveCategory('all');
                }}
                className={`relative px-4 py-2.5 text-xs font-sans font-semibold tracking-[0.15em] uppercase transition-colors ${
                  isActive ? 'text-[#151513]' : 'text-[#151513]/50 hover:text-[#151513]'
                }`}
              >
                <span>{tab.label}</span>
                {isActive && (
                  <motion.div
                    layoutId="dietTabUnderline"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#A88A4A]"
                    transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Refined Search Input */}
        <div className="relative max-w-md mx-auto">
          <Search className="absolute left-4 top-3.5 w-4 h-4 text-[#A88A4A]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search the Paakashala table (e.g. Biryani, Haleem, Gongura)..."
            className="w-full bg-[#F5F0E6] border border-[#A88A4A]/30 text-[#151513] pl-11 pr-4 py-3 text-xs font-sans focus:border-[#0B261C] focus:outline-none rounded-xs placeholder:text-[#151513]/40 shadow-xs"
          />
        </div>

        {/* Sticky Secondary Category Horizontal Rail */}
        <div className="overflow-x-auto no-scrollbar py-2 flex items-center justify-start sm:justify-center space-x-2 border-b border-[#151513]/10">
          <button
            onClick={() => setActiveCategory('all')}
            className={`px-3.5 py-1.5 text-[10px] font-sans font-semibold tracking-wider uppercase transition-colors shrink-0 rounded-xs border ${
              activeCategory === 'all'
                ? 'bg-[#0B261C] text-[#F5F0E6] border-[#0B261C]'
                : 'border-[#151513]/15 text-[#151513]/70 hover:border-[#A88A4A] bg-[#F5F0E6]'
            }`}
          >
            ALL CHAPTERS ({filteredDishes.length})
          </button>
          
          {availableCategoryDefs.map((cat) => {
            const isCatActive = activeCategory === cat.title;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.title)}
                className={`px-3.5 py-1.5 text-[10px] font-sans font-semibold tracking-wider uppercase transition-colors shrink-0 rounded-xs border ${
                  isCatActive
                    ? 'bg-[#0B261C] text-[#F5F0E6] border-[#0B261C]'
                    : 'border-[#151513]/15 text-[#151513]/70 hover:border-[#A88A4A] bg-[#F5F0E6]'
                }`}
              >
                {cat.title}
              </button>
            );
          })}
        </div>

      </div>


      {/* 3. SELECTED ENQUIRY ITEMS FLOATING BAR */}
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


      {/* 4. FEATURED CULINARY SPOTLIGHT (EDITORS' SELECTION) */}
      {activeCategory === 'all' && searchQuery === '' && (
        <div className="max-w-5xl mx-auto space-y-8 pt-4">
          <div className="text-center space-y-2">
            <span className="text-[10px] font-sans font-semibold tracking-[0.35em] text-[#A88A4A] uppercase block">
              FLAGSHIP CULINARY CLASSICS
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#151513]">
              Featured Banquet Selections
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {featuredSpotlight.slice(0, 4).map((spot) => (
              <EditorialFrame key={spot.id} padding="p-5" className="bg-[#F5F0E6] space-y-4">
                {spot.image && (
                  <div className="overflow-hidden h-52 rounded-xs border border-[#151513]/15 cursor-pointer" onClick={() => openDrawerItem(spot as any)}>
                    <img src={spot.image} alt={spot.name} className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
                  </div>
                )}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[9px] font-sans font-semibold tracking-widest text-[#A88A4A] uppercase">
                      {spot.category}
                    </span>
                    <span className={`w-2 h-2 rounded-full ${spot.diet === 'veg' ? 'bg-emerald-700' : 'bg-rose-800'}`} />
                  </div>
                  <h3 className="font-serif text-2xl font-bold text-[#151513] hover:text-[#A88A4A] cursor-pointer transition-colors" onClick={() => openDrawerItem(spot as any)}>
                    {spot.name}
                  </h3>
                  {spot.description && (
                    <p className="text-xs text-[#151513]/75 font-sans font-light leading-relaxed">
                      {spot.description}
                    </p>
                  )}
                  <div className="pt-2 flex items-center justify-between">
                    <button onClick={() => openDrawerItem(spot as any)} className="text-[11px] font-sans font-semibold text-[#A88A4A] uppercase tracking-wider hover:underline flex items-center">
                      <Eye className="w-3.5 h-3.5 mr-1" />
                      Inspect Details
                    </button>
                    <button
                      onClick={() => addItem(spot as any)}
                      className={`px-3 py-1 text-[10px] font-sans font-semibold uppercase tracking-wider border rounded-xs ${
                        isItemAdded(spot.id)
                          ? 'bg-[#0B261C] border-[#0B261C] text-[#F5F0E6]'
                          : 'border-[#151513]/30 text-[#151513] hover:bg-[#0B261C] hover:text-[#F5F0E6]'
                      }`}
                    >
                      {isItemAdded(spot.id) ? 'Added' : '+ Add'}
                    </button>
                  </div>
                </div>
              </EditorialFrame>
            ))}
          </div>
        </div>
      )}


      {/* 5. PRINTED LUXURY MENU CATALOGUE (CHAPTER BY CHAPTER) */}
      <div className="max-w-5xl mx-auto space-y-16 pt-8 pb-16">
        
        {/* Header Architectural Frame */}
        <HeritageFrame innerPadding="p-6 text-center" className="bg-[#F5F0E6]">
          <span className="font-serif text-3xl sm:text-4xl font-bold tracking-widest text-[#151513] block">
            PAAKASHALA CATERERS
          </span>
          <span className="text-[10px] font-sans font-semibold tracking-[0.35em] text-[#A88A4A] uppercase block mt-1.5">
            HYDERABAD & TELANGANA CULINARY CATALOGUE • {filteredDishes.length} SELECTIONS
          </span>
        </HeritageFrame>

        {/* Grouped Category Chapters */}
        {Object.keys(groupedDishes).length > 0 ? (
          Object.keys(groupedDishes).map((catTitle) => {
            const dishesInCat = groupedDishes[catTitle];
            return (
              <div key={catTitle} className="space-y-6 pt-4">
                
                {/* Chapter Title */}
                <div className="flex items-center justify-between border-b border-[#A88A4A]/40 pb-3">
                  <div className="space-y-1">
                    <span className="text-[9px] font-sans font-semibold tracking-[0.3em] text-[#A88A4A] uppercase block">
                      CHAPTER SELECTION
                    </span>
                    <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#151513]">
                      {catTitle}
                    </h2>
                  </div>
                  <span className="text-xs font-sans font-medium text-[#151513]/60">
                    {dishesInCat.length} dish{dishesInCat.length > 1 ? 'es' : ''}
                  </span>
                </div>

                {/* Printed Menu Items List */}
                <div className="divide-y divide-[#151513]/10">
                  {dishesInCat.map((item) => {
                    const added = isItemAdded(item.id);

                    return (
                      <div
                        key={item.id}
                        onMouseEnter={() => setHoveredItemId(item.id)}
                        onMouseLeave={() => setHoveredItemId(null)}
                        className="py-3.5 px-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3 group hover:bg-[#E8DDC9]/30 transition-colors rounded-xs"
                      >
                        <div
                          className="flex items-start space-x-3 cursor-pointer group-hover:translate-x-1.5 transition-transform duration-300 flex-1"
                          onClick={() => openDrawerItem(item as any)}
                        >
                          <span
                            className={`w-2 h-2 rounded-full mt-2 shrink-0 ${
                              item.diet === 'veg' ? 'bg-emerald-700' : 'bg-rose-800'
                            }`}
                          />
                          <div className="space-y-1">
                            <h3 className="font-serif text-lg sm:text-xl font-bold text-[#151513] group-hover:text-[#A88A4A] transition-colors">
                              {item.name}
                            </h3>
                            {item.description && (
                              <p className="text-xs text-[#151513]/75 font-sans font-light leading-relaxed max-w-2xl">
                                {item.description}
                              </p>
                            )}
                          </div>
                        </div>

                        {/* Leader Dot (Desktop) */}
                        <div className="menu-leader hidden md:block" />

                        {/* Action Buttons */}
                        <div className="flex items-center space-x-3 shrink-0 self-end sm:self-center">
                          <button
                            onClick={() => openDrawerItem(item as any)}
                            className="text-[10px] font-sans font-semibold text-[#A88A4A] group-hover:text-[#0B261C] uppercase tracking-[0.14em] inline-flex items-center space-x-1 transition-colors"
                          >
                            <span>INSPECT</span>
                            <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
                          </button>

                          <button
                            onClick={() => addItem(item as any)}
                            className={`px-3 py-1 text-[10px] font-sans font-semibold uppercase tracking-wider transition-all border rounded-xs ${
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
                    );
                  })}
                </div>

              </div>
            );
          })
        ) : (
          <div className="py-20 text-center space-y-4 bg-[#F5F0E6] border border-[#151513]/15 p-8">
            <h3 className="font-serif text-3xl text-[#151513]">
              "No dishes match your selected filter."
            </h3>
            <p className="text-xs text-[#151513]/60 font-sans max-w-md mx-auto">
              Try adjusting your search term or switching to "THE FULL REPERTOIRE" to view all selections.
            </p>
            <button
              onClick={() => {
                setDietFilter('all');
                setActiveCategory('all');
                setSearchQuery('');
              }}
              className="text-xs font-sans font-semibold text-[#A88A4A] hover:underline uppercase tracking-widest block mx-auto pt-2"
            >
              Reset Filters &rarr;
            </button>
          </div>
        )}

      </div>

    </div>
  );
};
