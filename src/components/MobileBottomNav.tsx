import React from 'react';
import { Phone, MessageCircle, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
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
    <motion.div
      initial={{ y: 12, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed bottom-4 left-3.5 right-3.5 z-40 lg:hidden mb-[env(safe-area-inset-bottom)]"
    >
      {/* Floating Royal Concierge Architectural Rail Surface */}
      <div className="bg-[#061A13]/95 backdrop-blur-lg border border-[#A88A4A]/35 rounded-xs shadow-2xl p-1.5 flex items-center justify-between">
        
        {/* Secondary Utilities (Call & WhatsApp) */}
        <div className="flex items-center space-x-1 sm:space-x-2">
          {/* Call */}
          <a
            href="tel:+919876543210"
            className="flex items-center space-x-1.5 px-2 py-1.5 sm:px-2.5 sm:py-2 text-[#F5F0E6]/85 hover:text-[#F5F0E6] transition-colors rounded-xs active:bg-[#0B261C]"
            aria-label="Call Paakashala Direct"
          >
            <Phone className="w-3.5 h-3.5 text-[#A88A4A] shrink-0" />
            <span className="text-[9px] font-sans font-medium tracking-[0.16em] uppercase text-[#F5F0E6]/90">
              CALL
            </span>
          </a>

          {/* Hairline Divider */}
          <div className="h-3.5 w-px bg-[#A88A4A]/25 shrink-0" />

          {/* WhatsApp */}
          <a
            href={getWhatsAppLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-1.5 px-2 py-1.5 sm:px-2.5 sm:py-2 text-[#F5F0E6]/85 hover:text-[#F5F0E6] transition-colors rounded-xs active:bg-[#0B261C]"
            aria-label="Chat on WhatsApp"
          >
            <MessageCircle className="w-3.5 h-3.5 text-[#25D366] fill-current shrink-0" />
            <span className="text-[9px] font-sans font-medium tracking-[0.16em] uppercase text-[#F5F0E6]/90">
              WHATSAPP
            </span>
          </a>
        </div>

        {/* Quiet Deccani Micro-Brass Divider Accent */}
        <span className="text-[8px] text-[#A88A4A]/40 select-none hidden sm:inline">◆</span>

        {/* Primary Hero Conversion CTA ("PLAN YOUR FEAST →") */}
        <button
          onClick={() => openEnquiryModal()}
          className="group relative flex items-center space-x-1.5 bg-[#A88A4A] hover:bg-[#B77A25] text-[#151513] font-semibold px-3.5 sm:px-4 py-2 text-[9px] font-sans tracking-[0.16em] uppercase transition-all duration-300 rounded-xs border border-[#A88A4A] shadow-md shrink-0 active:scale-[0.98]"
        >
          <span>PLAN YOUR FEAST</span>
          <ArrowRight className="w-3.5 h-3.5 text-[#151513] group-hover:translate-x-1 transition-transform duration-300" />
          
          {selectedItems.length > 0 && (
            <span className="absolute -top-1.5 -right-1 bg-[#061A13] text-[#F5F0E6] border border-[#A88A4A] text-[8px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
              {selectedItems.length}
            </span>
          )}
        </button>

      </div>
    </motion.div>
  );
};
