import { endpoint } from '@putnami/application';
import { fetchHandler } from '@/lib/server/fetch-handler';

export async function handleGET() {
  return Response.json({ ok: true });
}

export const GET = endpoint().handle(fetchHandler(() => handleGET()));
