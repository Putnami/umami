import { page, useLoaderData, useParams } from '@putnami/web';
import { withTitle } from '@/lib/page-title';
import { PixelPage } from './PixelPage';

export default page().render(
  withTitle('Pixel | Umami', function Page() {
    const { pixelId } = useParams<{ pixelId: string }>();
    const { exists } = useLoaderData<{ exists: boolean }>();

    if (!exists) {
      return null;
    }

    return <PixelPage pixelId={pixelId} />;
  }),
);
