import { page, Title, useParams } from '@putnami/web';
import { ErrorIssuePage } from './ErrorIssuePage';

function PageContent() {
  return <ErrorIssuePage {...(useParams())} />;
}

export default page().render(function PageContentPage() {
  return (
    <>
      <Title>Error details | Umami</Title>
      <PageContent />
    </>
  );
});
