export const SERVER_NAME = "beatapi-neon-banana-mcp";
export const SERVER_VERSION = '1.1.0';
export const DEFAULT_BASE_URL = 'https://api.beatapi.io';
export const DEFAULT_MODEL = "nano-banana-2.1";
export const MODEL_ENDPOINT = "/v1/images/tasks";
export const LIVE_PAGE_URL = "https://beatapi.io/nano-banana-2-1-api";

export const MODEL_SPECS = {
  "displayName": "Neon Banana",
  "status": "watchlist",
  "watchlistNote": "Neon Banana is an unconfirmed rumored image model with no public API route yet. This repository provides production-ready BeatAPI integrations running today on live **Nano Banana 2.1** (`nano-banana-2.1`) and **Nano Banana Pro** (`nano-banana-pro`), with a configurable `BEATAPI_MODEL` override for instant Day-0 migration.",
  "maker": "Google (Nano Banana / Gemini Image family)",
  "defaultModel": "nano-banana-2.1",
  "supportedLiveModels": [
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
    "4K"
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
    "auto"
  ],
  "maxReferenceImages": 14,
  "pricingSummary": "Live Nano Banana 2.1 on BeatAPI: 1K $0.016/img · 2K $0.018/img · 4K $0.035/img; Pro: 1K/2K $0.039 · 4K $0.044",
  "pricingTable": [
    {
      "tier": "1K (nano-banana-2.1)",
      "rate": 0.016,
      "note": "$0.016 per image"
    },
    {
      "tier": "2K (nano-banana-2.1)",
      "rate": 0.018,
      "note": "$0.018 per image"
    },
    {
      "tier": "4K (nano-banana-2.1)",
      "rate": 0.035,
      "note": "$0.035 per image"
    },
    {
      "tier": "4K (nano-banana-pro)",
      "rate": 0.044,
      "note": "$0.044 per image (Pro tier)"
    }
  ],
  "livePageUrl": "https://beatapi.io/nano-banana-2-1-api",
  "modelsDirectoryUrl": "https://beatapi.io/models",
  "apiKeysUrl": "https://beatapi.io/dashboard/api-keys"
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
