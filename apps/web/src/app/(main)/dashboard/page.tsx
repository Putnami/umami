import { page, Title } from '@putnami/web';
import { DashboardViewPage } from './DashboardViewPage';

export default page().render(() => (
    <>
      <Title>Dashboard | Umami</Title>
      <DashboardViewPage />
    </>
  ));
