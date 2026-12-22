import { page, Title } from '@putnami/web';
import { DashboardEditPage } from '../DashboardEditPage';

export default page().render(function () {
  return (
    <>
      <Title>Edit Dashboard | Umami</Title>
      <DashboardEditPage />
    </>
  );
});
