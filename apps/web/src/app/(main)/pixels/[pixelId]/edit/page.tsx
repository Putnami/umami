import { page, useLoaderData, useParams } from '@putnami/web';
import { withTitle } from '@/lib/page-title';
import { PixelEditPage } from './PixelEditPage';

export default page().render(
  withTitle('Edit Pixel | Umami', function () {
    const { pixelId } = useParams<{ pixelId: string }>();
    const { found } = useLoaderData<{ found: boolean }>();

    if (!found) {
      return null;
    }

    return <PixelEditPage pixelId={pixelId} />;
  }),
);
