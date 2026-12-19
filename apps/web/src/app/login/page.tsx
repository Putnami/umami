import { page, useLoaderData, Title } from '@putnami/web';
import { LoginPage } from '../../lib/login/LoginPage';

function PageContent() {
  const { disabled } = useLoaderData<{ disabled: boolean }>();

  if (disabled) {
    return null;
  }

  return <LoginPage />;
}

// The title of the former `metadata` export, in the template of the Next.js layout.
export default page().render(() => (
  <>
    <Title>{'Login | Umami'}</Title>
    <PageContent />
  </>
));
