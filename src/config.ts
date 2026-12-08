export const SERVER_NAME = "beatapi-neon-banana-mcp";
export const SERVER_VERSION = '2.0.0';
export const DEFAULT_BASE_URL = 'https://api.beatapi.io';
export const DEFAULT_MODEL = 'nano-banana-3';
export const MODEL_ENDPOINT = '/v1/images/tasks';
export const LIVE_PAGE_URL = 'https://beatapi.io/nano-banana-3-api';

export const MODEL_SPECS = {
  "displayName": "Neon Banana",
  "status": "live",
  "officialGoogleModelId": "gemini-nano-banana-3",
  "launchDate": "2026-12-08",
  "maker": "Google (Gemini Image / Nano Banana 3)",
  "defaultModel": "nano-banana-3",
  "supportedModels": [
    "nano-banana-3",
    "nano-banana-2.1",
    "nano-banana-pro",
    "nano-banana-2"
  ],
  "endpoint": "POST /v1/images/tasks",
  "pollEndpoint": "GET /v1/tasks/{task_id}",
  "uploadEndpoint": "POST /v1/files",
  "resolutions": [
    "512",
    "1K",
    "2K",
    "4K",
    "8K"
  ],
  "aspectRatios": [
    "1:1",
    "2:3",
    "3:2",
    "3:4",
    "4:3",
    "4:5",
    "5:4",
    "9:16",
    "16:9",
    "21:9",
    "1:4",
    "4:1",
    "1:8",
    "8:1",
    "auto"
  ],
  "outputFormats": [
    "png",
    "jpeg",
    "svg"
  ],
  "backgroundModes": [
    "AUTO",
    "TRANSPARENT",
    "OPAQUE"
  ],
  "dedicatedTasks": [
    "UPSCALE",
    "SVG_LAYERING"
  ],
  "maxReferenceImages": 14,
  "pricingSummary": "Google official Nano Banana 3 (Neon Banana) list: standard 1K–4K from $0.0336/img · 8K $0.3402/img; BeatAPI verified NB 3 retail rates publish on beatapi.io/nano-banana-3-api (live NB 2.1: $0.016–$0.035/img)",
  "pricingTable": [
    {
      "tier": "1K (nano-banana-2.1 live)",
      "rate": 0.016,
      "note": "$0.016/img on BeatAPI (vs $0.0336 Google list)"
    },
    {
      "tier": "2K (nano-banana-2.1 live)",
      "rate": 0.018,
      "note": "$0.018/img on BeatAPI (up to 14 free refs)"
    },
    {
      "tier": "4K (nano-banana-2.1 live)",
      "rate": 0.035,
      "note": "$0.035/img on BeatAPI"
    },
    {
      "tier": "1K–4K (Google NB 3 list)",
      "rate": 0.0336,
      "note": "Google official standard list (BeatAPI NB 3 rollout in progress)"
    },
    {
      "tier": "8K (Google NB 3 list)",
      "rate": 0.3402,
      "note": "Google official 8K list (BeatAPI NB 3 rollout in progress)"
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
