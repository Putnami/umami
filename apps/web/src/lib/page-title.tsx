// The document title of a page or layout, in place of the title of
// Next.js's metadata export, composed with the title templates of its
// layouts.
import { Title } from '@putnami/web';
import type { ComponentType } from 'react';

export function withTitle<P extends object>(title: string, Component: ComponentType<P>) {
  return function Titled(props: P) {
    return (
      <>
        <Title>{title}</Title>
        <Component {...props} />
      </>
    );
  };
}
