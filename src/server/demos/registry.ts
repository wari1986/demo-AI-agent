import 'server-only';

import type { DemoConfig, DemoPublicConfig } from '@/types';
import { demoConfigs } from '@/server/demos/demos';

const toPublicDemoConfig = (demo: DemoConfig): DemoPublicConfig => {
  const { systemPrompt, demoToken, ...publicDemo } = demo;
  return publicDemo;
};

const getDemoConfig = (slug: string): DemoConfig | null =>
  demoConfigs.find((demo) => demo.slug === slug) ?? null;

const getDemoPublicConfig = (slug: string): DemoPublicConfig | null => {
  const demo = getDemoConfig(slug);
  if (!demo) return null;
  return toPublicDemoConfig(demo);
};

const listDemoPublicConfigs = (): DemoPublicConfig[] => demoConfigs.map(toPublicDemoConfig);

const isDemoTokenValid = (demo: DemoConfig, token: string | null): boolean =>
  Boolean(token && token === demo.demoToken);

const listDemoConfigs = (): DemoConfig[] => demoConfigs;

export {
  getDemoConfig,
  getDemoPublicConfig,
  isDemoTokenValid,
  listDemoConfigs,
  listDemoPublicConfigs,
};
