import { withTitle } from '@/lib/page-title';
import { page } from '@putnami/web';
import { useEffect } from 'react';
import { useNavigation } from '@/components/hooks';

export default page().render(
  withTitle('Umami', function CreateBoardPage() {
    const { router, renderUrl } = useNavigation();

    useEffect(() => {
      router.replace(renderUrl('/boards', false));
    }, [router, renderUrl]);

    return null;
  }),
);
