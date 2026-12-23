import { page } from '@putnami/web';
import { withTitle } from '@/lib/page-title';
import { UserSecurityPage } from './UserSecurityPage';

export default page().render(withTitle('Security | Settings | Umami', function () {
  return <UserSecurityPage />;
}));

