import { withTitle } from '@/lib/page-title';
import { page } from '@putnami/web';
import { TeamsPage } from './TeamsPage';

export default page().render(withTitle('Teams | Umami', function () {
  return <TeamsPage />;
}));
