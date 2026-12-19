import { endpoint } from '@putnami/application';
import { fetchHandler } from '@/lib/server/fetch-handler';
import { corsPreflight, getApiCorsHeaders, withCorsHeaders } from '@/lib/cors';
import { getRecorderConfig } from '@/lib/recorder';
import { parseRequest } from '@/lib/request';
import { getWebsite } from '@/queries/prisma';

export function handleOPTIONS() {
  return corsPreflight();
}

export async function handleGET(
  request: Request,
  { params }: { params: Promise<{ websiteId: string }> },
) {
  const { error } = await parseRequest(request, null, { skipAuth: true });

  if (error) {
    return withCorsHeaders(error());
  }

  const { websiteId } = await params;
  const website = await getWebsite(websiteId);

  const headers = {
    ...getApiCorsHeaders(),
    'Cache-Control': 'public, max-age=60, stale-while-revalidate=300',
  };

  if (!website || !website.recorderEnabled) {
    return Response.json({ enabled: false }, { headers });
  }

  const config = getRecorderConfig(website.replayConfig);

  return Response.json(
    {
      enabled: true,
      replayEnabled: config.replayEnabled === true,
      heatmapEnabled: config.heatmapEnabled === true,
      sampleRate: config.sampleRate ?? 0.15,
      heatmapSampleRate: config.heatmapSampleRate ?? 0.15,
      maskLevel: config.maskLevel ?? 'moderate',
      maxDuration: config.maxDuration ?? 300000,
      blockSelector: config.blockSelector ?? '',
    },
    { headers },
  );
}

export const OPTIONS = endpoint().handle(fetchHandler(() => handleOPTIONS()));
export const GET = endpoint().handle(
  fetchHandler(ctx =>
    handleGET(ctx.req, { params: Promise.resolve(ctx.params) } as unknown as Parameters<
      typeof handleGET
    >[1]),
  ),
);
