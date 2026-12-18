import { Link as RouteLink } from '@putnami/web';
import { type AnchorHTMLAttributes, forwardRef } from 'react';
import { clientEnv } from '@/lib/client-env';

export type LinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> & {
  href: string;
  prefetch?: boolean | null;
  replace?: boolean;
  scroll?: boolean;
};

const Link = forwardRef<HTMLAnchorElement, LinkProps>(function Link(
  { href, prefetch, replace, scroll: _scroll, ...props },
  ref,
) {
  const cloudMode = !!clientEnv.cloudMode;
  const shouldPrefetch = cloudMode ? (prefetch ?? false) : prefetch;

  return (
    <RouteLink
      ref={ref}
      to={href}
      replace={replace}
      prefetch={shouldPrefetch ? 'intent' : 'none'}
      {...props}
    />
  );
});

export default Link;
