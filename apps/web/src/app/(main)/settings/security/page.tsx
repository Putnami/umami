import { withTitle } from '@/lib/page-title';
import { page } from '@putnami/web';
import { UserSecurityPage } from './UserSecurityPage';

export default page().render(withTitle('Security | Settings | Umami', function () {
  return <UserSecurityPage />;
}));
