import { page, Title } from '@putnami/web';
import { LinksPage } from './LinksPage';

export default page().render(() => (
    <>
      <Title>Links | Umami</Title>
      <LinksPage />
    </>
  ));
