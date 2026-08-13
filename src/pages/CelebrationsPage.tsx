import React from 'react';
import { ArrowRight } from 'lucide-react';
import { EVENT_CATEGORIES } from '../data/events';
import { useEnquiry } from '../context/EnquiryContext';

export const CelebrationsPage: React.FC = () => {
  const { openEnquiryModal } = useEnquiry();

  return (
    <div className="py-28 px-6 lg:px-16 bg-[#FAF7F0] text-[#1C1E21] space-y-20 animate-fade-in">
      
      {/* Header */}
      <div className="max-w-4xl mx-auto text-center space-y-4">
        <span className="text-xs font-sans font-semibold tracking-[0.3em] text-[#9E4731] uppercase block">
          EVENT & OCCASION CATALOGUE
        </span>
        <h1 className="font-serif text-5xl sm:text-7xl font-bold uppercase tracking-tight text-[#1C1E21]">
          CELEBRATIONS SERVED BEAUTIFULLY.
        </h1>
        <p className="text-base text-[#1C1E21]/80 font-sans max-w-2xl mx-auto">
          From multi-day Telugu & Hyderabadi wedding sagas to intimate housewarmings and milestone birthdays.
        </p>
      </div>

      {/* Grid of Occasions */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
        {EVENT_CATEGORIES.map((evt) => (
          <div
            key={evt.id}
            className="bg-[#F3ECE1] border border-[#E2D9C5] overflow-hidden flex flex-col justify-between group hover:border-[#12291D] transition-all duration-500"
          >
            <div>
              <div className="relative h-64 sm:h-72 w-full overflow-hidden bg-[#E8E0D0]">
                <img
                  src={evt.heroImage}
                  alt={evt.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#F3ECE1] via-transparent to-transparent" />
                <span className="absolute top-4 right-4 bg-[#FAF7F0] text-[#12291D] border border-[#E2D9C5] text-xs font-sans font-semibold px-3 py-1">
                  {evt.guestRange}
                </span>
              </div>

              <div className="p-8 space-y-4">
                <h2 className="font-serif text-3xl font-bold text-[#1C1E21]">
                  {evt.title}
                </h2>
                <p className="text-xs font-sans font-semibold text-[#9E4731] uppercase tracking-wider">
                  "{evt.tagline}"
                </p>
                <p className="text-sm text-[#1C1E21]/80 leading-relaxed font-sans">
                  {evt.description}
                </p>

                <div className="pt-4 border-t border-[#E2D9C5] space-y-2">
                  <span className="text-[10px] font-sans font-semibold text-[#9E4731] uppercase tracking-wider block">
                    SERVICE HIGHLIGHTS
                  </span>
                  <ul className="text-xs text-[#1C1E21]/80 space-y-1.5 list-disc list-inside font-sans">
                    {evt.highlights.map((h, i) => (
                      <li key={i}>{h}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="p-8 pt-0">
              <button
                onClick={() => openEnquiryModal(evt.title)}
                className="w-full bg-[#12291D] hover:bg-[#193828] text-[#FAF7F0] font-semibold py-3.5 text-xs tracking-widest uppercase transition-colors flex items-center justify-center"
              >
                <span>PLAN THIS EVENT</span>
                <ArrowRight className="w-4 h-4 ml-2" />
              </button>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};
