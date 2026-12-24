import { layout, Outlet } from '@putnami/web';
import { withTitle } from '@/lib/page-title';
import { SettingsLayout } from './SettingsLayout';

export default layout().render(
  withTitle('Settings | Umami | Umami', () => {
    if (process.env.cloudMode) {
      return null;
    }

    return (
      <SettingsLayout>
        <Outlet />
      </SettingsLayout>
    );
  }),
);
