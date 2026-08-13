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
    <div className="fixed inset-0 z-50 overflow-y-auto bg-[#1C1E21]/70 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 animate-fade-in">
      <div className="relative w-full max-w-3xl bg-[#FAF7F0] border border-[#E2D9C5] text-[#1C1E21] shadow-2xl overflow-hidden my-8">
        
        {/* Header Bar */}
        <div className="flex items-center justify-between p-6 border-b border-[#E2D9C5] bg-[#F3ECE1]">
          <div>
            <span className="text-[10px] font-sans font-semibold tracking-widest text-[#9E4731] uppercase block">
              PAAKASHALA CATERERS • PLAN YOUR FEAST
            </span>
            <h2 className="font-serif text-2xl font-bold text-[#1C1E21]">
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
            className="p-2 text-[#1C1E21]/70 hover:text-[#9E4731] transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Step Progress Bar */}
        {!submitted && (
          <div className="w-full bg-[#E8E0D0] h-1">
            <div
              className="bg-[#12291D] h-1 transition-all duration-500 ease-out"
              style={{ width: `${(step / 6) * 100}%` }}
            />
          </div>
        )}

        {/* Modal Body */}
        <div className="p-6 sm:p-8">
          {submitted ? (
            /* Submission Confirmation Screen */
            <div className="text-center py-8 space-y-6 animate-fade-in">
              <div className="w-16 h-16 bg-[#12291D]/10 border border-[#12291D] rounded-full flex items-center justify-center mx-auto text-[#12291D]">
                <Check className="w-8 h-8" />
              </div>
              <div className="space-y-2">
                <h3 className="font-serif text-3xl font-bold text-[#1C1E21]">
                  Your feast has officially begun.
                </h3>
                <p className="text-sm text-[#1C1E21]/80 max-w-md mx-auto leading-relaxed font-sans">
                  Thank you, <span className="text-[#9E4731] font-semibold">{fullName || 'Valued Guest'}</span>. Our culinary director will review your event details and reach out within 2 hours.
                </p>
              </div>

              {/* Summary box */}
              <div className="max-w-md mx-auto p-5 bg-[#F3ECE1] border border-[#E2D9C5] text-left text-xs space-y-2 text-[#1C1E21]/85">
                <p><strong className="text-[#9E4731]">Event:</strong> {eventType}</p>
                <p><strong className="text-[#9E4731]">Guests:</strong> {guestCount}</p>
                <p><strong className="text-[#9E4731]">Style:</strong> {cuisineStyle}</p>
                {selectedItems.length > 0 && (
                  <p><strong className="text-[#9E4731]">Selected Dishes ({selectedItems.length}):</strong> {selectedItems.map(i => i.name).join(', ')}</p>
                )}
              </div>

              {/* Action buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
                <a
                  href={generateWhatsAppMessage()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto bg-[#12291D] hover:bg-[#193828] text-[#FAF7F0] font-semibold px-6 py-3.5 text-xs tracking-widest uppercase flex items-center justify-center transition-colors"
                >
                  <MessageCircle className="w-4 h-4 mr-2" />
                  INSTANT WHATSAPP CONNECT
                </a>
                <button
                  onClick={closeEnquiryModal}
                  className="w-full sm:w-auto border border-[#1C1E21] text-[#1C1E21] hover:bg-[#1C1E21] hover:text-[#FAF7F0] px-6 py-3.5 text-xs tracking-widest uppercase transition-colors font-semibold"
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
                  <h3 className="text-xs font-sans font-semibold text-[#9E4731] uppercase tracking-wider">
                    What celebration are you planning?
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {eventOptions.map((opt) => (
                      <button
                        type="button"
                        key={opt}
                        onClick={() => setEventType(opt)}
                        className={`p-4 text-left border transition-all duration-300 flex items-center justify-between ${
                          eventType === opt
                            ? 'border-[#12291D] bg-[#12291D] text-[#FAF7F0] font-semibold'
                            : 'border-[#E2D9C5] bg-[#F3ECE1]/60 text-[#1C1E21] hover:border-[#12291D]'
                        }`}
                      >
                        <span className="text-sm font-serif">{opt}</span>
                        {eventType === opt && <Check className="w-4 h-4 text-[#FAF7F0]" />}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 2: Date */}
              {step === 2 && (
                <div className="space-y-6 animate-fade-in">
                  <h3 className="text-xs font-sans font-semibold text-[#9E4731] uppercase tracking-wider">
                    When is the event scheduled?
                  </h3>
                  <div className="space-y-4">
                    <label className="block text-xs font-semibold text-[#1C1E21]/80 uppercase tracking-wider">
                      Event Date (Approximate or Confirmed)
                    </label>
                    <input
                      type="date"
                      value={eventDate}
                      onChange={(e) => setEventDate(e.target.value)}
                      className="w-full bg-[#FAF7F0] border border-[#E2D9C5] text-[#1C1E21] p-3 focus:border-[#12291D] focus:outline-none"
                    />
                    <p className="text-xs text-[#1C1E21]/60 italic font-serif">
                      * If exact date is not finalized, select an estimated date.
                    </p>
                  </div>
                </div>
              )}

              {/* Step 3: Guest Count */}
              {step === 3 && (
                <div className="space-y-4 animate-fade-in">
                  <h3 className="text-xs font-sans font-semibold text-[#9E4731] uppercase tracking-wider">
                    How many guests are you expecting?
                  </h3>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {guestCountOptions.map((opt) => (
                      <button
                        type="button"
                        key={opt}
                        onClick={() => setGuestCount(opt)}
                        className={`p-4 text-center border transition-all duration-300 ${
                          guestCount === opt
                            ? 'border-[#12291D] bg-[#12291D] text-[#FAF7F0] font-semibold'
                            : 'border-[#E2D9C5] bg-[#F3ECE1]/60 text-[#1C1E21] hover:border-[#12291D]'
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
                  <h3 className="text-xs font-sans font-semibold text-[#9E4731] uppercase tracking-wider">
                    Which culinary style fits your event best?
                  </h3>
                  <div className="space-y-2.5">
                    {cuisineOptions.map((opt) => (
                      <button
                        type="button"
                        key={opt}
                        onClick={() => setCuisineStyle(opt)}
                        className={`w-full p-4 text-left border transition-all duration-300 flex items-center justify-between ${
                          cuisineStyle === opt
                            ? 'border-[#12291D] bg-[#12291D] text-[#FAF7F0] font-semibold'
                            : 'border-[#E2D9C5] bg-[#F3ECE1]/60 text-[#1C1E21] hover:border-[#12291D]'
                        }`}
                      >
                        <span className="text-sm font-serif">{opt}</span>
                        {cuisineStyle === opt && <Check className="w-4 h-4 text-[#FAF7F0]" />}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 5: Services */}
              {step === 5 && (
                <div className="space-y-4 animate-fade-in">
                  <h3 className="text-xs font-sans font-semibold text-[#9E4731] uppercase tracking-wider">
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
                          className={`p-3.5 text-left border transition-all duration-300 flex items-center justify-between ${
                            isSelected
                              ? 'border-[#12291D] bg-[#12291D] text-[#FAF7F0]'
                              : 'border-[#E2D9C5] bg-[#F3ECE1]/60 text-[#1C1E21] hover:border-[#12291D]'
                          }`}
                        >
                          <span className="text-xs font-sans">{opt}</span>
                          <div
                            className={`w-4 h-4 border flex items-center justify-center ${
                              isSelected ? 'border-[#FAF7F0] bg-[#FAF7F0]' : 'border-[#999]'
                            }`}
                          >
                            {isSelected && <Check className="w-3 h-3 text-[#12291D]" />}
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
                    <div className="p-4 bg-[#F3ECE1] border border-[#E2D9C5] space-y-2">
                      <h4 className="text-xs font-sans font-semibold text-[#9E4731] uppercase tracking-wider flex items-center justify-between">
                        <span>Selected Menu Items ({selectedItems.length})</span>
                      </h4>
                      <div className="flex flex-wrap gap-2 max-h-28 overflow-y-auto pt-1">
                        {selectedItems.map((item) => (
                          <span
                            key={item.id}
                            className="text-[11px] bg-[#FAF7F0] text-[#1C1E21] border border-[#E2D9C5] px-2.5 py-1 flex items-center"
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
                      <label className="block text-xs font-semibold text-[#1C1E21]/80 uppercase tracking-wider mb-1">
                        Your Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="e.g. Srimannarayana Rao"
                        className="w-full bg-[#FAF7F0] border border-[#E2D9C5] text-[#1C1E21] p-3 text-sm focus:border-[#12291D] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#1C1E21]/80 uppercase tracking-wider mb-1">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98765 43210"
                        className="w-full bg-[#FAF7F0] border border-[#E2D9C5] text-[#1C1E21] p-3 text-sm focus:border-[#12291D] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#1C1E21]/80 uppercase tracking-wider mb-1">
                        Email Address
                      </label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@example.com"
                        className="w-full bg-[#FAF7F0] border border-[#E2D9C5] text-[#1C1E21] p-3 text-sm focus:border-[#12291D] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#1C1E21]/80 uppercase tracking-wider mb-1">
                        Venue / Area in Hyderabad
                      </label>
                      <input
                        type="text"
                        value={venue}
                        onChange={(e) => setVenue(e.target.value)}
                        placeholder="e.g. Jubilee Hills, Shamshabad"
                        className="w-full bg-[#FAF7F0] border border-[#E2D9C5] text-[#1C1E21] p-3 text-sm focus:border-[#12291D] focus:outline-none"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Bottom Buttons */}
              <div className="flex items-center justify-between pt-8 border-t border-[#E2D9C5] mt-6">
                {step > 1 ? (
                  <button
                    type="button"
                    onClick={handlePrev}
                    className="flex items-center text-xs font-sans font-semibold tracking-wider text-[#1C1E21]/70 hover:text-[#12291D] uppercase py-2 px-3"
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
                    className="bg-[#12291D] hover:bg-[#193828] text-[#FAF7F0] font-semibold text-xs tracking-widest uppercase py-3.5 px-6 flex items-center transition-colors"
                  >
                    <span>NEXT STEP</span>
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </button>
                ) : (
                  <button
                    type="submit"
                    className="bg-[#12291D] hover:bg-[#193828] text-[#FAF7F0] font-semibold text-xs tracking-widest uppercase py-3.5 px-8 flex items-center shadow-md transition-colors"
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
