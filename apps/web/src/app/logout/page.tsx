import { page, useLoaderData } from '@putnami/web';
import { LogoutPage } from '../../lib/logout/LogoutPage';


export default page().render(function () {
  const { disabled } = useLoaderData<{ disabled: boolean }>();

  if (disabled) {
    return null;
  }

  return <LogoutPage />;
});

export const metadata = {
  title: 'Logout',
};
