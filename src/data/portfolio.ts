export type WorkCategory =
  | 'all'
  | 'social'
  | 'events'
  | 'thumbnails-banners'
  | 'logos';

export interface PortfolioWork {
  id: string;
  title: string;
  category: Exclude<WorkCategory, 'all'>;
  categoryLabel: string;
  image: string;
  alt: string;
  aspect: 'portrait' | 'square' | 'landscape';
  year: string;
  tools: string[];
  client: string;
  description: string;
  brief: string;
  badge?: {
    text: string;
    tone: 'gold' | 'teal';
  };
  featuredInHero?: boolean;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  employmentType: string;
  period: string;
  location: string;
  highlights: string[];
}

export interface AchievementItem {
  id: string;
  title: string;
  detail: string;
  highlight: string;
}

export interface ResumeProjectHighlight {
  id: string;
  title: string;
  context: string;
  summary: string;
  tags: string[];
  linkedWorkId?: string;
}

export interface ServiceOffering {
  id: string;
  title: string;
  tagline: string;
  description: string;
  deliverables: string[];
  turnaround: string;
  specimenWorkId: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  initial: string;
  role: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const PROFILE = {
  name: 'Gaurav Rai',
  shortName: 'GAURAV',
  title: 'Graphic Designer & Social Media Manager',
  roles: [
    'Graphic Designer',
    'Social Media Handler',
    'Brand Storyteller',
    'YouTube Thumbnail Specialist',
  ],
  location: 'Lucknow, Uttar Pradesh',
  phoneDisplay: '+91 7268053237',
  phoneHref: 'tel:+917268053237',
  whatsappHref:
    'https://wa.me/917268053237?text=Hi%20Gaurav%2C%20I%20would%20like%20to%20discuss%20a%20design%20project.',
  email: 'raig16591@gmail.com',
  emailHref: 'mailto:raig16591@gmail.com',
  resumeUrl: '/Gaurav_Rai_Resume.pdf',
  tagline: '"God made the world. I just made it prettier."',
  heroSummary:
    'Creative Graphic Designer & Social Media Handler currently with TechDweep, crafting high-impact brand identities, scroll-stopping social creatives, and award-winning posters across 100+ client projects.',
  cutoutWebp: '/images/gaurav_cutout.webp',
  cutoutPng: '/images/gaurav_cutout.png',
  portraitPhoto: '/images/gaurav_photo.jpg',
  avatarPhoto: '/images/gaurav_avatar.jpg',
};

export const WORK_CATEGORIES: { id: WorkCategory; label: string }[] = [
  { id: 'all', label: 'All Works' },
  { id: 'social', label: 'Social Media' },
  { id: 'events', label: 'Campus & Events' },
  { id: 'thumbnails-banners', label: 'Thumbnails & Flyers' },
  { id: 'logos', label: 'Brand Logos' },
];

export const PORTFOLIO_WORKS: PortfolioWork[] = [
  {
    id: 'competition-poster',
    title: 'Save The Tomorrow',
    category: 'events',
    categoryLabel: 'Award-Winning Poster',
    image: '/works/work_competition_poster.jpg',
    alt: 'Save The Tomorrow environmental awareness poster design',
    aspect: 'portrait',
    year: '2025',
    tools: ['Adobe Photoshop', 'Typography'],
    client: 'National Design Competition',
    description:
      'Environmental advocacy poster contrasting urban industrial geometry with living ecological systems.',
    brief:
      'Designed as a visual commentary on urban civilization and natural ecosystems, earning top recognition and a $500 prize.',
    badge: { text: '1st Place · $500 Prize', tone: 'gold' },
    featuredInHero: true,
  },
  {
    id: 'magazine-creative',
    title: 'Campus Voices — Vol. 12',
    category: 'thumbnails-banners',
    categoryLabel: 'Editorial & Flyers',
    image: '/works/work_magazine_creative.jpg',
    alt: 'Campus Voices annual college magazine layout and cover creative',
    aspect: 'portrait',
    year: '2025',
    tools: ['Adobe Photoshop', 'Canva'],
    client: 'Official College Publication',
    description:
      'Swiss-grid editorial cover and feature modules highlighting student innovation and campus culture.',
    brief:
      'Commissioned magazine spread balancing bold monochrome panels with crisp color accents and clear typographic hierarchy.',
    badge: { text: 'Paid Commission · $20', tone: 'teal' },
    featuredInHero: true,
  },
  {
    id: 'ssc-thumbnail',
    title: 'SSC Exam Strategy Thumbnail',
    category: 'thumbnails-banners',
    categoryLabel: 'YouTube Thumbnail',
    image: '/works/work_ssc_thumbnail.jpg',
    alt: 'Learn Smart Education SSC Exam Tips YouTube thumbnail',
    aspect: 'landscape',
    year: '2025',
    tools: ['Adobe Photoshop'],
    client: 'Learn Smart Education',
    description:
      'High-CTR educational thumbnail engineered for clarity at small mobile feed sizes.',
    brief:
      'Combined expressive subject cutout lighting, warm amber contrast, and scannable checklist bullets to boost viewer click-through rate.',
    featuredInHero: true,
  },
  {
    id: 'gym-poster',
    title: 'Iron Core Fitness — Push Your Limits',
    category: 'social',
    categoryLabel: 'Social Media Post',
    image: '/works/work_gym_poster.jpg',
    alt: 'Iron Core Fitness Push Your Limits motivational gym poster',
    aspect: 'square',
    year: '2025',
    tools: ['Adobe Photoshop', 'Canva'],
    client: 'Iron Core Fitness',
    description:
      'High-energy fitness campaign creative combining bold condensed type with dramatic backlit silhouetting.',
    brief:
      'Created for a local fitness brand social campaign targeting youth memberships with an unmistakable athletic visual punch.',
  },
  {
    id: 'ideathon-poster',
    title: 'Ideathon 2025 Event Poster',
    category: 'events',
    categoryLabel: 'College Event Poster',
    image: '/works/work_ideathon_poster.jpg',
    alt: 'Ideathon 2025 college innovation event promotional poster',
    aspect: 'square',
    year: '2025',
    tools: ['Adobe Photoshop', 'Canva'],
    client: 'College of Innovation & Technology',
    description:
      'Vibrant tech-fest key visual structured to make dates, prize pool, and registration QR codes immediately scannable.',
    brief:
      'Built for rapid campus sharing across WhatsApp, Instagram stories, and physical notice boards.',
  },
  {
    id: 'aktu-topper',
    title: 'AKTU Silver Medalist Honors',
    category: 'thumbnails-banners',
    categoryLabel: 'Promotional Flyer',
    image: '/works/work_aktu_topper.jpg',
    alt: 'AKTU University silver medalist topper congratulatory poster',
    aspect: 'portrait',
    year: '2025',
    tools: ['Adobe Photoshop'],
    client: 'GCRG Group of Institutions',
    description:
      'Formal institutional celebration poster framed with deep royal blues and brushed metallic medal depth.',
    brief:
      'Commissioned institutional milestone creative for university announcements and official social channels.',
    badge: { text: 'Paid Commission · $100', tone: 'teal' },
  },
  {
    id: 'birthday-poster',
    title: 'Comic Hero Birthday Edition',
    category: 'social',
    categoryLabel: 'Social Media Post',
    image: '/works/work_birthday_poster.jpg',
    alt: 'Personalized superhero comic style 6th birthday poster',
    aspect: 'portrait',
    year: '2025',
    tools: ['Adobe Photoshop'],
    client: 'Private Family Commission',
    description:
      'Custom illustrated superhero composite with halftone bursts and comic lettering for a keepsake celebration.',
    brief:
      'Tailored portrait manipulation and bespoke comic typography delivered print-ready and for social sharing.',
  },
  {
    id: 'farewell-poster',
    title: 'Hasta La Vista — Graduation 2025',
    category: 'events',
    categoryLabel: 'College Event Poster',
    image: '/works/work_farewell_poster.jpg',
    alt: 'Hasta La Vista Graduation Farewell 2025 dark gold event poster',
    aspect: 'portrait',
    year: '2025',
    tools: ['Adobe Photoshop', 'Canva'],
    client: 'GCRG College Farewell Committee',
    description:
      'Black-tie nocturnal invitation blending gold foil typography with restrained constellation ornament.',
    brief:
      'Designed as the lead farewell announcement for graduating seniors across campus channels.',
  },
  {
    id: 'shivratri-poster',
    title: 'Maha Shivratri Festival Creative',
    category: 'social',
    categoryLabel: 'Festival & Social Post',
    image: '/works/work_shivratri_poster.jpg',
    alt: 'Maha Shivratri festival poster for GCRG Group of Institutions',
    aspect: 'portrait',
    year: '2025',
    tools: ['Adobe Photoshop'],
    client: 'GCRG Group of Institutions',
    description:
      'Midnight-indigo devotional artwork centered on warm illuminated gold iconography and classical serif framing.',
    brief:
      'Official cultural festival poster praised by department leadership for tone and visual restraint.',
  },
  {
    id: 'electrical-banner',
    title: 'Balaji Electricals — Service Flyer',
    category: 'thumbnails-banners',
    categoryLabel: 'Business Banner & Flyer',
    image: '/works/work_electrical_banner.jpg',
    alt: 'Balaji Electricals commercial service banner and promotional flyer',
    aspect: 'portrait',
    year: '2025',
    tools: ['Canva', 'Adobe Photoshop'],
    client: 'Balaji Electricals',
    description:
      'Structured B2C service flyer turning four core offerings and contact details into a clean conversion card.',
    brief:
      'Designed for local storefront display and WhatsApp Business catalog sharing.',
  },
  {
    id: 'edu-channel-logo',
    title: 'Edu Spark — Smart Academy Mark',
    category: 'logos',
    categoryLabel: 'Brand Logo',
    image: '/works/work_edu_channel_logo.jpg',
    alt: 'Edu Spark Smart Academy circular brand logo design',
    aspect: 'square',
    year: '2025',
    tools: ['Adobe Photoshop', 'Canva'],
    client: 'Edu Spark Smart Academy',
    description:
      'Clean circular emblem uniting an open-book silhouette with a fountain-pen nib in warm amber contrast.',
    brief:
      'Full educational YouTube channel visual identity mark scalable from mobile avatar badges to intro end-cards.',
    badge: { text: 'Paid Commission · $200', tone: 'teal' },
  },
  {
    id: 'youtube-logo-vortex',
    title: 'Vortex Tech & Gaming Identity',
    category: 'logos',
    categoryLabel: 'Brand Logo',
    image: '/works/work_youtube_logo1.jpg',
    alt: 'Vortex Tech and Gaming geometric channel logo',
    aspect: 'square',
    year: '2025',
    tools: ['Adobe Photoshop'],
    client: 'Vortex Creator Channel',
    description:
      'Sharp hexagonal V monogram with luminous cyan framing built for gaming overlays and profile avatars.',
    brief:
      'Created a distinct geometric emblem tailored for tech reviews and live gaming streams.',
  },
  {
    id: 'youtube-logo-voxcast',
    title: 'Voxcast Creator Podcast Mark',
    category: 'logos',
    categoryLabel: 'Brand Logo',
    image: '/works/work_youtube_logo2.jpg',
    alt: 'Voxcast Creator Podcast minimalist microphone emblem',
    aspect: 'square',
    year: '2025',
    tools: ['Adobe Photoshop', 'Canva'],
    client: 'Voxcast Podcast',
    description:
      'Minimalist broadcast microphone badge framed within a subtle magenta-violet acoustic ring.',
    brief:
      'Built for podcast cover art, YouTube avatars, and episode social clips.',
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'techdweep',
    role: 'Graphic Designer & Social Media Handler',
    organization: 'TechDweep',
    employmentType: 'Part-time',
    period: 'July 2025 – Dec 2026',
    location: 'Lucknow / Remote',
    highlights: [
      'Design creative social media posts, banners, promotional graphics, and digital marketing content.',
      'Manage Instagram, Facebook, and LinkedIn social media handles.',
      'Create engaging visual content to strengthen brand identity and online presence.',
      'Support content publishing and maintain consistent branding across all three platforms.',
    ],
  },
  {
    id: 'freelance',
    role: 'Freelance Graphic Designer',
    organization: 'Independent Studio Practice',
    employmentType: '2+ Years · 100+ Clients',
    period: '2024 – Present',
    location: 'Lucknow, Uttar Pradesh',
    highlights: [
      'Create social media posts, YouTube thumbnails, promotional flyers, and event posters.',
      'Design LinkedIn banners, company logos, and business promotional creatives.',
      'Deliver creative design solutions across fitness, food, travel, education, and tech clients.',
    ],
  },
];

export const EDUCATION = {
  degree: 'Bachelor of Technology (B.Tech)',
  field: 'Electrical Engineering',
  university: 'Dr. A.P.J. Abdul Kalam Technical University (AKTU)',
  graduationYear: '2026',
};

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'first-place',
    title: '1st Position — Poster Design Competition',
    detail: 'Recognized for visual storytelling and conceptual execution.',
    highlight: '$500 Prize',
  },
  {
    id: 'second-place',
    title: '2nd Position — Digital Poster Design Competition',
    detail: 'Awarded at college-level digital design competition.',
    highlight: 'College Winner',
  },
  {
    id: 'clients-100',
    title: '100+ Satisfied Clients Worldwide',
    detail: 'Delivered brand marks, thumbnails, flyers, and social campaigns.',
    highlight: '2+ Years Freelance',
  },
];

export const RESUME_PROJECTS: ResumeProjectHighlight[] = [
  {
    id: 'ieee-pels',
    title: 'IEEE PELS Day 2025',
    context: 'Technical Event Creatives',
    summary:
      'Designed technical event promotional creatives, speaker announcements, and social countdown visuals for IEEE Power Electronics Society Day 2025.',
    tags: ['Event Branding', 'Technical Creatives', 'Social Graphics'],
  },
  {
    id: 'techdweep-campaigns',
    title: 'Multi-Niche Social Media Campaigns',
    context: 'Fitness, Food, Travel & Business',
    summary:
      'Produced high-engagement promotional graphics and scheduled content calendars across Instagram, Facebook, and LinkedIn at TechDweep and for freelance clients.',
    tags: ['Instagram · Facebook · LinkedIn', 'Brand Consistency', 'Canva & Photoshop'],
    linkedWorkId: 'gym-poster',
  },
  {
    id: 'digital-branding',
    title: 'Digital Branding & Channel Identity',
    context: 'Logos, LinkedIn Banners & Flyers',
    summary:
      'Crafted cohesive LinkedIn headers, company logos, and business promotional kits engineered for instant recognition at profile and feed scale.',
    tags: ['Logo Systems', 'LinkedIn Banners', 'Commercial Flyers'],
    linkedWorkId: 'edu-channel-logo',
  },
  {
    id: 'magazine-events',
    title: 'Magazine & Campus Editorial',
    context: 'Paid Publications & College Fests',
    summary:
      'Executed commissioned annual magazine layouts alongside high-turnout farewell, hackathon, and cultural fest poster suites.',
    tags: ['Editorial Layout', 'Print & Digital', 'Commissioned Work'],
    linkedWorkId: 'magazine-creative',
  },
];

export const CORE_SKILLS = [
  'Graphic Design & Visual Communication',
  'Social Media Management',
  'Social Media Post & Flyer Design',
  'YouTube Thumbnail Design',
  'Branding & Promotional Design',
  'Event Poster & Banner Design',
  'Content Creation & Publishing',
];

export const SOFTWARE_STACK = ['Adobe Photoshop', 'Canva'];

export const SERVICES: ServiceOffering[] = [
  {
    id: 'social-posts',
    title: 'Social Media Post & Campaign Design',
    tagline: 'Scroll-stopping visuals built for Instagram, Facebook & LinkedIn',
    description:
      'Cohesive post series, carousels, and promotional creatives that unify brand voice and boost audience engagement across platforms.',
    deliverables: ['Feed & Carousel Sets', 'Story Adaptations', 'Publishing Calendar Assets'],
    turnaround: '2–3 Business Days',
    specimenWorkId: 'gym-poster',
  },
  {
    id: 'event-posters',
    title: 'Event Posters & Festival Creatives',
    tagline: 'High-impact key visuals for tech summits, college fests & competitions',
    description:
      'Print-ready and share-ready event artwork designed with clear hierarchy—proven on IEEE PELS Day 2025, hackathons, and award-winning entries.',
    deliverables: ['Key Visual Poster', 'Print & Digital Formats', 'Speaker / Schedule Cards'],
    turnaround: '2–4 Business Days',
    specimenWorkId: 'competition-poster',
  },
  {
    id: 'youtube-thumbnails',
    title: 'YouTube Thumbnail Design',
    tagline: 'High-contrast compositions engineered to earn the click',
    description:
      'Bold subject lighting, punchy hook typography, and mobile-legible contrast crafted specifically to lift channel click-through rates.',
    deliverables: ['16:9 HD Thumbnail', 'A/B Hook Variant', 'Channel Visual Consistency'],
    turnaround: '24–48 Hours',
    specimenWorkId: 'ssc-thumbnail',
  },
  {
    id: 'linkedin-banners',
    title: 'LinkedIn Banners & Digital Branding',
    tagline: 'Executive personal branding and company page headers',
    description:
      'Crisp positioning banners and promotional headers that turn profile visits into inquiries for founders, creators, and growing agencies.',
    deliverables: ['Safe-Zone Aligned Banner', 'Brand Color Integration', 'Profile Visual Cohesion'],
    turnaround: '2–3 Business Days',
    specimenWorkId: 'aktu-topper',
  },
  {
    id: 'flyers-editorial',
    title: 'Promotional Flyers & Magazine Layouts',
    tagline: 'Structured print and digital layouts for businesses and publications',
    description:
      'Editorial spreads, business flyers, and institutional announcements built with Swiss grid clarity and conversion-focused callouts.',
    deliverables: ['Magazine / Editorial Spreads', 'Commercial Service Flyers', 'Print-Ready Exports'],
    turnaround: '3–5 Business Days',
    specimenWorkId: 'magazine-creative',
  },
  {
    id: 'company-logos',
    title: 'Brand Marks & Channel Logos',
    tagline: 'Memorable, versatile emblems crafted for digital-first brands',
    description:
      'Distinctive logos and creator badges scaled cleanly from tiny social avatars to full-frame headers and merchandise.',
    deliverables: ['Primary Logo Concept', 'Avatar & Social Crops', 'Color & Dark Variants'],
    turnaround: '4–6 Business Days',
    specimenWorkId: 'edu-channel-logo',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'amit',
    quote:
      "Gaurav's designs are always on point. He understood my brand instantly and delivered social media creatives that really stood out. Highly recommended!",
    author: 'Amit S.',
    initial: 'A',
    role: 'Small Business Owner',
  },
  {
    id: 'priya',
    quote:
      'The event posters he created for our college fest were incredible — vibrant, professional, and they attracted a huge turnout. We keep coming back!',
    author: 'Priya M.',
    initial: 'P',
    role: 'Event Coordinator',
  },
  {
    id: 'rahul',
    quote:
      'I needed a YouTube logo and thumbnails for my channel. Gaurav delivered designs that looked 10x better than what I imagined. My click-through rate went up!',
    author: 'Rahul K.',
    initial: 'R',
    role: 'Content Creator',
  },
];

export const FAQS: FaqItem[] = [
  {
    id: 'services',
    question: 'What services and tools does Gaurav specialize in?',
    answer:
      'I specialize in graphic design and social media handling—covering social media posts, promotional flyers, YouTube thumbnails, LinkedIn banners, event posters, and company logos using Adobe Photoshop and Canva. Alongside freelance work for 100+ clients, I manage design and multi-platform publishing across Instagram, Facebook, and LinkedIn for TechDweep.',
  },
  {
    id: 'turnaround',
    question: 'How fast is the turnaround for a typical project?',
    answer:
      'YouTube thumbnails and individual social creatives typically ship within 24–48 hours. Multi-asset campaign suites, event poster kits, and brand logos are generally delivered within 2–5 business days depending on scope and revision rounds.',
  },
  {
    id: 'clients',
    question: 'Do you work with agencies, startups, and student creators?',
    answer:
      'Yes. I collaborate with digital agencies on part-time retainers as well as small businesses, fitness and lifestyle brands, educational YouTube channels, and technical/college event organizers like IEEE PELS Day 2025.',
  },
  {
    id: 'workflow',
    question: 'How does your Social Media Management workflow work?',
    answer:
      'From visual direction to consistent publishing, I build branded templates and custom creatives tailored to Instagram, Facebook, and LinkedIn so every handle maintains a recognizable, conversion-ready visual rhythm.',
  },
  {
    id: 'revisions',
    question: 'Are revisions and ongoing monthly retainers available?',
    answer:
      'Yes. Every project includes structured revision passes until the visual aligns cleanly with your goal. Ongoing monthly design and social handling retainers are also available.',
  },
];
