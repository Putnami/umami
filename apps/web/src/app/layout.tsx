import { layout, Lang, Meta, Outlet, Title, useLoaderData, useLocation } from '@putnami/web';
import type { Config } from '@/components/hooks/useConfig';
import type { FlagValues } from '@/lib/flags';
import { App } from '@/lib/main/App';
import { Providers } from '@/lib/Providers';
import { clientEnvScript } from '@/lib/client-env';
import '@umami/react-zen/styles.full.css';
import '@/lib/global.css';

// Putnami gap: a route group layout, `(main)/layout.tsx`, at the same path as the root layout
// replaces it instead of nesting in it (@putnami/web 0.7.1). The root layout wraps the pages of
// the (main) group in its App shell itself: every page but these.
const OUTSIDE_MAIN = /^\/(login|logout|sso|share)(\/|$)/;

function isMainPage(pathname: string) {
  return pathname !== '/' && !OUTSIDE_MAIN.test(pathname);
}

type RootData = {
  disableUI: boolean;
  config: Config;
  flags: FlagValues;
  env: Record<string, string>;
};

export default layout().render(function RootLayout() {
  const { disableUI, config, flags, env } = useLoaderData<RootData>();
  const { pathname } = useLocation();

  if (disableUI) {
    return null;
  }

  return (
    <>
      <Lang>en</Lang>
      <Title>Umami</Title>
      <Meta name="robots" content="noindex,nofollow" />
      <Meta name="msapplication-TileColor" content="#da532c" />
      <script
        id="__umami_env"
        // biome-ignore lint/security/noDangerouslySetInnerHtml: the values of next.config `env`
        dangerouslySetInnerHTML={{ __html: clientEnvScript(env) }}
      />
      <Providers config={config} flags={flags}>
        {isMainPage(pathname) ? (
          <App>
            <Outlet />
          </App>
        ) : (
          <Outlet />
        )}
      </Providers>
    </>
  );
});
