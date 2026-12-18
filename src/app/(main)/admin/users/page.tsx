import { page, Title } from '@putnami/web';
import { UsersPage } from './UsersPage';

function PageContent() {
  return <UsersPage />;
}

export default page().render(function PageContentPage() {
  return (
    <>
      <Title>Users | Admin | Umami</Title>
      <PageContent />
    </>
  );
});
