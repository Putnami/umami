import {
  documentHelper,
  Favicon,
  Lang,
  layout,
  Meta,
  Outlet,
  Title,
  useLoaderData,
} from '@putnami/web';
import { FlagValues as FlagValuesScript } from 'flags/react';
import { type LinkHTMLAttributes, Suspense, useEffect } from 'react';
import type { Config } from '@/components/hooks/useConfig';
import type { FlagValues } from '@/components/hooks/useFlag';
import { Providers } from './Providers';
import '@umami/react-zen/styles.full.css';
import './global.css';

const links: LinkHTMLAttributes<HTMLLinkElement>[] = [
  { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' },
  { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/favicon-32x32.png' },
  { rel: 'icon', type: 'image/png', sizes: '16x16', href: '/favicon-16x16.png' },
  { rel: 'manifest', href: '/site.webmanifest', crossOrigin: 'use-credentials' },
  { rel: 'mask-icon', href: '/safari-pinned-tab.svg', color: '#5bbad5' },
];

export default layout().render(function RootLayout() {
  const { disableUI, config, flags } = useLoaderData<{
    disableUI: boolean;
    config: Config;
    flags: FlagValues;
  }>();

  useEffect(() => {
    const doc = documentHelper();
    for (const link of links) {
      doc.addLink(link);
    }
  }, []);

  if (disableUI) {
    return null;
  }

  return (
    <>
      <Lang>en</Lang>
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
      <FlagValuesScript values={flags} />
    </>
  );
});
