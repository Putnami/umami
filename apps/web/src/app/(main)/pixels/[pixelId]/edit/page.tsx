import { page, useLoaderData, useParams } from '@putnami/web';
import { withTitle } from '@/lib/page-title';
import { PixelEditPage } from './PixelEditPage';

export default page().render(
  withTitle('Edit Pixel | Umami', function Page() {
    const { pixelId } = useParams<{ pixelId: string }>();
    const { exists } = useLoaderData<{ exists: boolean }>();

    if (!exists) {
      return null;
    }

    return <PixelEditPage pixelId={pixelId} />;
  }),
);
