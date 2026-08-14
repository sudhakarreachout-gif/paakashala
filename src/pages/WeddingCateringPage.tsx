import React from 'react';
import { ArrowRight, Heart } from 'lucide-react';
import { useEnquiry } from '../context/EnquiryContext';
import { ArchitecturalFrame } from '../components/ArchitecturalFrame';
import { ScrollImage } from '../components/ScrollImage';
import { RevealText } from '../components/RevealText';

export const WeddingCateringPage: React.FC = () => {
  const { openEnquiryModal } = useEnquiry();

  return (
    <div className="py-28 px-6 lg:px-16 bg-handmade-paper text-[#151513] space-y-16 relative selection:bg-[#A88A4A] selection:text-[#151513]">
      
      {/* Hero */}
      <div className="text-center max-w-3xl mx-auto space-y-4 pt-4">
        <div className="inline-flex items-center space-x-2 text-[10px] font-sans font-semibold tracking-[0.4em] text-[#A88A4A] uppercase">
          <Heart className="w-3.5 h-3.5 text-[#A88A4A]" />
          <span>LUXURY WEDDING CATERING</span>
        </div>
        <RevealText type="clip" as="h1" className="font-serif text-5xl sm:text-7xl font-bold uppercase tracking-tight text-[#151513]">
          Weddings & Receptions
        </RevealText>
        <p className="text-base text-[#151513]/80 font-sans font-light leading-relaxed">
          From grand Telugu Pelli banana leaf feasts to opulent Hyderabadi Nikah & Walima banquets across Hyderabad.
        </p>
      </div>

      <div className="max-w-7xl mx-auto">
        <ScrollImage
          src="/images/hero_hyderabad_feast.png"
          alt="Wedding Feast"
          containerClassName="h-96 sm:h-[480px] border border-[#151513]/15 shadow-xl"
        />
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        <ArchitecturalFrame variant="double" cornerAccents={true} padding="p-8" className="space-y-3 bg-[#F5F0E6]">
          <h3 className="font-serif text-2xl font-bold text-[#A88A4A]">
            The Telugu Pelli Feast
          </h3>
          <p className="text-xs text-[#151513]/80 leading-relaxed font-sans font-light">
            Sacred banana leaf service with Mudda Pappu, Mamidikaya Pappu, Pachi Pulusu, Gutti Vankaya, and Nethi Bobbatlu.
          </p>
        </ArchitecturalFrame>

        <ArchitecturalFrame variant="double" cornerAccents={true} padding="p-8" className="space-y-3 bg-[#F5F0E6]">
          <h3 className="font-serif text-2xl font-bold text-[#A88A4A]">
            Royal Nikah & Walima
          </h3>
          <p className="text-xs text-[#151513]/80 leading-relaxed font-sans font-light">
            Coal-dum Mutton Biryani, Mutton Marag broth, Pathar Ka Gosht live grill, Sheermal, and Qubani Ka Meetha.
          </p>
        </ArchitecturalFrame>

        <ArchitecturalFrame variant="double" cornerAccents={true} padding="p-8" className="space-y-3 bg-[#F5F0E6]">
          <h3 className="font-serif text-2xl font-bold text-[#A88A4A]">
            Sangeet & Live Counters
          </h3>
          <p className="text-xs text-[#151513]/80 leading-relaxed font-sans font-light">
            Interactive live Dosa, Banarasi Chaat, Pani Puri hub, Kebabs, and artisan dessert counter.
          </p>
        </ArchitecturalFrame>
      </div>

      <div className="text-center pt-4">
        <button
          onClick={() => openEnquiryModal('Wedding & Reception')}
          className="bg-[#0B261C] hover:bg-[#123A2B] text-[#F5F0E6] font-semibold px-8 py-4 text-xs tracking-widest uppercase transition-colors inline-flex items-center border border-[#A88A4A]/40 rounded-xs shadow-xl"
        >
          <span>PLAN YOUR WEDDING MENU</span>
          <ArrowRight className="w-4 h-4 ml-2" />
        </button>
      </div>

    </div>
  );
};
