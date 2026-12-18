import { page, Title, useLoaderData } from '@putnami/web';
import { LoginPageWrapper } from '@/app/login/LoginPage';
import { LoginTwoFactorPage } from './LoginTwoFactorPage';

function PageContent() {
  const { disabled } = useLoaderData<{ disabled: boolean }>();

  if (disabled) {
    return null;
  }

  return (
    <LoginPageWrapper>
      <LoginTwoFactorPage />
    </LoginPageWrapper>
  );
}

export default page().render(function PageContentPage() {
  return (
    <>
      <Title>Two-factor authentication | Umami</Title>
      <PageContent />
    </>
  );
});
