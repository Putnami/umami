import { bootstrapServe } from '@putnami/application';
import { getAppSecret } from './lib/app-secret';
import { app } from './main';

// The deployment secret is required at run time (the Next.js app checked it in
// instrumentation.ts); the build's start check runs without it.
if (!process.env['PUTNAMI_START_CHECK']) {
  getAppSecret();
}

await bootstrapServe(app);
