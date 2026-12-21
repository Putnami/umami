import { withTitle } from '@/lib/page-title';
import { page, useLoaderData } from '@putnami/web';
import { LogoutPage } from './LogoutPage';

export default page().render(
  withTitle('Logout | Umami', () => {
    if (useLoaderData<{ disabled: boolean }>().disabled) {
      return null;
    }

    return <LogoutPage />;
  }),
);
