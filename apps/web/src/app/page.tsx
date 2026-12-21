import { withTitle } from '@/lib/page-title';
import { getClientAuthToken } from '@/lib/client';
import { LAST_TEAM_CONFIG } from '@/lib/constants';
import { getItem } from '@/lib/storage';
import { useRouter } from '@/lib/navigation';
import { useEffect } from 'react';
import { page } from '@putnami/web';

export default page().render(
  withTitle('Umami', function RootPage() {
    const router = useRouter();

    useEffect(() => {
      const lastTeam = getItem(LAST_TEAM_CONFIG);

      // Without a token we already know the user is logged out; skip the /websites.
      if (!process.env.cloudMode && !getClientAuthToken()) {
        router.replace('/login');
      } else if (lastTeam) {
        router.replace(`/teams/${lastTeam}/websites`);
      } else {
        router.replace(`/websites`);
      }
    }, [router]);

    return null;
  }),
);
