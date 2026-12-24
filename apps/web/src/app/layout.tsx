import { Lang, layout, Meta, Outlet, Title, useLoaderData } from '@putnami/web';
import type { Config } from '@/lib/config';
import type { FlagValues } from '@/lib/flags';
import { Providers } from './Providers';
import '@umami/react-zen/styles.full.css';
import './global.css';

type RootData = { disableUi: boolean; config?: Config; flags?: FlagValues };

export default layout().render(function RootLayout() {
  const data = useLoaderData<RootData>();

  if (data.disableUi) {
    return null;
  }

  return (
    <>
      <Lang>en</Lang>
      <Title>Umami</Title>
      <link rel="icon" href="/favicon.ico" />
      <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
      <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
      <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
      <link rel="manifest" href="/site.webmanifest" crossOrigin="use-credentials" />
      <link rel="mask-icon" href="/safari-pinned-tab.svg" color="#5bbad5" />
      <Meta name="msapplication-TileColor" content="#da532c" />
      <Meta name="theme-color" content="#fafafa" media="(prefers-color-scheme: light)" />
      <Meta name="theme-color" content="#2f2f2f" media="(prefers-color-scheme: dark)" />
      <Meta name="robots" content="noindex,nofollow" />
      <Providers config={data.config} flags={data.flags}>
        <Outlet />
      </Providers>
    </>
  );
});
