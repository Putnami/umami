import { page, useLoaderData } from '@putnami/web';
import { withTitle } from '@/lib/page-title';
import { LogoutPage } from './LogoutPage';

export default page().render(withTitle('Logout | Umami', function () {
  const { hidden } = useLoaderData<{ hidden: boolean }>();

  if (hidden) {
    return null;
  }

  return <LogoutPage />;
}));

