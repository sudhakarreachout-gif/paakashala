import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ArrowRight } from 'lucide-react';
import { useEnquiry } from '../context/EnquiryContext';
import { motion } from 'framer-motion';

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
            ? 'bg-[#F5F0E6]/96 backdrop-blur-md py-3.5 border-b border-[#151513]/15 shadow-xs text-[#151513]'
            : 'bg-gradient-to-b from-[#151513]/85 via-[#151513]/30 to-transparent py-6 text-[#F5F0E6]'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between">
          
          {/* Brand Wordmark */}
          <Link to="/" className="flex flex-col group focus:outline-none">
            <span
              className={`font-serif text-2xl lg:text-3xl font-bold tracking-widest transition-colors duration-300 ${
                isScrolled ? 'text-[#151513] group-hover:text-[#A88A4A]' : 'text-[#F5F0E6] group-hover:text-[#A88A4A]'
              }`}
            >
              PAAKASHALA
            </span>
            <span
              className={`text-[9px] tracking-[0.35em] font-sans font-medium uppercase -mt-0.5 ${
                isScrolled ? 'text-[#A88A4A]' : 'text-[#A88A4A]'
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
                  className={`text-xs font-sans font-medium tracking-widest uppercase transition-colors duration-300 py-1 relative ${
                    isScrolled
                      ? isActive ? 'text-[#151513] font-semibold' : 'text-[#151513]/75 hover:text-[#151513]'
                      : isActive ? 'text-[#F5F0E6] font-semibold' : 'text-[#F5F0E6]/80 hover:text-[#F5F0E6]'
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <motion.span
                      layoutId="activeNavLine"
                      className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#A88A4A]"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop ENQUIRE CTA */}
          <div className="hidden lg:flex items-center space-x-6">
            <button
              onClick={() => openEnquiryModal()}
              className={`group px-5 py-2.5 text-xs font-sans font-semibold tracking-widest uppercase transition-all duration-300 flex items-center border rounded-xs ${
                isScrolled
                  ? 'border-[#151513] text-[#151513] hover:bg-[#151513] hover:text-[#F5F0E6]'
                  : 'border-[#A88A4A]/70 text-[#F5F0E6] hover:bg-[#A88A4A] hover:text-[#151513]'
              }`}
            >
              <span>ENQUIRE</span>
              <ArrowRight className="w-3.5 h-3.5 ml-2 transition-transform duration-300 group-hover:translate-x-1" />
              {selectedItems.length > 0 && (
                <span className="ml-2 bg-[#A88A4A] text-[#151513] text-[9px] font-bold px-1.5 py-0.5">
                  {selectedItems.length}
                </span>
              )}
            </button>
          </div>

          {/* Mobile Hamburger Toggle */}
          <div className="flex lg:hidden items-center space-x-4">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`p-2 focus:outline-none ${isScrolled ? 'text-[#151513]' : 'text-[#F5F0E6]'}`}
              aria-label="Toggle Navigation"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </header>

      {/* Mobile Drawer Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex flex-col bg-[#F5F0E6] text-[#151513]">
          <div className="flex items-center justify-between p-6 border-b border-[#151513]/15">
            <Link
              to="/"
              onClick={() => setMobileMenuOpen(false)}
              className="flex flex-col"
            >
              <span className="font-serif text-2xl font-bold tracking-widest text-[#151513]">
                PAAKASHALA
              </span>
              <span className="text-[9px] tracking-[0.3em] text-[#A88A4A] uppercase font-sans font-medium">
                CATERERS • HYDERABAD
              </span>
            </Link>
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="text-[#151513] p-2 hover:text-[#A88A4A]"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <nav className="flex-1 px-8 py-10 flex flex-col space-y-8 overflow-y-auto">
            <Link
              to="/"
              onClick={() => setMobileMenuOpen(false)}
              className="font-serif text-3xl text-[#151513] hover:text-[#A88A4A]"
            >
              Home
            </Link>
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className={`font-serif text-3xl ${
                  location.pathname === link.path ? 'text-[#A88A4A] font-semibold' : 'text-[#151513]/75'
                }`}
              >
                {link.name}
              </Link>
            ))}

            <div className="pt-8 border-t border-[#151513]/15 space-y-4">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  openEnquiryModal();
                }}
                className="w-full bg-[#0B261C] text-[#F5F0E6] py-4 font-semibold text-xs tracking-widest uppercase flex items-center justify-center border border-[#A88A4A]/50"
              >
                <span>PLAN YOUR FEAST</span>
                <ArrowRight className="w-4 h-4 ml-2" />
              </button>
              <a
                href="tel:+919876543210"
                className="w-full border border-[#151513] text-[#151513] py-3.5 font-semibold text-xs tracking-widest uppercase flex items-center justify-center"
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
