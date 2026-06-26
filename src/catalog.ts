import type { Control } from './types.js';

export const PROJECT_NAME = 'aws-bedrock-model-routing-gateway';
export const AWS_SERVICE_FOCUS = 'Amazon Bedrock';
export const DOMAIN = 'model-routing';

export const DEFAULT_CONTROLS: Control[] = [
  { name: 'latency-budget', weight: 30, requiredTags: ["latency","budget"] },
  { name: 'cost-ceiling', weight: 30, requiredTags: ["cost","budget"] },
  { name: 'quality-floor', weight: 30, requiredTags: ["quality","eval"] },
  { name: 'tenant-policy', weight: 10, requiredTags: ["tenant"] }
];

export const RECOMMENDATIONS = [
  'Make the deterministic gate run in CI before deployment.',
  'Keep AWS and Bedrock calls behind adapters so tests remain fast and credential-free.',
  'Emit structured audit events for every blocked or manually reviewed workload.',
  'Review control weights during architecture reviews instead of burying them in prompts.'
];
