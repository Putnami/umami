import { page, Title } from '@putnami/web';
import { WebsitesPage } from './WebsitesPage';

export default page().render(() => (
    <>
      <Title>Websites | Umami</Title>
      <WebsitesPage />
    </>
  ));
