import { page, Title } from '@putnami/web';
import { BoardsPage } from '../../../lib/main/boards/BoardsPage';

// The title of the former `metadata` export, in the template of the Next.js layout.
export default page().render(() => (
  <>
    <Title>{'Boards | Umami'}</Title>
    <BoardsPage />
  </>
));
