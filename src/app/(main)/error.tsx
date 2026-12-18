import { Button, Column, Text } from '@umami/react-zen';
import { error, useRouteError } from '@putnami/web';
import { useMessages } from '@/components/hooks';

export default error().render(function RouteError() {
  const routeError = useRouteError();
  const reset = () => window.location.reload();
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
});
