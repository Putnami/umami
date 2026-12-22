import { page, Title } from '@putnami/web';
import { PreferencesPage } from './PreferencesPage';

export default page().render(() => (
    <>
      <Title>Preferences | Settings | Umami</Title>
      <PreferencesPage />
    </>
  ));
