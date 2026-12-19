import { page } from '@putnami/web';
import { PreferencesPage } from '../../../../lib/main/settings/preferences/PreferencesPage';

export default page().render(() => <PreferencesPage />);

export const metadata = {
  title: 'Preferences',
};
