import { page } from '@putnami/web';
import { withTitle } from '@/lib/page-title';
import { AdminTeamsPage } from './AdminTeamsPage';

export default page().render(withTitle('Teams | Admin | Umami', function () {
  return <AdminTeamsPage />;
}));
