import { page } from '@putnami/web';
import { LoginPageWrapper } from '@/app/login/LoginPage';
import { withTitle } from '@/lib/page-title';
import { LoginTwoFactorPage } from './LoginTwoFactorPage';

export default page().render(
  withTitle('Two-factor authentication | Umami', () => {
    if (
      (typeof process === 'undefined' ? undefined : process.env.DISABLE_LOGIN) ||
      (typeof process === 'undefined' ? undefined : process.env.CLOUD_MODE)
    ) {
      return null;
    }

    return (
      <LoginPageWrapper>
        <LoginTwoFactorPage />
      </LoginPageWrapper>
    );
  }),
);
