'use client';
import { page, Title } from '@putnami/web';
import { useEffect } from 'react';
import { getClientAuthToken } from '@/lib/client';
import { clientEnv } from '@/lib/client-env';
import { LAST_TEAM_CONFIG } from '@/lib/constants';
import { useRouter } from '@/lib/navigation';
import { getItem } from '@/lib/storage';

export function RootPage() {
  const router = useRouter();

  useEffect(() => {
    const lastTeam = getItem(LAST_TEAM_CONFIG);

    // Without a token we already know the user is logged out; skip the /websites.
    if (!clientEnv.cloudMode && !getClientAuthToken()) {
      router.replace('/login');
    } else if (lastTeam) {
      router.replace(`/teams/${lastTeam}/websites`);
    } else {
      router.replace(`/websites`);
    }
  }, [router]);

  return null;
}

export default page().render(function RootPagePage() {
  return (
    <>
      <Title>Umami</Title>
      <RootPage />
    </>
  );
});
