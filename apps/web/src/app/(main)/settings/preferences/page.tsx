import { page, Title } from '@putnami/web';
import { PreferencesPage } from './PreferencesPage';

export default page().render(function () {
  return (
    <>
      <Title>Preferences | Settings | Umami</Title>
      <PreferencesPage />
    </>
  );
});
