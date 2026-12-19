import { LoginTwoFactorPage } from '../../../lib/login/two-factor/LoginTwoFactorPage';
import { LoginPageWrapper } from '@/lib/login/LoginPage';
import { page, useLoaderData } from '@putnami/web';

export default page().render(function () {
  const { disabled } = useLoaderData<{ disabled: boolean }>();

  if (disabled) {
    return null;
  }

  return (
    <LoginPageWrapper>
      <LoginTwoFactorPage />
    </LoginPageWrapper>
  );
});

export const metadata = {
  title: 'Two-factor authentication',
};
