import React from 'react';
import { ArrowRight } from 'lucide-react';
import { EVENT_CATEGORIES } from '../data/events';
import { useEnquiry } from '../context/EnquiryContext';
import { EditorialFrame } from '../components/EditorialFrame';
import { HeritageFrame } from '../components/HeritageFrame';
import { ScrollImage } from '../components/ScrollImage';
import { RevealText } from '../components/RevealText';
import { HeritageDivider } from '../components/HeritageDivider';

export const CelebrationsPage: React.FC = () => {
  const { openEnquiryModal } = useEnquiry();

  return (
    <div className="py-28 px-6 lg:px-16 bg-celebration-heritage text-[#151513] space-y-20 relative selection:bg-[#A88A4A] selection:text-[#151513]">
      
      {/* Header */}
      <div className="max-w-4xl mx-auto text-center space-y-4 pt-4">
        <span className="text-[10px] font-sans font-semibold tracking-[0.4em] text-[#A88A4A] uppercase block">
          EVENT & OCCASION CATALOGUE
        </span>
        <RevealText type="clip" as="h1" className="font-serif text-5xl sm:text-7xl font-bold uppercase tracking-tight text-[#151513]">
          CELEBRATIONS SERVED BEAUTIFULLY.
        </RevealText>
        <p className="text-base text-[#151513]/80 font-sans max-w-2xl mx-auto font-light leading-relaxed">
          From multi-day Telugu & Hyderabadi wedding sagas to intimate housewarmings and milestone birthdays.
        </p>
        <HeritageDivider variant="brass" size="sm" />
      </div>

      {/* Editorial Flowing Sequence */}
      <div className="max-w-7xl mx-auto space-y-16">
        {EVENT_CATEGORIES.map((evt) => (
          <div
            key={evt.id}
            className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center border-b border-[#151513]/15 pb-16"
          >
            <div className="lg:col-span-6 space-y-6">
              <div className="flex items-center space-x-3">
                <span className="text-[10px] font-sans font-semibold text-[#A88A4A] uppercase tracking-widest block">
                  {evt.guestRange}
                </span>
                <span className="h-px bg-[#A88A4A]/40 w-12" />
              </div>

              <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#151513]">
                {evt.title}
              </h2>
              
              <p className="text-xs font-sans font-semibold text-[#A88A4A] uppercase tracking-wider italic">
                "{evt.tagline}"
              </p>

              <p className="text-sm text-[#151513]/80 leading-relaxed font-sans font-light">
                {evt.description}
              </p>

              <EditorialFrame padding="p-5" className="space-y-2 bg-[#F5F0E6]">
                <span className="text-[10px] font-sans font-semibold text-[#A88A4A] uppercase tracking-wider block">
                  SERVICE HIGHLIGHTS
                </span>
                <ul className="text-xs text-[#151513]/85 space-y-1.5 list-disc list-inside font-sans font-light">
                  {evt.highlights.map((h, i) => (
                    <li key={i}>{h}</li>
                  ))}
                </ul>
              </EditorialFrame>

              <div className="pt-2">
                <button
                  onClick={() => openEnquiryModal(evt.title)}
                  className="bg-[#0B261C] hover:bg-[#123A2B] text-[#F5F0E6] font-semibold px-8 py-3.5 text-xs tracking-widest uppercase transition-colors inline-flex items-center border border-[#A88A4A]/40 rounded-xs shadow-md"
                >
                  <span>PLAN THIS EVENT</span>
                  <ArrowRight className="w-4 h-4 ml-2" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <HeritageFrame innerPadding="p-1">
                <ScrollImage
                  src={evt.heroImage}
                  alt={evt.title}
                  objectPosition={evt.focalPoint || 'center center'}
                  containerClassName="h-80 sm:h-[420px]"
                />
              </HeritageFrame>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};
