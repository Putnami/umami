import { page, useLoaderData } from '@putnami/web';
import { LoginPageWrapper } from '@/app/login/LoginPage';
import { withTitle } from '@/lib/page-title';
import { LoginTwoFactorPage } from './LoginTwoFactorPage';

export default page().render(
  withTitle('Two-factor authentication | Umami', () => {
    const { hidden } = useLoaderData<{ hidden: boolean }>();

    if (hidden) {
      return null;
    }

    return (
      <LoginPageWrapper>
        <LoginTwoFactorPage />
      </LoginPageWrapper>
    );
  }),
);
