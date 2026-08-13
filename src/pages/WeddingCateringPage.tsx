import React from 'react';
import { ArrowRight, Heart } from 'lucide-react';

import { useEnquiry } from '../context/EnquiryContext';

export const WeddingCateringPage: React.FC = () => {
  const { openEnquiryModal } = useEnquiry();

  return (
    <div className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 animate-fade-in">
      
      {/* Hero */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#16161e] border border-[#c5a059]/40">
          <Heart className="w-3.5 h-3.5 text-[#c5a059]" />
          <span className="text-[10px] font-mono tracking-widest text-[#c5a059] uppercase">
            LUXURY WEDDING CATERING
          </span>
        </div>
        <h1 className="font-serif text-4xl sm:text-6xl font-bold text-[#fbf7ee]">
          Weddings & Receptions
        </h1>
        <p className="text-base text-[#ede7de]/80 font-sans">
          From grand Telugu Pelli banana leaf feasts to opulent Hyderabadi Nikah & Walima banquets across Hyderabad.
        </p>
      </div>

      <div className="relative h-96 rounded-sm overflow-hidden border border-[#23232f]">
        <img
          src="/images/hero_hyderabad_feast.png"
          alt="Wedding Feast"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0b0b0d] via-transparent to-transparent" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="p-8 bg-[#121217] border border-[#23232f] rounded-sm space-y-3">
          <h3 className="font-serif text-2xl font-bold text-[#c5a059]">
            The Telugu Pelli Feast
          </h3>
          <p className="text-xs text-[#ede7de]/75 leading-relaxed">
            Sacred banana leaf service with Mudda Pappu, Mamidikaya Pappu, Pachi Pulusu, Gutti Vankaya, and Nethi Bobbatlu.
          </p>
        </div>

        <div className="p-8 bg-[#121217] border border-[#23232f] rounded-sm space-y-3">
          <h3 className="font-serif text-2xl font-bold text-[#c5a059]">
            Royal Nikah & Walima
          </h3>
          <p className="text-xs text-[#ede7de]/75 leading-relaxed">
            Coal-dum Mutton Biryani, Mutton Marag broth, Pathar Ka Gosht live grill, Sheermal, and Qubani Ka Meetha.
          </p>
        </div>

        <div className="p-8 bg-[#121217] border border-[#23232f] rounded-sm space-y-3">
          <h3 className="font-serif text-2xl font-bold text-[#c5a059]">
            Sangeet & Live Counters
          </h3>
          <p className="text-xs text-[#ede7de]/75 leading-relaxed">
            Interactive live Dosa, Banarasi Chaat, Pani Puri hub, Kebabs, and artisan dessert counter.
          </p>
        </div>
      </div>

      <div className="text-center pt-6">
        <button
          onClick={() => openEnquiryModal('Wedding & Reception')}
          className="bg-[#c5a059] hover:bg-[#d4af66] text-[#0b0b0d] font-semibold px-8 py-4 rounded-sm text-xs tracking-widest uppercase inline-flex items-center"
        >
          <span>PLAN YOUR WEDDING MENU</span>
          <ArrowRight className="w-4 h-4 ml-2" />
        </button>
      </div>

    </div>
  );
};
