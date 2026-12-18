import { layout, Outlet } from '@putnami/web';
import { clientEnv } from '@/lib/client-env';
import { SettingsLayout } from './SettingsLayout';

export default layout().render(function SettingsLayoutRoute() {
  if (clientEnv.cloudMode) {
    return null;
  }

  return (
    <SettingsLayout>
      <Outlet />
    </SettingsLayout>
  );
});
