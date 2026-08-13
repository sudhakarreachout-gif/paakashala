import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ArrowRight } from 'lucide-react';
import { useEnquiry } from '../context/EnquiryContext';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { selectedItems, openEnquiryModal } = useEnquiry();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Our Story', path: '/our-story' },
    { name: 'Cuisine', path: '/menus' },
    { name: 'Celebrations', path: '/celebrations' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          isScrolled
            ? 'bg-[#FAF7F0]/95 backdrop-blur-md py-4 border-b border-[#E2D9C5] shadow-xs text-[#1C1E21]'
            : 'bg-gradient-to-b from-[#16181A]/80 via-[#16181A]/30 to-transparent py-6 text-[#FAF7F0]'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between">
          
          {/* Logo / Wordmark */}
          <Link to="/" className="flex flex-col group focus:outline-none">
            <span
              className={`font-serif text-2xl lg:text-3xl font-semibold tracking-widest transition-colors duration-300 ${
                isScrolled ? 'text-[#1C1E21] group-hover:text-[#9E4731]' : 'text-[#FAF7F0] group-hover:text-[#F3ECE1]'
              }`}
            >
              PAAKASHALA
            </span>
            <span
              className={`text-[9px] tracking-[0.3em] font-sans font-medium uppercase -mt-0.5 ${
                isScrolled ? 'text-[#9E4731]' : 'text-[#A88C4B]'
              }`}
            >
              CATERERS • HYDERABAD
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-10">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`text-xs font-medium tracking-widest uppercase transition-colors duration-300 py-1 relative ${
                    isScrolled
                      ? isActive ? 'text-[#9E4731] font-semibold' : 'text-[#1C1E21]/80 hover:text-[#1C1E21]'
                      : isActive ? 'text-[#FAF7F0] font-semibold' : 'text-[#FAF7F0]/80 hover:text-[#FAF7F0]'
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <span
                      className={`absolute bottom-0 left-0 right-0 h-[1.5px] ${
                        isScrolled ? 'bg-[#9E4731]' : 'bg-[#FAF7F0]'
                      }`}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Right Action: Understated Luxury ENQUIRE CTA */}
          <div className="hidden lg:flex items-center space-x-6">
            <button
              onClick={() => openEnquiryModal()}
              className={`group px-5 py-2.5 text-xs font-semibold tracking-widest uppercase transition-all duration-300 flex items-center border ${
                isScrolled
                  ? 'border-[#1C1E21] text-[#1C1E21] hover:bg-[#1C1E21] hover:text-[#FAF7F0]'
                  : 'border-[#FAF7F0]/60 text-[#FAF7F0] hover:bg-[#FAF7F0] hover:text-[#1C1E21]'
              }`}
            >
              <span>ENQUIRE</span>
              <ArrowRight className="w-3.5 h-3.5 ml-2 transition-transform duration-300 group-hover:translate-x-1" />
              {selectedItems.length > 0 && (
                <span className="ml-2 bg-[#9E4731] text-white text-[9px] font-bold px-1.5 py-0.5 rounded-xs">
                  {selectedItems.length}
                </span>
              )}
            </button>
          </div>

          {/* Mobile Hamburger Toggle */}
          <div className="flex lg:hidden items-center space-x-4">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`p-2 focus:outline-none ${isScrolled ? 'text-[#1C1E21]' : 'text-[#FAF7F0]'}`}
              aria-label="Toggle Navigation"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </header>

      {/* Mobile Drawer Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex flex-col bg-[#FAF7F0] text-[#1C1E21] animate-fade-in">
          <div className="flex items-center justify-between p-6 border-b border-[#E2D9C5]">
            <Link
              to="/"
              onClick={() => setMobileMenuOpen(false)}
              className="flex flex-col"
            >
              <span className="font-serif text-2xl font-semibold tracking-widest text-[#1C1E21]">
                PAAKASHALA
              </span>
              <span className="text-[9px] tracking-[0.3em] text-[#9E4731] uppercase font-sans font-medium">
                CATERERS • HYDERABAD
              </span>
            </Link>
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="text-[#1C1E21] p-2 hover:text-[#9E4731]"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <nav className="flex-1 px-8 py-10 flex flex-col space-y-8 overflow-y-auto">
            <Link
              to="/"
              onClick={() => setMobileMenuOpen(false)}
              className="font-serif text-3xl text-[#1C1E21] hover:text-[#9E4731]"
            >
              Home
            </Link>
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className={`font-serif text-3xl ${
                  location.pathname === link.path ? 'text-[#9E4731] font-semibold' : 'text-[#1C1E21]/80'
                }`}
              >
                {link.name}
              </Link>
            ))}

            <div className="pt-8 border-t border-[#E2D9C5] space-y-4">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  openEnquiryModal();
                }}
                className="w-full bg-[#12291D] text-[#FAF7F0] py-4 font-semibold text-xs tracking-widest uppercase flex items-center justify-center"
              >
                <span>PLAN YOUR FEAST</span>
                <ArrowRight className="w-4 h-4 ml-2" />
              </button>
              <a
                href="tel:+919876543210"
                className="w-full border border-[#1C1E21] text-[#1C1E21] py-3.5 font-semibold text-xs tracking-widest uppercase flex items-center justify-center"
              >
                CALL: +91 98765 43210
              </a>
            </div>
          </nav>
        </div>
      )}
    </>
  );
};
