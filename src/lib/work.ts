// Portfolio per genre. Five photos each, shown on the home page and on /work/<slug>/.
//
// Swap a photo: replace src/assets/img/work/<slug>/01.jpg (to 05.jpg) with a new file
// of the SAME name, then update its alt text below. Long side ~2400 px is plenty;
// the build makes the web sizes. The order here is the order on the site, and the
// first photo is the genre's cover.
//
// `offer` links a genre to a package in contact.ts: its page names the package and
// its price before `ask`. Without one the page asks for the details so Jeremy can quote.
import type { ImageMetadata } from 'astro';

export type Photo = { file: string; alt: string };
export type Genre = {
  slug: string;
  title: string;
  role: string; // page title and search: "Wedding photographer"
  book: string; // heading of the booking block
  line: string;
  ask: string; // with a package: the line before "Message me on WhatsApp" for anything else; without: the line under the booking heading
  msg: string;
  offer?: 'birthday' | 'content' | 'sporter' | 'event' | 'weddingFull';
  // A second package shown beside the first on the genre page.
  also?: 'weddingDay';
  // Which client case leads the case section on the genre page (src/components/Cases.astro).
  cases?: 'csa' | 'favela';
  // A client's words in the booking block, verbatim, in place of the link to the home page video.
  quote?: { text: string; name: string; role: string };
  // false: the page leaves out the sneak-peek and delivery times (not confirmed for this genre).
  fixedTimes?: boolean;
  photos: Photo[];
};

export const GENRES: Genre[] = [
  {
    slug: 'weddings',
    role: 'Wedding photographer',
    book: 'Book your wedding.',
    title: 'Weddings',
    line: 'The ceremony, your portraits and the party.',
    ask: 'Only the ceremony, or a shorter day? Send me the plan for a quote.',
    msg: 'Hi Jeremy, I’d like to book you for our wedding.\nDate: \nVenue: \nWhat we’d like covered: ',
    offer: 'weddingFull',
    also: 'weddingDay',
    fixedTimes: false,
    photos: [
      { file: '01.jpg', alt: 'Bride and groom walk out between applauding guests' },
      { file: '02.jpg', alt: 'Bride and groom hold hands in a garden' },
      { file: '03.jpg', alt: 'Bride hugs a guest after the ceremony' },
      { file: '04.jpg', alt: 'Bride and groom sign the marriage register by candlelight' },
      { file: '05.jpg', alt: 'Black-and-white portrait of a bride and groom in a park' },
    ],
  },
  {
    slug: 'sport',
    role: 'Sport photographer',
    book: 'Book a sport shoot.',
    title: 'Sport',
    line: 'Athletes in training, on the track and in the gym.',
    ask: 'Send me your sport, the place and the date, and I’ll send you a quote.',
    msg: 'Hi Jeremy, I’d like to book a sport shoot.\nSport: \nPlace: \nDate: ',
    offer: 'sporter',
    photos: [
      { file: '01.jpg', alt: 'Sprinter drives out of a start on an indoor track' },
      { file: '02.jpg', alt: 'Athlete in a tracksuit stands on a blue outdoor track' },
      { file: '03.jpg', alt: 'Two sprinters walk the indoor track between runs' },
      { file: '04.jpg', alt: 'Athlete trains on a leg press in an orange gym' },
      { file: '05.jpg', alt: 'Athlete ties yellow spikes on the track' },
    ],
  },
  {
    slug: 'portraits',
    role: 'Portrait photographer',
    book: 'Book a portrait session.',
    title: 'Portraits',
    line: 'Birthday shoots, profile photos and personal portraits.',
    ask: 'Another portrait? Tell me what you have in mind.',
    msg: 'Hi Jeremy, I’d like to book a portrait session.\nWhat I have in mind: \nDate: ',
    offer: 'birthday',
    photos: [
      { file: '01.jpg', alt: 'Woman in a black top sits against a white studio backdrop' },
      { file: '02.jpg', alt: 'Young man rests his head on his hand in a studio portrait' },
      { file: '03.jpg', alt: 'Woman in a trench coat looks up in front of a glass facade' },
      { file: '04.jpg', alt: 'Young man in glasses and a zip sweater in a city street' },
      { file: '05.jpg', alt: 'Black-and-white portrait of a woman in a trench coat downtown' },
    ],
  },
  {
    slug: 'events',
    role: 'Event photographer',
    book: 'Book your event.',
    title: 'Events',
    line: 'Meetups, launches and celebrations.',
    ask: 'Send me the date, the place and how long it runs, and I’ll send you a quote.',
    msg: 'Hi Jeremy, I’d like to book you for an event.\nDate: \nPlace: \nHow long it runs: ',
    fixedTimes: false,
    offer: 'event',
    cases: 'csa',
    quote: {
      text: 'The real-time social media coverage, interviews, photography, video content, and daily highlights significantly enhanced the visibility and engagement of the event.',
      name: 'Milaika Capella-Ras',
      role: 'General Manager, Caribbean Shipping Association',
    },
    photos: [
      { file: '01.jpg', alt: 'Speaker with a megaphone addresses a crowd in a shopping street' },
      { file: '02.jpg', alt: 'Crowd films on their phones at a street meetup' },
      { file: '03.jpg', alt: 'Speaker with a microphone talks to a group in suits' },
      { file: '04.jpg', alt: 'Group photo of a large street meetup' },
      { file: '05.jpg', alt: 'Man holds a matcha sign at a street event' },
    ],
  },
  {
    slug: 'brands',
    role: 'Brand photographer',
    book: 'Book a content shoot.',
    title: 'Brands',
    line: 'Fashion, beauty and lifestyle, styled and shot for your brand.',
    ask: 'A campaign or a launch? Send me the brief.',
    msg: 'Hi Jeremy, I’d like to book a content shoot for my brand.\nBrand: \nWhat I need: ',
    offer: 'content',
    cases: 'favela',
    photos: [
      { file: '01.jpg', alt: 'Model in a streetwear tee leans on a railing by a lit escalator' },
      { file: '02.jpg', alt: 'Hair stylist in pink poses with branded shopping bags' },
      { file: '03.jpg', alt: 'Couple sits on a grey sofa in a styled studio set' },
      { file: '04.jpg', alt: 'Group in streetwear sits on stone steps in warm evening light' },
      { file: '05.jpg', alt: 'Two women in branded satin robes pose in a studio' },
    ],
  },
];

const files = import.meta.glob<{ default: ImageMetadata }>(
  '/src/assets/img/work/*/*.{jpg,jpeg,png,webp}',
  { eager: true }
);

/** The optimisable image for a genre photo; a missing file fails the build loudly. */
export function workImage(slug: string, file: string): ImageMetadata {
  const mod = files[`/src/assets/img/work/${slug}/${file}`];
  if (!mod) throw new Error(`[work] Missing photo src/assets/img/work/${slug}/${file}`);
  return mod.default;
}
