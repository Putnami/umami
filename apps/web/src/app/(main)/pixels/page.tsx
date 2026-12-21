import { withTitle } from '@/lib/page-title';
import { page } from '@putnami/web';
import { PixelsPage } from './PixelsPage';

export default page().render(withTitle('Pixels | Umami', function () {
  return <PixelsPage />;
}));
