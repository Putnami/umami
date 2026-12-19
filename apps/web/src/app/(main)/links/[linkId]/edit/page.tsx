import { page, useLoaderData, useParams } from '@putnami/web';
import { LinkEditPage } from '@/lib/main/links/[linkId]/edit/LinkEditPage';

export default page().render(() => {
  const { linkId } = useParams<{ linkId: string }>();
  const { exists } = useLoaderData<{ exists: boolean }>();

  if (!exists) {
    return null;
  }

  return <LinkEditPage linkId={linkId} />;
});

export const metadata = {
  title: 'Edit Link',
};
