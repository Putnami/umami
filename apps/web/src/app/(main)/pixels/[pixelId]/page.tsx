import { page, useLoaderData, useParams } from '@putnami/web';
import { PixelPage } from '@/lib/main/pixels/[pixelId]/PixelPage';

export default page().render(function () {
  const { pixelId } = useParams<{ pixelId: string }>();
  const { exists } = useLoaderData<{ exists: boolean }>();

  if (!exists) {
    return null;
  }

  return <PixelPage pixelId={pixelId} />;
});

export const metadata = {
  title: 'Pixel',
};
