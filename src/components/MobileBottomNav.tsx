import React from 'react';
import { Phone, MessageCircle, Calendar } from 'lucide-react';
import { useEnquiry } from '../context/EnquiryContext';

export const MobileBottomNav: React.FC = () => {
  const { openEnquiryModal, selectedItems } = useEnquiry();

  const getWhatsAppLink = () => {
    let message = "Hi Paakashala Caterers, I would like to enquire about catering for my celebration.";
    if (selectedItems.length > 0) {
      message += ` Selected menu items: ${selectedItems.map((i) => i.name).join(', ')}`;
    }
    return `https://wa.me/919876543210?text=${encodeURIComponent(message)}`;
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 lg:hidden bg-[#FAF7F0]/95 backdrop-blur-md border-t border-[#161311]/15 py-2 px-4 pb-[calc(0.5rem+env(safe-area-inset-bottom))] shadow-xl">
      <div className="grid grid-cols-3 gap-2 text-center">
        {/* Call Now */}
        <a
          href="tel:+919876543210"
          className="flex flex-col items-center justify-center py-2 px-2 bg-[#F4EFE4] text-[#161311] border border-[#161311]/15 transition-colors rounded-xs"
        >
          <Phone className="w-4 h-4 text-[#A88952] mb-1" />
          <span className="text-[10px] font-sans font-semibold tracking-wider uppercase">CALL NOW</span>
        </a>

        {/* WhatsApp */}
        <a
          href={getWhatsAppLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center py-2 px-2 bg-[#102A1D] text-[#F4EFE4] border border-[#102A1D] transition-colors rounded-xs"
        >
          <MessageCircle className="w-4 h-4 mb-1 fill-current text-[#25D366]" />
          <span className="text-[10px] font-sans font-semibold tracking-wider uppercase">WHATSAPP</span>
        </a>

        {/* Enquire */}
        <button
          onClick={() => openEnquiryModal()}
          className="flex flex-col items-center justify-center py-2 px-2 bg-[#A88952] text-[#111315] font-semibold transition-colors relative rounded-xs"
        >
          <Calendar className="w-4 h-4 mb-1" />
          <span className="text-[10px] font-sans tracking-wider uppercase">ENQUIRE</span>
          {selectedItems.length > 0 && (
            <span className="absolute -top-1 -right-1 bg-[#102A1D] text-[#F4EFE4] text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
              {selectedItems.length}
            </span>
          )}
        </button>
      </div>
    </div>
  );
};
