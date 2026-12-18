import { bootstrapServe } from '@putnami/application';
import { getAppSecret } from '@/lib/app-secret';
import { app } from './main';

// Deployment secrets are required at runtime: fail at start rather than on a request.
getAppSecret();

await bootstrapServe(app);
