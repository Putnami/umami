import { page, Title } from '@putnami/web';
import { WebsitesPage } from '../../../lib/main/websites/WebsitesPage';

// The title of the former `metadata` export, in the template of the Next.js layout.
export default page().render(() => (
  <>
    <Title>{'Websites | Umami'}</Title>
    <WebsitesPage />
  </>
));
