// How people reach and book SNAPSBYROSA. WhatsApp is the single booking route
// (wa.me deep link, no backend). Number: international format, digits only.
export const WHATSAPP_NUMBER = '31641592658';
export const EMAIL = 'info@snapsbyrosa.com';
export const INSTAGRAM = 'https://instagram.com/snapsbyrosa';

export const whatsapp = (text = 'Hi Jeremy, I’d like to book a session.\nDate: \nPlace: ') =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

// Booking terms shared by every session.
export const TERMS = {
  replyHours: 24,       // first answer on WhatsApp; a promise Jeremy can always keep
  deliveryDays: 7,      // turnaround after the shoot
  depositPercent: 50,   // paid to hold the date
  sneakPeekHours: 24,   // first edited photos after the shoot
  birthdayLeadWeeks: 2, // book at least this far before the birthday
};

// Weddings have their own terms (rate card, 19 December 2026).
export const WEDDING_TERMS = {
  depositPercent: 30,   // paid when the date is fixed; the rest after the wedding
  sneakPeekHours: 48,
  galleryWeeks: 3,      // full online gallery
};

// Travel: free within this distance of The Hague; further away it goes into the quote.
// Amounts per zone stay in the price engine (foundation, 2026-12-20), never on the site.
export const TRAVEL = { freeKm: 15 };
export const TRAVEL_LINE = `Travel within ${TRAVEL.freeKm} km of The Hague is included. Further away, I add travel to the quote.`;

// Euro amounts with a thousands separator: 1900 -> "1,900".
export const euro = (n: number) => `€${n.toLocaleString('en-GB')}`;

// The two offers. Edit a number here and the page follows.
export const OFFERS = {
  birthday: {
    price: 225,         // euro, 1 hour of shooting
    hours: 1,
    photos: 10,
    clips: 1,
    deliveryWeeks: 1,   // all photos within this many weeks
  },
  content: {
    price: 400,
    hours: 2,
    photos: 15,
    clips: 3,
    deliveryWeeks: 2,
  },
  // Same work as The Birthday Hour, so the same starting price (price engine, 2026-12-20).
  sporter: {
    price: 225,
    hours: 1,
    photos: 10,
    clips: 1,
    deliveryWeeks: 1,
  },
  // Events follow the price rule: 2 hours with about 50 photos is the starting price; longer costs more.
  event: {
    price: 275,
    hours: 2,
    photos: 50,
  },
  // Weddings: normal prices from the rate card, final amounts (no VAT charged).
  weddingFull: { price: 1900, from: '9:00', until: 'midnight', hours: 13, photos: 250 }, // hours: shooting time, breaks excluded
  weddingDay: { price: 1550, from: '9:00', until: '19:00', hours: 10, photos: 200 },
  weddingEvening: { price: 350, hours: 3, photos: 50 },
};

// How each package reads on the site (home page and its genre page).
const b = OFFERS.birthday;
const c = OFFERS.content;
const sp = OFFERS.sporter;
const ev = OFFERS.event;
const wf = OFFERS.weddingFull;
const wd = OFFERS.weddingDay;
const we = OFFERS.weddingEvening;
const w = WEDDING_TERMS;
const weddingDelivery = [`Sneak peek within ${w.sneakPeekHours} hours`, `Online gallery within ${w.galleryWeeks} weeks`];
// `unit` follows the price on a card ("€400 a shoot"); `from` marks a starting price (foundation, 2026-12-20);
// `addon` is the line under a pair of cards.
type Package = { title: string; cta: string; lines: string[]; price: number; from?: boolean; unit?: string; note: string; addon?: string; msg: string };
export const PACKAGES: Record<string, Package> = {
  birthday: {
    title: 'The Birthday Hour',
    cta: 'Book The Birthday Hour',
    lines: [
      `${b.hours} hour of shooting`,
      `${b.photos} edited photos and a birthday reel`,
      `Sneak peek within ${TERMS.sneakPeekHours} hours`,
      `All photos within ${b.deliveryWeeks} week`,
    ],
    price: b.price,
    from: true,
    note: `Book at least ${TERMS.birthdayLeadWeeks} weeks before your birthday. Dinner or party? Message me for a quote.`,
    msg: 'Hi Jeremy, I’d like to book The Birthday Hour.\nDate: \nPlace: ',
  },
  content: {
    title: 'Content',
    cta: 'Book a content shoot',
    lines: [
      `${c.hours} hours of shooting for your page or your business`,
      `${c.photos} edited photos and ${c.clips} short clips`,
      `All photos within ${c.deliveryWeeks} weeks`,
    ],
    price: c.price,
    from: true,
    unit: 'a shoot',
    note: '',
    msg: 'Hi Jeremy, I’d like to book a content shoot.\nBrand: \nDate: ',
  },
  sporter: {
    title: 'Athlete shoot',
    cta: 'Book an athlete shoot',
    lines: [
      `${sp.hours} hour of shooting`,
      `${sp.photos} edited photos and a short clip`,
      `Sneak peek within ${TERMS.sneakPeekHours} hours`,
      `All photos within ${sp.deliveryWeeks} week`,
    ],
    price: sp.price,
    from: true,
    note: '',
    msg: 'Hi Jeremy, I’d like to book an athlete shoot.\nSport: \nPlace: \nDate: ',
  },
  event: {
    title: 'Event coverage',
    cta: 'Ask for a quote',
    lines: [
      `${ev.hours} hours of shooting`,
      `About ${ev.photos} edited photos`,
      'The price depends on how long it runs',
    ],
    price: ev.price,
    from: true,
    note: '',
    msg: 'Hi Jeremy, I’d like to book you for an event.\nDate: \nPlace: \nHow long it runs: ',
  },
  weddingFull: {
    title: 'Full day',
    cta: 'Book the full day',
    lines: [
      `${wf.from} until ${wf.until}`,
      `At least ${wf.photos} edited photos`,
      ...weddingDelivery,
    ],
    price: wf.price,
    note: '',
    addon: `Booked the day until ${wd.until} and want the evening reception too? Add it any time before the wedding for ${euro(we.price)}: about ${we.hours} more hours and at least ${we.photos} more photos. A ${w.depositPercent}% deposit holds your date; the rest is due after the wedding.`,
    msg: 'Hi Jeremy, I’d like to book the full wedding day.\nDate: \nVenue: ',
  },
  weddingDay: {
    title: 'Until 19:00',
    cta: 'Book until 19:00',
    lines: [
      `${wd.from} until ${wd.until}`,
      `At least ${wd.photos} edited photos`,
      ...weddingDelivery,
    ],
    price: wd.price,
    note: '',
    msg: 'Hi Jeremy, I’d like to book the wedding day until 19:00.\nDate: \nVenue: \nEvening reception too: yes / no',
  },
};
