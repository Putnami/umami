import { withTitle } from '@/lib/page-title';
import { page } from '@putnami/web';
import { LinksPage } from './LinksPage';

export default page().render(withTitle('Links | Umami', function () {
  return <LinksPage />;
}));
