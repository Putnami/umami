import { page, Title, useParams } from '@putnami/web';
import { UserPage } from './UserPage';

function PageContent() {
  const { userId } = useParams();

  return <UserPage userId={userId} />;
}

export default page().render(function PageContentPage() {
  return (
    <>
      <Title>User | Admin | Umami</Title>
      <PageContent />
    </>
  );
});
