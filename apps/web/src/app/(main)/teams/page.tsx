import { page } from '@putnami/web';
import { withTitle } from '@/lib/page-title';
import { TeamsPage } from './TeamsPage';

export default page().render(withTitle('Teams | Umami', function () {
  return <TeamsPage />;
}));

