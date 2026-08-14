import React from 'react';
import { X, Plus, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useEnquiry } from '../context/EnquiryContext';

export const FoodDetailDrawer: React.FC = () => {
  const { activeDrawerItem, closeDrawerItem, addItem, removeItem, isItemAdded, openEnquiryModal } = useEnquiry();

  const added = activeDrawerItem ? isItemAdded(activeDrawerItem.id) : false;

  return (
    <AnimatePresence>
      {activeDrawerItem && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          {/* Overlay Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-[#151513]/80 backdrop-blur-xs transition-opacity"
            onClick={closeDrawerItem}
          />

          <div className="fixed inset-y-0 right-0 max-w-full flex pl-6 sm:pl-10">
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: '0%' }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="w-screen max-w-md bg-[#F5F0E6] border-l border-[#151513]/15 text-[#151513] shadow-2xl flex flex-col justify-between"
            >
              
              {/* Header & Image */}
              <div className="overflow-y-auto flex-1">
                <div className="relative h-64 sm:h-72 w-full bg-[#E8DDC9]">
                  <img
                    src={activeDrawerItem.image}
                    alt={activeDrawerItem.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#F5F0E6] via-transparent to-black/30" />
                  
                  <button
                    onClick={closeDrawerItem}
                    className="absolute top-4 right-4 bg-[#F5F0E6]/90 text-[#151513] hover:text-[#A88A4A] p-2 rounded-full shadow-md transition-colors"
                    aria-label="Close Drawer"
                  >
                    <X className="w-5 h-5" />
                  </button>

                  <div className="absolute bottom-4 left-6 right-6">
                    <div className="flex items-center space-x-2 mb-1">
                      <span
                        className={`inline-block w-2.5 h-2.5 rounded-full ${
                          activeDrawerItem.diet === 'veg' ? 'bg-emerald-700' : 'bg-rose-800'
                        }`}
                      />
                      <span className="text-[10px] font-sans font-semibold tracking-widest text-[#A88A4A] uppercase">
                        {activeDrawerItem.cuisine} • {activeDrawerItem.diet}
                      </span>
                    </div>
                    <h3 className="font-serif text-2xl sm:text-3xl font-bold leading-tight text-[#151513]">
                      {activeDrawerItem.name}
                    </h3>
                    {activeDrawerItem.teluguName && (
                      <p className="text-sm font-serif text-[#A88A4A] mt-0.5 font-normal">
                        {activeDrawerItem.teluguName}
                      </p>
                    )}
                  </div>
                </div>

                {/* Content body */}
                <div className="p-6 space-y-6">
                  {/* Tags */}
                  <div className="flex flex-wrap gap-2">
                    {activeDrawerItem.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="text-[10px] font-sans font-medium tracking-wider uppercase px-2.5 py-1 bg-[#E8DDC9]/50 border border-[#151513]/15 text-[#0B261C] rounded-xs"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Description */}
                  <div className="space-y-2">
                    <h4 className="text-[10px] font-sans font-semibold tracking-widest text-[#A88A4A] uppercase">
                      Culinary Description
                    </h4>
                    <p className="text-sm text-[#151513]/85 leading-relaxed font-sans font-light">
                      {activeDrawerItem.description}
                    </p>
                  </div>

                  {/* Suitable Occasions */}
                  {activeDrawerItem.occasions && activeDrawerItem.occasions.length > 0 && (
                    <div className="space-y-2">
                      <h4 className="text-[10px] font-sans font-semibold tracking-widest text-[#A88A4A] uppercase">
                        Recommended Occasions
                      </h4>
                      <ul className="text-xs text-[#151513]/80 space-y-1.5 list-disc list-inside font-sans font-light">
                        {activeDrawerItem.occasions.map((occ, i) => (
                          <li key={i}>{occ}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Quality & Craft pledge */}
                  <div className="p-4 bg-[#E8DDC9]/50 border border-[#151513]/15 flex items-start space-x-3 rounded-xs">
                    <p className="text-xs text-[#151513]/75 leading-relaxed font-sans font-light">
                      Handcrafted with authentic Deccani & Telangana spices. Prepared fresh on the event day by master cooks.
                    </p>
                  </div>
                </div>
              </div>

              {/* Drawer Footer Actions */}
              <div className="p-6 bg-[#E8DDC9]/60 border-t border-[#151513]/15 space-y-3">
                <button
                  onClick={() => {
                    if (added) {
                      removeItem(activeDrawerItem.id);
                    } else {
                      addItem(activeDrawerItem);
                    }
                  }}
                  className={`w-full py-3.5 px-4 font-semibold text-xs tracking-widest uppercase transition-all duration-300 flex items-center justify-center border rounded-xs ${
                    added
                      ? 'bg-[#0B261C] border-[#0B261C] text-[#F5F0E6]'
                      : 'bg-[#0B261C] hover:bg-[#123A2B] text-[#F5F0E6] border-[#0B261C]'
                  }`}
                >
                  {added ? (
                    <>
                      <Check className="w-4 h-4 mr-2 text-[#A88A4A]" />
                      ADDED TO ENQUIRY (REMOVE)
                    </>
                  ) : (
                    <>
                      <Plus className="w-4 h-4 mr-2" />
                      ADD TO MY ENQUIRY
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
