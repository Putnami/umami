import { page } from '@putnami/web';
import { WebsitesPage } from '../../../lib/main/websites/WebsitesPage';

export default page().render(() => <WebsitesPage />);

export const metadata = {
  title: 'Websites',
};
