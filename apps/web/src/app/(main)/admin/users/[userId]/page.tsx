import { page, useParams } from '@putnami/web';
import { withTitle } from '@/lib/page-title';
import { UserPage } from './UserPage';

export default page().render(
  withTitle('User | Admin | Umami', () => {
    const { userId } = useParams<{ userId: string }>();

    return <UserPage userId={userId} />;
  }),
);
