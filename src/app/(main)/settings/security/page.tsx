import { page, Title } from '@putnami/web';
import { UserSecurityPage } from './UserSecurityPage';

function PageContent() {
  return <UserSecurityPage />;
}

export default page().render(function PageContentPage() {
  return (
    <>
      <Title>Security | Settings | Umami</Title>
      <PageContent />
    </>
  );
});
