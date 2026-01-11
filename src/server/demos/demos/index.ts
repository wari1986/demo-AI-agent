import type { DemoConfig } from '@/types';

import lumaDemo from './luma';
import surrealisteDemo from './surrealiste';
import facelandDemo from './faceland';

const demoConfigs: DemoConfig[] = [surrealisteDemo, lumaDemo, facelandDemo];

export { demoConfigs };
