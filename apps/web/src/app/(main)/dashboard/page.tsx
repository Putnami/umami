import { page, Title } from '@putnami/web';
import { DashboardViewPage } from '../../../lib/main/dashboard/DashboardViewPage';

// The title of the former `metadata` export, in the template of the Next.js layout.
export default page().render(() => (
  <>
    <Title>{'Dashboard | Umami'}</Title>
    <DashboardViewPage />
  </>
));
