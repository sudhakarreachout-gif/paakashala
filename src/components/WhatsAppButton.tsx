import React from 'react';
import { MessageCircle } from 'lucide-react';
import { useEnquiry } from '../context/EnquiryContext';

export const WhatsAppButton: React.FC = () => {
  const { selectedItems } = useEnquiry();

  const getWhatsAppLink = () => {
    let message = "Hi Paakashala Caterers! I'd like to enquire about catering for my upcoming celebration in Hyderabad.";
    if (selectedItems.length > 0) {
      message += `\n\nI have selected these dishes on your website: ${selectedItems.map((i) => i.name).join(', ')}`;
    }
    return `https://wa.me/919876543210?text=${encodeURIComponent(message)}`;
  };

  return (
    <a
      href={getWhatsAppLink()}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-20 right-5 sm:bottom-8 sm:right-8 z-40 bg-[#102A1D] text-[#F4EFE4] hover:bg-[#163827] p-3 sm:px-4 sm:py-3 shadow-2xl flex items-center space-x-2 transition-all duration-300 transform hover:scale-105 border border-[#A88952]/50 rounded-xs"
      aria-label="Connect on WhatsApp"
    >
      <MessageCircle className="w-4 h-4 fill-current text-[#25D366]" />
      <span className="hidden sm:inline-block font-sans font-semibold text-[11px] tracking-widest uppercase">
        Plan Your Feast
      </span>
      {selectedItems.length > 0 && (
        <span className="bg-[#A88952] text-[#111315] text-[9px] font-bold px-1.5 py-0.5 rounded-xs">
          {selectedItems.length}
        </span>
      )}
    </a>
  );
};
