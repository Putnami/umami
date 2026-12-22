import { layout, Outlet, Title } from '@putnami/web';
import { SettingsLayout } from './SettingsLayout';

export default layout().render(() => {
  if (process.env.cloudMode) {
    return null;
  }

  return (
    <>
      <Title>Settings | Umami</Title>
      <SettingsLayout>
        <Outlet />
      </SettingsLayout>
    </>
  );
});
