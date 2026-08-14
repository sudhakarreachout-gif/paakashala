import React, { useEffect } from 'react';
import { X, Plus, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useEnquiry } from '../context/EnquiryContext';

export const FoodDetailDrawer: React.FC = () => {
  const { activeDrawerItem, closeDrawerItem, addItem, removeItem, isItemAdded, openEnquiryModal } = useEnquiry();

  const added = activeDrawerItem ? isItemAdded(activeDrawerItem.id) : false;

  // Keyboard Escape listener & Body Scroll lock
  useEffect(() => {
    if (!activeDrawerItem) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeDrawerItem();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [activeDrawerItem, closeDrawerItem]);

  return (
    <AnimatePresence>
      {activeDrawerItem && (
        <div className="fixed inset-0 z-50 overflow-hidden" role="dialog" aria-modal="true" aria-labelledby="drawer-title">
          
          {/* Overlay Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="absolute inset-0 bg-[#061A13]/85 backdrop-blur-xs transition-opacity"
            onClick={closeDrawerItem}
          />

          {/* Side Drawer Panel (Typography-Driven, Zero Images) */}
          <div className="fixed inset-y-0 right-0 max-w-full flex pl-6 sm:pl-10">
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: '0%' }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              className="w-screen max-w-md bg-[#F5F0E6] border-l border-[#A88A4A]/30 text-[#151513] shadow-2xl flex flex-col justify-between"
            >
              
              {/* Header & Body Content */}
              <div className="overflow-y-auto flex-1 p-6 sm:p-8 space-y-6">
                
                {/* Top Close Button & Brand Eyebrow */}
                <div className="flex items-center justify-between border-b border-[#A88A4A]/25 pb-4">
                  <div className="flex items-center space-x-2">
                    <span className="text-[9px] font-sans font-semibold tracking-[0.3em] text-[#A88A4A] uppercase block">
                      PAAKASHALA CULINARY ARCHIVE
                    </span>
                  </div>

                  <button
                    onClick={closeDrawerItem}
                    className="text-[#151513]/70 hover:text-[#0B261C] p-1.5 rounded-xs transition-colors hover:bg-[#E8DDC9]/50"
                    aria-label="Close Inspection Panel"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Architectural Typography Dish Header */}
                <div className="space-y-3 pt-2">
                  <div className="flex items-center space-x-2">
                    <span
                      className={`inline-block w-2.5 h-2.5 rounded-full shrink-0 ${
                        activeDrawerItem.diet === 'veg' ? 'bg-emerald-700' : 'bg-rose-800'
                      }`}
                    />
                    <span className="text-[10px] font-sans font-semibold tracking-widest text-[#A88A4A] uppercase">
                      {activeDrawerItem.category || activeDrawerItem.cuisine || 'Cuisine Specialty'} • {activeDrawerItem.diet === 'veg' ? 'VEGETARIAN' : 'NON-VEGETARIAN'}
                    </span>
                  </div>

                  <h2 id="drawer-title" className="font-serif text-3xl sm:text-4xl font-bold leading-tight text-[#151513]">
                    {activeDrawerItem.name}
                  </h2>

                  {activeDrawerItem.teluguName && (
                    <p className="text-base font-serif text-[#A88A4A] font-normal">
                      ({activeDrawerItem.teluguName})
                    </p>
                  )}

                  {/* Micro-Brass Divider Accent */}
                  <div className="pt-2 flex items-center justify-center space-x-3 text-[#A88A4A]/50 text-xs">
                    <span className="h-px bg-[#A88A4A]/30 flex-1" />
                    <span>◆</span>
                    <span className="h-px bg-[#A88A4A]/30 flex-1" />
                  </div>
                </div>

                {/* Culinary Description */}
                <div className="space-y-2 pt-2">
                  <span className="text-[9px] font-sans font-semibold tracking-[0.25em] text-[#A88A4A] uppercase block">
                    CULINARY PROFILE
                  </span>
                  <p className="text-sm text-[#151513]/90 leading-relaxed font-sans font-light">
                    {activeDrawerItem.description || 'Authentic Paakashala specialty dish prepared fresh with authentic ingredients and regional spices.'}
                  </p>
                </div>

                {/* Category & Tags Badges */}
                {activeDrawerItem.tags && activeDrawerItem.tags.length > 0 && (
                  <div className="space-y-2 pt-2">
                    <span className="text-[9px] font-sans font-semibold tracking-[0.25em] text-[#A88A4A] uppercase block">
                      SELECTION CATEGORY
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {activeDrawerItem.tags.map((tag, idx) => (
                        <span
                          key={idx}
                          className="text-[9px] font-sans font-medium tracking-wider uppercase px-2.5 py-1 bg-[#E8DDC9]/60 border border-[#A88A4A]/30 text-[#0B261C] rounded-xs"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Quality & Craft Pledge Panel */}
                <div className="p-4 bg-[#E8DDC9]/50 border border-[#A88A4A]/30 rounded-xs space-y-1.5">
                  <span className="text-[9px] font-sans font-semibold tracking-[0.2em] text-[#0B261C] uppercase block">
                    PAAKASHALA CULINARY PROMISE
                  </span>
                  <p className="text-xs text-[#151513]/75 leading-relaxed font-sans font-light">
                    Handcrafted with authentic Deccani & Telangana spices. Prepared fresh on the celebration day by senior master cooks.
                  </p>
                </div>

              </div>

              {/* Drawer Footer Actions */}
              <div className="p-6 bg-[#E8DDC9]/70 border-t border-[#A88A4A]/30 space-y-3">
                <button
                  onClick={() => {
                    if (added) {
                      removeItem(activeDrawerItem.id);
                    } else {
                      addItem(activeDrawerItem);
                    }
                  }}
                  className={`w-full py-3 px-4 font-semibold text-xs tracking-[0.15em] uppercase transition-all duration-300 flex items-center justify-center border rounded-xs ${
                    added
                      ? 'bg-[#0B261C] border-[#0B261C] text-[#F5F0E6]'
                      : 'bg-[#0B261C] hover:bg-[#123A2B] text-[#F5F0E6] border-[#0B261C]'
                  }`}
                >
                  {added ? (
                    <>
                      <Check className="w-4 h-4 mr-2 text-[#A88A4A]" />
                      ADDED TO ENQUIRY MENU (REMOVE)
                    </>
                  ) : (
                    <>
                      <Plus className="w-4 h-4 mr-2" />
                      ADD TO MY ENQUIRY MENU
                    </>
                  )}
                </button>

                <button
                  onClick={() => {
                    if (!added) addItem(activeDrawerItem);
                    closeDrawerItem();
                    openEnquiryModal();
                  }}
                  className="w-full text-center text-xs font-sans text-[#A88A4A] hover:underline uppercase tracking-wider py-1 font-semibold block"
                >
                  PROCEED TO ENQUIRY FORM &rarr;
                </button>
              </div>

            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
};
