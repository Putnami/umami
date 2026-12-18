import { page, Title } from '@putnami/web';
import { PreferencesPage } from './PreferencesPage';

function PageContent() {
  return <PreferencesPage />;
}

export default page().render(function PageContentPage() {
  return (
    <>
      <Title>Preferences | Settings | Umami</Title>
      <PageContent />
    </>
  );
});
