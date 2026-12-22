import { page, Title } from '@putnami/web';
import { DashboardViewPage } from './DashboardViewPage';

export default page().render(function () {
  return (
    <>
      <Title>Dashboard | Umami</Title>
      <DashboardViewPage />
    </>
  );
});
