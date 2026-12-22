import { page, Title } from '@putnami/web';
import { LinksPage } from './LinksPage';

export default page().render(function () {
  return (
    <>
      <Title>Links | Umami</Title>
      <LinksPage />
    </>
  );
});
