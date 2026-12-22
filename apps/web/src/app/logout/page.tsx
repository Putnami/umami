import { page, Title } from '@putnami/web';
import { LogoutPage } from './LogoutPage';

export default page().render(() => {
  if (
    (typeof process === 'undefined' ? undefined : process.env.DISABLE_LOGIN) ||
    (typeof process === 'undefined' ? undefined : process.env.CLOUD_MODE)
  ) {
    return null;
  }

  return (
    <>
      <Title>Logout | Umami</Title>
      <LogoutPage />
    </>
  );
});
