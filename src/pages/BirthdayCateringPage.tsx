import React from 'react';
import { ArrowRight, Cake } from 'lucide-react';
import { useEnquiry } from '../context/EnquiryContext';
import { ScrollImage } from '../components/ScrollImage';
import { RevealText } from '../components/RevealText';

export const BirthdayCateringPage: React.FC = () => {
  const { openEnquiryModal } = useEnquiry();

  return (
    <div className="py-28 px-6 lg:px-16 bg-handmade-paper text-[#151513] space-y-16 relative selection:bg-[#A88A4A] selection:text-[#151513]">
      
      <div className="text-center max-w-3xl mx-auto space-y-4 pt-4">
        <div className="inline-flex items-center space-x-2 text-[10px] font-sans font-semibold tracking-[0.4em] text-[#A88A4A] uppercase">
          <Cake className="w-3.5 h-3.5 text-[#A88A4A]" />
          <span>FAMILY CELEBRATIONS & BIRTHDAYS</span>
        </div>
        <RevealText type="clip" as="h1" className="font-serif text-4xl sm:text-6xl font-bold uppercase tracking-tight text-[#151513]">
          Big Celebrations. Small Moments.
        </RevealText>
        <p className="text-base text-[#151513]/80 font-sans font-light leading-relaxed">
          Kid-friendly gourmet counters, mini Dum Biryani pots, pasta stations, and live dessert bars for villa and banquet birthday parties.
        </p>
      </div>

      <div className="max-w-5xl mx-auto">
        <ScrollImage
          src="/images/live_counter_dosa.png"
          alt="Birthday Live Counter"
          containerClassName="h-80 sm:h-[420px] border border-[#151513]/15 shadow-xl"
        />
      </div>

      <div className="text-center pt-4">
        <button
          onClick={() => openEnquiryModal('Birthday & Anniversary')}
          className="bg-[#0B261C] hover:bg-[#123A2B] text-[#F5F0E6] font-semibold px-8 py-4 text-xs tracking-widest uppercase transition-colors inline-flex items-center border border-[#A88A4A]/40 rounded-xs shadow-xl"
        >
          <span>PLAN BIRTHDAY CATERING</span>
          <ArrowRight className="w-4 h-4 ml-2" />
        </button>
      </div>

    </div>
  );
};
