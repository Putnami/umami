import { page, useParams, Title } from '@putnami/web';
import { ErrorsPage } from './ErrorsPage';

export default page().render(function Page() {
  const { websiteId } = useParams<{ websiteId: string }>();
  return (
    <>
      <Title>Errors | Umami</Title>
      <ErrorsPage websiteId={websiteId} />
    </>
  );
});
