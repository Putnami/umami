import { Link as RouterLink } from '@putnami/web';
import { type AnchorHTMLAttributes, forwardRef } from 'react';

// The props next/link took: `href` for the target, `prefetch` as a boolean, `scroll`.
export interface LinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> {
  href: string | { pathname?: string; query?: Record<string, string> };
  prefetch?: boolean | null;
  scroll?: boolean;
  replace?: boolean;
}

const cloudMode = !!process.env.cloudMode;

function toPath(href: LinkProps['href']) {
  if (typeof href === 'string') {
    return href;
  }

  const query = href.query ? `?${new URLSearchParams(href.query)}` : '';

  return `${href.pathname ?? ''}${query}`;
}

const Link = forwardRef<HTMLAnchorElement, LinkProps>(function Link(
  { href, prefetch, scroll, replace, ...props },
  ref,
) {
  const to = toPath(href);

  // An external target, or one opened elsewhere, is a plain anchor.
  if (/^[a-z][a-z0-9+.-]*:/i.test(to) || to.startsWith('//') || props.target === '_blank') {
    return <a ref={ref} href={to} {...props} />;
  }

  const behavior = (cloudMode ? (prefetch ?? false) : prefetch) === false ? 'none' : 'intent';

  return (
    <RouterLink
      ref={ref}
      to={to}
      prefetch={behavior}
      replace={replace}
      preventScrollReset={scroll === false}
      {...props}
    />
  );
});

export default Link;
