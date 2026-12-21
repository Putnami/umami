import { HeaderLink, layout, Meta, Outlet, Title, useLoaderData } from '@putnami/web';
import { Suspense } from 'react';
import type { Config } from '@/components/hooks/useConfig';
import type { FlagValues } from '@/components/hooks/useFlag';
import { Providers } from './Providers';
import '@umami/react-zen/styles.full.css';
import './fonts.css';
import './global.css';

export default layout().render(function RootLayout() {
  const { disabled, config, flags } = useLoaderData<{
    disabled: boolean;
    config: Config;
    flags: FlagValues;
  }>();

  if (disabled) {
    return null;
  }

  return (
    <>
      <Title>Umami</Title>
      <HeaderLink rel="icon" href="/favicon.ico" />
      <HeaderLink rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
      <HeaderLink rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
      <HeaderLink rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
      <HeaderLink rel="manifest" href="/site.webmanifest" crossOrigin="use-credentials" />
      <HeaderLink rel="mask-icon" href="/safari-pinned-tab.svg" color="#5bbad5" />
      <Meta name="msapplication-TileColor" content="#da532c" />
      <Meta name="theme-color" content="#fafafa" media="(prefers-color-scheme: light)" />
      <Meta name="theme-color" content="#2f2f2f" media="(prefers-color-scheme: dark)" />
      <Meta name="robots" content="noindex,nofollow" />
      <Suspense>
        <Providers config={config} flags={flags}>
          <Outlet />
        </Providers>
      </Suspense>
    </>
  );
});
