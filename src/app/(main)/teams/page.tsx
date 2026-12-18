import { page, Title } from '@putnami/web';
import { TeamsPage } from './TeamsPage';

function PageContent() {
  return <TeamsPage />;
}

export default page().render(function PageContentPage() {
  return (
    <>
      <Title>Teams | Umami</Title>
      <PageContent />
    </>
  );
});
