import { Link as RouterLink } from '@putnami/web';
import { type AnchorHTMLAttributes, forwardRef } from 'react';

export type LinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  prefetch?: boolean;
  replace?: boolean;
  scroll?: boolean;
};

// next/link took `href`; the router's Link takes `to`. External links stay plain anchors.
const Link = forwardRef<HTMLAnchorElement, LinkProps>(function Link(
  { href, prefetch: _prefetch, scroll: _scroll, replace, ...props },
  ref,
) {
  if (/^[a-z]+:/i.test(href) || props.target === '_blank') {
    return <a ref={ref} href={href} {...props} />;
  }

  return <RouterLink ref={ref} to={href} replace={replace} {...(props as any)} />;
});

export default Link;
