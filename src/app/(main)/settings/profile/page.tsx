import { page, Title } from '@putnami/web';
import { ProfilePage } from './ProfilePage';

function PageContent() {
  return <ProfilePage />;
}

export default page().render(function PageContentPage() {
  return (
    <>
      <Title>Profile | Settings | Umami</Title>
      <PageContent />
    </>
  );
});
