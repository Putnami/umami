import { page } from '@putnami/web';
import { LinksPage } from '../../../lib/main/links/LinksPage';

export default page().render(function () {
  return <LinksPage />;
});

export const metadata = {
  title: 'Links',
};
