import { layout, Outlet } from '@putnami/web';
import { SettingsLayout } from '@/lib/main/settings/SettingsLayout';

export default layout().render(function () {
  if (process.env.cloudMode) {
    return null;
  }

  return (
    <SettingsLayout>
      <Outlet />
    </SettingsLayout>
  );
});
