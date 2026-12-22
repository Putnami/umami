import { page, Title, useParams } from '@putnami/web';
import { NotFoundContent } from '@/app/NotFoundContent';
import { SearchConsolePage } from './SearchConsolePage';

export default page().render(function Page() {
  const { websiteId } = useParams<{ websiteId: string }>();

  return (
    <>
      <Title>Searches | Umami</Title>
      {/* A Cloud integration: Next.js rendered its not-found UI in place (notFound()). */}
      {process.env.cloudMode ? <SearchConsolePage websiteId={websiteId} /> : <NotFoundContent />}
    </>
  );
});
