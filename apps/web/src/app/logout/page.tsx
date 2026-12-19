import { page, useLoaderData, Title } from '@putnami/web';
import { LogoutPage } from '../../lib/logout/LogoutPage';

function PageContent() {
  const { disabled } = useLoaderData<{ disabled: boolean }>();

  if (disabled) {
    return null;
  }

  return <LogoutPage />;
}

// The title of the former `metadata` export, in the template of the Next.js layout.
export default page().render(() => (
  <>
    <Title>{'Logout | Umami'}</Title>
    <PageContent />
  </>
));
