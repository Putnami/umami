'use client';
import { clientEnv } from '@/lib/client-env';
import type { ReactNode } from 'react';
import { PageBody } from '@/components/common/PageBody';
import { useLoginQuery } from '@/components/hooks';

export function AdminLayout({ children }: { children: ReactNode }) {
  const { user } = useLoginQuery();

  if (!user.isAdmin || clientEnv.cloudMode) {
    return null;
  }

  return <PageBody>{children}</PageBody>;
}
