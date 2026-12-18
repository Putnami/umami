import { page, Title, useLoaderData } from '@putnami/web';
import { LoginPage } from './LoginPage';


function PageContent() {
  const { disabled } = useLoaderData<{ disabled: boolean }>();

  if (disabled) {
    return null;
  }

  return <LoginPage />;
}

export default page().render(function PageContentPage() {
  return (
    <>
      <Title>Login | Umami</Title>
      <PageContent />
    </>
  );
});
