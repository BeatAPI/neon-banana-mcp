import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { BeatApiClient, BeatApiError, type BeatApiTask, extractOutputUrl } from './client.js';
import { LIVE_PAGE_URL, MODEL_SPECS, SERVER_NAME, SERVER_VERSION, resolveModel } from './config.js';

const httpsUrl = z.string().url().startsWith('https://');
const resolutionEnum = z.enum(["1K","2K","4K"] as [string, ...string[]]).default("1K");
const ratioEnum = z.enum(["1:1","2:3","3:2","3:4","4:3","4:5","5:4","9:16","16:9","21:9","auto"] as [string, ...string[]]).default("1:1");
const formatEnum = z.enum(['png', 'jpeg']).default('png');

function okJson(data: unknown) {
  return { content: [{ type: 'text' as const, text: JSON.stringify(data, null, 2) }] };
}

function errJson(err: unknown) {
  if (err instanceof BeatApiError) {
    return { isError: true, content: [{ type: 'text' as const, text: JSON.stringify({ error: err.message, status_code: err.statusCode, error_code: err.errorCode, docs: LIVE_PAGE_URL }, null, 2) }] };
  }
  return { isError: true, content: [{ type: 'text' as const, text: JSON.stringify({ error: err instanceof Error ? err.message : String(err) }, null, 2) }] };
}

function summarize(task: BeatApiTask) {
  return {
    task_id: task.id,
    status: task.status,
    stage: task.stage,
    model: task.model,
    image_url: extractOutputUrl(task),
    poll_after_seconds: task.poll_after_seconds ?? 4,
    usage: task.usage,
    error: task.error ?? (task.error_message ? { code: task.error_code, message: task.error_message } : null),
  };
}

async function submit(client: BeatApiClient, payload: Record<string, unknown>, wait: boolean, timeout: number) {
  const created = await client.createTask(payload);
  if (!wait) {
    return okJson({ ...summarize(created), next_step: `Call neon_banana_get_task with task_id="${created.id}".` });
  }
  return okJson(summarize(await client.pollUntilDone(created.id, timeout)));
}

export function createMcpServer(options?: { apiKey?: string; baseUrl?: string; localUploads?: boolean }): McpServer {
  const client = new BeatApiClient(options);
  const server = new McpServer({ name: SERVER_NAME, version: SERVER_VERSION });

  server.resource('neon-banana-specs', 'neon-banana://specs', async (uri) => ({
    contents: [{ uri: uri.href, mimeType: 'application/json', text: JSON.stringify(MODEL_SPECS, null, 2) }],
  }));

  server.tool(
    'neon_banana_generate_image',
    'Generate a 1K–4K image from text via BeatAPI (Neon Banana watchlist · defaults to live nano-banana-2.1, from $0.016/image).',
    {
      prompt: z.string().min(1).max(5000),
      model: z.string().optional().describe('Optional BeatAPI model ID override (defaults to nano-banana-2.1; also supports nano-banana-pro).'),
      resolution: resolutionEnum,
      aspect_ratio: ratioEnum,
      output_format: formatEnum,
      callback_url: httpsUrl.optional(),
      wait_until_done: z.boolean().default(true),
      timeout_seconds: z.number().int().min(15).max(600).default(180),
    },
    async (args) => {
      try {
        return await submit(client, {
          model: resolveModel(args.model),
          prompt: args.prompt,
          resolution: args.resolution,
          aspect_ratio: args.aspect_ratio,
          output_format: args.output_format,
          ...(args.callback_url ? { callback_url: args.callback_url } : {}),
        }, args.wait_until_done, args.timeout_seconds);
      } catch (e) { return errJson(e); }
    },
  );

  server.tool(
    'neon_banana_edit_image',
    'Edit or remix 1 to 14 reference images in 1K–4K via BeatAPI (nano-banana-2.1).',
    {
      prompt: z.string().min(1).max(5000),
      images: z.array(httpsUrl).min(1).max(14).describe('1 to 14 public HTTPS PNG/JPEG/WebP reference image URLs.'),
      model: z.string().optional(),
      resolution: resolutionEnum,
      aspect_ratio: ratioEnum,
      output_format: formatEnum,
      callback_url: httpsUrl.optional(),
      wait_until_done: z.boolean().default(true),
      timeout_seconds: z.number().int().min(15).max(600).default(180),
    },
    async (args) => {
      try {
        return await submit(client, {
          model: resolveModel(args.model),
          prompt: args.prompt,
          images: args.images,
          resolution: args.resolution,
          aspect_ratio: args.aspect_ratio,
          output_format: args.output_format,
          ...(args.callback_url ? { callback_url: args.callback_url } : {}),
        }, args.wait_until_done, args.timeout_seconds);
      } catch (e) { return errJson(e); }
    },
  );

  server.tool(
    'neon_banana_get_task',
    'Check BeatAPI image task status and retrieve the output URL by task_id.',
    {
      task_id: z.string().min(1),
      wait_until_done: z.boolean().default(false),
      timeout_seconds: z.number().int().min(15).max(600).default(180),
    },
    async (args) => {
      try {
        const task = args.wait_until_done ? await client.pollUntilDone(args.task_id, args.timeout_seconds) : await client.getTask(args.task_id);
        return okJson(summarize(task));
      } catch (e) { return errJson(e); }
    },
  );

  if (options?.localUploads !== false) {
    server.tool(
      'neon_banana_upload_file',
      'Upload a local PNG/JPEG/WebP image (≤50 MB) to BeatAPI POST /v1/files and return a public HTTPS URL.',
      { file_path: z.string().min(1) },
      async (args) => {
        try { return okJson(await client.uploadFile(args.file_path)); } catch (e) { return errJson(e); }
      },
    );
  }

  server.tool(
    'neon_banana_pricing_and_specs',
    'Inspect Neon Banana watchlist status, live BeatAPI nano-banana-2.1 specs, and verified per-image pricing. Works without an API key.',
    {},
    async () => okJson(MODEL_SPECS),
  );

  return server;
}
