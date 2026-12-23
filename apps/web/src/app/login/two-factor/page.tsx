import { LoginTwoFactorPage } from './LoginTwoFactorPage';
import { LoginPageWrapper } from '@/app/login/LoginPage';
import { page, useLoaderData } from '@putnami/web';
import { withTitle } from '@/lib/page-title';

export default page().render(withTitle('Two-factor authentication | Umami', function () {
  const { hidden } = useLoaderData<{ hidden: boolean }>();

  if (hidden) {
    return null;
  }

  return (
    <LoginPageWrapper>
      <LoginTwoFactorPage />
    </LoginPageWrapper>
  );
}));

