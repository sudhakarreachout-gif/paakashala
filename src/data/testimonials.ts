export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  eventType: string;
  location: string;
  guestCount: string;
  rating: number;
}

export const TESTIMONIALS_DATA: Testimonial[] = [
  {
    id: 't-1',
    quote: 'Our guests are still talking about the Mutton Dum Biryani and Qubani Ka Meetha from our daughter’s wedding. Paakashala executed food for 1,500 people with the exact same taste and warmth from the first table to the last.',
    author: 'K. Srimannarayana Rao & Family',
    eventType: 'Telugu Wedding & Reception',
    location: 'Banjara Hills, Hyderabad',
    guestCount: '1,500 Guests',
    rating: 5
  },
  {
    id: 't-2',
    quote: 'For our Walima at Shamshabad, we wanted authentic Deccani flavors without compromising on hygiene or live counter speed. The Marag broth, Pathar Ka Gosht, and Dum Biryani were absolute perfection.',
    author: 'Mirza Ibrahim Ali Khan',
    eventType: 'Nikah & Walima Banquet',
    location: 'Jubilee Hills, Hyderabad',
    guestCount: '2,200 Guests',
    rating: 5
  },
  {
    id: 't-3',
    quote: 'The banana leaf Pelli Bhojanam for our Gruhapravesham was served with so much respect and love. Pure ghee, hot Mudda Pappu, and fresh Gongura made everyone feel like they were eating at home.',
    author: 'Anitha & Rajesh Reddy',
    eventType: 'Housewarming Ceremonial Feast',
    location: 'Gachibowli, Hyderabad',
    guestCount: '400 Guests',
    rating: 5
  }
];
