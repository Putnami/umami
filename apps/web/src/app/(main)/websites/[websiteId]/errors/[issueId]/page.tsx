import { page, Title, useParams } from '@putnami/web';
import { ErrorIssuePage } from './ErrorIssuePage';

export default page().render(function Page() {
  const params = useParams<{ websiteId: string; issueId: string }>() as {
    websiteId: string;
    issueId: string;
  };

  return (
    <>
      <Title>Error details | Umami</Title>
      <ErrorIssuePage {...params} />
    </>
  );
});
