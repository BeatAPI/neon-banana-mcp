export const SERVER_NAME = "beatapi-neon-banana-mcp";
export const SERVER_VERSION = "2.1.0";
export const DEFAULT_BASE_URL = 'https://api.beatapi.io';
export const DEFAULT_MODEL = "nano-banana-3-beta";
export const MODEL_ENDPOINT = '/v1/images/tasks';
export const LIVE_PAGE_URL = 'https://beatapi.io/nano-banana-3-api';

export const MODEL_SPECS = {
  "displayName": "Neon Banana",
  "status": "live",
  "maker": "Google (Gemini Image / Nano Banana 3)",
  "defaultModel": "nano-banana-3-beta",
  "supportedModels": [
    "nano-banana-3-beta",
    "nano-banana-2.1",
    "nano-banana-pro",
    "nano-banana-2"
  ],
  "endpoint": "POST /v1/images/tasks",
  "pollEndpoint": "GET /v1/tasks/{task_id}",
  "uploadEndpoint": "POST /v1/files",
  "resolutions": [
    "1K",
    "2K",
    "4K",
    "8K"
  ],
  "aspectRatios": [
    "1:1",
    "1:4",
    "1:8",
    "2:3",
    "3:2",
    "3:4",
    "4:1",
    "4:3",
    "4:5",
    "5:4",
    "8:1",
    "9:16",
    "16:9",
    "21:9",
    "auto"
  ],
  "outputFormats": [
    "png",
    "jpeg"
  ],
  "backgroundModes": [
    "auto",
    "opaque",
    "transparent"
  ],
  "specialModes": {
    "upscale": "upscale: true with 1 image in images, resolution 2K|4K|8K, no prompt, no aspect_ratio",
    "layers": "layers: true with 1 image in images, optional prompt, resolution 1K|2K, output_format png",
    "documents": "1 to 3 public HTTPS PDF URLs",
    "videos": "1 public HTTPS MP4 or YouTube URL"
  },
  "maxReferenceImages": 14,
  "pricingSummary": "Verified live BeatAPI `nano-banana-3-beta` rates: 1K $0.025 (26% off) · 2K $0.025 (50% off) · 4K $0.035 (69% off) · 8K $0.05 (85% off Google’s $0.3402 list)",
  "pricingTable": [
    {
      "tier": "1K (nano-banana-3-beta)",
      "rate": 0.025,
      "note": "26% off Google list ($0.0336/img)"
    },
    {
      "tier": "2K (nano-banana-3-beta)",
      "rate": 0.025,
      "note": "50% off Google list ($0.0504/img)"
    },
    {
      "tier": "4K (nano-banana-3-beta)",
      "rate": 0.035,
      "note": "69% off Google list ($0.1130/img)"
    },
    {
      "tier": "8K (nano-banana-3-beta)",
      "rate": 0.05,
      "note": "85% off Google list ($0.3402/img · defaults to jpeg)"
    }
  ],
  "livePageUrl": "https://beatapi.io/nano-banana-3-api",
  "promptGalleryUrl": "https://beatapi.io/nano-banana-3-prompts",
  "launchGuideUrl": "https://beatapi.io/blog/what-is-nano-banana-3",
  "modelsDirectoryUrl": "https://beatapi.io/models",
  "apiKeysUrl": "https://beatapi.io/dashboard/apikeys"
} as const;

export function resolveBaseUrl(override?: string): string {
  return (override ?? process.env.BEATAPI_BASE_URL ?? DEFAULT_BASE_URL).trim().replace(/\/+$/, '');
}

export function resolveApiKey(override?: string): string | undefined {
  const val = (override ?? process.env.BEATAPI_API_KEY ?? '').trim();
  return val.length > 0 ? val : undefined;
}

export function resolveModel(explicit?: string): string {
  const val = (explicit ?? process.env.BEATAPI_MODEL ?? DEFAULT_MODEL).trim();
  return val.length > 0 ? val : DEFAULT_MODEL;
}
