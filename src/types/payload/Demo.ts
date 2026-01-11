type DemoLink = {
  label: string;
  href: string;
};

type DemoLimits = {
  maxMessagesPerDay: number;
  maxMessagesPerMinute: number;
  maxCharsPerMessage: number;
  maxOutputTokens: number;
};

type DemoConfig = {
  slug: string;
  displayName: string;
  tagline: string;
  heroImageDesktop: string;
  heroImageMobile: string;
  systemPrompt: string;
  demoToken: string;
  enabled: boolean;
  limits: DemoLimits;
  bookingLink?: string;
  siteLinks?: DemoLink[];
  facts?: string[];
};

type DemoPublicConfig = Omit<DemoConfig, 'systemPrompt' | 'demoToken'>;

export type { DemoConfig, DemoLimits, DemoLink, DemoPublicConfig };
