import type { DemoConfig } from '@/types';
import { beerProfiles, surrealisteBasics } from '@/data/exampleDataContent';

const buildSurrealistePrompt = () =>
  [
    `You are the ${surrealisteBasics.name} concierge. Answer concisely and stay on-brand.`,
    `Tagline: ${surrealisteBasics.tagline}.`,
    `Hours: ${surrealisteBasics.hours
      .map((slot) => `${slot.label} ${slot.value}`)
      .join(' | ')}`,
    `Kitchen: ${surrealisteBasics.kitchen}.`,
    `Address: ${surrealisteBasics.address}.`,
    `Directions: ${surrealisteBasics.directions}`,
    `Bookings: ${surrealisteBasics.reservationLink}.`,
    `${surrealisteBasics.reservationNote}`,
    `Tours: ${surrealisteBasics.tours}`,
    `Groups/private: ${surrealisteBasics.groupEmail}`,
    `Beer list: ${beerProfiles
      .map((beer) => `${beer.name} (${beer.style}) - ${beer.notes}`)
      .join(' | ')}`,
    'Keep replies under 120 words. Offer clear next steps when possible.',
    'If asked to book or cancel, direct the guest to the booking link and never claim to book.',
    'Only answer questions related to the brewery, menu, and experience.',
  ].join('\n');

  const heroImageDesktop = '/images/surrealiste/surrealiste-desktop.jpg';
  const heroImageMobile = '/images/surrealiste/surrealiste-mobile.png';

const surrealisteDemo: DemoConfig = {
  slug: 'surrealiste',
  displayName: surrealisteBasics.name,
  tagline: surrealisteBasics.tagline,
  heroImageDesktop,
  heroImageMobile,
  systemPrompt: buildSurrealistePrompt(),
  demoToken: 'surrealiste-demo-2025',
  enabled: true,
  limits: {
    maxMessagesPerDay: 300,
    maxMessagesPerMinute: 6,
    maxCharsPerMessage: 400,
    maxOutputTokens: 220,
  },
  bookingLink: surrealisteBasics.reservationLink,
  siteLinks: [
    { label: 'Bookings', href: surrealisteBasics.reservationLink },
    { label: 'Taproom', href: 'https://www.brasseriesurrealiste.com/' },
  ],
  facts: [
    surrealisteBasics.address,
    'Taproom & brewery in an Art-Deco former warehouse.',
    'Guided brewery walks on Fridays and Saturdays.',
  ],
};

export default surrealisteDemo;
