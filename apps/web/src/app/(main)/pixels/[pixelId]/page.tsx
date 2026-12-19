import { page, useLoaderData, useParams, Title } from '@putnami/web';
import { PixelPage } from '@/lib/main/pixels/[pixelId]/PixelPage';

function PageContent() {
  const { pixelId } = useParams<{ pixelId: string }>();
  const { exists } = useLoaderData<{ exists: boolean }>();

  if (!exists) {
    return null;
  }

  return <PixelPage pixelId={pixelId} />;
}

// The title of the former `metadata` export, in the template of the Next.js layout.
export default page().render(() => (
  <>
    <Title>{'Pixel | Umami'}</Title>
    <PageContent />
  </>
));
