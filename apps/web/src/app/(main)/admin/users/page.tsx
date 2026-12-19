import { page } from '@putnami/web';
import { UsersPage } from '../../../../lib/main/admin/users/UsersPage';

export default page().render(() => <UsersPage />);
export const metadata = {
  title: 'Users',
};
