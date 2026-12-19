import { page, Title } from '@putnami/web';
import { AdminWebsitesPage } from '../../../../lib/main/admin/websites/AdminWebsitesPage';

// The title of the former `metadata` export, in the template of the Next.js layout.
export default page().render(() => (
  <>
    <Title>{'Websites | Admin | Umami'}</Title>
    <AdminWebsitesPage />
  </>
));
