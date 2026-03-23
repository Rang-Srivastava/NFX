import { config } from 'dotenv';
config();

import '@/ai/flows/generate-policy-draft-flow.ts';
import '@/ai/flows/summarize-policy-content.ts';