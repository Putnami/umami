import { LoginTwoFactorPage } from '../../../lib/login/two-factor/LoginTwoFactorPage';
import { LoginPageWrapper } from '@/lib/login/LoginPage';
import { page, useLoaderData, Title } from '@putnami/web';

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

// The title of the former `metadata` export, in the template of the Next.js layout.
export default page().render(() => (
  <>
    <Title>{'Two-factor authentication | Umami'}</Title>
    <PageContent />
  </>
));
