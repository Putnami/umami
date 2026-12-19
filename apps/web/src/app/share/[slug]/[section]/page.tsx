import { page } from '@putnami/web';
import { SharePage } from '@/lib/share/[slug]/[[...path]]/SharePage';

// Putnami gap: the build rejects the optional catch-all `[[...path]]` of the Next.js route,
// so the share page is declared at each depth SharePage reads (a domain, then a section).
export default page().render(function () {
  return <SharePage />;
});
