import { page, Title } from '@putnami/web';
import { UsersPage } from '../../../../lib/main/admin/users/UsersPage';

// The title of the former `metadata` export, in the template of the Next.js layout.
export default page().render(() => (
  <>
    <Title>{'Users | Admin | Umami'}</Title>
    <UsersPage />
  </>
));
