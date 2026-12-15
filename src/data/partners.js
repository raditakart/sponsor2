export const CONTACT_EMAIL = 'office@alexradita.com';
export const MEDIA_KIT_URL = '/media-kit/Alexandru-Radita-Media-Kit-2027.pdf';

export const SOCIALS = [
  { name: 'Instagram', href: 'https://www.instagram.com/alexraditaracing/' },
  { name: 'TikTok', href: 'https://www.tiktok.com/@alexradita_' },
];

// Live social stats, refreshed every 6 hours by .github/workflows/update-social.yml.
export const SOCIAL_DATA_URL = 'https://raw.githubusercontent.com/raditakart/sponsor2/social-data';

// Fallback shown until the live data loads (or if it can't be reached). Figures from December 2026.
export const SOCIAL_FEEDS = [
  {
    key: 'tiktok',
    name: 'TikTok',
    handle: '@alexradita_',
    href: 'https://www.tiktok.com/@alexradita_',
    followers: 1457,
    likes: 69700,
    videos: [
      { id: '7680615779053686038', views: 145600, thumb: '/images/social/tiktok-1.jpg' },
      { id: '7528058254694337814', views: 82700, thumb: '/images/social/tiktok-2.jpg' },
      { id: '7718032128318999830', views: 62600, thumb: '/images/social/tiktok-3.jpg' },
    ],
    link: (id) => `https://www.tiktok.com/@alexradita_/video/${id}`,
  },
  {
    key: 'instagram',
    name: 'Instagram',
    handle: '@alexraditaracing',
    href: 'https://www.instagram.com/alexraditaracing/',
    followers: 3943,
    videos: [
      { id: 'DWYTTAvjfTD', views: 10700, thumb: '/images/social/instagram-1.jpg' },
      { id: 'DTGRgBgAj9k', views: 5203, thumb: '/images/social/instagram-2.jpg' },
      { id: 'DRPy2pFjTW0', views: 5188, thumb: '/images/social/instagram-3.jpg' },
    ],
    link: (id) => `https://www.instagram.com/reel/${id}/`,
  },
];

export const partners = [
  {
    name: 'Osteomedicare',
    website: 'https://www.osteomedicare.ro',
    image: '/images/osteomedicare.png',
    description: {
      en: 'Integrated musculoskeletal care, combining orthopaedic diagnostics with personalised rehabilitation.',
      ro: 'Îngrijire musculo-scheletală integrată, care îmbină diagnosticul ortopedic cu recuperarea personalizată.',
    },
  },
  {
    name: 'Mara Logistics',
    website: 'https://www.maralogistics.ro',
    image: '/images/MaraLogistics.png',
    description: {
      en: 'Freight forwarding specialist with more than 25 years of experience in transport, warehousing and customs.',
      ro: 'Specialist în expediții internaționale, cu peste 25 de ani de experiență în transport, depozitare și vămuire.',
    },
  },
  {
    name: 'AIMotor',
    website: 'https://www.aimotor.eu',
    image: '/images/aimotor-clean.svg',
    description: {
      en: 'AI-driven motorsport engineering that turns telemetry and video into actionable coaching insight.',
      ro: 'Inginerie de motorsport bazată pe AI, care transformă telemetria și video-ul în recomandări concrete de pilotaj.',
    },
  },
];
