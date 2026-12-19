import { page } from '@putnami/web';
import { Suspense } from 'react';
import { SSOPage } from '../../lib/sso/SSOPage';

export default page().render(() => (
  <Suspense>
    <SSOPage />
  </Suspense>
));
