import { page } from '@putnami/web';
import { withTitle } from '@/lib/page-title';
import { UsersPage } from './UsersPage';

export default page().render(withTitle('Users | Admin | Umami', function () {
  return <UsersPage />;
}));
