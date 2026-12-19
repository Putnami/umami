import { page } from '@putnami/web';
import { BoardsPage } from '../../../lib/main/boards/BoardsPage';

export default page().render(() => <BoardsPage />);

export const metadata = {
  title: 'Boards',
};
