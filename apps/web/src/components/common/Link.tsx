import { type PrefetchBehavior, Link as RouterLink } from '@putnami/web';
import { type ComponentPropsWithoutRef, forwardRef } from 'react';

// The props of next/link the app uses, mapped onto the Putnami router's Link.
export type LinkProps = Omit<ComponentPropsWithoutRef<'a'>, 'href'> & {
  href: string;
  prefetch?: boolean | null;
  replace?: boolean;
  scroll?: boolean;
};

function isExternal(href: string) {
  return /^[a-z][a-z0-9+.-]*:/i.test(href) || href.startsWith('//');
}

const Link = forwardRef<HTMLAnchorElement, LinkProps>(function Link(
  { href, prefetch, replace, scroll, ...props },
  ref,
) {
  if (isExternal(href)) {
    return <a ref={ref} href={href} {...props} />;
  }

  const cloudMode = !!process.env.cloudMode;
  const enabled = cloudMode ? (prefetch ?? false) : (prefetch ?? true);
  const behavior: PrefetchBehavior = enabled ? 'intent' : 'none';

  return (
    <RouterLink
      ref={ref}
      to={href}
      replace={replace}
      preventScrollReset={scroll === false}
      prefetch={behavior}
      {...props}
    />
  );
});

export default Link;
