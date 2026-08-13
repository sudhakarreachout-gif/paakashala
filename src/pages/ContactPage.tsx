import React from 'react';
import { Phone, MapPin, MessageCircle } from 'lucide-react';
import { useEnquiry } from '../context/EnquiryContext';

export const ContactPage: React.FC = () => {
  const { openEnquiryModal } = useEnquiry();

  return (
    <div className="py-28 px-6 lg:px-16 bg-[#FAF7F0] text-[#1C1E21] space-y-20 animate-fade-in">
      
      {/* Header */}
      <div className="max-w-4xl mx-auto text-center space-y-4">
        <span className="text-xs font-sans font-semibold tracking-[0.3em] text-[#9E4731] uppercase block">
          CONNECT WITH OUR CULINARY DIRECTORS
        </span>
        <h1 className="font-serif text-5xl sm:text-7xl font-bold uppercase tracking-tight text-[#1C1E21]">
          "LET'S PLAN THE TABLE."
        </h1>
        <p className="text-base text-[#1C1E21]/80 font-sans max-w-2xl mx-auto">
          Whether you are hosting an intimate 100-guest housewarming or a 5,000-guest royal wedding banquet in Hyderabad, we are here to bring your culinary vision to life.
        </p>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-10">
        
        {/* Contact Cards */}
        <div className="space-y-6">
          <div className="p-8 bg-[#F3ECE1] border border-[#E2D9C5] space-y-4">
            <div className="w-10 h-10 bg-[#12291D] text-[#FAF7F0] flex items-center justify-center">
              <Phone className="w-5 h-5" />
            </div>
            <h3 className="font-serif text-2xl font-bold text-[#1C1E21]">
              Direct Phone Call
            </h3>
            <p className="text-xs text-[#1C1E21]/75 font-sans">
              Speak directly with our catering director for date availability and custom consultations.
            </p>
            <a
              href="tel:+919876543210"
              className="text-sm font-sans font-bold text-[#9E4731] hover:underline block"
            >
              +91 98765 43210
            </a>
          </div>

          <div className="p-8 bg-[#F3ECE1] border border-[#E2D9C5] space-y-4">
            <div className="w-10 h-10 bg-[#12291D] text-[#25D366] flex items-center justify-center">
              <MessageCircle className="w-5 h-5 fill-current" />
            </div>
            <h3 className="font-serif text-2xl font-bold text-[#1C1E21]">
              WhatsApp Inquiry
            </h3>
            <p className="text-xs text-[#1C1E21]/75 font-sans">
              Send guest count, date, and venue details to get quick menu proposals.
            </p>
            <a
              href="https://wa.me/919876543210?text=Hi%20Paakashala%20Caterers,%20I%20would%20like%20to%20enquire%20about%20catering."
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-sans font-bold text-[#12291D] hover:underline block uppercase"
            >
              Start WhatsApp Chat &rarr;
            </a>
          </div>

          <div className="p-8 bg-[#F3ECE1] border border-[#E2D9C5] space-y-4">
            <div className="w-10 h-10 bg-[#12291D] text-[#FAF7F0] flex items-center justify-center">
              <MapPin className="w-5 h-5" />
            </div>
            <h3 className="font-serif text-2xl font-bold text-[#1C1E21]">
              Service Area
            </h3>
            <p className="text-xs text-[#1C1E21]/75 font-sans leading-relaxed">
              Jubilee Hills / Banjara Hills, Hyderabad, Telangana, India.
            </p>
          </div>
        </div>

        {/* Multi-Step Banner Action */}
        <div className="lg:col-span-2 p-8 sm:p-14 bg-[#F3ECE1] border border-[#E2D9C5] space-y-8 flex flex-col justify-between">
          <div className="space-y-4">
            <span className="text-xs font-sans font-semibold text-[#9E4731] uppercase tracking-widest block">
              INTERACTIVE MENU BUILDER
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#1C1E21]">
              Launch the 6-Step Menu Proposal Builder
            </h2>
            <p className="text-sm text-[#1C1E21]/80 leading-relaxed font-sans">
              Our 6-step interactive builder allows you to specify event date, guest count, cuisine preferences (Hyderabadi, Telangana, Veg, Non-Veg), and select specific dishes from our catalogue before submitting.
            </p>
          </div>

          <div className="pt-6 border-t border-[#E2D9C5]">
            <button
              onClick={() => openEnquiryModal()}
              className="bg-[#12291D] hover:bg-[#193828] text-[#FAF7F0] font-semibold px-8 py-4 text-xs tracking-widest uppercase transition-colors"
            >
              LAUNCH MENU BUILDER &rarr;
            </button>
          </div>
        </div>

      </div>

    </div>
  );
};
