'use client';
import { page, Title } from '@putnami/web';
import { useEffect } from 'react';
import { useNavigation } from '@/components/hooks';

function CreateBoardPage() {
  const { router, renderUrl } = useNavigation();

  useEffect(() => {
    router.replace(renderUrl('/boards', false));
  }, [router, renderUrl]);

  return null;
}

export default page().render(function CreateBoardPagePage() {
  return (
    <>
      <Title>Umami</Title>
      <CreateBoardPage />
    </>
  );
});
