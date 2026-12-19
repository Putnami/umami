import { page, Title } from '@putnami/web';
import { PreferencesPage } from '../../../../lib/main/settings/preferences/PreferencesPage';

// The title of the former `metadata` export, in the template of the Next.js layout.
export default page().render(() => (
  <>
    <Title>{'Preferences | Settings | Umami'}</Title>
    <PreferencesPage />
  </>
));
