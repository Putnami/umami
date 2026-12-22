import { bootstrapServe } from '@putnami/application';
import { app, register } from './main';

register();
await bootstrapServe(app);
