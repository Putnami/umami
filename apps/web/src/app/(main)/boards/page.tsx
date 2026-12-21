import { withTitle } from '@/lib/page-title';
import { page } from '@putnami/web';
import { BoardsPage } from './BoardsPage';

export default page().render(withTitle('Boards | Umami', function () {
  return <BoardsPage />;
}));
