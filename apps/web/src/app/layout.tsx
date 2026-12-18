import { layout, Outlet, Title } from '@putnami/web';

export default layout().render(function RootLayout() {
  return (
    <>
      <Title>Umami</Title>
      <Outlet />
    </>
  );
});
