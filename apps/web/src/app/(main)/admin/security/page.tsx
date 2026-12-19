import { page, Title } from '@putnami/web';
import { AdminSecurityPage } from '../../../../lib/main/admin/security/AdminSecurityPage';

// The title of the former `metadata` export, in the template of the Next.js layout.
export default page().render(() => (
  <>
    <Title>{'Security | Admin | Umami'}</Title>
    <AdminSecurityPage />
  </>
));
