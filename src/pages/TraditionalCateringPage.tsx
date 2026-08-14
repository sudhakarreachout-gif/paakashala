import React from 'react';
import { ArrowRight, Sun } from 'lucide-react';
import { useEnquiry } from '../context/EnquiryContext';
import { ScrollImage } from '../components/ScrollImage';
import { RevealText } from '../components/RevealText';

export const TraditionalCateringPage: React.FC = () => {
  const { openEnquiryModal } = useEnquiry();

  return (
    <div className="py-28 px-6 lg:px-16 bg-handmade-paper text-[#151513] space-y-16 relative selection:bg-[#A88A4A] selection:text-[#151513]">
      
      <div className="text-center max-w-3xl mx-auto space-y-4 pt-4">
        <div className="inline-flex items-center space-x-2 text-[10px] font-sans font-semibold tracking-[0.4em] text-[#A88A4A] uppercase">
          <Sun className="w-3.5 h-3.5 text-[#A88A4A]" />
          <span>SACRED TRADITIONAL FEASTS</span>
        </div>
        <RevealText type="clip" as="h1" className="font-serif text-4xl sm:text-6xl font-bold uppercase tracking-tight text-[#151513]">
          Gruhapravesham & Sacred Ceremonies
        </RevealText>
        <p className="text-base text-[#151513]/80 font-sans font-light leading-relaxed">
          Pure Satvik vegetarian options, traditional banana leaf service, and authentic regional recipes served with reverent hospitality.
        </p>
      </div>

      <div className="max-w-5xl mx-auto">
        <ScrollImage
          src="/images/telangana_traditional_feast.png"
          alt="Traditional Telangana Feast"
          containerClassName="h-80 sm:h-[420px] border border-[#151513]/15 shadow-xl"
        />
      </div>

      <div className="text-center pt-4">
        <button
          onClick={() => openEnquiryModal('Housewarming (Gruhapravesham)')}
          className="bg-[#0B261C] hover:bg-[#123A2B] text-[#F5F0E6] font-semibold px-8 py-4 text-xs tracking-widest uppercase transition-colors inline-flex items-center border border-[#A88A4A]/40 rounded-xs shadow-xl"
        >
          <span>PLAN TRADITIONAL FEAST</span>
          <ArrowRight className="w-4 h-4 ml-2" />
        </button>
      </div>

    </div>
  );
};
