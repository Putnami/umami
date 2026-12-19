import { page, useLoaderData } from '@putnami/web';
import { LoginPage } from '../../lib/login/LoginPage';


export default page().render(function () {
  const { disabled } = useLoaderData<{ disabled: boolean }>();

  if (disabled) {
    return null;
  }

  return <LoginPage />;
});

export const metadata = {
  title: 'Login',
};
