import { page } from '@putnami/web';
import { PreferencesPage } from '../../../../lib/main/settings/preferences/PreferencesPage';

export default page().render(function () {
  return <PreferencesPage />;
});

export const metadata = {
  title: 'Preferences',
};
