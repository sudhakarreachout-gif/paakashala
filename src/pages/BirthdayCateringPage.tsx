import React from 'react';
import { ArrowRight, Cake } from 'lucide-react';

import { useEnquiry } from '../context/EnquiryContext';

export const BirthdayCateringPage: React.FC = () => {
  const { openEnquiryModal } = useEnquiry();

  return (
    <div className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 animate-fade-in">
      
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#16161e] border border-[#c5a059]/40">
          <Cake className="w-3.5 h-3.5 text-[#c5a059]" />
          <span className="text-[10px] font-mono tracking-widest text-[#c5a059] uppercase">
            FAMILY CELEBRATIONS & BIRTHDAYS
          </span>
        </div>
        <h1 className="font-serif text-4xl sm:text-6xl font-bold text-[#fbf7ee]">
          Big Celebrations. Small Moments.
        </h1>
        <p className="text-base text-[#ede7de]/80 font-sans">
          Kid-friendly gourmet counters, mini Dum Biryani pots, pasta stations, and live dessert bars for villa and banquet birthday parties.
        </p>
      </div>

      <div className="relative h-80 rounded-sm overflow-hidden border border-[#23232f]">
        <img
          src="/images/live_counter_dosa.png"
          alt="Birthday Live Counter"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="text-center">
        <button
          onClick={() => openEnquiryModal('Birthday & Anniversary')}
          className="bg-[#c5a059] hover:bg-[#d4af66] text-[#0b0b0d] font-semibold px-8 py-4 rounded-sm text-xs tracking-widest uppercase inline-flex items-center"
        >
          <span>PLAN BIRTHDAY CATERING</span>
          <ArrowRight className="w-4 h-4 ml-2" />
        </button>
      </div>

    </div>
  );
};
