export type SlideTheme = 'cobalt' | 'obsidian' | 'gallery';

export interface SlideMeta {
  id: string;
  number: string;
  shortTitle: string;
  sectionLabel: string;
  headline: string;
  theme: SlideTheme;
  durationSeconds: number;
  speakerNotes: string;
  keyPoints: string[];
}

export interface InitiativeItem {
  id: string;
  index: string;
  name: string;
  subtitle: string;
  category: string;
  description: string;
  status: 'verified' | 'manifesto';
  assetPath?: string;
  darkLogoBox?: boolean;
  highlightAccent?: 'cobalt' | 'lime' | 'obsidian';
}

export interface VisionPillar {
  index: string;
  title: string;
  statement: string;
  focusArea: string;
}

export interface AwardItem {
  index: string;
  title: string;
  scope: string;
}

export const ASSETS = {
  academyLogo: '/assets/aistudio/image_9b3f3b6f.png',
  campusPhoto: '/assets/aistudio/image_8365fbf1.png',
  mappilaCastLogo: '/assets/aistudio/image_6f9a9f56.png',
  hidayaCover: '/assets/hidaya-cover.png',
  manjadiPoster: '/assets/aistudio/image_3a35410b.png',
  synapsePoster: '/assets/aistudio/image_111f47a2.png',
} as const;

export const SLIDES: SlideMeta[] = [
  {
    id: 'identity',
    number: '01',
    shortTitle: 'The Identity',
    sectionLabel: 'Institutional Identity',
    headline: "SHAMSUL HUDA STUDENTS' UNION",
    theme: 'cobalt',
    durationSeconds: 50,
    speakerNotes:
      "Respected members of the CAU–DSU evaluation panel, welcome to the 2026–27 Annual Blueprint of the Shamsul Huda Students' Union. Our union stands on one clear conviction: building a campus of ideas, leadership, and opportunities where academic depth meets contemporary expression.",
    keyPoints: [
      'Introduce SSU 2026–27 identity and institutional grounding',
      'Anchor theme: ideas, leadership, and wider student opportunities',
      'Transition smoothly into the Global Campus Vision',
    ],
  },
  {
    id: 'vision',
    number: '02',
    shortTitle: 'Our Vision',
    sectionLabel: 'Strategic Direction',
    headline: 'THE GLOBAL CAMPUS VISION',
    theme: 'obsidian',
    durationSeconds: 60,
    speakerNotes:
      'Our core manifesto vision is direct and measurable: send students to national-level debates and conclaves, and prepare them to face changing technology. We translate this mandate into three structural pillars: National Exposure, Technological Readiness, and holistic Student Development.',
    keyPoints: [
      'State the core manifesto vision verbatim',
      'Connect National Exposure to debates and conclaves',
      'Frame Technological Readiness as practical preparedness',
    ],
  },
  {
    id: 'ecosystem',
    number: '03',
    shortTitle: 'Programme Ecosystem',
    sectionLabel: 'Annual Blueprint',
    headline: 'NINE INITIATIVES. ONE VISION.',
    theme: 'obsidian',
    durationSeconds: 75,
    speakerNotes:
      'Our annual programme ecosystem brings together nine focused initiatives under one unified vision: Synapse, Campus Radio, Write Up, Debate Club, Hungry Scholar, Other Estate Photo Essay, Fifty Fifty, Al-Hidaya, and Mappila Cast. Together they span oratory, broadcast media, literary writing, visual documentary, study circles, and digital storytelling.',
    keyPoints: [
      'Highlight diversity across speech, media, visual essay, and scholarship',
      'Note Other Estate (Photo Essay) and Mappila Cast as key additions',
      'Clarify that verified briefs guide active schedules while pending details await panel review',
    ],
  },
  {
    id: 'recognition',
    number: '04',
    shortTitle: 'Recognition & Impact',
    sectionLabel: 'Excellence & Outcomes',
    headline: 'CELEBRATING EXCELLENCE',
    theme: 'gallery',
    durationSeconds: 60,
    speakerNotes:
      'To sustain high standards across the academic year, our manifesto institutes four recognition honours: Best Emerging Student, Best Union, Best Singer, and Best Orator. Looking ahead, we project five clear expected outcomes for 2026–27—ranging from broader national exposure to stronger technological awareness.',
    keyPoints: [
      'Present all four manifesto awards clearly',
      'Explicitly separate projected 2026–27 outcomes from past results',
      'Set up our two flagship programmes in depth',
    ],
  },
  {
    id: 'manjadi',
    number: '05',
    shortTitle: 'Manjadi Camp',
    sectionLabel: 'Flagship Camp 2026',
    headline: 'മഞ്ചാടി SUMMER CAMP 2026',
    theme: 'cobalt',
    durationSeconds: 60,
    speakerNotes:
      'Our first featured initiative is Manjadi Summer Camp 2026, hosted with the Department of Civilizational Studies on May 9 and 10 at Shamsul Huda Islamic Academy, Kuttikkattoor. Designed for boys in classes 7, 8, and 9 at an accessible fee of ₹299, the camp blends Qur’an Experience and Islam in Daily Life with AI World, Memory Hacking, Learning Tips, Soft Skill Training, Ishq Majlis, and Kalimuthram.',
    keyPoints: [
      'Emphasize blend of spiritual grounding and future-ready skills (AI World, Memory Hacking)',
      'Cite verified logistics: May 09–10, 2026 · ₹299 · Kuttikkattoor',
      'Highlight accessible registration and community outreach',
    ],
  },
  {
    id: 'synapse',
    number: '06',
    shortTitle: 'Flagship: Synapse',
    sectionLabel: 'Flagship Initiative',
    headline: 'SYNAPSE — TRANSMITTING IDEAS',
    theme: 'obsidian',
    durationSeconds: 70,
    speakerNotes:
      'Our flagship initiative for detailed evaluation is SYNAPSE: Transmitting Ideas—an inspirational talk competition scheduled for December 28, 2026 at Shamsul Huda Islamic Academy, Kuttikkattoor. Participants submit an inspirational talk video up to 4 minutes via Telegram by December 20, competing for ₹4,001, ₹3,001, and ₹2,001 prizes while cultivating bold, articulate campus voices.',
    keyPoints: [
      'Present verified competition format, prize structure, and timeline',
      'Walk through the proposed screening & stage evaluation framework',
      'Connect Synapse directly to national-level speaking readiness',
    ],
  },
  {
    id: 'road-ahead',
    number: '07',
    shortTitle: 'The Road Ahead',
    sectionLabel: 'Closing Statement',
    headline: 'THE FUTURE IS BUILT TOGETHER.',
    theme: 'cobalt',
    durationSeconds: 45,
    speakerNotes:
      'Thank you for reviewing the 2026–27 Annual Blueprint of the Shamsul Huda Students’ Union. One Union, Many Voices, A Campus of Possibilities—we now welcome your questions and feedback.',
    keyPoints: [
      'Deliver closing statement with clarity and conviction',
      'Reinforce readiness for the 3-minute CAU–DSU Q&A session',
    ],
  },
];

export const VISION_PILLARS: VisionPillar[] = [
  {
    index: '01',
    title: 'NATIONAL EXPOSURE',
    statement: 'Encourage participation in national-level debates and conclaves.',
    focusArea: 'Inter-Institutional Discourse & Representation',
  },
  {
    index: '02',
    title: 'TECHNOLOGICAL READINESS',
    statement: 'Prepare students to understand and face changing technologies.',
    focusArea: 'Digital Literacy & Emerging Tool Fluency',
  },
  {
    index: '03',
    title: 'STUDENT DEVELOPMENT',
    statement: 'Build an environment that encourages intellectual growth and wider opportunities.',
    focusArea: 'Leadership, Scholarship & Creative Expression',
  },
];

export const INITIATIVES: InitiativeItem[] = [
  {
    id: 'synapse',
    index: '01',
    name: 'SYNAPSE',
    subtitle: 'Transmitting Ideas · Talk Competition',
    category: 'Flagship Oratory',
    description:
      'Dynamic talk series and competition inspiring bold ideas, meaningful dialogue, and public speaking excellence. Scheduled December 28, 2026.',
    status: 'verified',
    assetPath: ASSETS.synapsePoster,
    highlightAccent: 'cobalt',
  },
  {
    id: 'campus-radio',
    index: '02',
    name: 'CAMPUS RADIO',
    subtitle: 'Student Audio & Campus Broadcast',
    category: 'Broadcast Media',
    description:
      'Union-listed campus audio initiative. Operational broadcast schedule and programming format remain proposals subject to panel confirmation.',
    status: 'manifesto',
  },
  {
    id: 'write-up',
    index: '03',
    name: 'WRITE UP',
    subtitle: 'Student Writing & Essay Forum',
    category: 'Literary Craft',
    description:
      'Union-listed literary initiative fostering student essays and written expression. Detailed editorial calendar pending confirmation.',
    status: 'manifesto',
  },
  {
    id: 'debate-club',
    index: '04',
    name: 'DEBATE CLUB',
    subtitle: 'National Debate Preparation',
    category: 'Critical Discourse',
    description:
      'Platform cultivating structured argumentation aligned with the manifesto vision of sending students to national-level debates and conclaves.',
    status: 'manifesto',
  },
  {
    id: 'hungry-scholar',
    index: '05',
    name: 'HUNGRY SCHOLAR',
    subtitle: 'Academic Curiosity Initiative',
    category: 'Intellectual Inquiry',
    description:
      'Union-listed scholarly enrichment programme. Specific session structure and resource schedule remain proposals requiring confirmation.',
    status: 'manifesto',
  },
  {
    id: 'other-estate',
    index: '06',
    name: 'OTHER ESTATE',
    subtitle: 'Photo Essay · Visual Documentary',
    category: 'Visual Storytelling',
    description:
      'Photo essay initiative documenting perspectives, everyday environments, and visual narratives through curated student photography.',
    status: 'manifesto',
    highlightAccent: 'lime',
  },
  {
    id: 'fifty-fifty',
    index: '07',
    name: 'FIFTY FIFTY',
    subtitle: 'Interactive Campus Format',
    category: 'Student Engagement',
    description:
      'Union-listed student engagement programme. Detailed competition rules and calendar remain proposals pending evaluation.',
    status: 'manifesto',
  },
  {
    id: 'al-hidaya',
    index: '08',
    name: 'AL-HIDAYA',
    subtitle: 'حَلْقَةُ الدِّرَاسَةِ الْمِثَالِيَّة · Ideal Study Circle',
    category: 'Knowledge & Tarbiyah',
    description:
      'Educational and scholarly circle combining authentic knowledge with critical dialogue, research culture, and intellectual character building.',
    status: 'verified',
    assetPath: ASSETS.hidayaCover,
    darkLogoBox: true,
  },
  {
    id: 'mappila-cast',
    index: '09',
    name: 'MAPPILA CAST',
    subtitle: 'Heritage Podcast & Voice Archive',
    category: 'Digital Podcasting',
    description:
      'Dedicated podcast platform amplifying student voices, cultural heritage, and thoughtful conversations in contemporary digital audio.',
    status: 'verified',
    assetPath: ASSETS.mappilaCastLogo,
    darkLogoBox: true,
    highlightAccent: 'cobalt',
  },
];

export const AWARDS: AwardItem[] = [
  {
    index: '01',
    title: 'BEST EMERGING STUDENT',
    scope: 'Recognising rising academic, creative, and leadership promise',
  },
  {
    index: '02',
    title: 'BEST UNION',
    scope: 'Honouring collective initiative, execution, and campus stewardship',
  },
  {
    index: '03',
    title: 'BEST SINGER',
    scope: 'Celebrating vocal artistry and cultural performance excellence',
  },
  {
    index: '04',
    title: 'BEST ORATOR',
    scope: 'Distinguishing clarity of thought, rhetoric, and stage presence',
  },
];

export const EXPECTED_IMPACTS: string[] = [
  'Broader student exposure beyond campus boundaries',
  'Improved intellectual engagement across programmes',
  'Structured recognition of diverse student talent',
  'Greater participation in institutional activities',
  'Practical technological awareness and readiness',
];

export const MANJADI_DATA = {
  titleMl: 'മഞ്ചാടി',
  subtitleEn: 'Summer Camp 2026',
  taglineMl: 'അവധിക്കാലം ആഘോഷമാക്കാം... ശംസുൽ ഹുദയോടൊപ്പം!',
  audienceMl: '7, 8, 9 ക്ലാസിലെ ആൺകുട്ടികൾക്കായി ഒരുക്കുന്ന മാറ്റത്തിന്റെ വേദി!',
  audienceEn: 'For 7th, 8th & 9th Class Boys',
  dates: '2026 May 09, 10',
  datesMl: '2026 മെയ് 09, 10',
  fee: '₹ 299',
  venueMl: 'ശംസുൽ ഹുദ ഇസ്‌ലാമിക് അക്കാദമി, കുട്ടിക്കാട്ടൂർ',
  venueEn: 'Shamsul Huda Islamic Academy, Kuttikkattoor',
  department: 'Department of Civilizational Studies',
  registrationUrl: 'https://forms.gle/cYp2wu3f6XEREJGp8',
  contacts: ['+91 94468 05517', '+91 90615 27615'],
  highlights: [
    { ml: 'ഖുർആൻ എക്സ്പീരിയൻസ്', en: 'Qur’an Experience' },
    { ml: 'ഇശ്ഖ് മജ്‌ലിസ്', en: 'Ishq Majlis' },
    { ml: 'കളിമുറ്റം', en: 'Fun & Adventure' },
    { ml: 'ഇസ്ലാം ഇൻ ഡെയ്‌ലി ലൈഫ്', en: 'Islam in Daily Life' },
    { ml: 'ലേർണിംഗ് ടിപ്‌സ്', en: 'Learning Tips' },
    { ml: 'എഐ വേൾഡ്', en: 'AI World' },
    { ml: 'മെമ്മറി ഹാക്കിംഗ്', en: 'Memory Hacking' },
    { ml: 'സോഫ്റ്റ്‌ സ്കിൽ ട്രെയിനിംഗ്', en: 'Soft Skill Training' },
  ],
};

export const SYNAPSE_DATA = {
  title: 'SYNAPSE',
  tagline: 'TRANSMITTING IDEAS',
  subtitle: 'Inspiring Minds – A Talk Competition',
  description:
    'A dynamic talk series bringing together curious minds, diverse perspectives, and bold ideas—creating space for meaningful dialogue and inspiring change through the power of ideas.',
  date: 'December 28, 2026',
  submissionDeadline: 'December 20, 2026',
  venue: 'Shamsul Huda Islamic Academy, Kuttikkattoor',
  entryFormat: 'Inspirational Talk Video (Max 4 Minutes)',
  submissionChannel: 'Telegram: +91 79079 77309',
  contacts: ['+91 7594 869 980', '+91 90748 82159'],
  prizes: [
    { place: '1st Prize', amount: '₹4,001', rank: '01' },
    { place: '2nd Prize', amount: '₹3,001', rank: '02' },
    { place: '3rd Prize', amount: '₹2,001', rank: '03' },
  ],
  proposalFramework: [
    {
      label: 'Proposed Phase 01 · Screening',
      detail: '4-minute Telegram video submissions evaluated for clarity, originality, and delivery (proposal pending panel confirmation).',
    },
    {
      label: 'Proposed Phase 02 · Mentorship',
      detail: 'Shortlisted speakers paired with senior peer mentors for structure and stage rehearsal (proposal pending confirmation).',
    },
    {
      label: 'Proposed Phase 03 · Stage Finale',
      detail: 'Live December 28 showcase before faculty, students, and guest jury at Kuttikkattoor campus.',
    },
    {
      label: 'Expected Outcomes',
      detail: 'Elevated public speaking confidence, cross-disciplinary thinking, and readiness for national-level forums.',
    },
  ],
};
