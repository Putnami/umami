import { endpoint } from '@putnami/application';
import { UmamiClient } from '@umami/api-client';
import type { CreateUmamiMcpHttpHandlerOptions, McpLogger } from '@umami/mcp';
import debug from 'debug';
import { uuid } from '@/lib/crypto';
import { getBaseUrl } from '@/lib/get-base-url';
import { authenticateMcpRequest, mcpAuthErrorResponse } from '@/lib/mcp/auth';
import { createInProcessFetch } from '@/lib/mcp/dispatch';

const log = debug('umami:mcp');

const logger: McpLogger = {
  info: event => log('%j', event),
  error: event => log('%j', event),
};

/**
 * Remote MCP endpoint (Streamable HTTP, protocol revision 2026-07-28, stateless).
 *
 * Request path: MCP client → bearer token → @umami/mcp → @umami/api-client → in-process API
 * route handlers → existing user/team authorization. MCP never touches storage directly.
 */
// Loaded on the first request: in the compiled executable, Bun's bundler initializes zod after the
// MCP SDK uses it when both load at start (a current gap of the build).
let handler: ReturnType<typeof import('@umami/mcp').createUmamiMcpHttpHandler>;

async function getHandler() {
  const { createUmamiMcpHttpHandler } = await import('@umami/mcp');

  handler ??= createUmamiMcpHttpHandler({
    logger,
    onerror: error => log('handler error: %s', error?.message),
    createClient: (authInfo, ctx) => {
      const baseUrl = getBaseUrl(ctx.requestInfo?.headers).toString().replace(/\/+$/, '');
      const basePath = (process.env.BASE_PATH ?? '').replace(/\/+$/, '');

      // @umami/mcp resolves its declared api-client dependency independently.
      // Both copies use the same public client API, but TypeScript treats their
      // private fetch implementation fields as incompatible.
      return new UmamiClient({
        baseUrl: `${baseUrl}${basePath}/api`,
        token: authInfo.token,
        fetch: createInProcessFetch(),
      }) as unknown as Awaited<ReturnType<CreateUmamiMcpHttpHandlerOptions['createClient']>>;
    },
  });

  return handler;
}

async function handle(request: Request) {
  if (process.env.MCP_ENABLED !== '1') {
    return new Response(null, { status: 404 });
  }

  const auth = await authenticateMcpRequest(request);

  if (!auth.ok) {
    return mcpAuthErrorResponse(auth);
  }

  const requestId = uuid();
  const authInfo = { ...auth.authInfo, extra: { ...auth.authInfo.extra, requestId } };

  return (await getHandler()).fetch(request, { authInfo });
}

export function handleOPTIONS() {
  return new Response(null, {
    status: 204,
    headers: {
      'access-control-allow-origin': '*',
      'access-control-allow-methods': 'GET, POST, DELETE, OPTIONS',
      'access-control-allow-headers': '*',
      'access-control-max-age': '86400',
    },
  });
}

export async function handleGET(request: Request) {
  return handle(request);
}

export async function handlePOST(request: Request) {
  return handle(request);
}

export async function handleDELETE(request: Request) {
  return handle(request);
}

export const OPTIONS = endpoint().handle(() => handleOPTIONS());
export const GET = endpoint().handle(ctx => handleGET(ctx.req));
export const POST = endpoint().handle(ctx => handlePOST(ctx.req));
export const DELETE = endpoint().handle(ctx => handleDELETE(ctx.req));
