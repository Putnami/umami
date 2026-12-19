import { page, useParams, Title } from '@putnami/web';
import { UserPage } from '../../../../../lib/main/admin/users/[userId]/UserPage';

function PageContent() {
  const { userId } = useParams<{ userId: string }>();

  return <UserPage userId={userId} />;
}

// The title of the former `metadata` export, in the template of the Next.js layout.
export default page().render(() => (
  <>
    <Title>{'User | Admin | Umami'}</Title>
    <PageContent />
  </>
));
