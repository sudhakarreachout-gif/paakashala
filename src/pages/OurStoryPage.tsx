import React from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { useEnquiry } from '../context/EnquiryContext';
import { HeritageFrame } from '../components/HeritageFrame';
import { EditorialFrame } from '../components/EditorialFrame';
import { HeritageDivider } from '../components/HeritageDivider';
import { ScrollImage } from '../components/ScrollImage';
import { RevealText } from '../components/RevealText';

export const OurStoryPage: React.FC = () => {
  const { openEnquiryModal } = useEnquiry();

  return (
    <div className="py-28 px-6 lg:px-16 bg-handmade-paper text-[#151513] space-y-24 relative selection:bg-[#A88A4A] selection:text-[#151513]">
      
      {/* Hero Header */}
      <div className="max-w-4xl mx-auto text-center space-y-6 pt-4">
        <span className="text-[10px] font-sans font-semibold tracking-[0.4em] text-[#A88A4A] uppercase block">
          THE PAAKASHALA STORY
        </span>
        <RevealText type="clip" as="h1" className="font-serif text-5xl sm:text-7xl font-bold uppercase tracking-tight text-[#151513]">
          Rooted in Hyderabad. <br />
          <span className="italic font-normal text-[#A88A4A]">Driven by hospitality.</span>
        </RevealText>
        <p className="text-base sm:text-lg text-[#151513]/80 font-sans leading-relaxed max-w-2xl mx-auto font-light">
          At Paakashala Caterers, food is more than a service. It is the central pillar around which families gather, memories are sealed, and traditions live on.
        </p>
        <HeritageDivider variant="brass" size="sm" />
      </div>

      {/* Main Story Image Banner */}
      <div className="max-w-7xl mx-auto relative">
        <HeritageFrame innerPadding="p-1">
          <ScrollImage
            src="/images/hero_hyderabad_feast.png"
            alt="Paakashala Culinary Heritage"
            containerClassName="h-96 sm:h-[500px]"
          />
        </HeritageFrame>
        <div className="absolute -bottom-8 left-6 right-6 sm:left-12 sm:right-auto max-w-xl bg-[#F5F0E6] p-6 border border-[#A88A4A]/40 shadow-2xl rounded-xs">
          <p className="font-serif text-lg text-[#151513] italic">
            "Some celebrations are remembered for the people. Some are remembered for the food. The best ones are remembered for both."
          </p>
        </div>
      </div>

      {/* Editorial Pillars */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center pt-8">
        <div className="lg:col-span-7 space-y-6">
          <span className="text-[10px] font-sans font-semibold text-[#A88A4A] uppercase tracking-widest block">
            OUR HERITAGE & BELIEFS
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#151513]">
            Deccani Richness & Telangana Kitchen Warmth
          </h2>
          <p className="text-sm text-[#151513]/80 leading-relaxed font-sans font-light">
            Hyderabad's culinary history blends Nizam-era royal Deccani dum traditions with the robust, comforting, and aromatic flavors of Telangana home cooking.
          </p>
          <p className="text-sm text-[#151513]/80 leading-relaxed font-sans font-light">
            We honor both traditions with equal reverence — ensuring that a banana-leaf Pelli Bhojanam receives the same obsessive attention to detail as a 2,000-guest Nikah Dum Biryani banquet.
          </p>

          <EditorialFrame padding="p-5" className="bg-[#F5F0E6]">
            <ul className="space-y-3 text-xs font-sans text-[#151513]/90 font-medium">
              <li className="flex items-center">
                <CheckCircle2 className="w-4 h-4 text-[#A88A4A] mr-3 shrink-0" />
                <span>Authentic Coal Dum Cooking & Raw Spices Ground Daily</span>
              </li>
              <li className="flex items-center">
                <CheckCircle2 className="w-4 h-4 text-[#A88A4A] mr-3 shrink-0" />
                <span>Dedicated Veg & Non-Veg Culinary Guilds</span>
              </li>
              <li className="flex items-center">
                <CheckCircle2 className="w-4 h-4 text-[#A88A4A] mr-3 shrink-0" />
                <span>FSSAI Certified Hygiene & Temperature Controlled Logistics</span>
              </li>
            </ul>
          </EditorialFrame>
        </div>

        <div className="lg:col-span-5">
          <HeritageFrame innerPadding="p-1">
            <ScrollImage
              src="/images/chef_craft_spices.png"
              alt="Chef Crafting Spices"
              containerClassName="h-96 sm:h-[450px]"
            />
          </HeritageFrame>
        </div>
      </div>

      {/* Callout Box */}
      <div className="max-w-4xl mx-auto p-12 bg-deccan-green-atmosphere text-[#F5F0E6] border border-[#A88A4A]/40 text-center space-y-6 shadow-2xl relative overflow-hidden rounded-xs">
        <h3 className="font-serif text-3xl sm:text-4xl font-bold text-[#F5F0E6]">
          Let us craft your celebration feast.
        </h3>
        <p className="text-sm text-[#F5F0E6]/80 max-w-lg mx-auto font-sans font-light leading-relaxed">
          Share your event details with our culinary directors and receive a customized catering menu proposal.
        </p>
        <button
          onClick={() => openEnquiryModal()}
          className="bg-[#F5F0E6] hover:bg-[#E8DDC9] text-[#0B261C] font-semibold px-8 py-4 text-xs tracking-widest uppercase transition-colors inline-flex items-center rounded-xs shadow-xl"
        >
          <span>Plan Your Feast</span>
          <ArrowRight className="w-4 h-4 ml-2" />
        </button>
      </div>

    </div>
  );
};
