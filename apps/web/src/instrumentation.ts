import { getAppSecret } from './lib/app-secret';

export function register() {
  // Deployment secrets are required at runtime, not while building: the build
  // starts the executable once with PUTNAMI_START_CHECK set to check it starts.
  if (!process.env.PUTNAMI_START_CHECK) {
    getAppSecret();
  }
}
