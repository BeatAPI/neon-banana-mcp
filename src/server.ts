import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { BeatApiClient, BeatApiError, type BeatApiTask, extractOutputUrl } from './client.js';
import { LIVE_PAGE_URL, MODEL_SPECS, SERVER_NAME, SERVER_VERSION, resolveModel } from './config.js';

const httpsUrl = z.string().url().startsWith('https://');
const resolutionEnum = z.enum(['1K', '2K', '4K', '8K'] as [string, ...string[]]).default('1K');
const ratioEnum = z.enum(["1:1","1:4","1:8","2:3","3:2","3:4","4:1","4:3","4:5","5:4","8:1","9:16","16:9","21:9","auto"] as [string, ...string[]]).default('1:1');
const formatEnum = z.enum(['png', 'jpeg']).optional();
const backgroundEnum = z.enum(['auto', 'opaque', 'transparent']).optional().describe('Background mode (transparent returns alpha PNG and cannot be combined with jpeg).');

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
    media: task.output?.media ?? null,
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
    'Generate 1K–8K images or transparent PNGs with live BeatAPI nano-banana-3-beta ($0.025 at 1K/2K, $0.035 at 4K, $0.05 at 8K — up to 85% off Google). Optionally ground on 1–3 PDF documents or 1 MP4/YouTube video.',
    {
      prompt: z.string().min(1).max(5000),
      model: z.string().optional().describe('Optional BeatAPI model ID (defaults to nano-banana-3-beta; also supports nano-banana-2.1, nano-banana-pro).'),
      resolution: resolutionEnum,
      aspect_ratio: ratioEnum,
      output_format: formatEnum.describe('png or jpeg (at 8K gateway defaults to jpeg; pass png for PNG).'),
      background: backgroundEnum,
      documents: z.array(httpsUrl).min(1).max(3).optional().describe('1 to 3 public HTTPS PDF URLs the model reads before drawing.'),
      videos: z.array(httpsUrl).min(1).max(1).optional().describe('1 public HTTPS MP4 or public YouTube URL the model watches before drawing.'),
      callback_url: httpsUrl.optional(),
      wait_until_done: z.boolean().default(true),
      timeout_seconds: z.number().int().min(15).max(600).default(180),
    },
    async (args) => {
      try {
        const fmt = args.background === 'transparent' ? 'png' : args.output_format;
        return await submit(client, {
          model: resolveModel(args.model),
          prompt: args.prompt,
          resolution: args.resolution,
          aspect_ratio: args.aspect_ratio,
          ...(fmt ? { output_format: fmt } : {}),
          ...(args.background ? { background: args.background } : {}),
          ...(args.documents?.length ? { documents: args.documents } : {}),
          ...(args.videos?.length ? { videos: args.videos } : {}),
          ...(args.callback_url ? { callback_url: args.callback_url } : {}),
        }, args.wait_until_done, args.timeout_seconds);
      } catch (e) { return errJson(e); }
    },
  );

  server.tool(
    'neon_banana_edit_image',
    'Edit or remix 1 to 14 reference images in 1K–8K with live BeatAPI nano-banana-3-beta (supports transparent background, PDF documents, and video grounding).',
    {
      prompt: z.string().min(1).max(5000),
      images: z.array(httpsUrl).min(1).max(14).describe('1 to 14 public HTTPS PNG/JPEG/WebP reference image URLs.'),
      model: z.string().optional(),
      resolution: resolutionEnum,
      aspect_ratio: ratioEnum,
      output_format: formatEnum,
      background: backgroundEnum,
      documents: z.array(httpsUrl).min(1).max(3).optional(),
      videos: z.array(httpsUrl).min(1).max(1).optional(),
      callback_url: httpsUrl.optional(),
      wait_until_done: z.boolean().default(true),
      timeout_seconds: z.number().int().min(15).max(600).default(180),
    },
    async (args) => {
      try {
        const fmt = args.background === 'transparent' ? 'png' : args.output_format;
        return await submit(client, {
          model: resolveModel(args.model),
          prompt: args.prompt,
          images: args.images,
          resolution: args.resolution,
          aspect_ratio: args.aspect_ratio,
          ...(fmt ? { output_format: fmt } : {}),
          ...(args.background ? { background: args.background } : {}),
          ...(args.documents?.length ? { documents: args.documents } : {}),
          ...(args.videos?.length ? { videos: args.videos } : {}),
          ...(args.callback_url ? { callback_url: args.callback_url } : {}),
        }, args.wait_until_done, args.timeout_seconds);
      } catch (e) { return errJson(e); }
    },
  );

  server.tool(
    'neon_banana_upscale_image',
    'Enlarge one image to 2K ($0.025), 4K ($0.035), or 8K ($0.05) without redrawing via live nano-banana-3-beta (upscale: true). Automatically omits prompt and aspect_ratio per BeatAPI OpenAPI contract.',
    {
      image_url: httpsUrl.describe('Public HTTPS PNG/JPEG/WebP image URL to enlarge.'),
      resolution: z.enum(['2K', '4K', '8K']).default('4K'),
      output_format: formatEnum.describe('png or jpeg (at 8K defaults to jpeg; send png for PNG).'),
      callback_url: httpsUrl.optional(),
      wait_until_done: z.boolean().default(true),
      timeout_seconds: z.number().int().min(15).max(600).default(180),
    },
    async (args) => {
      try {
        return await submit(client, {
          model: resolveModel(),
          images: [args.image_url],
          upscale: true,
          resolution: args.resolution,
          ...(args.output_format ? { output_format: args.output_format } : {}),
          ...(args.callback_url ? { callback_url: args.callback_url } : {}),
        }, args.wait_until_done, args.timeout_seconds);
      } catch (e) { return errJson(e); }
    },
  );

  server.tool(
    'neon_banana_split_layers',
    'Split one image into a background layer and transparent PNG foreground layers via live nano-banana-3-beta (layers: true; 1K or 2K PNG, optional prompt).',
    {
      image_url: httpsUrl.describe('Public HTTPS PNG/JPEG/WebP image URL to split into layers.'),
      prompt: z.string().min(1).max(5000).optional().describe('Optional instruction describing which elements to separate.'),
      resolution: z.enum(['1K', '2K']).default('2K'),
      callback_url: httpsUrl.optional(),
      wait_until_done: z.boolean().default(true),
      timeout_seconds: z.number().int().min(15).max(600).default(180),
    },
    async (args) => {
      try {
        return await submit(client, {
          model: resolveModel(),
          images: [args.image_url],
          layers: true,
          resolution: args.resolution,
          output_format: 'png',
          ...(args.prompt ? { prompt: args.prompt } : {}),
          ...(args.callback_url ? { callback_url: args.callback_url } : {}),
        }, args.wait_until_done, args.timeout_seconds);
      } catch (e) { return errJson(e); }
    },
  );

  server.tool(
    'neon_banana_get_task',
    'Check BeatAPI image task status and retrieve output URLs / layers by task_id.',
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
    'Inspect live BeatAPI nano-banana-3-beta specs and verified pricing ($0.025 1K/2K, $0.035 4K, $0.05 8K — up to 85% off Google). Works without an API key.',
    {},
    async () => okJson(MODEL_SPECS),
  );

  return server;
}
