import { page, useLoaderData, useParams } from '@putnami/web';
import { PixelEditPage } from '@/lib/main/pixels/[pixelId]/edit/PixelEditPage';

export default page().render(function () {
  const { pixelId } = useParams<{ pixelId: string }>();
  const { exists } = useLoaderData<{ exists: boolean }>();

  if (!exists) {
    return null;
  }

  return <PixelEditPage pixelId={pixelId} />;
});

export const metadata = {
  title: 'Edit Pixel',
};
