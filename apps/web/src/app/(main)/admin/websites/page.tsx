import { page, Title } from '@putnami/web';
import { AdminWebsitesPage } from './AdminWebsitesPage';

export default page().render(() => (
    <>
      <Title>Websites | Admin | Umami</Title>
      <AdminWebsitesPage />
    </>
  ));
