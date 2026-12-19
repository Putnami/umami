import { page } from '@putnami/web';
import { LinksPage } from '../../../lib/main/links/LinksPage';

export default page().render(() => <LinksPage />);

export const metadata = {
  title: 'Links',
};
