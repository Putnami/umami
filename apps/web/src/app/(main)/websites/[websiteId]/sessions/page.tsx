import { page, useParams, Title } from '@putnami/web';
import { SessionsPage } from './SessionsPage';

export default page().render(function () {
  const { websiteId } = useParams<{ websiteId: string }>();

  return (
    <>
      <Title>Sessions | Umami</Title>
      <SessionsPage websiteId={websiteId} />
    </>
  );
});
