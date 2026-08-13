import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Plus, Check, ChevronRight, UtensilsCrossed } from 'lucide-react';
import { useEnquiry } from '../context/EnquiryContext';
import { SIGNATURE_DISHES } from '../data/menus';


export const HomePage: React.FC = () => {
  const { openEnquiryModal, openDrawerItem, addItem, isItemAdded } = useEnquiry();

  return (
    <div className="space-y-0 text-[#1C1E21] bg-[#FAF7F0] selection:bg-[#9E4731] selection:text-[#FAF7F0] overflow-x-hidden">
      
      {/* ============================================================
          SCENE 1: CINEMATIC OPENING (ENVIRONMENTAL HERO)
      ============================================================ */}
      <section className="relative min-h-screen flex items-end pb-28 pt-40 px-6 lg:px-16 overflow-hidden bg-[#16181A]">
        {/* Full Viewport Background Image with Slow Zoom & Vignette */}
        <div className="absolute inset-0 z-0">
          <img
            src="/images/hero_hyderabad_feast.png"
            alt="Hyderabadi Wedding Feast"
            className="w-full h-full object-cover object-center filter brightness-[0.70] contrast-[1.05] animate-slow-zoom"
          />
          <div className="absolute inset-0 hero-vignette" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#16181A] via-transparent to-black/30" />
        </div>

        {/* Multi-Plane Typographic Composition */}
        <div className="relative z-10 max-w-7xl w-full space-y-10 text-[#FAF7F0] animate-fade-up">
          
          <div className="space-y-2">
            {/* Plane 1: Small Restrained Annotation */}
            <div className="inline-flex items-center space-x-2 text-[10px] font-sans font-medium tracking-[0.35em] text-[#A88C4B] uppercase">
              <UtensilsCrossed className="w-3.5 h-3.5 text-[#A88C4B]" />
              <span>PAAKASHALA CATERERS • HYDERABAD & TELANGANA</span>
            </div>

            {/* Plane 2 & 3: Multi-Plane Typography */}
            <div className="pt-2">
              <span className="block font-sans text-xs sm:text-sm font-semibold tracking-[0.4em] text-[#FAF7F0]/70 uppercase mb-1">
                BORN IN
              </span>
              <h1 className="font-serif text-6xl sm:text-8xl lg:text-9xl xl:text-[130px] font-bold tracking-tight leading-[0.88] uppercase text-[#FAF7F0]">
                HYDERABAD.
              </h1>
              <div className="flex flex-wrap items-baseline gap-4 mt-2">
                <span className="font-serif text-3xl sm:text-5xl lg:text-6xl italic font-normal text-[#FAF7F0]/90">
                  made for
                </span>
                <span className="font-serif text-5xl sm:text-7xl lg:text-8xl italic font-normal text-[#9E4731]">
                  celebrations.
                </span>
              </div>
            </div>
          </div>

          <p className="text-base sm:text-xl text-[#FAF7F0]/85 font-sans max-w-2xl font-light leading-relaxed">
            From intimate family gatherings to grand weddings, we bring the authentic flavours of Telangana and the Deccan to your table.
          </p>

          <div className="pt-4 flex flex-col sm:flex-row items-start sm:items-center gap-6">
            <button
              onClick={() => openEnquiryModal()}
              className="bg-[#12291D] hover:bg-[#193828] text-[#FAF7F0] font-semibold px-9 py-4 text-xs tracking-widest uppercase transition-all duration-300 flex items-center border border-[#A88C4B]/40 hover:border-[#A88C4B] shadow-2xl group"
            >
              <span>Plan Your Feast</span>
              <ArrowRight className="w-4 h-4 ml-3 transition-transform duration-300 group-hover:translate-x-1" />
            </button>

            <Link
              to="/menus"
              className="text-xs font-sans font-semibold tracking-widest text-[#FAF7F0] hover:text-[#A88C4B] uppercase transition-colors flex items-center py-2 border-b border-white/30 hover:border-[#A88C4B] group"
            >
              <span>Explore Our Cuisine</span>
              <ChevronRight className="w-4 h-4 ml-1 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>

        </div>
      </section>


      {/* ============================================================
          SCENE 2: QUIET HUMANITY (BREATHING ROOM & ASYMMETRY)
      ============================================================ */}
      <section className="py-36 lg:py-48 px-6 lg:px-16 bg-[#FAF7F0] bg-parchment-texture relative">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          <div className="lg:col-span-8 space-y-6">
            <h2 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-bold leading-[1.02] text-[#1C1E21]">
              Food is how we welcome people.
            </h2>
          </div>

          <div className="lg:col-span-4 space-y-6 lg:pt-12 text-[#1C1E21]/80 font-sans leading-relaxed text-base">
            <p>
              In Hyderabad, food is never simply placed on the table. It arrives with a story — of family kitchens, slow-simmered handis, raw spices ground by hand, and recipes refined over centuries.
            </p>
            <p>
              Paakashala brings together the warmth of Telangana home cooking with the grandeur of Deccani royal feasts, served with quiet, effortless hospitality.
            </p>
          </div>

        </div>
      </section>


      {/* ============================================================
          SCENE 3: HYDERABADI PLACE MOMENT (ARCHITECTURAL ENVIRONMENT)
      ============================================================ */}
      <section className="relative py-36 bg-deccan-green-rich text-[#FAF7F0] overflow-hidden border-y border-[#254F3A]">
        <div className="max-w-7xl mx-auto px-6 lg:px-16 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          
          <div className="lg:col-span-5 space-y-6">
            <span className="text-[10px] font-sans font-semibold tracking-[0.35em] text-[#A88C4B] uppercase block">
              THE DECCANI LANDSCAPE
            </span>
            <h2 className="font-serif text-6xl sm:text-8xl font-bold uppercase tracking-tight text-[#FAF7F0] leading-[0.9]">
              Hyderabad.
            </h2>
            <p className="text-base text-[#FAF7F0]/85 font-sans leading-relaxed">
              A city where cultures meet at the dining table. Where aromatic basmati steam marks a wedding, and Gongura sourness grounds a family reunion.
            </p>
          </div>

          <div className="lg:col-span-7 relative h-96 sm:h-[540px] overflow-hidden arch-crop border border-[#A88C4B]/30 shadow-2xl group">
            <img
              src="/images/hero_hyderabad_feast.png"
              alt="Hyderabad Culinary Environment"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#12291D]/80 via-transparent to-transparent" />
          </div>

        </div>
      </section>


      {/* ============================================================
          SCENE 4: FIRST FOOD REVEAL (DOMINANT UNBOXED BIRYANI)
      ============================================================ */}
      <section className="py-36 lg:py-44 px-6 lg:px-16 bg-[#FAF7F0] space-y-16">
        
        {SIGNATURE_DISHES[0] && (
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Dominant Food Photograph */}
            <div
              className="lg:col-span-7 relative h-[450px] sm:h-[580px] overflow-hidden cursor-pointer group shadow-2xl"
              onClick={() => openDrawerItem(SIGNATURE_DISHES[0])}
            >
              <img
                src={SIGNATURE_DISHES[0].image}
                alt={SIGNATURE_DISHES[0].name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </div>

            {/* Overlapping Typography & Story */}
            <div className="lg:col-span-5 space-y-8">
              <div className="space-y-3">
                <span className="text-[10px] font-sans font-semibold tracking-[0.3em] uppercase text-[#9E4731]">
                  ROYAL DUM SPECIALTY
                </span>
                <h2
                  className="font-serif text-4xl sm:text-6xl font-bold text-[#1C1E21] hover:text-[#9E4731] transition-colors cursor-pointer leading-[0.98]"
                  onClick={() => openDrawerItem(SIGNATURE_DISHES[0])}
                >
                  {SIGNATURE_DISHES[0].name}
                </h2>
              </div>

              <p className="text-base text-[#1C1E21]/80 leading-relaxed font-sans font-light">
                {SIGNATURE_DISHES[0].description}
              </p>

              <div className="pt-2 flex items-center space-x-6">
                <button
                  onClick={() => openDrawerItem(SIGNATURE_DISHES[0])}
                  className="text-xs font-sans font-semibold text-[#12291D] hover:underline uppercase tracking-wider"
                >
                  Inspect Dish Details &rarr;
                </button>
                <button
                  onClick={() => addItem(SIGNATURE_DISHES[0])}
                  className={`px-5 py-2.5 text-xs font-sans font-semibold uppercase tracking-wider flex items-center border transition-all ${
                    isItemAdded(SIGNATURE_DISHES[0].id)
                      ? 'bg-emerald-800 text-white border-emerald-800'
                      : 'border-[#12291D] text-[#12291D] hover:bg-[#12291D] hover:text-[#FAF7F0]'
                  }`}
                >
                  {isItemAdded(SIGNATURE_DISHES[0].id) ? <Check className="w-3.5 h-3.5 mr-1.5" /> : <Plus className="w-3.5 h-3.5 mr-1.5" />}
                  {isItemAdded(SIGNATURE_DISHES[0].id) ? 'Added' : 'Add to Enquiry'}
                </button>
              </div>
            </div>

          </div>
        )}

      </section>


      {/* ============================================================
          SCENE 5: MACRO FOOD MOMENT (SINGLE WORD CULINARY FOCUS)
      ============================================================ */}
      <section className="py-32 bg-[#F3ECE1] border-y border-[#E2D9C5] px-6 lg:px-16">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-6 relative h-96 sm:h-[480px] overflow-hidden shadow-xl">
            <img
              src="/images/chef_craft_spices.png"
              alt="Macro Spice Crafting"
              className="w-full h-full object-cover filter contrast-[1.1]"
            />
          </div>

          <div className="lg:col-span-6 space-y-6">
            <h2 className="font-serif text-7xl sm:text-9xl font-bold text-[#1C1E21] tracking-tight uppercase leading-none">
              DUM.
            </h2>
            <p className="text-lg font-serif text-[#9E4731] italic">
              "Slow-cooked over hot wood coals in sealed handis."
            </p>
            <p className="text-sm text-[#1C1E21]/80 font-sans leading-relaxed max-w-md">
              Raw spices ground by hand daily — star anise, green cardamom, shahi jeera, saffron, and fresh mint leaves layered over fragrant basmati rice.
            </p>
          </div>

        </div>
      </section>


      {/* ============================================================
          SCENE 6: SIGNATURE EXPANDABLE FEAST TRANSFORMATION
      ============================================================ */}
      <section className="relative py-40 bg-[#16181A] text-[#FAF7F0] overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-16 space-y-12 text-center">
          
          <div className="space-y-4 max-w-3xl mx-auto">
            <span className="text-[10px] font-sans font-semibold tracking-[0.35em] text-[#A88C4B] uppercase block">
              THE PAAKASHALA BANQUET
            </span>
            <h2 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-bold uppercase tracking-tight text-[#FAF7F0]">
              A feast for every table.
            </h2>
          </div>

          <div className="relative h-[480px] sm:h-[620px] w-full max-w-6xl mx-auto overflow-hidden border border-[#A88C4B]/40 shadow-2xl group">
            <img
              src="/images/hero_hyderabad_feast.png"
              alt="Grand Banquet Spread"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#16181A] via-transparent to-transparent" />
            
            <div className="absolute bottom-10 left-8 right-8 flex flex-col sm:flex-row items-end justify-between gap-6 text-left">
              <div>
                <h3 className="font-serif text-3xl font-bold text-[#FAF7F0]">
                  Grand Royal Banquet Setup
                </h3>
                <p className="text-xs text-[#FAF7F0]/80 font-sans mt-1 max-w-md">
                  Serving 100 to 5,000 guests across Hyderabad & Telangana with live cooking counters and butler service.
                </p>
              </div>
              
              <button
                onClick={() => openEnquiryModal()}
                className="bg-[#FAF7F0] hover:bg-[#F3ECE1] text-[#16181A] font-semibold px-8 py-4 text-xs tracking-widest uppercase transition-colors shrink-0 shadow-2xl"
              >
                Plan Your Banquet &rarr;
              </button>
            </div>
          </div>

        </div>
      </section>


      {/* ============================================================
          SCENE 7: TELANGANA TABLE (ASYMMETRIC BANANA LEAF FEAST)
      ============================================================ */}
      <section className="py-36 lg:py-44 px-6 lg:px-16 bg-[#F3ECE1] border-y border-[#E2D9C5] bg-warm-ivory-glow">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column Story */}
          <div className="lg:col-span-5 space-y-6">
            <span className="text-[10px] font-sans font-semibold tracking-[0.3em] text-[#9E4731] uppercase block">
              HERITAGE BANANA LEAF RITUALS
            </span>
            <h2 className="font-serif text-4xl sm:text-6xl font-bold text-[#1C1E21] leading-tight">
              The Telangana Table.
            </h2>
            <p className="text-sm text-[#1C1E21]/80 leading-relaxed font-sans">
              Fresh green banana leaf feasts served with Nethi Mudda Pappu, Mamidikaya Pappu, Pachi Pulusu, Gongura Mutton, Gutti Vankaya, and hot Nethi Bobbatlu drizzled with pure buffalo ghee.
            </p>

            <div className="pt-2">
              <button
                onClick={() => openEnquiryModal('Telugu Pelli Feast')}
                className="bg-[#12291D] hover:bg-[#193828] text-[#FAF7F0] font-semibold px-8 py-4 text-xs tracking-widest uppercase transition-colors"
              >
                Request Telangana Feast Quote &rarr;
              </button>
            </div>
          </div>

          {/* Right Column Asymmetric Dining Composition */}
          <div className="lg:col-span-7 space-y-8">
            <div className="relative h-96 sm:h-[520px] overflow-hidden border border-[#E2D9C5] shadow-xl group">
              <img
                src="/images/telangana_traditional_feast.png"
                alt="Telangana Banana Leaf Feast"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
              />
            </div>

            <div className="p-8 bg-[#FAF7F0] border border-[#E2D9C5] space-y-3">
              <span className="text-[10px] font-sans font-semibold text-[#9E4731] uppercase tracking-wider block">
                తెలంగాణ సుందర వైభవం • HERITAGE FEAST
              </span>
              <p className="font-serif text-xl font-bold text-[#1C1E21]">
                Nethi Mudda Pappu • Mamidikaya Pappu • Pachi Pulusu • Gongura Mutton • Gutti Vankaya • Nethi Bobbatlu
              </p>
            </div>
          </div>

        </div>
      </section>


      {/* ============================================================
          SCENE 8: THE DECCAN TABLE (EVENING ROYAL BURGUNDY BANQUET)
      ============================================================ */}
      <section className="py-36 lg:py-44 px-6 lg:px-16 bg-deccan-maroon-rich text-[#FAF7F0] border-y border-[#A88C4B]/30 relative overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          
          <div className="lg:col-span-6 space-y-8">
            <span className="text-[10px] font-sans font-semibold tracking-[0.3em] text-[#A88C4B] uppercase block">
              ROYAL NIZAMI & DECCANI BANQUETS
            </span>
            <h2 className="font-serif text-4xl sm:text-6xl font-bold text-[#FAF7F0] leading-tight">
              The Deccan Table.
            </h2>
            <p className="text-sm text-[#FAF7F0]/85 leading-relaxed font-sans">
              Slow-cooked coal Dum Biryanis, rich aromatic Mutton Marag broth, live Pathar Ka Gosht, flaky Sheermal bread, and Shahi Double Ka Meetha garnished with slivered pistachios and silver leaf.
            </p>

            <div className="pt-4">
              <button
                onClick={() => openEnquiryModal('Nikah & Walima')}
                className="bg-[#FAF7F0] hover:bg-[#F3ECE1] text-[#2E151A] font-semibold px-8 py-4 text-xs tracking-widest uppercase transition-colors shadow-xl"
              >
                Request Nikah & Walima Quote &rarr;
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 relative h-96 sm:h-[500px] overflow-hidden border border-[#A88C4B]/40 shadow-2xl group">
            <img
              src="/images/mutton_haleem_marag.png"
              alt="Royal Deccani Haleem & Marag"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
            />
          </div>

        </div>
      </section>


      {/* ============================================================
          SCENE 9: MADE BY HAND (HUMANITY IN COOKING & CRAFT)
      ============================================================ */}
      <section className="py-32 bg-[#FAF7F0] px-6 lg:px-16 border-b border-[#E2D9C5]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-6 space-y-6">
            <span className="text-[10px] font-sans font-semibold tracking-[0.3em] text-[#9E4731] uppercase block">
              CULINARY CRAFTSMANSHIP
            </span>
            <h2 className="font-serif text-4xl sm:text-6xl font-bold text-[#1C1E21]">
              Made by hand.
            </h2>
            <p className="text-base text-[#1C1E21]/80 font-sans leading-relaxed">
              Great catering is not simply about making more food. It is about respecting ingredients, timing every dish, and ensuring the last guest experiences the same care as the first.
            </p>
          </div>

          <div className="lg:col-span-6 relative h-96 overflow-hidden border border-[#E2D9C5] shadow-xl">
            <img
              src="/images/live_counter_dosa.png"
              alt="Chefs Preparing Food Live"
              className="w-full h-full object-cover"
            />
          </div>

        </div>
      </section>


      {/* ============================================================
          SCENE 10: FLOWING EDITORIAL CELEBRATIONS (NO CARDS!)
      ============================================================ */}
      <section className="py-36 lg:py-44 px-6 lg:px-16 bg-[#FAF7F0] space-y-20">
        
        <div className="max-w-4xl space-y-4">
          <span className="text-[10px] font-sans font-semibold tracking-[0.3em] text-[#9E4731] uppercase block">
            THE WEDDING SAGA
          </span>
          <h2 className="font-serif text-5xl sm:text-7xl font-bold uppercase tracking-tight text-[#1C1E21]">
            For the days everyone remembers.
          </h2>
          <p className="text-sm text-[#1C1E21]/80 font-sans leading-relaxed">
            Multi-day wedding catering with distinct menus tailored for Haldi, Mehendi, Sangeet, Muhurtham/Nikah, and Reception banquets.
          </p>
        </div>

        {/* Flowing Asymmetric Sequence (NO 3-card or 4-card grids!) */}
        <div className="space-y-16 max-w-7xl mx-auto">
          {[
            { tag: 'CEREMONY I', title: 'Haldi & Pelli Kuturu', focus: 'Pachi Pulusu, Majjiga, Garelu & Fresh Coolers', image: '/images/telangana_traditional_feast.png' },
            { tag: 'CEREMONY II', title: 'Mehendi & Sangeet', focus: 'Live Dosa Station, Pathar Ka Gosht & Banarasi Chaat', image: '/images/live_counter_dosa.png' },
            { tag: 'SACRED FEAST', title: 'Muhurtham / Nikah', focus: 'Telugu Pelli Banana Leaf Feast OR Hyderabadi Dum Biryani', image: '/images/hero_hyderabad_feast.png' },
            { tag: 'GRAND BANQUET', title: 'Reception & Walima', focus: 'Royal Nizami Spread, Mutton Marag & Shahi Desserts', image: '/images/dum_biryani_plated.png' }
          ].map((item, idx) => (
            <div key={item.title} className={`grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border-b border-[#E2D9C5] pb-12 ${idx % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
              <div className="lg:col-span-5 space-y-4">
                <span className="text-[10px] font-sans font-semibold text-[#9E4731] tracking-widest uppercase block">
                  {item.tag}
                </span>
                <h3 className="font-serif text-3xl sm:text-4xl font-bold text-[#1C1E21]">
                  {item.title}
                </h3>
                <p className="text-sm text-[#1C1E21]/75 font-sans italic">
                  "{item.focus}"
                </p>
              </div>

              <div className="lg:col-span-7 relative h-72 sm:h-80 overflow-hidden shadow-lg">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          ))}
        </div>

      </section>


      {/* ============================================================
          SCENE 11: QUIET ROYAL FOOTER TRANSITION
      ============================================================ */}
      <section className="py-36 lg:py-48 px-6 bg-parchment-texture text-center border-t border-[#E2D9C5]">
        <div className="max-w-3xl mx-auto space-y-4">
          <h2 className="font-serif text-4xl sm:text-6xl font-bold text-[#1C1E21] tracking-tight">
            The table remembers.
          </h2>
          <p className="text-xs font-sans text-[#1C1E21]/60 uppercase tracking-widest">
            HYDERABADI & TELANGANA CATERING MASTERS
          </p>
        </div>
      </section>

    </div>
  );
};
