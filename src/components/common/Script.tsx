import { useEffect } from 'react';

/**
 * Loads an external script once the page has mounted, with the given attributes
 * (src, async, data-*), as next/script did with its default strategy.
 */
export default function Script({ src, ...attributes }: { src: string; [name: string]: unknown }) {
  useEffect(() => {
    const script = document.createElement('script');
    script.src = src;

    for (const [name, value] of Object.entries(attributes)) {
      if (value === true) script.setAttribute(name, '');
      else if (value !== false && value != null) script.setAttribute(name, String(value));
    }

    document.body.appendChild(script);

    return () => script.remove();
  }, [src]);

  return null;
}
