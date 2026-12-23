import { page } from '@putnami/web';
import { withTitle } from '@/lib/page-title';
import { TeamsSettingsPage } from './TeamsSettingsPage';

export default page().render(withTitle('Teams | Settings | Umami', function () {
  return <TeamsSettingsPage />;
}));

