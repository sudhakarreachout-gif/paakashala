import React from 'react';
import { Phone, MapPin, MessageCircle } from 'lucide-react';
import { useEnquiry } from '../context/EnquiryContext';
import { HeritageFrame } from '../components/HeritageFrame';
import { EditorialFrame } from '../components/EditorialFrame';
import { HeritageDivider } from '../components/HeritageDivider';
import { RevealText } from '../components/RevealText';

export const ContactPage: React.FC = () => {
  const { openEnquiryModal } = useEnquiry();

  return (
    <div className="py-28 px-6 lg:px-16 bg-handmade-paper text-[#151513] space-y-20 relative selection:bg-[#A88A4A] selection:text-[#151513]">
      
      {/* Header */}
      <div className="max-w-4xl mx-auto text-center space-y-4 pt-4">
        <span className="text-[10px] font-sans font-semibold tracking-[0.4em] text-[#A88A4A] uppercase block">
          CONNECT WITH OUR CULINARY DIRECTORS
        </span>
        <RevealText type="clip" as="h1" className="font-serif text-5xl sm:text-7xl font-bold uppercase tracking-tight text-[#151513]">
          "LET'S PLAN THE TABLE."
        </RevealText>
        <p className="text-base text-[#151513]/80 font-sans max-w-2xl mx-auto font-light leading-relaxed">
          Whether you are hosting an intimate 100-guest housewarming or a 5,000-guest royal wedding banquet in Hyderabad, we are here to bring your culinary vision to life.
        </p>
        <HeritageDivider variant="brass" size="sm" />
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-10">
        
        {/* Contact Cards */}
        <div className="space-y-6">
          <EditorialFrame padding="p-6" className="space-y-3 bg-[#F5F0E6]">
            <div className="w-10 h-10 bg-[#0B261C] text-[#F5F0E6] flex items-center justify-center rounded-xs">
              <Phone className="w-5 h-5 text-[#A88A4A]" />
            </div>
            <h3 className="font-serif text-2xl font-bold text-[#151513]">
              Direct Phone Call
            </h3>
            <p className="text-xs text-[#151513]/75 font-sans font-light">
              Speak directly with our catering director for date availability and custom consultations.
            </p>
            <a
              href="tel:+919876543210"
              className="text-sm font-sans font-semibold text-[#A88A4A] hover:underline block"
            >
              +91 98765 43210
            </a>
          </EditorialFrame>

          <EditorialFrame padding="p-6" className="space-y-3 bg-[#F5F0E6]">
            <div className="w-10 h-10 bg-[#0B261C] text-[#25D366] flex items-center justify-center rounded-xs">
              <MessageCircle className="w-5 h-5 fill-current" />
            </div>
            <h3 className="font-serif text-2xl font-bold text-[#151513]">
              WhatsApp Inquiry
            </h3>
            <p className="text-xs text-[#151513]/75 font-sans font-light">
              Send guest count, date, and venue details to get quick menu proposals.
            </p>
            <a
              href="https://wa.me/919876543210?text=Hi%20Paakashala%20Caterers,%20I%20would%20like%20to%20enquire%20about%20catering."
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-sans font-semibold text-[#0B261C] hover:underline block uppercase tracking-wider"
            >
              Start WhatsApp Chat &rarr;
            </a>
          </EditorialFrame>

          <EditorialFrame padding="p-6" className="space-y-3 bg-[#F5F0E6]">
            <div className="w-10 h-10 bg-[#0B261C] text-[#F5F0E6] flex items-center justify-center rounded-xs">
              <MapPin className="w-5 h-5 text-[#A88A4A]" />
            </div>
            <h3 className="font-serif text-2xl font-bold text-[#151513]">
              Service Area
            </h3>
            <p className="text-xs text-[#151513]/75 font-sans leading-relaxed font-light">
              Jubilee Hills / Banjara Hills, Hyderabad, Telangana, India.
            </p>
          </EditorialFrame>
        </div>

        {/* Multi-Step Banner Action */}
        <HeritageFrame innerPadding="p-8 sm:p-14" className="lg:col-span-2 flex flex-col justify-between space-y-8 bg-[#F5F0E6]">
          <div className="space-y-4">
            <span className="text-[10px] font-sans font-semibold text-[#A88A4A] uppercase tracking-widest block">
              INTERACTIVE MENU BUILDER
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#151513]">
              Launch the 6-Step Menu Proposal Builder
            </h2>
            <p className="text-sm text-[#151513]/80 leading-relaxed font-sans font-light">
              Our 6-step interactive builder allows you to specify event date, guest count, cuisine preferences (Hyderabadi, Telangana, Veg, Non-Veg), and select specific dishes from our catalogue before submitting.
            </p>
          </div>

          <div className="pt-6 border-t border-[#151513]/15">
            <button
              onClick={() => openEnquiryModal()}
              className="bg-[#0B261C] hover:bg-[#123A2B] text-[#F5F0E6] font-semibold px-8 py-4 text-xs tracking-widest uppercase transition-colors border border-[#A88A4A]/40 rounded-xs shadow-xl"
            >
              LAUNCH MENU BUILDER &rarr;
            </button>
          </div>
        </HeritageFrame>

      </div>

    </div>
  );
};
