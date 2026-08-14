import React, { useState } from 'react';
import { ArrowRight, Plus, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useEnquiry } from '../context/EnquiryContext';
import { SIGNATURE_DISHES } from '../data/menus';
import { CinematicHero } from '../components/CinematicHero';
import { RevealText } from '../components/RevealText';
import { ScrollImage } from '../components/ScrollImage';
import { HeritageFrame } from '../components/HeritageFrame';
import { EditorialFrame } from '../components/EditorialFrame';
import { HeritageDivider } from '../components/HeritageDivider';

export const HomePage: React.FC = () => {
  const { openEnquiryModal, openDrawerItem, addItem, isItemAdded } = useEnquiry();

  const muttonBiryani = SIGNATURE_DISHES[0]; // Hyderabadi Mutton Dum Biryani
  const haleemMarag = SIGNATURE_DISHES[1]; // Royal Mutton Haleem
  const telanganaFeast = SIGNATURE_DISHES[2]; // Telangana Pelli Spread

  // Pinned Craft Storytelling Step state
  const [craftStep, setCraftStep] = useState<number>(0);

  const craftSteps = [
    {
      label: 'RAW SPICES & INGREDIENTS',
      title: 'Ground by Hand Daily',
      text: 'Star anise, green cardamom, shahi jeera, Kashmiri saffron, and fresh mint leaves prepared every morning by master cooks.'
    },
    {
      label: 'WOOD EMBERS & DOUGH SEAL',
      title: 'Cooked Under Coal Dum',
      text: 'Long-grain fragrant basmati rice layered with marinated mutton and sealed with dough handis to trap moisture and natural aromas.'
    },
    {
      label: 'FEAST PRESENTATION',
      title: 'Served Fresh at Your Feast',
      text: 'Delivered in heavy brass handis and served hot to guests with authentic Mirchi Ka Salan and clotted cream desserts.'
    }
  ];

  return (
    <div className="space-y-0 text-[#151513] bg-[#F5F0E6] selection:bg-[#A88A4A] selection:text-[#151513] overflow-x-hidden">
      
      {/* CINEMATIC HERO (ENTRANCE) */}
      <CinematicHero />


      {/* ARCHITECTURAL INVITATION ("FOOD IS HOW WE WELCOME PEOPLE.") */}
      <section className="py-36 lg:py-48 px-6 lg:px-16 bg-handmade-paper relative border-b border-[#151513]/10">
        <div className="max-w-7xl mx-auto space-y-12">
          
          <div className="max-w-4xl space-y-6">
            <div className="flex items-center space-x-3">
              <span className="text-[10px] font-sans font-semibold tracking-[0.4em] text-[#A88A4A] uppercase block">
                THE PAAKASHALA WELCOME
              </span>
            </div>

            <RevealText type="clip" as="h2" className="font-serif text-4xl sm:text-6xl lg:text-7xl font-bold leading-[1.02] text-[#151513]">
              Food is how we welcome people.
            </RevealText>

            <HeritageDivider variant="brass" size="sm" className="justify-start" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end pt-2">
            <div className="lg:col-span-7 space-y-6 text-[#151513]/80 font-sans leading-relaxed text-base font-light">
              <p>
                In Hyderabad, food is never simply placed on the table. It arrives with a story — of family kitchens, slow-simmered handis over hot wood coals, raw spices ground by hand daily, and recipes refined across generations.
              </p>
              <p>
                Paakashala brings together the warmth of Telangana home cooking with the grandeur of Deccani royal feasts, served with quiet, effortless hospitality.
              </p>
            </div>

            <div className="lg:col-span-5 lg:pl-8">
              <EditorialFrame padding="p-6" className="bg-[#F5F0E6]">
                <span className="text-[10px] font-sans font-semibold text-[#A88A4A] uppercase tracking-widest block mb-2">
                  OUR CULINARY PROMISE
                </span>
                <p className="font-serif text-lg font-normal italic text-[#151513]">
                  "Every feast is prepared fresh on the day of the event using unadulterated cold-pressed oils, pure Ghee, and custom-ground spices."
                </p>
              </EditorialFrame>
            </div>
          </div>

        </div>
      </section>


      {/* ROYAL DECCANI HERITAGE ("FROM THE DECCAN.") */}
      <section className="py-36 lg:py-44 px-6 lg:px-16 bg-hyderabad-maroon-atmosphere text-[#F5F0E6] border-y border-[#A88A4A]/40 relative overflow-hidden">
        
        {/* Large Backdrop Display Word */}
        <div className="absolute top-10 right-4 pointer-events-none opacity-5 hidden lg:block select-none">
          <span className="font-serif text-[180px] font-bold uppercase tracking-tighter text-[#A88A4A]">
            DECCAN
          </span>
        </div>

        <div className="max-w-7xl mx-auto space-y-16 relative z-10">
          
          <div className="max-w-3xl space-y-4">
            <span className="text-[10px] font-sans font-semibold tracking-[0.4em] text-[#B77A25] uppercase block">
              ROYAL DECCANI HERITAGE
            </span>
            
            <RevealText type="clip" as="h2" className="font-serif text-4xl sm:text-6xl lg:text-7xl font-bold uppercase tracking-tight text-[#F5F0E6]">
              From the Deccan.
            </RevealText>
            
            <p className="text-base text-[#F5F0E6]/85 font-sans font-light leading-relaxed">
              Coal-dum Biryanis, rich aromatic Mutton Marag broth, slow-pounded Haleem, live Pathar Ka Gosht grills, and Shahi Double Ka Meetha garnished with slivered pistachios.
            </p>
          </div>

          {/* Dominant Biryani Photograph with Purpose-Built Deccan Image */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-7">
              <HeritageFrame innerPadding="p-1" className="bg-[#351218]">
                <ScrollImage
                  src="/images/deccan_biryani_editorial.png"
                  alt={muttonBiryani.name}
                  objectPosition="center center"
                  containerClassName="h-[480px] sm:h-[560px]"
                  onClick={() => openDrawerItem(muttonBiryani)}
                />
              </HeritageFrame>
            </div>

            <div className="lg:col-span-5 space-y-8">
              <div className="space-y-3">
                <span className="text-[10px] font-sans font-semibold tracking-[0.35em] uppercase text-[#A88A4A] block">
                  ROYAL NIZAMI CLASSIC
                </span>
                <h3
                  className="font-serif text-3xl sm:text-5xl font-bold text-[#F5F0E6] hover:text-[#A88A4A] transition-colors cursor-pointer leading-tight"
                  onClick={() => openDrawerItem(muttonBiryani)}
                >
                  {muttonBiryani.name}
                </h3>
              </div>

              <p className="text-sm sm:text-base text-[#F5F0E6]/80 leading-relaxed font-sans font-light">
                {muttonBiryani.description}
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-6">
                <button
                  onClick={() => openDrawerItem(muttonBiryani)}
                  className="text-xs font-sans font-semibold text-[#F5F0E6] hover:text-[#A88A4A] underline uppercase tracking-widest transition-colors"
                >
                  Inspect Dish Details &rarr;
                </button>

                <button
                  onClick={() => addItem(muttonBiryani)}
                  className={`px-5 py-2.5 text-xs font-sans font-semibold uppercase tracking-wider flex items-center border transition-all rounded-xs ${
                    isItemAdded(muttonBiryani.id)
                      ? 'bg-[#0B261C] text-[#F5F0E6] border-[#A88A4A]'
                      : 'border-[#F5F0E6]/40 text-[#F5F0E6] hover:border-[#A88A4A] hover:bg-[#A88A4A] hover:text-[#151513]'
                  }`}
                >
                  {isItemAdded(muttonBiryani.id) ? <Check className="w-3.5 h-3.5 mr-1.5" /> : <Plus className="w-3.5 h-3.5 mr-1.5" />}
                  {isItemAdded(muttonBiryani.id) ? 'Added' : 'Add to Enquiry'}
                </button>
              </div>
            </div>

          </div>

          {/* Secondary Deccani Detail */}
          {haleemMarag && (
            <div className="pt-8 border-t border-[#A88A4A]/30 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
              <div className="md:col-span-5 space-y-4">
                <span className="text-[10px] font-sans font-semibold text-[#A88A4A] uppercase tracking-widest block">
                  BESPOKE SPECIALTY
                </span>
                <h4 className="font-serif text-2xl sm:text-3xl font-bold text-[#F5F0E6]">
                  {haleemMarag.name}
                </h4>
                <p className="text-xs sm:text-sm text-[#F5F0E6]/80 font-sans font-light leading-relaxed">
                  {haleemMarag.description}
                </p>
                <button
                  onClick={() => openDrawerItem(haleemMarag)}
                  className="text-xs font-sans font-semibold text-[#A88A4A] hover:underline uppercase tracking-wider inline-block"
                >
                  Inspect Haleem Details &rarr;
                </button>
              </div>

              <div className="md:col-span-7">
                <EditorialFrame padding="p-1">
                  <ScrollImage
                    src="/images/mutton_haleem_marag.png"
                    alt={haleemMarag.name}
                    objectPosition="center center"
                    containerClassName="h-64 sm:h-80 border border-[#A88A4A]/40 shadow-xl"
                    onClick={() => openDrawerItem(haleemMarag)}
                  />
                </EditorialFrame>
              </div>
            </div>
          )}

        </div>
      </section>


      {/* SIGNATURE HERITAGE QUOTE */}
      <section className="py-28 px-6 lg:px-16 bg-handmade-paper border-b border-[#151513]/10 text-center">
        <div className="max-w-4xl mx-auto space-y-6">
          <span className="text-[10px] font-sans font-semibold tracking-[0.4em] text-[#A88A4A] uppercase block">
            THE SIGNATURE HERITAGE
          </span>
          <RevealText type="clip" as="h2" className="font-serif text-3xl sm:text-5xl font-bold text-[#151513]">
            "Some flavours need no introduction."
          </RevealText>
          <p className="text-xs sm:text-sm text-[#151513]/70 font-sans max-w-lg mx-auto font-light leading-relaxed">
            Slow-pounded over 12 hours, enriched with pure buffalo ghee, slivered pistachios, and caramelised onions.
          </p>
          <HeritageDivider variant="brass" size="sm" />
        </div>
      </section>


      {/* HERITAGE BANANA LEAF ("FROM THE TELANGANA TABLE.") */}
      <section className="py-36 lg:py-44 px-6 lg:px-16 bg-telangana-heritage border-b border-[#151513]/10 relative">
        
        {/* Large Backdrop Display Watermark */}
        <div className="absolute top-12 left-4 pointer-events-none opacity-4 hidden lg:block select-none">
          <span className="font-serif text-[160px] font-bold uppercase tracking-tighter text-[#151513]">
            TELANGANA
          </span>
        </div>

        <div className="max-w-7xl mx-auto space-y-16 relative z-10">
          
          <div className="max-w-3xl space-y-4">
            <span className="text-[10px] font-sans font-semibold tracking-[0.4em] text-[#A88A4A] uppercase block">
              HERITAGE BANANA LEAF FEASTS
            </span>
            
            <RevealText type="clip" as="h2" className="font-serif text-4xl sm:text-6xl lg:text-7xl font-bold text-[#151513]">
              From the Telangana Table.
            </RevealText>

            <p className="text-base text-[#151513]/80 font-sans font-light leading-relaxed">
              Fresh green banana leaf spreads served with Nethi Mudda Pappu, Mamidikaya Pappu, Pachi Pulusu, Gongura Mutton, Gutti Vankaya, and hot Nethi Bobbatlu drizzled with pure buffalo ghee.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            <div className="lg:col-span-7">
              <HeritageFrame innerPadding="p-1" className="bg-[#F5F0E6]">
                <ScrollImage
                  src="/images/telangana_banana_leaf_feast.png"
                  alt="Telangana Banana Leaf Feast"
                  objectPosition="center center"
                  containerClassName="h-96 sm:h-[520px]"
                  onClick={() => openDrawerItem(telanganaFeast)}
                />
              </HeritageFrame>
            </div>

            <div className="lg:col-span-5 space-y-8">
              <EditorialFrame padding="p-8" className="bg-[#F5F0E6]">
                <span className="text-[10px] font-sans font-semibold text-[#A88A4A] uppercase tracking-widest block mb-2">
                  తెలంగాణ సుందర వైభవం • BANANA LEAF FEAST
                </span>
                <p className="font-serif text-xl sm:text-2xl font-bold text-[#151513] leading-snug">
                  Nethi Mudda Pappu • Mamidikaya Pappu • Pachi Pulusu • Gongura Mutton • Gutti Vankaya • Nethi Bobbatlu
                </p>
                <p className="text-xs text-[#151513]/75 font-sans pt-4 leading-relaxed font-light">
                  A deeply sacred dining ritual served on natural banana leaves, honoring regional recipes with uncompromised authenticity.
                </p>
              </EditorialFrame>

              <div className="pt-2">
                <button
                  onClick={() => openEnquiryModal('Telugu Pelli Feast')}
                  className="bg-[#0B261C] hover:bg-[#123A2B] text-[#F5F0E6] font-semibold px-8 py-4 text-xs tracking-widest uppercase transition-colors border border-[#A88A4A]/40 rounded-xs shadow-xl flex items-center"
                >
                  <span>Request Telangana Feast Quote</span>
                  <ArrowRight className="w-4 h-4 ml-2" />
                </button>
              </div>
            </div>

          </div>

        </div>
      </section>


      {/* SLOW COOKING CRAFT ("FIRE, SMOKE & STEAM") */}
      <section className="py-36 lg:py-44 px-6 lg:px-16 bg-deccan-green-atmosphere text-[#F5F0E6] border-y border-[#A88A4A]/30 relative overflow-hidden">
        <div className="max-w-7xl mx-auto space-y-16 relative z-10">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-7 space-y-4">
              <span className="text-[10px] font-sans font-semibold tracking-[0.4em] text-[#A88A4A] uppercase block">
                FIRE, SMOKE & STEAM
              </span>
              <h2 className="font-serif text-4xl sm:text-6xl font-bold text-[#F5F0E6]">
                Slow cooked. Hand finished. Served with care.
              </h2>
            </div>
            
            <div className="lg:col-span-5 lg:text-right">
              <p className="text-xs sm:text-sm text-[#F5F0E6]/80 font-sans font-light leading-relaxed">
                Great catering is about timing, temperature, and respect for raw ingredients. Every dish is prepared fresh on the event day.
              </p>
            </div>
          </div>

          {/* Pinned Craft Storyboard */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            {/* Stable Photography */}
            <div className="lg:col-span-7">
              <HeritageFrame innerPadding="p-1" className="bg-[#0B261C]">
                <ScrollImage
                  src="/images/chef_dum_seal_craft.png"
                  alt="Chefs Preparing Dum Cooking Craft"
                  objectPosition="center center"
                  containerClassName="h-96 sm:h-[480px]"
                />
              </HeritageFrame>
            </div>

            {/* Step Storyboard Controls */}
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-3 border-b border-[#A88A4A]/30 pb-6">
                <span className="text-[10px] font-sans font-semibold text-[#A88A4A] uppercase tracking-widest block">
                  {craftSteps[craftStep].label}
                </span>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={craftStep}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.4 }}
                    className="space-y-3"
                  >
                    <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#F5F0E6]">
                      {craftSteps[craftStep].title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#F5F0E6]/85 font-sans font-light leading-relaxed">
                      {craftSteps[craftStep].text}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Step Selector Buttons */}
              <div className="flex items-center space-x-3 pt-2">
                {craftSteps.map((s, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCraftStep(idx)}
                    className={`px-4 py-2 text-[10px] font-sans font-semibold uppercase tracking-wider border transition-all rounded-xs ${
                      craftStep === idx
                        ? 'bg-[#A88A4A] text-[#151513] border-[#A88A4A]'
                        : 'border-[#F5F0E6]/30 text-[#F5F0E6]/70 hover:border-[#A88A4A] hover:text-[#F5F0E6]'
                    }`}
                  >
                    {s.label.split(' ')[0]}
                  </button>
                ))}
              </div>
            </div>

          </div>

        </div>
      </section>


      {/* THE WEDDING SAGA ("FOR THE DAYS EVERYONE REMEMBERS.") */}
      <section className="py-36 lg:py-44 px-6 lg:px-16 bg-celebration-heritage space-y-20 border-b border-[#151513]/10">
        
        <div className="max-w-4xl space-y-4">
          <span className="text-[10px] font-sans font-semibold tracking-[0.4em] text-[#A88A4A] uppercase block">
            THE WEDDING SAGA
          </span>
          <h2 className="font-serif text-5xl sm:text-7xl font-bold uppercase tracking-tight text-[#151513]">
            For the days everyone remembers.
          </h2>
          <p className="text-sm sm:text-base text-[#151513]/80 font-sans leading-relaxed font-light max-w-2xl">
            Multi-day wedding catering with distinct menus tailored for Haldi, Mehendi, Sangeet, Muhurtham/Nikah, and Reception banquets.
          </p>
          <HeritageDivider variant="brass" size="sm" className="justify-start" />
        </div>

        {/* Distinct Non-Duplicated Visual Sequence */}
        <div className="space-y-16 max-w-7xl mx-auto">
          {[
            { tag: 'HALDI / PELLI KUTURU', title: 'Haldi & Pelli Kuturu', focus: 'Pachi Pulusu, Majjiga, Garelu & Fresh Coolers', image: '/images/telangana_banana_leaf_feast.png' },
            { tag: 'MEHENDI & SANGEET', title: 'Mehendi & Sangeet', focus: 'Live Dosa Station, Pathar Ka Gosht & Banarasi Chaat', image: '/images/live_counter_dosa.png' },
            { tag: 'SACRED FEAST', title: 'Muhurtham / Nikah', focus: 'Telugu Pelli Banana Leaf Feast OR Hyderabadi Dum Biryani', image: '/images/hero_hyderabad_feast.png' },
            { tag: 'GRAND BANQUET', title: 'Reception & Walima', focus: 'Royal Nizami Spread, Mutton Marag & Shahi Desserts', image: '/images/wedding_catering_banquet.png' }
          ].map((item) => (
            <div key={item.title} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border-b border-[#151513]/15 pb-12">
              <div className="lg:col-span-5 space-y-4">
                <span className="text-[10px] font-sans font-semibold text-[#A88A4A] tracking-widest uppercase block">
                  {item.tag}
                </span>
                <h3 className="font-serif text-3xl sm:text-4xl font-bold text-[#151513]">
                  {item.title}
                </h3>
                <p className="text-sm text-[#151513]/75 font-sans italic font-normal">
                  "{item.focus}"
                </p>
              </div>

              <div className="lg:col-span-7">
                <EditorialFrame padding="p-1">
                  <ScrollImage
                    src={item.image}
                    alt={item.title}
                    objectPosition="center center"
                    containerClassName="h-72 sm:h-80 border border-[#151513]/15 shadow-md"
                  />
                </EditorialFrame>
              </div>
            </div>
          ))}
        </div>

      </section>


      {/* GUEST EXPERIENCE ("THE TABLE REMEMBERS.") */}
      <section className="py-36 lg:py-44 px-6 lg:px-16 bg-handmade-paper border-b border-[#151513]/10 text-center">
        <div className="max-w-4xl mx-auto space-y-8">
          <span className="text-[10px] font-sans font-semibold tracking-[0.4em] text-[#A88A4A] uppercase block">
            GUEST EXPERIENCE
          </span>
          <blockquote className="font-serif text-3xl sm:text-5xl lg:text-6xl font-bold text-[#151513] leading-tight">
            "The food was one of the most talked-about parts of our wedding. Our guests are still asking about the Mutton Dum Biryani."
          </blockquote>
          <div className="pt-2 space-y-1">
            <span className="font-sans text-xs font-semibold uppercase tracking-widest text-[#A88A4A] block">
              RAHUL & ANANYA REDDY
            </span>
            <span className="font-sans text-xs text-[#151513]/60 block">
              Wedding Reception at Boulder Hills, Hyderabad • 1,200 Guests
            </span>
          </div>
        </div>
      </section>


      {/* INVITATION TO ENQUIRE ("COME TO THE TABLE.") */}
      <section className="py-36 lg:py-48 px-6 bg-dark-lacquer text-[#F5F0E6] text-center border-t border-[#A88A4A]/30">
        <div className="max-w-3xl mx-auto space-y-6">
          <span className="text-[10px] font-sans font-semibold tracking-[0.4em] text-[#A88A4A] uppercase block">
            INVITATION TO ENQUIRE
          </span>
          
          <RevealText type="clip" as="h2" className="font-serif text-4xl sm:text-6xl font-bold text-[#F5F0E6] tracking-tight">
            The table remembers.
          </RevealText>

          <p className="text-sm text-[#F5F0E6]/70 font-sans font-light max-w-lg mx-auto">
            Speak with our culinary directors to design a custom feast proposal for your event.
          </p>

          <div className="pt-4">
            <button
              onClick={() => openEnquiryModal()}
              className="bg-[#A88A4A] hover:bg-[#B77A25] text-[#151513] font-semibold px-9 py-4 text-xs tracking-widest uppercase transition-all duration-300 inline-flex items-center border border-[#A88A4A] rounded-xs shadow-2xl"
            >
              <span>PLAN YOUR FEAST &rarr;</span>
            </button>
          </div>
        </div>
      </section>

    </div>
  );
};
