import { page, useLoaderData, useParams } from '@putnami/web';
import { LinkPage } from '@/lib/main/links/[linkId]/LinkPage';

export default page().render(function () {
  const { linkId } = useParams<{ linkId: string }>();
  const { exists } = useLoaderData<{ exists: boolean }>();

  if (!exists) {
    return null;
  }

  return <LinkPage linkId={linkId} />;
});

export const metadata = {
  title: 'Link',
};
