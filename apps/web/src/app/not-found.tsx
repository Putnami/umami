import { notFound } from '@putnami/web';
import { NotFoundContent } from './NotFoundContent';

export default notFound().render(function NotFoundPage() {
  return <NotFoundContent />;
});
