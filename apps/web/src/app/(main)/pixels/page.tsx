import { page } from '@putnami/web';
import { PixelsPage } from '../../../lib/main/pixels/PixelsPage';

export default page().render(() => <PixelsPage />);

export const metadata = {
  title: 'Pixels',
};
