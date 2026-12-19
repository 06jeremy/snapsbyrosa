// How people reach and book SNAPSBYROSA. WhatsApp is the single booking route
// (wa.me deep link, no backend). Number: international format, digits only.
export const WHATSAPP_NUMBER = '31641592658';
export const EMAIL = 'info@snapsbyrosa.com';
export const INSTAGRAM = 'https://instagram.com/snapsbyrosa';

export const whatsapp = (text = 'Hi Jeremy, I’d like to book a session.\nDate: \nPlace: ') =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

// Booking terms shared by every session.
export const TERMS = {
  deliveryDays: 7,      // turnaround after the shoot
  depositPercent: 50,   // paid to hold the date
  sneakPeekHours: 24,   // first edited photos after the shoot
  shootsPerWeek: 2,     // real capacity, shown as scarcity
  birthdayLeadWeeks: 2, // book at least this far before the birthday
};

// The two offers. Edit a number here and the page follows.
export const OFFERS = {
  birthday: {
    price: 225,         // euro, 1 hour of shooting
    hours: 1,
    photos: 10,
    clips: 1,
  },
  content: {
    price: 400,
    photos: 15,
    clips: 3,
  },
  // Monthly content: one content shoot a month at a lower price per shoot, for at least three months.
  retainer: {
    price: 360,         // euro a month
    minMonths: 3,
  },
};

// How each package reads on the site (home page and its genre page).
const b = OFFERS.birthday;
const c = OFFERS.content;
const r = OFFERS.retainer;
export const PACKAGES = {
  birthday: {
    title: 'The Birthday Hour',
    cta: 'Book The Birthday Hour',
    lines: [
      `${b.hours} hour of shooting`,
      `${b.photos} edited photos and a birthday reel`,
      `Sneak peek within ${TERMS.sneakPeekHours} hours`,
    ],
    price: b.price,
    note: `Book at least ${TERMS.birthdayLeadWeeks} weeks before your birthday. Dinner or party? Message me for a quote.`,
    msg: 'Hi Jeremy, I’d like to book The Birthday Hour.\nDate: \nPlace: ',
  },
  content: {
    title: 'Content',
    cta: 'Book a content shoot',
    lines: [
      'One shoot for your page or your business',
      `${c.photos} edited photos and ${c.clips} short clips`,
    ],
    price: c.price,
    // Home page only; the brands page shows the monthly plan as its own card.
    note: `Or €${r.price} a month for one shoot every month, minimum ${r.minMonths} months.`,
    msg: 'Hi Jeremy, I’d like to book a content shoot.\nBrand: \nDate: ',
  },
  retainer: {
    title: 'Monthly content',
    cta: 'Start monthly content',
    lines: [
      'One content shoot every month',
      `${c.photos} edited photos and ${c.clips} short clips each month`,
      `Minimum ${r.minMonths} months`,
    ],
    price: r.price,
    note: '',
    msg: 'Hi Jeremy, I’d like to talk about monthly content shoots.\nBrand: ',
  },
};
