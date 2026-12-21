import { Title } from '@putnami/web';
import type { ComponentType } from 'react';

/**
 * The document title of a page, as the `metadata.title` of the Next.js page and the title
 * templates of its layouts composed it (`Events | Umami`, `Users | Admin | Umami`).
 */
export function withTitle<P extends object>(title: string, Page: ComponentType<P>) {
  return function TitledPage(props: P) {
    return (
      <>
        <Title>{title}</Title>
        <Page {...props} />
      </>
    );
  };
}
