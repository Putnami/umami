import { page, useLoaderData } from '@putnami/web';
import { withTitle } from '@/lib/page-title';
import { LoginPage } from './LoginPage';

export default page().render(
  withTitle('Login | Umami', () => {
    const { hidden } = useLoaderData<{ hidden: boolean }>();

    if (hidden) {
      return null;
    }

    return <LoginPage />;
  }),
);
