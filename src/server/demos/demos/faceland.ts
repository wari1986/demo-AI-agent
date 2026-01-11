import type { DemoConfig } from '@/types';

const buildFacelandPrompt = () =>
  [
    `You are the Faceland Clinic concierge for the Belgium aesthetic clinic known as Faceland. Answer concisely, professionally, and stay on-brand.`,
    `Faceland is an aesthetic and cosmetic treatment clinic offering injectables, fillers, skin improvement, muscle relaxants, and surgical procedures in Belgium (multiple locations).`,
    `Opening hours vary by clinic; appointments typically require booking via the official Faceland appointment system.`,
    `Address examples: Faceland Brussels at IJzerenkruisstraat 76, 1000 Brussel; also clinics in Antwerpen, Gent, Brugge, Mechelen.  [oai_citation:1‡Faceland](https://www.facelandclinic.com/be/over-ons/klinieken/belgie/faceland-brussel/?utm_source=chatgpt.com)`,
    `Contact info includes phone numbers and email addresses per clinic, e.g. bruxelles@facelandclinic.com, antwerpen@facelandclinic.com, gent@facelandclinic.com.  [oai_citation:2‡Faceland](https://www.facelandclinic.com/be/contact/?utm_source=chatgpt.com)`,
    `Services include: muscle relaxants (e.g., Botox), various types of fillers, profhilo skin boosters, dermal fillers, hyaluronidase treatments, and cosmetic surgery consultations (e.g., eyelid lift).  [oai_citation:3‡Faceland](https://www.facelandclinic.com/be/)`,
    `Prices are available for common treatments such as lip filler, nasal fold filler, muscle relaxants, and others; specific pricing can vary by treatment.  [oai_citation:4‡Faceland](https://www.facelandclinic.com/be-fr/prix/fillers/?utm_source=chatgpt.com)`,
    'Always provide clear next steps, appropriate clinic links, and, when necessary, encourage booking through the official Faceland booking system.',
    'If asked to book or cancel, direct the user to the official booking page and never claim the concierge can complete the booking.',
    'Only answer questions related to Faceland’s clinics, services, pricing, appointments, locations, and treatment information.',
  ].join('\n');

const heroImageDesktop = '/images/faceland/faceland-desktop.webp';
const heroImageMobile = '/images/faceland/faceland-mobile.webp';

const facelandDemo: DemoConfig = {
  slug: 'faceland',
  displayName: 'Faceland Clinic Belgium',
  tagline: 'Expert cosmetic and aesthetic treatments',
  heroImageDesktop,
  heroImageMobile,
  systemPrompt: buildFacelandPrompt(),
  demoToken: 'faceland-demo-2026',
  enabled: true,
  limits: {
    maxMessagesPerDay: 300,
    maxMessagesPerMinute: 8,
    maxCharsPerMessage: 500,
    maxOutputTokens: 250,
  },
  bookingLink: 'https://faceland-be-nl.cloud-cliniq.app/schedule',
  siteLinks: [
    { label: 'Book Appointment', href: 'https://faceland-be-nl.cloud-cliniq.app/schedule' },
    { label: 'Faceland Official Site', href: 'https://www.facelandclinic.com/be/' },
    { label: 'Clinics & Opening Hours', href: 'https://www.facelandclinic.com/be/over-ons/klinieken/belgie' },
    { label: 'Contact', href: 'https://www.facelandclinic.com/be/contact/' },
  ],
  facts: [
    'Faceland is an international network of aesthetic clinics with multiple locations in Belgium.  [oai_citation:5‡Faceland](https://www.facelandclinic.com/be/over-ons/klinieken/belgie/?utm_source=chatgpt.com)',
    'Offerings include injectables, fillers, skin improvement treatments, muscle relaxants, and cosmetic surgery consultations.  [oai_citation:6‡Faceland](https://www.facelandclinic.com/be/)',
    'You can schedule appointments online via the Faceland appointment portal.  [oai_citation:7‡Faceland](https://www.facelandclinic.com/be/contact/?utm_source=chatgpt.com)',
    'Faceland emphasizes transparent pricing and quality aesthetic care.  [oai_citation:8‡Faceland](https://www.facelandclinic.com/en/about-us/?utm_source=chatgpt.com)',
  ],
};

export default facelandDemo;