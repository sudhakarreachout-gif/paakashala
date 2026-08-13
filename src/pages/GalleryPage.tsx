import React, { useState } from 'react';
import { GALLERY_ITEMS } from '../data/gallery';
import { X, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';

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
    <div className="py-28 px-6 lg:px-16 bg-[#FAF7F0] text-[#1C1E21] space-y-16 animate-fade-in">
      
      {/* Header */}
      <div className="max-w-4xl mx-auto text-center space-y-4">
        <span className="text-xs font-sans font-semibold tracking-[0.3em] text-[#9E4731] uppercase block">
          EDITORIAL CULINARY ARCHIVE
        </span>
        <h1 className="font-serif text-5xl sm:text-7xl font-bold uppercase tracking-tight text-[#1C1E21]">
          VISUAL CULINARY GALLERY.
        </h1>
        <p className="text-base text-[#1C1E21]/80 font-sans max-w-2xl mx-auto">
          Moments captured across Hyderabad & Telangana celebrations — brass handis, live flame cooking, and royal banquets.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center justify-center gap-3 border-b border-[#E2D9C5] pb-6">
        {[
          { label: 'ALL IMAGES', value: 'all' },
          { label: 'FOOD & DISHES', value: 'food' },
          { label: 'LIVE COUNTERS', value: 'live' },
          { label: 'TRADITIONS', value: 'traditions' },
          { label: 'DESSERTS', value: 'desserts' }
        ].map((tab) => (
          <button
            key={tab.value}
            onClick={() => setActiveFilter(tab.value)}
            className={`text-xs font-sans font-semibold tracking-wider px-5 py-2.5 transition-all ${
              activeFilter === tab.value
                ? 'bg-[#12291D] text-[#FAF7F0]'
                : 'bg-[#F3ECE1] text-[#1C1E21]/75 hover:text-[#1C1E21] border border-[#E2D9C5]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Asymmetric Masonry Grid */}
      <div className="max-w-7xl mx-auto columns-1 sm:columns-2 lg:columns-3 gap-8 space-y-8">
        {filteredItems.map((item, index) => (
          <div
            key={item.id}
            onClick={() => openLightbox(index)}
            className="break-inside-avoid group relative overflow-hidden bg-[#F3ECE1] border border-[#E2D9C5] cursor-pointer hover:border-[#12291D] transition-all duration-500"
          >
            <img
              src={item.image}
              alt={item.title}
              className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1C1E21]/90 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-6 flex flex-col justify-end text-[#FAF7F0]">
              <span className="text-[10px] font-sans font-semibold text-[#A88C4B] uppercase">
                {item.category}
              </span>
              <h3 className="font-serif text-xl font-semibold text-[#FAF7F0] mt-1">
                {item.title}
              </h3>
              <p className="text-xs text-[#FAF7F0]/80 line-clamp-2 mt-1 font-sans">
                {item.caption}
              </p>
              <div className="pt-2 text-[10px] font-sans font-semibold text-[#A88C4B] flex items-center">
                <Maximize2 className="w-3 h-3 mr-1" />
                CLICK FOR FULLSCREEN
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox Modal */}
      {selectedImageIndex !== null && (
        <div className="fixed inset-0 z-50 bg-[#1C1E21]/95 backdrop-blur-md flex items-center justify-center p-4 animate-fade-in">
          <button
            onClick={closeLightbox}
            className="absolute top-6 right-6 text-[#FAF7F0] hover:text-[#A88C4B] p-3 rounded-full bg-black/40 backdrop-blur-md transition-colors"
          >
            <X className="w-7 h-7" />
          </button>

          <button
            onClick={prevImage}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-[#FAF7F0] hover:text-[#A88C4B] p-3 rounded-full bg-black/40 backdrop-blur-md transition-colors"
          >
            <ChevronLeft className="w-8 h-8" />
          </button>

          <button
            onClick={nextImage}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-[#FAF7F0] hover:text-[#A88C4B] p-3 rounded-full bg-black/40 backdrop-blur-md transition-colors"
          >
            <ChevronRight className="w-8 h-8" />
          </button>

          <div className="max-w-4xl max-h-[85vh] flex flex-col items-center">
            <img
              src={filteredItems[selectedImageIndex].image}
              alt={filteredItems[selectedImageIndex].title}
              className="max-h-[70vh] w-auto object-contain border border-[#444] shadow-2xl"
            />
            <div className="mt-4 text-center space-y-1 max-w-lg text-[#FAF7F0]">
              <h3 className="font-serif text-2xl font-bold text-[#FAF7F0]">
                {filteredItems[selectedImageIndex].title}
              </h3>
              <p className="text-xs text-[#FAF7F0]/80 font-sans">
                {filteredItems[selectedImageIndex].caption}
              </p>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
