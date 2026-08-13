import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, ArrowUpRight } from 'lucide-react';
import { useEnquiry } from '../context/EnquiryContext';

export const Footer: React.FC = () => {
  const { openEnquiryModal } = useEnquiry();

  return (
    <footer className="bg-[#12291D] border-t border-[#1C3B2B] text-[#FAF7F0] pt-24 pb-28 lg:pb-20 relative overflow-hidden">
      
      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10 space-y-20">
        
        {/* Large Statement Callout */}
        <div className="p-8 sm:p-16 bg-[#193828] border border-[#254F3A] flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="space-y-3 text-center lg:text-left">
            <span className="text-[10px] font-sans font-semibold tracking-[0.3em] text-[#A88C4B] uppercase">
              RESERVE YOUR EVENT DATE
            </span>
            <h3 className="font-serif text-4xl sm:text-6xl font-bold text-[#FAF7F0] tracking-tight">
              Come to the table.
            </h3>
            <p className="text-sm text-[#FAF7F0]/80 max-w-xl font-sans leading-relaxed">
              From intimate housewarmings to grand 5,000-guest wedding banquets across Hyderabad & Telangana.
            </p>
          </div>

          <button
            onClick={() => openEnquiryModal()}
            className="bg-[#FAF7F0] hover:bg-[#F3ECE1] text-[#12291D] font-semibold px-8 py-4 text-xs tracking-widest uppercase transition-all duration-300 shrink-0 flex items-center shadow-lg"
          >
            <span>Start Your Menu</span>
            <ArrowUpRight className="w-4 h-4 ml-2" />
          </button>
        </div>

        {/* Main 4-Column Footer Navigation */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-16 border-b border-[#1C3B2B]">
          
          {/* Col 1: Brand Info */}
          <div className="space-y-4">
            <Link to="/" className="flex flex-col">
              <span className="font-serif text-3xl font-semibold tracking-widest text-[#FAF7F0]">
                PAAKASHALA
              </span>
              <span className="text-[9px] tracking-[0.3em] text-[#A88C4B] uppercase font-sans font-medium">
                CATERERS • HYDERABAD
              </span>
            </Link>
            <p className="text-sm text-[#FAF7F0]/75 leading-relaxed font-sans">
              Celebrations, served beautifully. Rooted in Hyderabadi culinary heritage, Nizami feasts, and traditional Telangana wedding rituals.
            </p>
            <div className="pt-2 text-xs font-sans font-semibold text-[#A88C4B]">
              HYDERABAD & TELANGANA CATERING
            </div>
          </div>

          {/* Col 2: Navigation */}
          <div className="space-y-4">
            <h4 className="text-xs font-sans font-semibold tracking-widest text-[#A88C4B] uppercase">
              Explore Experience
            </h4>
            <ul className="space-y-3 text-sm text-[#FAF7F0]/85 font-sans">
              <li>
                <Link to="/" className="hover:text-[#A88C4B] transition-colors">
                  Home & Overview
                </Link>
              </li>
              <li>
                <Link to="/our-story" className="hover:text-[#A88C4B] transition-colors">
                  The Paakashala Story
                </Link>
              </li>
              <li>
                <Link to="/menus" className="hover:text-[#A88C4B] transition-colors">
                  Cuisine & Physical Menus
                </Link>
              </li>
              <li>
                <Link to="/celebrations" className="hover:text-[#A88C4B] transition-colors">
                  Celebrations & Occasions
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="hover:text-[#A88C4B] transition-colors">
                  Culinary Archive (Gallery)
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#A88C4B] transition-colors">
                  Plan Your Feast (Contact)
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Occasions & Menus */}
          <div className="space-y-4">
            <h4 className="text-xs font-sans font-semibold tracking-widest text-[#A88C4B] uppercase">
              Catering Services
            </h4>
            <ul className="space-y-3 text-sm text-[#FAF7F0]/85 font-sans">
              <li>
                <Link to="/celebrations/weddings" className="hover:text-[#A88C4B] transition-colors">
                  Grand Weddings & Receptions
                </Link>
              </li>
              <li>
                <Link to="/celebrations/weddings" className="hover:text-[#A88C4B] transition-colors">
                  Nikah & Walima Banquets
                </Link>
              </li>
              <li>
                <Link to="/celebrations/traditional" className="hover:text-[#A88C4B] transition-colors">
                  Telugu Pelli Banana Leaf Feast
                </Link>
              </li>
              <li>
                <Link to="/celebrations/birthdays" className="hover:text-[#A88C4B] transition-colors">
                  Birthdays & Family Milestones
                </Link>
              </li>
              <li>
                <Link to="/celebrations/traditional" className="hover:text-[#A88C4B] transition-colors">
                  Gruhapravesham & Ceremonies
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Contact & Social */}
          <div className="space-y-4">
            <h4 className="text-xs font-sans font-semibold tracking-widest text-[#A88C4B] uppercase">
              Direct Contact
            </h4>
            <div className="space-y-3 text-sm text-[#FAF7F0]/85 font-sans">
              <a
                href="tel:+919876543210"
                className="flex items-center hover:text-[#A88C4B] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#A88C4B] mr-3 shrink-0" />
                <span>+91 98765 43210</span>
              </a>

              <a
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center hover:text-[#25D366] transition-colors"
              >
                <span className="w-4 h-4 text-[#25D366] mr-3 font-bold shrink-0">WA</span>
                <span>WhatsApp: +91 98765 43210</span>
              </a>

              <div className="flex items-center">
                <Mail className="w-4 h-4 text-[#A88C4B] mr-3 shrink-0" />
                <span>enquiries@paakashalacaterers.com</span>
              </div>

              <div className="flex items-start">
                <MapPin className="w-4 h-4 text-[#A88C4B] mr-3 shrink-0 mt-1" />
                <span>Jubilee Hills / Banjara Hills, Hyderabad, Telangana</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Legal & Credits */}
        <div className="pt-4 flex flex-col sm:flex-row items-center justify-between text-xs text-[#FAF7F0]/60 gap-4 font-sans">
          <p>© {new Date().getFullYear()} Paakashala Caterers. All Rights Reserved. Hyderabad, Telangana.</p>
          <div className="flex space-x-6">
            <span className="hover:text-[#A88C4B] cursor-pointer">Privacy Policy</span>
            <span className="hover:text-[#A88C4B] cursor-pointer">Terms of Service</span>
            <span className="hover:text-[#A88C4B] cursor-pointer">FSSAI Hygiene Certified</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
