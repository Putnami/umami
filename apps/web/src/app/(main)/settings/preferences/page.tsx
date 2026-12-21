import { withTitle } from '@/lib/page-title';
import { page } from '@putnami/web';
import { PreferencesPage } from './PreferencesPage';

export default page().render(withTitle('Preferences | Settings | Umami', function () {
  return <PreferencesPage />;
}));
