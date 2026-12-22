import { page, Title } from '@putnami/web';
import { LoginPage } from './LoginPage';

export default page().render(() => {
  if (
    (typeof process === 'undefined' ? undefined : process.env.DISABLE_LOGIN) ||
    (typeof process === 'undefined' ? undefined : process.env.CLOUD_MODE)
  ) {
    return null;
  }

  return (
    <>
      <Title>Login | Umami</Title>
      <LoginPage />
    </>
  );
});
