'use client';
import { page, Title } from '@putnami/web';
import { useEffect } from 'react';
import { useNavigation } from '@/components/hooks';

export default page().render(function CreateBoardPage() {
  const { router, renderUrl } = useNavigation();

  useEffect(() => {
    router.replace(renderUrl('/boards', false));
  }, [router, renderUrl]);

  return null;
});
