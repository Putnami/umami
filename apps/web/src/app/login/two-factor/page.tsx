import { withTitle } from '@/lib/page-title';
import { LoginTwoFactorPage } from './LoginTwoFactorPage';
import { LoginPageWrapper } from '@/app/login/LoginPage';
import { page, useLoaderData } from '@putnami/web';

export default page().render(
  withTitle('Two-factor authentication | Umami', () => {
    if (useLoaderData<{ disabled: boolean }>().disabled) {
      return null;
    }

    return (
      <LoginPageWrapper>
        <LoginTwoFactorPage />
      </LoginPageWrapper>
    );
  }),
);
