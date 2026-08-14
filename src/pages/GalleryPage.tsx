import React, { useState } from 'react';
import { GALLERY_ITEMS } from '../data/gallery';
import { X, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { RevealText } from '../components/RevealText';

export const GalleryPage: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(null);

  const filteredItems = GALLERY_ITEMS.filter(
    (item) => activeFilter === 'all' || item.category === activeFilter
  );

  const openLightbox = (index: number) => {
    setSelectedImageIndex(index);
  };

  const closeLightbox = () => {
    setSelectedImageIndex(null);
  };

  const nextImage = () => {
    if (selectedImageIndex !== null) {
      setSelectedImageIndex((selectedImageIndex + 1) % filteredItems.length);
    }
  };

  const prevImage = () => {
    if (selectedImageIndex !== null) {
      setSelectedImageIndex(
        (selectedImageIndex - 1 + filteredItems.length) % filteredItems.length
      );
    }
  };

  return (
    <div className="py-28 px-6 lg:px-16 bg-handmade-paper text-[#151513] space-y-16 relative selection:bg-[#A88A4A] selection:text-[#151513]">
      
      {/* Header */}
      <div className="max-w-4xl mx-auto text-center space-y-4 pt-4">
        <span className="text-[10px] font-sans font-semibold tracking-[0.4em] text-[#A88A4A] uppercase block">
          EDITORIAL CULINARY ARCHIVE
        </span>
        <RevealText type="clip" as="h1" className="font-serif text-5xl sm:text-7xl font-bold uppercase tracking-tight text-[#151513]">
          VISUAL CULINARY GALLERY.
        </RevealText>
        <p className="text-base text-[#151513]/80 font-sans max-w-2xl mx-auto font-light leading-relaxed">
          Moments captured across Hyderabad & Telangana celebrations — brass handis, live flame cooking, and royal banquets.
        </p>
      </div>

      {/* Category Tabs */}
      <div className="flex flex-wrap items-center justify-center gap-2 border-b border-[#151513]/15 pb-6">
        {[
          { label: 'ALL IMAGES', value: 'all' },
          { label: 'FOOD & DISHES', value: 'food' },
          { label: 'LIVE COUNTERS', value: 'live' },
          { label: 'TRADITIONS', value: 'traditions' },
          { label: 'DESSERTS', value: 'desserts' }
        ].map((tab) => {
          const isActive = activeFilter === tab.value;
          return (
            <button
              key={tab.value}
              onClick={() => setActiveFilter(tab.value)}
              className={`relative text-xs font-sans font-semibold tracking-wider px-5 py-2.5 transition-colors border rounded-xs ${
                isActive
                  ? 'bg-[#0B261C] text-[#F5F0E6] border-[#0B261C]'
                  : 'bg-[#F5F0E6] text-[#151513]/75 hover:text-[#151513] border-[#151513]/20'
              }`}
            >
              {tab.label}
              {isActive && (
                <motion.span
                  layoutId="galleryTabActive"
                  className="absolute inset-0 border border-[#A88A4A] pointer-events-none rounded-xs"
                  transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Asymmetric Masonry Grid */}
      <div className="max-w-7xl mx-auto columns-1 sm:columns-2 lg:columns-3 gap-8 space-y-8">
        {filteredItems.map((item, index) => (
          <motion.div
            key={item.id}
            layout
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => openLightbox(index)}
            className="break-inside-avoid group relative overflow-hidden bg-[#F5F0E6] border border-[#151513]/15 cursor-pointer hover:border-[#A88A4A] transition-all duration-500 rounded-xs shadow-xs"
          >
            <img
              src={item.image}
              alt={item.title}
              className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#151513]/90 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-6 flex flex-col justify-end text-[#F5F0E6]">
              <span className="text-[10px] font-sans font-semibold text-[#A88A4A] uppercase tracking-widest">
                {item.category}
              </span>
              <h3 className="font-serif text-xl font-semibold text-[#F5F0E6] mt-1">
                {item.title}
              </h3>
              <p className="text-xs text-[#F5F0E6]/80 line-clamp-2 mt-1 font-sans font-light">
                {item.caption}
              </p>
              <div className="pt-3 text-[10px] font-sans font-semibold text-[#A88A4A] flex items-center tracking-widest">
                <Maximize2 className="w-3 h-3 mr-1.5" />
                CLICK TO INSPECT
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImageIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#151513]/95 backdrop-blur-md flex items-center justify-center p-4"
          >
            <button
              onClick={closeLightbox}
              className="absolute top-6 right-6 text-[#F5F0E6] hover:text-[#A88A4A] p-3 rounded-full bg-black/40 backdrop-blur-md transition-colors"
            >
              <X className="w-7 h-7" />
            </button>

            <button
              onClick={prevImage}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-[#F5F0E6] hover:text-[#A88A4A] p-3 rounded-full bg-black/40 backdrop-blur-md transition-colors"
            >
              <ChevronLeft className="w-8 h-8" />
            </button>

            <button
              onClick={nextImage}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-[#F5F0E6] hover:text-[#A88A4A] p-3 rounded-full bg-black/40 backdrop-blur-md transition-colors"
            >
              <ChevronRight className="w-8 h-8" />
            </button>

            <div className="max-w-4xl max-h-[85vh] flex flex-col items-center">
              <img
                src={filteredItems[selectedImageIndex].image}
                alt={filteredItems[selectedImageIndex].title}
                className="max-h-[70vh] w-auto object-contain border border-[#A88A4A]/40 shadow-2xl"
              />
              <div className="mt-4 text-center space-y-1 max-w-lg text-[#F5F0E6]">
                <h3 className="font-serif text-2xl font-bold text-[#F5F0E6]">
                  {filteredItems[selectedImageIndex].title}
                </h3>
                <p className="text-xs text-[#F5F0E6]/80 font-sans font-light">
                  {filteredItems[selectedImageIndex].caption}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};
