import { page, Title } from '@putnami/web';
import { DashboardEditPage } from '../../../../lib/main/dashboard/DashboardEditPage';

// The title of the former `metadata` export, in the template of the Next.js layout.
export default page().render(() => (
  <>
    <Title>{'Edit Dashboard | Umami'}</Title>
    <DashboardEditPage />
  </>
));
