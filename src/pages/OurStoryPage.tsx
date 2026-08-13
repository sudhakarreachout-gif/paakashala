import React from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { useEnquiry } from '../context/EnquiryContext';

export const OurStoryPage: React.FC = () => {
  const { openEnquiryModal } = useEnquiry();

  return (
    <div className="py-28 px-6 lg:px-16 bg-[#FAF7F0] text-[#1C1E21] space-y-24 animate-fade-in bg-parchment-texture">
      
      {/* Hero Header */}
      <div className="max-w-4xl mx-auto text-center space-y-6">
        <span className="text-[10px] font-sans font-semibold tracking-[0.3em] text-[#9E4731] uppercase block">
          THE PAAKASHALA STORY
        </span>
        <h1 className="font-serif text-5xl sm:text-7xl font-bold uppercase tracking-tight text-[#1C1E21]">
          Rooted in Hyderabad. <br />
          <span className="italic font-normal text-[#9E4731]">Driven by hospitality.</span>
        </h1>
        <p className="text-base sm:text-lg text-[#1C1E21]/80 font-sans leading-relaxed max-w-2xl mx-auto">
          At Paakashala Caterers, food is more than a service. It is the central pillar around which families gather, memories are sealed, and traditions live on.
        </p>
      </div>

      {/* Main Story Image Banner */}
      <div className="max-w-7xl mx-auto relative h-96 sm:h-[500px] overflow-hidden border border-[#E2D9C5] shadow-xl group">
        <img
          src="/images/hero_hyderabad_feast.png"
          alt="Paakashala Culinary Heritage"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1C1E21]/80 via-transparent to-transparent" />
        
        <div className="absolute bottom-8 left-8 right-8 max-w-xl bg-[#FAF7F0] p-6 border border-[#E2D9C5] shadow-lg">
          <p className="font-serif text-lg text-[#1C1E21] italic">
            "Some celebrations are remembered for the people. Some are remembered for the food. The best ones are remembered for both."
          </p>
        </div>
      </div>

      {/* Editorial Pillars */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7 space-y-6">
          <span className="text-[10px] font-sans font-semibold text-[#9E4731] uppercase tracking-widest block">
            OUR HERITAGE & BELIEFS
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#1C1E21]">
            Deccani Richness & Telangana Kitchen Warmth
          </h2>
          <p className="text-sm text-[#1C1E21]/80 leading-relaxed font-sans">
            Hyderabad's culinary history blends Nizam-era royal Deccani dum traditions with the robust, comforting, and aromatic flavors of Telangana home cooking.
          </p>
          <p className="text-sm text-[#1C1E21]/80 leading-relaxed font-sans">
            We honor both traditions with equal reverence — ensuring that a banana-leaf Pelli Bhojanam receives the same obsessive attention to detail as a 2,000-guest Nikah Dum Biryani banquet.
          </p>

          <ul className="space-y-3 pt-2 text-xs font-sans text-[#1C1E21]/90">
            <li className="flex items-center">
              <CheckCircle2 className="w-4 h-4 text-[#12291D] mr-3 shrink-0" />
              <span>Authentic Coal Dum Cooking & Raw Spices Ground Daily</span>
            </li>
            <li className="flex items-center">
              <CheckCircle2 className="w-4 h-4 text-[#12291D] mr-3 shrink-0" />
              <span>Dedicated Veg & Non-Veg Culinary Guilds</span>
            </li>
            <li className="flex items-center">
              <CheckCircle2 className="w-4 h-4 text-[#12291D] mr-3 shrink-0" />
              <span>FSSAI Certified Hygiene & Temperature Controlled Logistics</span>
            </li>
          </ul>
        </div>

        <div className="lg:col-span-5 relative h-96 overflow-hidden border border-[#E2D9C5]">
          <img
            src="/images/chef_craft_spices.png"
            alt="Chef Crafting Spices"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Callout Box */}
      <div className="max-w-4xl mx-auto p-12 bg-deccan-green-rich text-[#FAF7F0] border border-[#A88C4B]/40 text-center space-y-6 shadow-2xl relative overflow-hidden">
        <h3 className="font-serif text-3xl font-bold text-[#FAF7F0]">
          Let us craft your celebration feast.
        </h3>
        <p className="text-sm text-[#FAF7F0]/80 max-w-lg mx-auto font-sans">
          Share your event details with our culinary directors and receive a customized catering menu proposal.
        </p>
        <button
          onClick={() => openEnquiryModal()}
          className="bg-[#FAF7F0] hover:bg-[#F3ECE1] text-[#12291D] font-semibold px-8 py-4 text-xs tracking-widest uppercase transition-colors inline-flex items-center"
        >
          <span>Plan Your Feast</span>
          <ArrowRight className="w-4 h-4 ml-2" />
        </button>
      </div>

    </div>
  );
};
