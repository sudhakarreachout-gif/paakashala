import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, Phone, Mail } from 'lucide-react';
import { useEnquiry } from '../context/EnquiryContext';

export const Footer: React.FC = () => {
  const { openEnquiryModal } = useEnquiry();

  return (
    <footer className="bg-dark-lacquer text-[#F5F0E6] pt-28 pb-16 px-6 lg:px-16 border-t border-[#A88A4A]/30 relative overflow-hidden">
      <div className="max-w-7xl mx-auto space-y-20">
        
        {/* Closing Editorial Statement */}
        <div className="border-b border-[#A88A4A]/30 pb-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-8 space-y-4">
            <span className="text-[10px] font-sans font-semibold tracking-[0.4em] text-[#A88A4A] uppercase block">
              HYDERABAD & TELANGANA CATERERS
            </span>
            <h2 className="font-serif text-5xl sm:text-7xl font-bold uppercase tracking-tight text-[#F5F0E6] leading-[0.92]">
              Come to the table.
            </h2>
            <p className="text-base text-[#F5F0E6]/80 font-sans max-w-xl font-light leading-relaxed pt-2">
              Every feast begins with a simple conversation. Speak with our culinary directors for multi-day weddings, royal banquets, and celebration spreads across Hyderabad and Telangana.
            </p>
          </div>

          <div className="lg:col-span-4 lg:text-right">
            <button
              onClick={() => openEnquiryModal()}
              className="bg-[#0B261C] hover:bg-[#123A2B] text-[#F5F0E6] font-semibold px-9 py-4 text-xs tracking-widest uppercase transition-all duration-300 inline-flex items-center border border-[#A88A4A]/60 hover:border-[#A88A4A] group rounded-xs"
            >
              <span>Plan Your Feast</span>
              <ArrowRight className="w-4 h-4 ml-3 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </div>
        </div>

        {/* 4-Column Architectural Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 text-xs font-sans text-[#F5F0E6]/75 font-light">
          
          {/* Brand Identity */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" className="inline-block space-y-0.5">
              <span className="font-serif text-2xl font-bold tracking-widest text-[#F5F0E6] block">
                PAAKASHALA
              </span>
              <span className="text-[9px] tracking-[0.3em] font-sans font-medium uppercase text-[#A88A4A] block">
                CATERERS • HYDERABAD
              </span>
            </Link>
            <p className="text-xs text-[#F5F0E6]/70 leading-relaxed max-w-sm">
              Authentic Hyderabadi Dum Biryanis, Telangana banana-leaf feasts, and bespoke live counters crafted for luxury weddings, family celebrations, and grand banquets.
            </p>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-3 space-y-3">
            <span className="text-[10px] font-sans font-semibold tracking-[0.25em] text-[#A88A4A] uppercase block">
              EXPLORE THE HOUSE
            </span>
            <ul className="space-y-2 text-[#F5F0E6]/80">
              <li><Link to="/our-story" className="hover:text-[#A88A4A] transition-colors">Our Story & Heritage</Link></li>
              <li><Link to="/menus" className="hover:text-[#A88A4A] transition-colors">Cuisine Catalogue</Link></li>
              <li><Link to="/celebrations" className="hover:text-[#A88A4A] transition-colors">Celebrations & Events</Link></li>
              <li><Link to="/gallery" className="hover:text-[#A88A4A] transition-colors">Visual Archive</Link></li>
              <li><Link to="/contact" className="hover:text-[#A88A4A] transition-colors">Contact & Location</Link></li>
            </ul>
          </div>

          {/* Culinary Specialties */}
          <div className="lg:col-span-2 space-y-3">
            <span className="text-[10px] font-sans font-semibold tracking-[0.25em] text-[#A88A4A] uppercase block">
              SPECIALTIES
            </span>
            <ul className="space-y-2 text-[#F5F0E6]/80">
              <li>Hyderabadi Dum Biryani</li>
              <li>Royal Mutton Haleem & Marag</li>
              <li>Telangana Pelli Bhojanam</li>
              <li>Live Dosa & Chaat Stations</li>
              <li>Qubani & Double Ka Meetha</li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-3 space-y-3">
            <span className="text-[10px] font-sans font-semibold tracking-[0.25em] text-[#A88A4A] uppercase block">
              CONTACT & CONCIERGE
            </span>
            <div className="space-y-2 text-[#F5F0E6]/80">
              <div className="flex items-start space-x-2.5">
                <MapPin className="w-3.5 h-3.5 text-[#A88A4A] shrink-0 mt-0.5" />
                <span>Banjara Hills & Jubilee Hills, Hyderabad, Telangana 500034</span>
              </div>
              <div className="flex items-center space-x-2.5">
                <Phone className="w-3.5 h-3.5 text-[#A88A4A] shrink-0" />
                <a href="tel:+919876543210" className="hover:text-[#A88A4A] transition-colors">+91 98765 43210</a>
              </div>
              <div className="flex items-center space-x-2.5">
                <Mail className="w-3.5 h-3.5 text-[#A88A4A] shrink-0" />
                <a href="mailto:enquiries@paakashalacaterers.com" className="hover:text-[#A88A4A] transition-colors">enquiries@paakashalacaterers.com</a>
              </div>
            </div>
          </div>

        </div>

        {/* Hairline Divider & Copyright */}
        <div className="pt-10 border-t border-[#F5F0E6]/10 flex flex-col sm:flex-row items-center justify-between text-[11px] text-[#F5F0E6]/50 font-sans space-y-4 sm:space-y-0">
          <span>&copy; {new Date().getFullYear()} Paakashala Caterers. All Rights Reserved.</span>
          <span className="tracking-widest text-[#A88A4A]">HYDERABAD • TELANGANA</span>
        </div>

      </div>
    </footer>
  );
};
