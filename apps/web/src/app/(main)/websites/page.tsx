import { page, Title } from '@putnami/web';
import { WebsitesPage } from './WebsitesPage';

export default page().render(function () {
  return (
    <>
      <Title>Websites | Umami</Title>
      <WebsitesPage />
    </>
  );
});
