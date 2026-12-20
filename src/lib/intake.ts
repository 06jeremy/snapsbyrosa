// The booking intake: the questions per genre, in English on the site, and the words of the message in
// English and Dutch. The page /book/<genre>/ renders these steps; the script in that page builds the
// message from the answers. Prices and terms come from contact.ts, never typed here.
import { OFFERS, PACKAGES, TERMS, WEDDING_TERMS, euro } from './contact.ts';

export type Lang = 'en' | 'nl';
export type Opt = { v: string; label: string; nl: string; hint?: string };
type Base = {
  id: string;
  label: string;          // the question on the site
  msg: { en: string; nl: string }; // the label of this answer in the message
  hint?: string;
  required?: boolean;
  err?: string;           // shown when a required answer is missing
  showIf?: { id: string; v: string[] }; // only when another answer is one of these
};
export type Field =
  | (Base & { kind: 'choice' | 'multi'; opts: Opt[] })
  | (Base & { kind: 'text'; placeholder?: string; autocomplete?: string })
  | (Base & { kind: 'area'; placeholder?: string })
  | (Base & { kind: 'time' })
  | (Base & { kind: 'date'; unsure?: { label: string; nl: string }; soon?: { weeks: number; text: string } })
  | (Base & { kind: 'period' });
export type Step = { title: string; lead?: string; fields: Field[] };
export type Intake = {
  slug: string;
  opener: { en: string; nl: string; byChoice?: { id: string; map: Record<string, { en: string; nl: string }> } };
  deposit: number;        // percent that holds the date
  steps: Step[];
};

const yesNo = (yes = 'Yes', no = 'No'): Opt[] => [
  { v: 'yes', label: yes, nl: 'Ja' },
  { v: 'no', label: no, nl: 'Nee' },
];
const place = (label: string, placeholder: string, required = true): Field => ({
  id: 'place', kind: 'text', label, placeholder, msg: { en: 'Place', nl: 'Locatie' },
  required, err: 'Add the place, even roughly, so I know where to go.',
});
const when = (showIf?: Base['showIf']): Field => ({
  id: 'when', kind: 'period', label: 'When would suit you?',
  hint: 'A rough period is enough. I’ll suggest a time that works.',
  msg: { en: 'When', nl: 'Wanneer' }, showIf,
});

const wd = OFFERS.weddingDay;
const wf = OFFERS.weddingFull;
const we = OFFERS.weddingEvening;
const bh = OFFERS.birthday;

export const INTAKES: Intake[] = [
  {
    slug: 'weddings',
    opener: {
      en: 'We’re getting married and would love you to photograph our day.',
      nl: 'We gaan trouwen en willen heel graag dat jij onze dag fotografeert.',
    },
    deposit: WEDDING_TERMS.depositPercent,
    steps: [
      {
        title: 'How much of the day should I cover?',
        fields: [
          {
            id: 'package', kind: 'choice', label: 'Package', msg: { en: 'Package', nl: 'Pakket' }, required: true,
            err: 'Pick a package, or “Not sure yet” and we’ll work it out together.',
            opts: [
              { v: 'full', label: `${PACKAGES.weddingFull.title}, ${euro(wf.price)}`, nl: `Hele dag (${euro(wf.price)})`, hint: `${wf.from} until ${wf.until}` },
              { v: 'day', label: `${PACKAGES.weddingDay.title}, ${euro(wd.price)}`, nl: `Tot 19:00 (${euro(wd.price)})`, hint: `${wd.from} until ${wd.until}` },
              { v: 'unsure', label: 'Not sure yet', nl: 'Weet ik nog niet', hint: 'Only the ceremony, or a shorter day? Also fine.' },
            ],
          },
          {
            id: 'evening', kind: 'choice', label: `The evening reception too? (${euro(we.price)} extra)`,
            msg: { en: 'Evening reception too', nl: 'Avondfeest ook' },
            showIf: { id: 'package', v: ['day'] },
            opts: [...yesNo('Yes, the evening too'), { v: 'later', label: 'Decide later', nl: 'Beslis ik later' }],
          },
        ],
      },
      {
        title: 'When and where is the wedding?',
        fields: [
          {
            id: 'date', kind: 'date', label: 'Wedding date', msg: { en: 'Date', nl: 'Datum' }, required: true,
            err: 'Add the wedding date, or tick “Not fixed yet”.', unsure: { label: 'Not fixed yet', nl: 'nog niet vast' },
          },
          {
            id: 'venue', kind: 'text', label: 'Venue', placeholder: 'For example: Landgoed Te Werve, Rijswijk',
            msg: { en: 'Venue', nl: 'Locatie' }, required: true,
            err: 'Add the venue or the town, so I can plan the travel.',
          },
        ],
      },
      {
        title: 'A few details about the day',
        lead: 'Rough answers are fine. They help me plan the day with you.',
        fields: [
          { id: 'ceremony', kind: 'time', label: 'Ceremony time', msg: { en: 'Ceremony', nl: 'Ceremonie' } },
          {
            id: 'ready', kind: 'text', label: 'Where do you get ready?', placeholder: 'For example: at home in Delft',
            msg: { en: 'Getting ready', nl: 'Klaarmaken' },
          },
          {
            id: 'guests', kind: 'choice', label: 'Roughly how many guests?', msg: { en: 'Guests', nl: 'Gasten' },
            opts: [
              { v: 'lt50', label: 'Under 50', nl: 'Minder dan 50' },
              { v: '50', label: '50 to 100', nl: '50 tot 100' },
              { v: '100', label: '100 to 150', nl: '100 tot 150' },
              { v: '150', label: 'More than 150', nl: 'Meer dan 150' },
            ],
          },
        ],
      },
    ],
  },
  {
    slug: 'events',
    opener: {
      en: 'I’m organising an event and would like you there with your camera.',
      nl: 'Ik organiseer een event en wil je er graag bij hebben met je camera.',
    },
    deposit: TERMS.depositPercent,
    steps: [
      {
        title: 'What’s the event, and when?',
        fields: [
          {
            id: 'kind', kind: 'text', label: 'What kind of event?', placeholder: 'For example: a launch party or a conference',
            msg: { en: 'Event', nl: 'Event' }, required: true, err: 'Tell me in a few words what the event is.',
          },
          {
            id: 'date', kind: 'date', label: 'Date', msg: { en: 'Date', nl: 'Datum' }, required: true,
            err: 'Add the date of the event.',
          },
        ],
      },
      {
        title: 'Where, and how long does it run?',
        fields: [
          place('Where is it?', 'For example: Paard, The Hague'),
          { id: 'start', kind: 'time', label: 'Starts at', msg: { en: 'Starts', nl: 'Begint' } },
          { id: 'end', kind: 'time', label: 'Ends at', msg: { en: 'Ends', nl: 'Eindigt' } },
        ],
      },
      {
        title: 'Should I post live while it runs?',
        lead: 'Stories during the event, so your audience sees it as it happens.',
        fields: [
          {
            id: 'live', kind: 'choice', label: 'Live stories', msg: { en: 'Live stories', nl: 'Live stories' },
            opts: [...yesNo('Yes, live stories'), { v: 'unsure', label: 'Not sure yet', nl: 'Weet ik nog niet' }],
          },
          {
            id: 'account', kind: 'text', label: 'On which account?', placeholder: '@youraccount',
            msg: { en: 'Account', nl: 'Account' }, showIf: { id: 'live', v: ['yes'] },
          },
        ],
      },
    ],
  },
  {
    slug: 'sport',
    opener: { en: 'I’d like to book a sport shoot.', nl: 'Ik wil graag een sportshoot boeken.' },
    deposit: TERMS.depositPercent,
    steps: [
      {
        title: 'What should I shoot?',
        fields: [
          {
            id: 'sport', kind: 'text', label: 'Which sport?', placeholder: 'For example: football, boxing or athletics',
            msg: { en: 'Sport', nl: 'Sport' }, required: true, err: 'Add the sport, so I know what to bring.',
          },
          {
            id: 'moment', kind: 'choice', label: 'A match or a training?', msg: { en: 'Moment', nl: 'Moment' },
            opts: [
              { v: 'match', label: 'A match', nl: 'Een wedstrijd' },
              { v: 'training', label: 'A training', nl: 'Een training' },
              { v: 'other', label: 'Something else', nl: 'Iets anders' },
            ],
          },
        ],
      },
      {
        title: 'Who are the photos for?',
        fields: [
          {
            id: 'for', kind: 'choice', label: 'Who are they for?', msg: { en: 'For', nl: 'Voor' }, required: true,
            err: 'Pick who the photos are for.',
            opts: [
              { v: 'me', label: 'Me, as an athlete', nl: 'Mijzelf, als sporter' },
              { v: 'club', label: 'My club or team', nl: 'Mijn club of team' },
              { v: 'sponsor', label: 'A sponsor or brand', nl: 'Een sponsor of merk' },
            ],
          },
        ],
      },
      { title: 'When and where?', fields: [when(), place('Where is it?', 'For example: Sportcampus Zuiderpark')] },
    ],
  },
  {
    slug: 'portraits',
    opener: {
      en: 'I’d like to book a portrait shoot.',
      nl: 'Ik wil graag een portretshoot boeken.',
      byChoice: {
        id: 'purpose',
        map: { birthday: { en: 'I’d like to book The Birthday Hour.', nl: 'Ik wil graag The Birthday Hour boeken.' } },
      },
    },
    deposit: TERMS.depositPercent,
    steps: [
      {
        title: 'What is the shoot for?',
        fields: [
          {
            id: 'purpose', kind: 'choice', label: 'What is it for?', msg: { en: 'For', nl: 'Waarvoor' }, required: true,
            err: 'Pick what the shoot is for, or “Something else”.',
            opts: [
              { v: 'birthday', label: `${PACKAGES.birthday.title}, ${euro(bh.price)}`, nl: `The Birthday Hour (${euro(bh.price)})`, hint: `${bh.hours} hour, ${bh.photos} photos and a reel` },
              { v: 'profile', label: 'A portrait for Instagram or LinkedIn', nl: 'Een portret voor Instagram of LinkedIn' },
              { v: 'milestone', label: 'A milestone', nl: 'Een mijlpaal', hint: 'Graduation, a new job, a pregnancy' },
              { v: 'other', label: 'Something else', nl: 'Iets anders' },
            ],
          },
        ],
      },
      {
        title: 'When would you like it?',
        fields: [
          {
            id: 'birthday', kind: 'date', label: 'Your birthday', msg: { en: 'Birthday', nl: 'Verjaardag' },
            showIf: { id: 'purpose', v: ['birthday'] }, required: true, err: 'Add the date of your birthday.',
            soon: {
              weeks: TERMS.birthdayLeadWeeks,
              text: `That’s less than ${TERMS.birthdayLeadWeeks} weeks away. Send it anyway and I’ll check if I can still fit it in.`,
            },
          },
          when({ id: 'purpose', v: ['profile', 'milestone', 'other'] }),
          { id: 'start', kind: 'time', label: 'Preferred start time', hint: 'Optional.', msg: { en: 'Start', nl: 'Starttijd' } },
        ],
      },
      {
        title: 'Where, and who’s in it?',
        fields: [
          {
            id: 'setting', kind: 'choice', label: 'Inside or outside?', msg: { en: 'Setting', nl: 'Binnen of buiten' },
            opts: [
              { v: 'in', label: 'Inside', nl: 'Binnen' },
              { v: 'out', label: 'Outside', nl: 'Buiten' },
              { v: 'unsure', label: 'Not sure yet', nl: 'Weet ik nog niet' },
            ],
          },
          place('Where?', 'For example: at home, or Scheveningen beach', false),
          {
            id: 'people', kind: 'choice', label: 'How many people?', msg: { en: 'People', nl: 'Personen' },
            opts: [
              { v: '1', label: 'Just me', nl: 'Alleen ik' },
              { v: '2', label: '2 to 5', nl: '2 tot 5' },
              { v: '6', label: '6 or more', nl: '6 of meer' },
            ],
          },
        ],
      },
    ],
  },
  {
    slug: 'brands',
    opener: { en: 'I’d like to book a content shoot for my brand.', nl: 'Ik wil graag een contentshoot boeken voor mijn merk.' },
    deposit: TERMS.depositPercent,
    steps: [
      {
        title: 'Tell me about your brand',
        fields: [
          {
            id: 'brand', kind: 'text', label: 'Brand name', placeholder: 'Your brand or business', autocomplete: 'organization',
            msg: { en: 'Brand', nl: 'Merk' }, required: true, err: 'Add the name of your brand or business.',
          },
          {
            id: 'channels', kind: 'multi', label: 'Where will the content go?', hint: 'Pick all that apply.',
            msg: { en: 'For', nl: 'Voor' },
            opts: [
              { v: 'ig', label: 'Instagram', nl: 'Instagram' },
              { v: 'tt', label: 'TikTok', nl: 'TikTok' },
              { v: 'web', label: 'Website', nl: 'Website' },
              { v: 'ads', label: 'Ads', nl: 'Advertenties' },
            ],
          },
        ],
      },
      {
        title: 'When do you need it?',
        fields: [
          {
            id: 'deadline', kind: 'date', label: 'Content needed by', msg: { en: 'Needed by', nl: 'Nodig voor' },
            unsure: { label: 'No deadline', nl: 'geen deadline' },
          },
          {
            id: 'guide', kind: 'choice', label: 'Do you have brand guidelines?', msg: { en: 'Brand guidelines', nl: 'Huisstijl' },
            opts: [...yesNo('Yes, I’ll send them'), { v: 'some', label: 'Colours and a logo', nl: 'Kleuren en een logo' }],
          },
        ],
      },
      { title: 'When could we shoot?', fields: [when()] },
    ],
  },
];

// The last step, the same for every genre.
export const FINAL: Step = {
  title: 'Who am I talking to?',
  fields: [
    {
      id: 'name', kind: 'text', label: 'Your first name', autocomplete: 'given-name',
      msg: { en: 'Name', nl: 'Naam' }, required: true, err: 'Add your first name so I know who I’m talking to.',
    },
    {
      id: 'note', kind: 'area', label: 'Anything else I should know?', hint: 'Optional. Ideas, a mood, a link to photos you like.',
      msg: { en: 'Note', nl: 'Notitie' },
    },
    {
      id: 'heard', kind: 'choice', label: 'How did you hear about me?', hint: 'Optional.', msg: { en: 'Heard', nl: 'Gehoord' },
      opts: [
        { v: 'ig', label: 'Instagram', nl: 'Instagram' },
        { v: 'friend', label: 'A friend', nl: 'Een vriend' },
        { v: 'google', label: 'Google', nl: 'Google' },
        { v: 'other', label: 'Somewhere else', nl: 'Ergens anders' },
      ],
    },
  ],
};

// Words the message needs in both languages.
export const WORDS = {
  en: {
    hi: (n: string) => `Hi Jeremy, I’m ${n}.`,
    ask: 'Could you let me know if you’re available, and what the next step is?',
    thanks: 'Thanks!',
    between: (a: string, b: string) => `between ${a} and ${b}`,
    from: (a: string) => `from ${a}`,
    on: (a: string) => `on ${a}`,
    flexible: 'I’m flexible',
    days: 'best on',
    heard: { ig: 'I found you on Instagram.', friend: 'A friend told me about you.', google: 'I found you on Google.', other: '' } as Record<string, string>,
    dayNames: ['Mondays', 'Tuesdays', 'Wednesdays', 'Thursdays', 'Fridays', 'Saturdays', 'Sundays'],
    parts: { morning: 'mornings', afternoon: 'afternoons', evening: 'evenings' } as Record<string, string>,
    genre: { weddings: 'Wedding', events: 'Event', sport: 'Sport shoot', portraits: 'Portrait shoot', brands: 'Content shoot' } as Record<string, string>,
  },
  nl: {
    hi: (n: string) => `Hoi Jeremy, ik ben ${n}.`,
    ask: 'Kun je laten weten of je beschikbaar bent, en wat de volgende stap is?',
    thanks: 'Dank je!',
    between: (a: string, b: string) => `tussen ${a} en ${b}`,
    from: (a: string) => `vanaf ${a}`,
    on: (a: string) => `op ${a}`,
    flexible: 'Ik ben flexibel',
    days: 'het liefst op',
    heard: { ig: 'Ik vond je via Instagram.', friend: 'Een vriend vertelde over je.', google: 'Ik vond je via Google.', other: '' } as Record<string, string>,
    dayNames: ['maandag', 'dinsdag', 'woensdag', 'donderdag', 'vrijdag', 'zaterdag', 'zondag'],
    parts: { morning: '’s ochtends', afternoon: '’s middags', evening: '’s avonds' } as Record<string, string>,
    genre: { weddings: 'Bruiloft', events: 'Event', sport: 'Sportshoot', portraits: 'Portretshoot', brands: 'Contentshoot' } as Record<string, string>,
  },
};

export const intakeFor = (slug: string) => INTAKES.find((i) => i.slug === slug);
// The intake link per package card, with its choice already made.
export const PACKAGE_LINK: Record<string, string> = {
  weddingFull: '/book/weddings/?package=full',
  weddingDay: '/book/weddings/?package=day',
  birthday: '/book/portraits/?purpose=birthday',
  content: '/book/brands/',
  sporter: '/book/sport/',
  event: '/book/events/',
};
