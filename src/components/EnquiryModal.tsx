import React, { useState } from 'react';
import { X, Check, ArrowRight, ArrowLeft, MessageCircle } from 'lucide-react';
import { useEnquiry } from '../context/EnquiryContext';

export const EnquiryModal: React.FC = () => {
  const { isEnquiryModalOpen, closeEnquiryModal, selectedItems, removeItem } = useEnquiry();

  const [step, setStep] = useState<number>(1);
  const [eventType, setEventType] = useState<string>('Wedding');
  const [eventDate, setEventDate] = useState<string>('');
  const [guestCount, setGuestCount] = useState<string>('250–500');
  const [cuisineStyle, setCuisineStyle] = useState<string>('Mixed Hyderabadi & Telangana');
  const [servicesNeeded, setServicesNeeded] = useState<string[]>([
    'Full Catering & Live Counters',
    'Wait Staff & Service'
  ]);
  const [fullName, setFullName] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [venue, setVenue] = useState<string>('');
  const [submitted, setSubmitted] = useState<boolean>(false);

  if (!isEnquiryModalOpen) return null;

  const eventOptions = [
    'Wedding & Reception',
    'Nikah & Walima',
    'Telugu Pelli Feast',
    'Birthday & Anniversary',
    'Engagement / Mehendi / Sangeet',
    'Housewarming (Gruhapravesham)',
    'Corporate & VIP Gala',
    'Traditional Ceremony / Puja'
  ];

  const guestCountOptions = [
    '< 50 Guests',
    '50 – 100 Guests',
    '100 – 250 Guests',
    '250 – 500 Guests',
    '500 – 1,000 Guests',
    '1,000+ Guests'
  ];

  const cuisineOptions = [
    'Hyderabadi / Deccani Specialty',
    'Telangana Traditional Feast',
    'Mixed Hyderabadi & Telangana',
    'Pure Vegetarian Heritage',
    'Modern Fusion & International'
  ];

  const serviceOptions = [
    'Full Catering & Live Counters',
    'Food Supply Only (Buffet Handis)',
    'Live Cooking Counters',
    'Dessert & Beverage Bar',
    'Wait Staff & Butler Service',
    'Complete End-to-End Event Dining'
  ];

  const toggleService = (srv: string) => {
    setServicesNeeded((prev) =>
      prev.includes(srv) ? prev.filter((s) => s !== srv) : [...prev, srv]
    );
  };

  const handleNext = () => {
    if (step < 6) setStep(step + 1);
  };

  const handlePrev = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const generateWhatsAppMessage = () => {
    const selectedDishesText = selectedItems.length > 0
      ? `Selected Dishes: ${selectedItems.map((i) => i.name).join(', ')}`
      : 'Menu: Custom Consultation';
    const text = `Hi Paakashala Caterers,\n\nI would like to enquire about catering for my ${eventType} on ${eventDate || 'TBD'} for approximately ${guestCount}.\n\nCuisine Style: ${cuisineStyle}\nLocation: ${venue || 'Hyderabad'}\nName: ${fullName}\n${selectedDishesText}`;
    return `https://wa.me/919876543210?text=${encodeURIComponent(text)}`;
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-[#151513]/80 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 animate-fade-in">
      <div className="relative w-full max-w-3xl bg-[#F5F0E6] border border-[#151513]/15 text-[#151513] shadow-2xl overflow-hidden my-8 rounded-xs">
        
        {/* Header Bar */}
        <div className="flex items-center justify-between p-6 border-b border-[#151513]/15 bg-[#E8DDC9]/50">
          <div>
            <span className="text-[10px] font-sans font-semibold tracking-widest text-[#A88A4A] uppercase block">
              PAAKASHALA CATERERS • PLAN YOUR FEAST
            </span>
            <h2 className="font-serif text-2xl font-bold text-[#151513]">
              {submitted ? 'Enquiry Confirmed' : `Step ${step} of 6 — ${
                step === 1 ? 'Occasion' :
                step === 2 ? 'Date & Schedule' :
                step === 3 ? 'Guest Count' :
                step === 4 ? 'Cuisine Direction' :
                step === 5 ? 'Services Required' : 'Contact & Review'
              }`}
            </h2>
          </div>
          <button
            onClick={closeEnquiryModal}
            className="p-2 text-[#151513]/70 hover:text-[#A88A4A] transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Step Progress Bar */}
        {!submitted && (
          <div className="w-full bg-[#E8DDC9] h-1">
            <div
              className="bg-[#0B261C] h-1 transition-all duration-500 ease-out"
              style={{ width: `${(step / 6) * 100}%` }}
            />
          </div>
        )}

        {/* Modal Body */}
        <div className="p-6 sm:p-8">
          {submitted ? (
            /* Submission Confirmation Screen */
            <div className="text-center py-8 space-y-6 animate-fade-in">
              <div className="w-16 h-16 bg-[#0B261C]/10 border border-[#0B261C] rounded-full flex items-center justify-center mx-auto text-[#0B261C]">
                <Check className="w-8 h-8" />
              </div>
              <div className="space-y-2">
                <h3 className="font-serif text-3xl font-bold text-[#151513]">
                  Your feast has officially begun.
                </h3>
                <p className="text-sm text-[#151513]/80 max-w-md mx-auto leading-relaxed font-sans font-light">
                  Thank you, <span className="text-[#A88A4A] font-semibold">{fullName || 'Valued Guest'}</span>. Our culinary director will review your event details and reach out within 2 hours.
                </p>
              </div>

              {/* Summary box */}
              <div className="max-w-md mx-auto p-5 bg-[#E8DDC9]/50 border border-[#151513]/15 text-left text-xs space-y-2 text-[#151513]/85 rounded-xs">
                <p><strong className="text-[#A88A4A]">Event:</strong> {eventType}</p>
                <p><strong className="text-[#A88A4A]">Guests:</strong> {guestCount}</p>
                <p><strong className="text-[#A88A4A]">Style:</strong> {cuisineStyle}</p>
                {selectedItems.length > 0 && (
                  <p><strong className="text-[#A88A4A]">Selected Dishes ({selectedItems.length}):</strong> {selectedItems.map(i => i.name).join(', ')}</p>
                )}
              </div>

              {/* Action buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
                <a
                  href={generateWhatsAppMessage()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto bg-[#0B261C] hover:bg-[#123A2B] text-[#F5F0E6] font-semibold px-6 py-3.5 text-xs tracking-widest uppercase flex items-center justify-center transition-colors border border-[#A88A4A]/40 rounded-xs"
                >
                  <MessageCircle className="w-4 h-4 mr-2" />
                  INSTANT WHATSAPP CONNECT
                </a>
                <button
                  onClick={closeEnquiryModal}
                  className="w-full sm:w-auto border border-[#151513] text-[#151513] hover:bg-[#151513] hover:text-[#F5F0E6] px-6 py-3.5 text-xs tracking-widest uppercase transition-colors font-semibold rounded-xs"
                >
                  BACK TO WEBSITE
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              {/* Step 1: Event Type */}
              {step === 1 && (
                <div className="space-y-4 animate-fade-in">
                  <h3 className="text-xs font-sans font-semibold text-[#A88A4A] uppercase tracking-wider">
                    What celebration are you planning?
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {eventOptions.map((opt) => (
                      <button
                        type="button"
                        key={opt}
                        onClick={() => setEventType(opt)}
                        className={`p-4 text-left border transition-all duration-300 flex items-center justify-between rounded-xs ${
                          eventType === opt
                            ? 'border-[#0B261C] bg-[#0B261C] text-[#F5F0E6] font-semibold'
                            : 'border-[#151513]/15 bg-[#E8DDC9]/40 text-[#151513] hover:border-[#0B261C]'
                        }`}
                      >
                        <span className="text-sm font-serif">{opt}</span>
                        {eventType === opt && <Check className="w-4 h-4 text-[#F5F0E6]" />}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 2: Date */}
              {step === 2 && (
                <div className="space-y-6 animate-fade-in">
                  <h3 className="text-xs font-sans font-semibold text-[#A88A4A] uppercase tracking-wider">
                    When is the event scheduled?
                  </h3>
                  <div className="space-y-4">
                    <label className="block text-xs font-semibold text-[#151513]/80 uppercase tracking-wider">
                      Event Date (Approximate or Confirmed)
                    </label>
                    <input
                      type="date"
                      value={eventDate}
                      onChange={(e) => setEventDate(e.target.value)}
                      className="w-full bg-[#F5F0E6] border border-[#151513]/15 text-[#151513] p-3 text-sm focus:border-[#0B261C] focus:outline-none rounded-xs"
                    />
                    <p className="text-xs text-[#151513]/60 italic font-serif">
                      * If exact date is not finalized, select an estimated date.
                    </p>
                  </div>
                </div>
              )}

              {/* Step 3: Guest Count */}
              {step === 3 && (
                <div className="space-y-4 animate-fade-in">
                  <h3 className="text-xs font-sans font-semibold text-[#A88A4A] uppercase tracking-wider">
                    How many guests are you expecting?
                  </h3>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {guestCountOptions.map((opt) => (
                      <button
                        type="button"
                        key={opt}
                        onClick={() => setGuestCount(opt)}
                        className={`p-4 text-center border transition-all duration-300 rounded-xs ${
                          guestCount === opt
                            ? 'border-[#0B261C] bg-[#0B261C] text-[#F5F0E6] font-semibold'
                            : 'border-[#151513]/15 bg-[#E8DDC9]/40 text-[#151513] hover:border-[#0B261C]'
                        }`}
                      >
                        <span className="text-sm font-serif block">{opt}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 4: Cuisine Style */}
              {step === 4 && (
                <div className="space-y-4 animate-fade-in">
                  <h3 className="text-xs font-sans font-semibold text-[#A88A4A] uppercase tracking-wider">
                    Which culinary style fits your event best?
                  </h3>
                  <div className="space-y-2.5">
                    {cuisineOptions.map((opt) => (
                      <button
                        type="button"
                        key={opt}
                        onClick={() => setCuisineStyle(opt)}
                        className={`w-full p-4 text-left border transition-all duration-300 flex items-center justify-between rounded-xs ${
                          cuisineStyle === opt
                            ? 'border-[#0B261C] bg-[#0B261C] text-[#F5F0E6] font-semibold'
                            : 'border-[#151513]/15 bg-[#E8DDC9]/40 text-[#151513] hover:border-[#0B261C]'
                        }`}
                      >
                        <span className="text-sm font-serif">{opt}</span>
                        {cuisineStyle === opt && <Check className="w-4 h-4 text-[#F5F0E6]" />}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 5: Services */}
              {step === 5 && (
                <div className="space-y-4 animate-fade-in">
                  <h3 className="text-xs font-sans font-semibold text-[#A88A4A] uppercase tracking-wider">
                    Select required catering services (Select all that apply):
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {serviceOptions.map((opt) => {
                      const isSelected = servicesNeeded.includes(opt);
                      return (
                        <button
                          type="button"
                          key={opt}
                          onClick={() => toggleService(opt)}
                          className={`p-3.5 text-left border transition-all duration-300 flex items-center justify-between rounded-xs ${
                            isSelected
                              ? 'border-[#0B261C] bg-[#0B261C] text-[#F5F0E6]'
                              : 'border-[#151513]/15 bg-[#E8DDC9]/40 text-[#151513] hover:border-[#0B261C]'
                          }`}
                        >
                          <span className="text-xs font-sans">{opt}</span>
                          <div
                            className={`w-4 h-4 border flex items-center justify-center rounded-xs ${
                              isSelected ? 'border-[#F5F0E6] bg-[#F5F0E6]' : 'border-[#999]'
                            }`}
                          >
                            {isSelected && <Check className="w-3 h-3 text-[#0B261C]" />}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Step 6: Contact & Review */}
              {step === 6 && (
                <div className="space-y-6 animate-fade-in">
                  {selectedItems.length > 0 && (
                    <div className="p-4 bg-[#E8DDC9]/50 border border-[#151513]/15 space-y-2 rounded-xs">
                      <h4 className="text-xs font-sans font-semibold text-[#A88A4A] uppercase tracking-wider flex items-center justify-between">
                        <span>Selected Menu Items ({selectedItems.length})</span>
                      </h4>
                      <div className="flex flex-wrap gap-2 max-h-28 overflow-y-auto pt-1">
                        {selectedItems.map((item) => (
                          <span
                            key={item.id}
                            className="text-[11px] bg-[#F5F0E6] text-[#151513] border border-[#151513]/15 px-2.5 py-1 flex items-center rounded-xs"
                          >
                            {item.name}
                            <button
                              type="button"
                              onClick={() => removeItem(item.id)}
                              className="ml-1.5 text-rose-700 hover:text-rose-900 font-bold"
                            >
                              &times;
                            </button>
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Contact Fields */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#151513]/80 uppercase tracking-wider mb-1">
                        Your Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="e.g. Srimannarayana Rao"
                        className="w-full bg-[#F5F0E6] border border-[#151513]/15 text-[#151513] p-3 text-sm focus:border-[#0B261C] focus:outline-none rounded-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#151513]/80 uppercase tracking-wider mb-1">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98765 43210"
                        className="w-full bg-[#F5F0E6] border border-[#151513]/15 text-[#151513] p-3 text-sm focus:border-[#0B261C] focus:outline-none rounded-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#151513]/80 uppercase tracking-wider mb-1">
                        Email Address
                      </label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@example.com"
                        className="w-full bg-[#F5F0E6] border border-[#151513]/15 text-[#151513] p-3 text-sm focus:border-[#0B261C] focus:outline-none rounded-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#151513]/80 uppercase tracking-wider mb-1">
                        Venue / Area in Hyderabad
                      </label>
                      <input
                        type="text"
                        value={venue}
                        onChange={(e) => setVenue(e.target.value)}
                        placeholder="e.g. Jubilee Hills, Shamshabad"
                        className="w-full bg-[#F5F0E6] border border-[#151513]/15 text-[#151513] p-3 text-sm focus:border-[#0B261C] focus:outline-none rounded-xs"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Bottom Buttons */}
              <div className="flex items-center justify-between pt-8 border-t border-[#151513]/15 mt-6">
                {step > 1 ? (
                  <button
                    type="button"
                    onClick={handlePrev}
                    className="flex items-center text-xs font-sans font-semibold tracking-wider text-[#151513]/70 hover:text-[#0B261C] uppercase py-2 px-3"
                  >
                    <ArrowLeft className="w-4 h-4 mr-1.5" />
                    BACK
                  </button>
                ) : (
                  <div />
                )}

                {step < 6 ? (
                  <button
                    type="button"
                    onClick={handleNext}
                    className="bg-[#0B261C] hover:bg-[#123A2B] text-[#F5F0E6] font-semibold text-xs tracking-widest uppercase py-3.5 px-6 flex items-center transition-colors rounded-xs border border-[#A88A4A]/40"
                  >
                    <span>NEXT STEP</span>
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </button>
                ) : (
                  <button
                    type="submit"
                    className="bg-[#0B261C] hover:bg-[#123A2B] text-[#F5F0E6] font-semibold text-xs tracking-widest uppercase py-3.5 px-8 flex items-center shadow-md transition-colors rounded-xs border border-[#A88A4A]/40"
                  >
                    <span>CREATE MY MENU</span>
                  </button>
                )}
              </div>
            </form>
          )}
        </div>

      </div>
    </div>
  );
};
