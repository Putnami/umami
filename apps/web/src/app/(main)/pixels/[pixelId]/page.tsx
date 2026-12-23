import { page, useLoaderData, useParams } from '@putnami/web';
import { withTitle } from '@/lib/page-title';
import { PixelPage } from './PixelPage';

export default page().render(
  withTitle('Pixel | Umami', () => {
    const { pixelId } = useParams<{ pixelId: string }>();
    const { found } = useLoaderData<{ found: boolean }>();

    if (!found) {
      return null;
    }

    return <PixelPage pixelId={pixelId} />;
  }),
);
