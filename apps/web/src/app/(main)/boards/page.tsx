import { page } from '@putnami/web';
import { withTitle } from '@/lib/page-title';
import { BoardsPage } from './BoardsPage';

export default page().render(withTitle('Boards | Umami', function () {
  return <BoardsPage />;
}));

