import { page, Title, useLoaderData } from '@putnami/web';
import { LogoutPage } from './LogoutPage';


function PageContent() {
  const { disabled } = useLoaderData<{ disabled: boolean }>();

  if (disabled) {
    return null;
  }

  return <LogoutPage />;
}

export default page().render(function PageContentPage() {
  return (
    <>
      <Title>Logout | Umami</Title>
      <PageContent />
    </>
  );
});
