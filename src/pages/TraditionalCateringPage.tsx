import React from 'react';
import { ArrowRight, Sun } from 'lucide-react';

import { useEnquiry } from '../context/EnquiryContext';

export const TraditionalCateringPage: React.FC = () => {
  const { openEnquiryModal } = useEnquiry();

  return (
    <div className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 animate-fade-in">
      
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#16161e] border border-[#c5a059]/40">
          <Sun className="w-3.5 h-3.5 text-[#c5a059]" />
          <span className="text-[10px] font-mono tracking-widest text-[#c5a059] uppercase">
            SACRED TRADITIONAL FEASTS
          </span>
        </div>
        <h1 className="font-serif text-4xl sm:text-6xl font-bold text-[#fbf7ee]">
          Gruhapravesham & Sacred Ceremonies
        </h1>
        <p className="text-base text-[#ede7de]/80 font-sans">
          Pure Satvik vegetarian options, traditional banana leaf service, and authentic regional recipes served with reverent hospitality.
        </p>
      </div>

      <div className="relative h-80 rounded-sm overflow-hidden border border-[#23232f]">
        <img
          src="/images/telangana_traditional_feast.png"
          alt="Traditional Telangana Feast"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="text-center">
        <button
          onClick={() => openEnquiryModal('Housewarming (Gruhapravesham)')}
          className="bg-[#c5a059] hover:bg-[#d4af66] text-[#0b0b0d] font-semibold px-8 py-4 rounded-sm text-xs tracking-widest uppercase inline-flex items-center"
        >
          <span>PLAN TRADITIONAL FEAST</span>
          <ArrowRight className="w-4 h-4 ml-2" />
        </button>
      </div>

    </div>
  );
};
