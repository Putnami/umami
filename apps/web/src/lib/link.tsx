// Link of next/link, with its props, over Link of @putnami/web, for the
// code that passes them on, such as a component that wraps it.
import { Link as RouterLink } from '@putnami/web';
import { type AnchorHTMLAttributes, forwardRef } from 'react';

type Query = Record<
  string,
  string | number | boolean | null | undefined | readonly (string | number | boolean)[]
>;

export type UrlObject = {
  pathname?: string | null;
  query?: string | Query | null;
  search?: string | null;
  hash?: string | null;
};

export type LinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> & {
  href: string | URL | UrlObject;
  prefetch?: boolean | 'auto' | null;
  replace?: boolean;
  scroll?: boolean;
  /** Not used: Link always renders the anchor. */
  passHref?: boolean;
  /** Not used, as in the App Router. */
  shallow?: boolean;
};

function path(href: string | URL | UrlObject): string {
  if (typeof href === 'string' || href instanceof URL) {
    return String(href);
  }
  let search = href.search ?? '';
  if (!search && href.query) {
    const params = new URLSearchParams(typeof href.query === 'string' ? href.query : undefined);
    if (typeof href.query === 'object') {
      for (const [name, value] of Object.entries(href.query)) {
        for (const item of Array.isArray(value) ? value : [value]) {
          params.append(name, String(item ?? ''));
        }
      }
    }
    search = params.toString();
  }
  const query = search && !search.startsWith('?') ? `?${search}` : search;
  const hash = href.hash && !href.hash.startsWith('#') ? `#${href.hash}` : (href.hash ?? '');
  return `${href.pathname ?? ''}${query}${hash}`;
}

const Link = forwardRef<HTMLAnchorElement, LinkProps>(function Link(
  { href, prefetch, scroll, passHref: _passHref, shallow: _shallow, ...props },
  ref,
) {
  return (
    <RouterLink
      ref={ref}
      to={path(href)}
      prefetch={prefetch === false ? 'none' : prefetch === true ? 'intent' : undefined}
      preventScrollReset={scroll === false}
      {...props}
    />
  );
});

export default Link;
