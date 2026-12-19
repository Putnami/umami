import { bootstrapServe } from '@putnami/application';
import { getAppSecret } from './lib/app-secret';
import { app } from './main';

// Deployment secrets are required at runtime (the former instrumentation.ts register()).
getAppSecret();

await bootstrapServe(app);
