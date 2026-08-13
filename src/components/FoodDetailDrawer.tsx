import React from 'react';
import { X, Plus, Check } from 'lucide-react';
import { useEnquiry } from '../context/EnquiryContext';


export const FoodDetailDrawer: React.FC = () => {
  const { activeDrawerItem, closeDrawerItem, addItem, removeItem, isItemAdded, openEnquiryModal } = useEnquiry();

  if (!activeDrawerItem) return null;

  const added = isItemAdded(activeDrawerItem.id);

  return (
    <div className="fixed inset-0 z-50 overflow-hidden animate-fade-in">
      {/* Overlay Backdrop */}
      <div
        className="absolute inset-0 bg-[#1C1E21]/70 backdrop-blur-xs transition-opacity"
        onClick={closeDrawerItem}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-6 sm:pl-10">
        <div className="w-screen max-w-md bg-[#FAF7F0] border-l border-[#E2D9C5] text-[#1C1E21] shadow-2xl flex flex-col justify-between">
          
          {/* Header & Image */}
          <div className="overflow-y-auto flex-1">
            <div className="relative h-64 sm:h-72 w-full bg-[#E8E0D0]">
              <img
                src={activeDrawerItem.image}
                alt={activeDrawerItem.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#FAF7F0] via-transparent to-black/30" />
              
              <button
                onClick={closeDrawerItem}
                className="absolute top-4 right-4 bg-[#FAF7F0]/90 text-[#1C1E21] hover:text-[#9E4731] p-2 rounded-full shadow-md transition-colors"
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
                  <span className="text-[10px] font-sans font-semibold tracking-widest text-[#9E4731] uppercase">
                    {activeDrawerItem.cuisine} • {activeDrawerItem.diet}
                  </span>
                </div>
                <h3 className="font-serif text-2xl sm:text-3xl font-bold leading-tight text-[#1C1E21]">
                  {activeDrawerItem.name}
                </h3>
                {activeDrawerItem.teluguName && (
                  <p className="text-sm font-serif text-[#9E4731] mt-0.5">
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
                    className="text-[10px] font-sans font-medium tracking-wider uppercase px-2.5 py-1 bg-[#F3ECE1] border border-[#E2D9C5] text-[#12291D]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Description */}
              <div className="space-y-2">
                <h4 className="text-[10px] font-sans font-semibold tracking-widest text-[#9E4731] uppercase">
                  Culinary Description
                </h4>
                <p className="text-sm text-[#1C1E21]/85 leading-relaxed font-sans">
                  {activeDrawerItem.description}
                </p>
              </div>

              {/* Suitable Occasions */}
              {activeDrawerItem.occasions && activeDrawerItem.occasions.length > 0 && (
                <div className="space-y-2">
                  <h4 className="text-[10px] font-sans font-semibold tracking-widest text-[#9E4731] uppercase">
                    Recommended Occasions
                  </h4>
                  <ul className="text-xs text-[#1C1E21]/80 space-y-1.5 list-disc list-inside">
                    {activeDrawerItem.occasions.map((occ, i) => (
                      <li key={i}>{occ}</li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Quality & Craft pledge */}
              <div className="p-4 bg-[#F3ECE1] border border-[#E2D9C5] flex items-start space-x-3">
                <p className="text-xs text-[#1C1E21]/75 leading-relaxed font-sans">
                  Handcrafted with authentic Deccani & Telangana spices. Prepared fresh on the event day by master cooks.
                </p>
              </div>
            </div>
          </div>

          {/* Drawer Footer Actions */}
          <div className="p-6 bg-[#E8E0D0]/50 border-t border-[#E2D9C5] space-y-3">
            <button
              onClick={() => {
                if (added) {
                  removeItem(activeDrawerItem.id);
                } else {
                  addItem(activeDrawerItem);
                }
              }}
              className={`w-full py-3.5 px-4 font-semibold text-xs tracking-widest uppercase transition-all duration-300 flex items-center justify-center border ${
                added
                  ? 'bg-emerald-900 border-emerald-800 text-white'
                  : 'bg-[#12291D] hover:bg-[#193828] text-[#FAF7F0] border-[#12291D]'
              }`}
            >
              {added ? (
                <>
                  <Check className="w-4 h-4 mr-2 text-emerald-300" />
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
              className="w-full text-center text-xs font-sans text-[#9E4731] hover:underline uppercase tracking-wider py-1 font-semibold"
            >
              PROCEED TO ENQUIRY FORM &rarr;
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};
