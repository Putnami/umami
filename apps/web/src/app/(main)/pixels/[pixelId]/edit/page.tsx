import { page, useLoaderData, useParams, Title } from '@putnami/web';
import { PixelEditPage } from '@/lib/main/pixels/[pixelId]/edit/PixelEditPage';

function PageContent() {
  const { pixelId } = useParams<{ pixelId: string }>();
  const { exists } = useLoaderData<{ exists: boolean }>();

  if (!exists) {
    return null;
  }

  return <PixelEditPage pixelId={pixelId} />;
}

// The title of the former `metadata` export, in the template of the Next.js layout.
export default page().render(() => (
  <>
    <Title>{'Edit Pixel | Umami'}</Title>
    <PageContent />
  </>
));
