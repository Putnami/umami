import { page } from '@putnami/web';
import { withTitle } from '@/lib/page-title';
import { LogoutPage } from './LogoutPage';

export default page().render(
  withTitle('Logout | Umami', () => {
    if (
      (typeof process === 'undefined' ? undefined : process.env.DISABLE_LOGIN) ||
      (typeof process === 'undefined' ? undefined : process.env.CLOUD_MODE)
    ) {
      return null;
    }

    return <LogoutPage />;
  }),
);
