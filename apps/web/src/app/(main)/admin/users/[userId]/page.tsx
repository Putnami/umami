import { page, useParams } from '@putnami/web';
import { UserPage } from '../../../../../lib/main/admin/users/[userId]/UserPage';

export default page().render(function () {
  const { userId } = useParams<{ userId: string }>();

  return <UserPage userId={userId} />;
});

export const metadata = {
  title: 'User',
};
