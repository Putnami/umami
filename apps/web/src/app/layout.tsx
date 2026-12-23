import { Favicon, layout, Meta, Outlet, Title, documentHelper, useLoaderData } from '@putnami/web';
import { Suspense, useEffect } from 'react';
import type { Config } from '@/components/hooks/useConfig';
import type { FlagValues } from '@/lib/flags';
import { Providers } from './Providers';
import '@umami/react-zen/styles.full.css';
import './global.css';

type RootData = { disableUi: boolean; config: Config; flags: FlagValues };

function useHeadLinks() {
  useEffect(() => {
    const doc = documentHelper();
    doc.addLink({ rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' });
    doc.addLink({ rel: 'icon', type: 'image/png', sizes: '32x32', href: '/favicon-32x32.png' });
    doc.addLink({ rel: 'icon', type: 'image/png', sizes: '16x16', href: '/favicon-16x16.png' });
    doc.addLink({ rel: 'manifest', href: '/site.webmanifest', crossOrigin: 'use-credentials' });
    doc.addLink({ rel: 'mask-icon', href: '/safari-pinned-tab.svg', color: '#5bbad5' });
  }, []);
}

export default layout().render(function RootLayout() {
  const { disableUi, config, flags } = useLoaderData<RootData>();

  useHeadLinks();

  if (disableUi) {
    return null;
  }

  return (
    <>
      <Title>Umami</Title>
      <Favicon href="/favicon.ico" />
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
