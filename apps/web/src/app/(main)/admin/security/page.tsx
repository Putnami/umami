import { withTitle } from '@/lib/page-title';
import { page } from '@putnami/web';
import { AdminSecurityPage } from './AdminSecurityPage';

export default page().render(withTitle('Security | Admin | Umami', () => <AdminSecurityPage />));
