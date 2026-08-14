import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, UtensilsCrossed } from 'lucide-react';
import { useEnquiry } from '../context/EnquiryContext';

export const CinematicHero: React.FC = () => {
  const { openEnquiryModal } = useEnquiry();

  return (
    <section className="relative min-h-screen flex items-end pb-20 pt-36 px-6 lg:px-16 overflow-hidden bg-[#151513]">
      {/* Background Photography (Autonomous Ambient Scale 1.00 -> 1.025 over 16s, NOT scroll-linked) */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <motion.img
          src="/images/hero_hyderabad_feast.png"
          alt="Hyderabadi Wedding Feast"
          initial={{ scale: 1.0, opacity: 0.65 }}
          animate={{ scale: 1.025, opacity: 0.78 }}
          transition={{ duration: 16, ease: 'easeOut', repeat: Infinity, repeatType: 'reverse' }}
          style={{ objectPosition: 'center 40%' }}
          className="w-full h-full object-cover filter contrast-[1.08] brightness-[0.70]"
        />
        {/* Film Grain & Dark Vignette Overlays */}
        <div className="absolute inset-0 film-grain pointer-events-none" />
        <div className="absolute inset-0 hero-vignette pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#151513] via-transparent to-black/40 pointer-events-none" />
      </div>

      {/* Layered Content */}
      <div className="relative z-10 max-w-7xl w-full space-y-8 text-[#F5F0E6]">
        
        {/* 1. Brand Mark & Location Tag (200ms) */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="inline-flex items-center space-x-3 text-[10px] font-sans font-semibold tracking-[0.4em] text-[#A88A4A] uppercase"
        >
          <UtensilsCrossed className="w-3.5 h-3.5 text-[#A88A4A]" />
          <span>PAAKASHALA CATERERS • HYDERABAD & TELANGANA</span>
        </motion.div>

        {/* 2. Curtain-Opening Sequential Typography Reveal (400ms - 600ms) */}
        <div className="space-y-2 pt-1">
          
          <div className="overflow-hidden">
            <motion.span
              initial={{ y: '100%', opacity: 0 }}
              animate={{ y: '0%', opacity: 0.8 }}
              transition={{ duration: 0.85, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="block font-sans text-xs sm:text-sm font-semibold tracking-[0.45em] text-[#F5F0E6]/80 uppercase"
            >
              CATERERS TO THE DECCAN
            </motion.span>
          </div>

          <div className="overflow-hidden py-1">
            <motion.h1
              initial={{ y: '108%' }}
              animate={{ y: '0%' }}
              transition={{ duration: 1.0, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="font-serif text-6xl sm:text-8xl lg:text-9xl xl:text-[130px] font-bold tracking-tight leading-[0.88] uppercase text-[#F5F0E6]"
            >
              HYDERABAD,
            </motion.h1>
          </div>

          <div className="flex flex-wrap items-baseline gap-4 pt-1 overflow-hidden">
            <motion.span
              initial={{ y: '100%', opacity: 0 }}
              animate={{ y: '0%', opacity: 0.9 }}
              transition={{ duration: 0.85, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="font-serif text-3xl sm:text-5xl lg:text-6xl italic font-normal text-[#F5F0E6]/90"
            >
              made for
            </motion.span>

            <motion.span
              initial={{ y: '100%', opacity: 0 }}
              animate={{ y: '0%', opacity: 1 }}
              transition={{ duration: 0.95, delay: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="font-serif text-5xl sm:text-7xl lg:text-8xl italic font-normal text-[#A88A4A]"
            >
              celebrations.
            </motion.span>
          </div>

        </div>

        {/* 3. Hairline Brass Line Draw */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.0, delay: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="h-[1px] bg-[#A88A4A]/40 w-full max-w-xl origin-left"
        />

        {/* 4. Subtitle Narrative (800ms) */}
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-base sm:text-xl text-[#F5F0E6]/85 font-sans max-w-2xl font-light leading-relaxed"
        >
          From intimate family gatherings to grand wedding banquets, we bring the authentic flavours of Telangana and the Deccan to your table.
        </motion.p>

        {/* 5. Understated Action Buttons (950ms) */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.95, ease: [0.22, 1, 0.36, 1] }}
          className="pt-2 flex flex-col sm:flex-row items-start sm:items-center gap-6"
        >
          <button
            onClick={() => openEnquiryModal()}
            className="bg-[#0B261C] hover:bg-[#123A2B] text-[#F5F0E6] font-semibold px-9 py-4 text-xs tracking-widest uppercase transition-all duration-300 flex items-center border border-[#A88A4A]/50 hover:border-[#A88A4A] shadow-2xl group rounded-xs"
          >
            <span>ENQUIRE FOR YOUR FEAST</span>
            <ArrowRight className="w-4 h-4 ml-3 transition-transform duration-300 group-hover:translate-x-1" />
          </button>

          <Link
            to="/menus"
            className="text-xs font-sans font-semibold tracking-widest text-[#F5F0E6] hover:text-[#A88A4A] uppercase transition-colors flex items-center py-2.5 border-b border-[#F5F0E6]/30 hover:border-[#A88A4A] group"
          >
            <span>EXPLORE THE MENU</span>
            <ArrowRight className="w-3.5 h-3.5 ml-2 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </motion.div>

      </div>
    </section>
  );
};
