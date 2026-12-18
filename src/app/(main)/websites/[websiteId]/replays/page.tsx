import { page, Title, useParams } from '@putnami/web';
import { ReplaysPage } from './ReplaysPage';

function PageContent() {
  const { websiteId } = useParams();

  return <ReplaysPage websiteId={websiteId} />;
}

export default page().render(function PageContentPage() {
  return (
    <>
      <Title>Replays | Umami</Title>
      <PageContent />
    </>
  );
});
