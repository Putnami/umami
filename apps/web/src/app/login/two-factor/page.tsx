import { LoginTwoFactorPage } from './LoginTwoFactorPage';
import { LoginPageWrapper } from '@/app/login/LoginPage';
import { page } from '@putnami/web';
import { withTitle } from '@/lib/page-title';

export default page().render(withTitle('Two-factor authentication | Umami', function () {
  if ((typeof process === "undefined" ? undefined : process.env.DISABLE_LOGIN) || (typeof process === "undefined" ? undefined : process.env.CLOUD_MODE)) {
    return null;
  }

  return (
    <LoginPageWrapper>
      <LoginTwoFactorPage />
    </LoginPageWrapper>
  );
}));

