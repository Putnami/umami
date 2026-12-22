import { page, Title } from '@putnami/web';
import { ApiKeysPage } from './ApiKeysPage';

export default page().render(() => (
    <>
      <Title>API keys | Settings | Umami</Title>
      <ApiKeysPage />
    </>
  ));
