import { LoginTwoFactorPage } from './LoginTwoFactorPage';
import { LoginPageWrapper } from '@/app/login/LoginPage';
import { page, Title } from '@putnami/web';

export default page().render(() => {
  if (
    (typeof process === 'undefined' ? undefined : process.env.DISABLE_LOGIN) ||
    (typeof process === 'undefined' ? undefined : process.env.CLOUD_MODE)
  ) {
    return null;
  }

  return (
    <>
      <Title>Two-factor authentication | Umami</Title>
      <LoginPageWrapper>
        <LoginTwoFactorPage />
      </LoginPageWrapper>
    </>
  );
});
