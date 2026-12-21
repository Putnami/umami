import { withTitle } from '@/lib/page-title';
import { page } from '@putnami/web';
import { UsersPage } from './UsersPage';

export default page().render(withTitle('Users | Admin | Umami', function () {
  return <UsersPage />;
}));
