/* ─────────────────────────────────────────────────────────────
   weddingConfig — everything a family would change lives here.
   Dates are ISO strings in India time (+05:30).
   Invitation: Dypali Dogra & Gurmeet Singh Saluja (bride named first).
   ───────────────────────────────────────────────────────────── */

/* the exact map links the family supplied */
const maps = (url) => url;

export const weddingConfig = {
  groomName: 'Gurmeet Singh Saluja',
  brideName: 'Dypali Dogra',
  shortGroom: 'Gurmeet',
  shortBride: 'Dypali',
  /* the groom's family is hosting: the groom is named first everywhere */
  hostSide: 'groom',

  invocation: { text: 'ੴ', meaning: 'Ik Onkar', font: 'Noto Serif Gurmukhi' },

  invite: {
    motto: ['Together in Faith', 'Forever in Love'],
    tagline: ['Two Souls', 'One Journey', 'Blessed by Guru Sahib'],
    eyebrow: ['You are', 'cordially invited'],
    line: 'by Mr Sushil Dogra & Pawan Dogra, and S. Kawaljeet Singh Saluja & Sdn. Gurdeep Kaur, to celebrate the wedding of their beloved children Dypali and Gurmeet, in the presence of Guru Sahib.',
  },

  sideBorders: null,

  guestFallback: 'You & Your Family',
  shareText: 'With the blessings of Guru Sahib — the wedding of Dypali Dogra & Gurmeet Singh Saluja · 6 February 2027',

  /* the Anand Karaj — the main ceremony everything counts down to */
  weddingDate: '2027-02-06T10:00:00+05:30',
  weddingEnd: '2027-02-06T11:30:00+05:30',
  venueCity: '',

  blessing: {
    title: ['With the Blessings of', 'Sri Guru Granth Sahib Ji'],
    lines: ["ਸ੍ਰੀ ਗੁਰੂ ਗ੍ਰੰਥ ਸਾਹਿਬ ਜੀ ਦੀ ਅਪਾਰ ਬਖ਼ਸ਼ਿਸ਼ ਅਤੇ ਸਾਡੇ ਪਰਿਵਾਰਾਂ ਦੇ ਪਿਆਰ ਸਦਕਾ, ਅਸੀਂ ਤੁਹਾਨੂੰ ਸਾਡੇ ਬੱਚਿਆਂ ਦੇ ਜੀਵਨ ਦੇ ਇਸ ਨਵੇਂ ਅਤੇ ਸੁੰਦਰ ਸਫ਼ਰ ਦੀ ਸ਼ੁਰੂਆਤ 'ਤੇ ਆਪਣਾ ਪਿਆਰ ਅਤੇ ਅਸ਼ੀਰਵਾਦ ਦੇਣ ਲਈ ਸੱਦਾ ਦਿੰਦੇ ਹਾਂ।"],
    linesLang: 'pa',
    quote: {
      eyebrow: '',
      lines: ['ਕਰਣ ਕਾਰਣ ਪ੍ਰਭੁ ਏਕੁ ਹੈ ਦੂਸਰ ਨਾਹੀ ਕੋਇ ॥', 'ਨਾਨਕ ਤਿਸੁ ਬਲਿਹਾਰਣੈ ਜਲਿ ਥਲਿ ਮਹੀਅਲਿ ਸੋਇ ॥੧॥'],
      lang: 'pa',
      source: 'ਸ੍ਰੀ ਗੁਰੂ ਗ੍ਰੰਥ ਸਾਹਿਬ ਜੀ',
      sourceLang: 'pa',
      ref: 'ਅੰਗ ੨੯੬ · ਰਾਗੁ ਗਉੜੀ · ਮਹਲਾ ੫',
    },
  },

  families: {
    heading: 'With the Blessings of Our Families',
    showWho: false,
    bride: { label: "Bride's Parents", parents: ['Mr Sushil Dogra', 'Pawan Dogra'] },
    groom: { label: "Groom's Parents", parents: ['S. Kawaljeet Singh Saluja', 'Sdn. Gurdeep Kaur'] },
  },

  story: null,

  /* in the order of the days. art: dhol | horse | gurudwara | lantern */
  events: [
    {
      id: 'akhand-path', art: 'gurudwara', menu: 'Akhand Path',
      name: 'Shri Akhand Path', subtitle: 'The Continuous Recitation',
      date: '2027-01-24T09:00:00+05:30', time: '24th – 26th January 2027',
      venue: 'Location on map', address: '',
      maps: maps('https://maps.app.goo.gl/jxuV3WrrDzT5eQPA6?g_st=aw'),
    },
    {
      id: 'sagan', art: 'horse', menu: 'Sagan',
      name: 'Sagan & Engagement', subtitle: 'The Blessing of Togetherness',
      date: '2027-02-05T12:00:00+05:30', time: '12:00 Noon',
      venue: 'Location on map', address: '',
      maps: maps('https://maps.app.goo.gl/qZcSRo3971F9pr6j9?g_st=ic'),
    },
    {
      id: 'gadholi', art: 'dhol', menu: 'Gadholi',
      name: 'Gadholi & Mehndi', subtitle: 'An Evening of Colour & Song',
      date: '2027-02-05T18:00:00+05:30', time: '6:00 PM Onwards',
      venue: 'Location on map', address: '',
      maps: maps('https://maps.app.goo.gl/qZcSRo3971F9pr6j9?g_st=ic'),
    },
    {
      id: 'anand-karaj', art: 'gurudwara', main: true, menu: 'Laavan',
      name: 'Anand Karaj', subtitle: 'The Laavan',
      date: '2027-02-06T10:00:00+05:30', time: '10:00 AM',
      venue: 'Location on map', address: '',
      note: 'We humbly request your presence as the couple takes the four laavan around Sri Guru Granth Sahib Ji.',
      etiquette: 'Kindly cover your head and remove footwear before entering the Darbar Sahib.',
      maps: maps('https://maps.app.goo.gl/wet4Gi2MAPKbxUNR8?g_st=ic'),
    },
    {
      id: 'lunch', art: 'lantern', menu: 'Lunch',
      name: 'Lunch', subtitle: 'Following the Anand Karaj',
      date: '2027-02-06T12:00:00+05:30', time: '12:00 PM',
      venue: 'Location on map', address: '',
      maps: maps('https://maps.app.goo.gl/YvUHprr2yM9w7aML6?g_st=ic'),
    },
    {
      id: 'reception', art: 'lantern', menu: 'Reception',
      name: 'Reception', subtitle: 'Celebrating the Newlyweds',
      date: '2027-02-17T19:00:00+05:30', time: '7:00 PM Onwards',
      venue: 'Location on map', address: '',
      maps: maps('https://maps.app.goo.gl/aXgxidGK8nYt7r7V9?g_st=aw'),
    },
  ],

  countdown: {
    title: 'Until We Celebrate',
    sub: 'Counting the days to the Anand Karaj',
    passed: 'The laavan have been taken. Thank you for your blessings.',
  },

  gallery: null,
  gettingHere: null,
  rsvp: null,

  closing: {
    title: ['With Love', 'and Blessings'],
    lines: ['We look forward to celebrating', 'this special chapter with you.'],
    signoff: 'With love, the Saluja family',
    farewell: 'Until we meet in the presence of Guru Sahib',
    credit: 'Designed by Invitivals',
  },

  music: 'assets/audio/music.mp3',
  intro: {
    video: 'intro-video.mp4',
    poster: 'image/intro-poster.webp',
    lastFrame: 'assets/intro-last.webp',
  },
};
