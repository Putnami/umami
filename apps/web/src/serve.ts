import { bootstrapServe } from '@putnami/application';
import { getAppSecret } from '@/lib/app-secret';
import { app } from './main';

// instrumentation.ts of the Next.js app: deployment secrets are required at runtime, not while
// building.
getAppSecret();

await bootstrapServe(app);
