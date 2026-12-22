import { error, useRouteError } from '@putnami/web';
import { Button, Column, Text } from '@umami/react-zen';
import { useMessages } from '@/components/hooks';

export function RouteError({ error: routeError, reset }: { error: unknown; reset: () => void }) {
  const { t, messages, labels } = useMessages();
  const digest =
    routeError instanceof Error ? (routeError as Error & { digest?: string }).digest : undefined;

  return (
    <Column
      role="alert"
      alignItems="center"
      justifyContent="center"
      gap
      padding="6"
      minHeight="600px"
    >
      <h1>{t(messages.error)}</h1>
      {digest && <Text color="muted">{digest}</Text>}
      <Button onPress={() => reset()}>{t(labels.refresh)}</Button>
    </Column>
  );
}

// Next.js reset() re-rendered the segment; a reload does the same here.
export default error().render(() => (
  <RouteError error={useRouteError()} reset={() => window.location.reload()} />
));
