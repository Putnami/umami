import { page } from '@putnami/web';
import { withTitle } from '@/lib/page-title';
import { LoginPage } from './LoginPage';

export default page().render(
  withTitle('Login | Umami', () => {
    if (
      (typeof process === 'undefined' ? undefined : process.env.DISABLE_LOGIN) ||
      (typeof process === 'undefined' ? undefined : process.env.CLOUD_MODE)
    ) {
      return null;
    }

    return <LoginPage />;
  }),
);
