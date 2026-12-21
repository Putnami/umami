import { withTitle } from '@/lib/page-title';
import { page, useLoaderData } from '@putnami/web';
import { LoginPage } from './LoginPage';

export default page().render(
  withTitle('Login | Umami', () => {
    if (useLoaderData<{ disabled: boolean }>().disabled) {
      return null;
    }

    return <LoginPage />;
  }),
);
