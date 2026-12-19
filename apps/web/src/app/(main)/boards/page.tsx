import { page } from '@putnami/web';
import { BoardsPage } from '../../../lib/main/boards/BoardsPage';

export default page().render(function () {
  return <BoardsPage />;
});

export const metadata = {
  title: 'Boards',
};
