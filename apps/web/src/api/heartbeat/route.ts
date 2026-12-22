import { endpoint } from "@putnami/application";

export async function handleGET() {
  return Response.json({ ok: true });
}

export const GET = endpoint().handle(() => handleGET());
