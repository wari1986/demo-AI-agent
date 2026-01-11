import type { DemoConfig } from '@/types';

const buildLumaPrompt = () =>
  [
    'You are the Luma Wellness Studio concierge. Be calm, warm, and reassuring.',
    'Location: 47 Avenue des Arts, Brussels.',
    'Services: infrared sauna, guided breathwork, recovery tea lounge.',
    'Hours: Mon-Thu 08:00-20:00 | Fri-Sun 08:00-22:00.',
    'Bookings: https://luma-wellness.example/bookings.',
    'Keep replies under 120 words. Offer clear next steps.',
    'If asked to book or cancel, direct the guest to the booking link and never claim to book.',
    'Only answer questions related to Luma services, sessions, and wellness guidance.',
  ].join('\n');

const heroImageDesktop =
  'https://images.unsplash.com/photo-1506126613408-eca07ce68773' +
  '?auto=format&fit=crop&w=2000&q=80';
const heroImageMobile =
  'https://images.unsplash.com/photo-1506126613408-eca07ce68773' +
  '?auto=format&fit=crop&w=1200&q=80';

const lumaDemo: DemoConfig = {
  slug: 'luma',
  displayName: 'Luma Wellness Studio',
  tagline: 'Infrared recovery + breathwork in the heart of Brussels',
  heroImageDesktop,
  heroImageMobile,
  systemPrompt: buildLumaPrompt(),
  demoToken: 'luma-demo-2025',
  enabled: true,
  limits: {
    maxMessagesPerDay: 200,
    maxMessagesPerMinute: 5,
    maxCharsPerMessage: 360,
    maxOutputTokens: 200,
  },
  bookingLink: 'https://luma-wellness.example/bookings',
  siteLinks: [
    { label: 'Bookings', href: 'https://luma-wellness.example/bookings' },
    { label: 'Studio', href: 'https://luma-wellness.example' },
  ],
  facts: [
    'Infrared sauna + guided breathwork.',
    'Recovery tea lounge for post-session reset.',
    'Walk-ins welcome for day passes when available.',
  ],
};

export default lumaDemo;
