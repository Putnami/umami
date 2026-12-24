import { bootstrapServe } from '@putnami/application';
import { register } from './instrumentation';
import { app } from './main';

// Next.js called instrumentation.ts's register() before serving.
register();

await bootstrapServe(app);
