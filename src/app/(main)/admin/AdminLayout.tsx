'use client';
import type { ReactNode } from 'react';
import { PageBody } from '@/components/common/PageBody';
import { useLoginQuery } from '@/components/hooks';
import { clientEnv } from '@/lib/client-env';

export function AdminLayout({ children }: { children: ReactNode }) {
  const { user } = useLoginQuery();

  if (!user.isAdmin || clientEnv.cloudMode) {
    return null;
  }

  return <PageBody>{children}</PageBody>;
}
