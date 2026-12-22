import { page, useParams, Title } from '@putnami/web';
import { ReplaysPage } from './ReplaysPage';

export default page().render(() => {
  const { websiteId } = useParams<{ websiteId: string }>();

  return (
    <>
      <Title>Replays | Umami</Title>
      <ReplaysPage websiteId={websiteId} />
    </>
  );
});
