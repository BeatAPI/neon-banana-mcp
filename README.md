<p align="center">
  <img src="assets/banner.svg" alt="Neon Banana (Nano Banana 3.0) MCP Server by BeatAPI" width="100%" />
</p>

# Neon Banana (Nano Banana 3.0) API MCP Server — Claude, Cursor & Windsurf (by BeatAPI)

[![CI](https://github.com/BeatAPI/neon-banana-mcp/actions/workflows/ci.yml/badge.svg)](https://github.com/BeatAPI/neon-banana-mcp/actions/workflows/ci.yml)
[![Release](https://img.shields.io/github/v/release/BeatAPI/neon-banana-mcp?style=flat-square&color=1258ff)](https://github.com/BeatAPI/neon-banana-mcp/releases)
[![Powered by BeatAPI](https://img.shields.io/badge/Powered%20by-BeatAPI-1258ff?style=flat-square)](https://beatapi.io/nano-banana-3-api)
[![MCP Compatible](https://img.shields.io/badge/MCP-1.0%20Compatible-22c55e?style=flat-square)](https://modelcontextprotocol.io)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)](LICENSE)

**[Connect to Hosted MCP](https://beatapi.io/mcp)** in any Streamable HTTP client with a private Bearer credential, or run this local TypeScript MCP server for model-specific **Nano Banana 3** tools and offline pricing inspection. [Client setup guide](https://docs.beatapi.io/integrations/mcp)

> **Official Release:** **Launched Dec 8, 2026:** **Neon Banana** (Google Antigravity IDE codename) officially launched as **Nano Banana 3** (`gemini-nano-banana-3`) with native **transparent PNG backgrounds**, **layer decomposition & editable layered SVG**, **pixel-locked masked edits**, **precision HEX color & font control**, and **up to 8K upscaling**. BeatAPI is rolling out live `nano-banana-3` on **[beatapi.io/nano-banana-3-api](https://beatapi.io/nano-banana-3-api)** alongside live `nano-banana-2.1` and `nano-banana-pro`.

Production-ready **TypeScript Model Context Protocol (MCP) server** for **Neon Banana (Nano Banana 3.0)** (`gemini-nano-banana-3`) on BeatAPI (`POST /v1/images/tasks`, default model `nano-banana-3`). Supports **512–8K & custom pixel sizes**, **native `TRANSPARENT` PNG**, **layer decomposition & editable `SVG_LAYERING`**, **pixel-locked `BASE_IMAGE` + `MASK` editing**, and **precision HEX color & font controls** across both **stdio** and **Streamable HTTP** (`/mcp`).

- **Nano Banana 3.0 API Page:** [beatapi.io/nano-banana-3-api](https://beatapi.io/nano-banana-3-api)
- **66+ Source-Attributed Prompt Gallery (EN/ZH/JA):** [beatapi.io/nano-banana-3-prompts](https://beatapi.io/nano-banana-3-prompts?utm_source=github&utm_medium=readme&utm_campaign=neon-banana-mcp) · [BeatAPI/awesome-nano-banana-3-prompts](https://github.com/BeatAPI/awesome-nano-banana-3-prompts)
- **Official Launch & SDK 3.8.0 Breakdown:** [What Is Nano Banana 3.0? Release Timeline, SDK 3.8.0 & Real Use Cases](https://beatapi.io/blog/what-is-nano-banana-3)
- **All BeatAPI Models:** [beatapi.io/models](https://beatapi.io/models)
- **Get a BeatAPI API Key:** [beatapi.io/dashboard/apikeys](https://beatapi.io/dashboard/apikeys)

## Architecture

```mermaid
flowchart LR
  A["Claude / Cursor / Windsurf / Cline"] --> B["BeatAPI Neon Banana MCP Server"]
  B -->|"Optional local media"| C["POST /v1/files"]
  C -->|"Public HTTPS URL"| B
  B -->|"Idempotency-Key + model=nano-banana-3"| D["POST /v1/images/tasks"]
  D -->|"task_id"| E["Poll GET /v1/tasks/{id} or Webhook"]
  E -->|"succeeded"| F["PNG / JPEG Image URL + Usage Receipt"]
  E -->|"failed / moderated"| G["100% Automatic Refund"]
```

## Why Use BeatAPI for Neon Banana?

| Capability | BeatAPI (`nano-banana-3`) | Typical Third-Party Wrappers |
| --- | --- | --- |
| **Verified Pay-As-You-Go Rates** | 1K (nano-banana-2.1 live): **$0.016**/img · 2K (nano-banana-2.1 live): **$0.018**/img · 4K (nano-banana-2.1 live): **$0.035**/img | Often marked up or bundled into expiring credits |
| **Pricing Benchmark** | Google official list: standard 1K–4K from $0.0336/img & 8K $0.3402/img · BeatAPI pay-as-you-go with automatic refunds | Opaque credit multipliers |
| **Failed / Moderated Jobs** | **100% automatic refund** to balance | Frequently non-refundable |
| **Idempotency & Retries** | Native `Idempotency-Key` header prevents duplicate charges | Rare or manual |
| **Unified Multi-Model Gateway** | One Bearer key unlocks image, video, audio, and LLM routes on `api.beatapi.io` | Separate keys & schemas per vendor |
| **Zero-Code Day-0 Upgrade** | Override `BEATAPI_MODEL` when next-gen model ID ships | Hardcoded routes require rewrites |

## Pricing & Reference Rates

| Tier | Rate | Notes |
| --- | --- | --- |
| `1K (nano-banana-2.1 live)` | **$0.016** / image | $0.016/img on BeatAPI (vs $0.0336 Google list) |
| `2K (nano-banana-2.1 live)` | **$0.018** / image | $0.018/img on BeatAPI (up to 14 free refs) |
| `4K (nano-banana-2.1 live)` | **$0.035** / image | $0.035/img on BeatAPI |
| `1K–4K (Google NB 3 list)` | **$0.0336** / image | Google official standard list (BeatAPI NB 3 rollout in progress) |
| `8K (Google NB 3 list)` | **$0.3402** / image | Google official 8K list (BeatAPI NB 3 rollout in progress) |

Failed or moderation-blocked jobs are refunded automatically on BeatAPI. Pay-as-you-go with one Bearer API key across all image, video, audio, and LLM endpoints.

## Local MCP Tools & Resources

The file upload tool reads files on the machine running stdio. HTTP clients pass public HTTPS URLs and send their own Bearer credential with each request (local filesystem uploads are disabled in HTTP mode).

| Tool | BeatAPI Endpoint | Description |
| --- | --- | --- |
| `neon_banana_generate_image` | `POST /v1/images/tasks` | Generate 512–8K / custom-pixel images, native `TRANSPARENT` PNGs, or layered editable SVGs (`SVG_LAYERING`) across 14 aspect ratios. |
| `neon_banana_edit_image` | `POST /v1/images/tasks` | Edit, pixel-mask (`mask_url`), upscale (`UPSCALE`), or remix 1 to 14 reference images. |
| `neon_banana_get_task` | `GET /v1/tasks/{task_id}` | Fetch task status, usage receipt, and final image/SVG URL (optional `wait_until_done`). |
| `neon_banana_upload_file` | `POST /v1/files` | Upload a local PNG/JPEG/WebP image or mask (≤50 MB) in stdio mode and receive a public HTTPS URL. |
| `neon_banana_pricing_and_specs` | *(offline, zero-key)* | Inspect official Nano Banana 3 specs, BeatAPI model routing, and pricing with no key required. |

- **MCP Resource:** `neon-banana://specs` — machine-readable JSON contract, model list, and pricing tiers.

## Quick Start

### 1. Claude Desktop / Cursor / Windsurf / Cline (`mcp.json`)

```json
{
  "mcpServers": {
    "neon-banana": {
      "command": "npx",
      "args": ["-y", "github:BeatAPI/neon-banana-mcp"],
      "env": {
        "BEATAPI_API_KEY": "sk-your-beatapi-key"
      }
    }
  }
}
```

### 2. Claude Code CLI

```bash
claude mcp add neon-banana -e BEATAPI_API_KEY=sk-your-beatapi-key -- npx -y github:BeatAPI/neon-banana-mcp
```

### 3. Run Locally from Source (stdio & Streamable HTTP)

```bash
git clone https://github.com/BeatAPI/neon-banana-mcp.git
cd neon-banana-mcp
npm ci && npm test
BEATAPI_API_KEY=sk-your-key npm start   # stdio transport (default)
npm run start:http                      # Streamable HTTP at http://127.0.0.1:8000/mcp
```

### 4. Docker (Non-Root stdio & HTTP)

```bash
docker build -t beatapi-neon-banana-mcp .

# Stdio mode (Claude Desktop / Glama inspection)
docker run --rm -i -e BEATAPI_API_KEY="$BEATAPI_API_KEY" beatapi-neon-banana-mcp

# Streamable HTTP mode (clients pass Authorization: Bearer sk-...)
docker run --rm -p 127.0.0.1:8000:8000 -e MCP_TRANSPORT=http beatapi-neon-banana-mcp
```

## Example Agent Prompts

- *"Generate a 2K transparent PNG cutout of a matte ceramic pour-over kettle using `neon_banana_generate_image` with `background: "TRANSPARENT"`."*
- *"Export a layered editable SVG launch badge in brand colors `#1258FF` and `#0A1628` with live headline text set in Inter Bold via `task: "SVG_LAYERING"`."*
- *"Upload `./shoe.png` and `./sole-mask.png` with `neon_banana_upload_file`, then recolor only the masked outsole to `#F59E0B` using `neon_banana_edit_image`."*
- *"Run `neon_banana_pricing_and_specs` to compare Nano Banana 3, Nano Banana 2.1 ($0.016/img), and Nano Banana Pro before batch generating."*

## Neon Banana Officially Launched as Google Nano Banana 3 (Dec 8, 2026)

**Neon Banana** (the pre-release codename spotted in Google Antigravity IDE alongside `Gempix 3 Pro` / `GEMPIX 3`) officially launched on December 8, 2026 as **Google Nano Banana 3** (`gemini-nano-banana-3`). Visit **[beatapi.io/nano-banana-3-api](https://beatapi.io/nano-banana-3-api)**, explore **[66+ verified Nano Banana 3 prompts](https://beatapi.io/nano-banana-3-prompts)**, and read **[What Is Nano Banana 3.0?](https://beatapi.io/blog/what-is-nano-banana-3)**.

## Production Prompt & Workflow Cookbook (Neon Banana / Nano Banana 3)

### Recipe 1: Transparent Glass & Neon Studio Cutouts (`TRANSPARENT` PNG)
> *"Macro commercial cutout of a translucent cobalt-and-amber glass speaker with crisp #22D3EE rim glow and refraction caustics, rendered on a clean transparent background for layered web hero composition."*
- Params: `model: "nano-banana-3"`, `resolution: "2K"`, `output_format: "png"`, `background: "TRANSPARENT"`.

### Recipe 2: Layered Vector UI & Icon Packs (`SVG_LAYERING`)
> *"Isometric neon-accented developer badge set in exact #14B8A6 and #EAB308 palette, clean vector strokes and live editable title text set in Space Grotesk."*
- Params: `model: "nano-banana-3"`, `task: "SVG_LAYERING"`, `output_format: "svg"`.

### Recipe 3: Seamless Model Switching Across the Nano Banana Family
- Defaults to `nano-banana-3`; override `BEATAPI_MODEL` in your environment variables to call live `nano-banana-2.1` (**$0.016/img**) or `nano-banana-pro` (**$0.039/img**) anytime on the same BeatAPI key.

## Raw BeatAPI REST Equivalent

```bash
curl -sS -X POST "https://api.beatapi.io/v1/images/tasks" \
  -H "Authorization: Bearer $BEATAPI_API_KEY" \
  -H "Content-Type: application/json" \
  -H "Idempotency-Key: $(uuidgen)" \
  -d '{
    "model": "nano-banana-3",
    "prompt": "Studio cutout of a frosted emerald glass serum bottle, crisp specular highlights, isolated on transparent background.",
    "resolution": "2K",
    "aspect_ratio": "1:1",
    "output_format": "png",
    "background": "TRANSPARENT"
  }'
```

## Configuration

| Environment Variable | Default | Purpose |
| --- | --- | --- |
| `BEATAPI_API_KEY` | *(required for generation)* | Bearer key from [beatapi.io/dashboard/apikeys](https://beatapi.io/dashboard/apikeys). `neon_banana_pricing_and_specs` works with no key. |
| `BEATAPI_MODEL` | `nano-banana-3` | Override target model at runtime (`nano-banana-3`, `nano-banana-2.1`, `nano-banana-pro`, `nano-banana-2`). |
| `BEATAPI_BASE_URL` | `https://api.beatapi.io` | BeatAPI gateway base URL. |
| `MCP_TRANSPORT` | `stdio` | Set to `http` (or pass `--http`) to serve Streamable HTTP MCP at `/mcp`. |
| `PORT` | `8000` | HTTP port when running in Streamable HTTP mode. |

## Live Gateway Contract & Practical Notes

- **Gateway Base URL:** `https://api.beatapi.io`
- **Create Task Endpoint:** `POST /v1/images/tasks`
- **Task Status Endpoint:** `GET /v1/tasks/{task_id}`
- **Media Upload Endpoint:** `POST /v1/files` (raw binary body + exact `Content-Type` + explicit `Content-Length`)
- **Default Live Model:** `nano-banana-3` (selectable live models: `nano-banana-3`, `nano-banana-2.1`, `nano-banana-pro`, `nano-banana-2`)
- **Neon Banana** shipped officially on Dec 8, 2026 as Google **Nano Banana 3** (`gemini-nano-banana-3`): 512–8K & custom `<width>x<height>`, native `TRANSPARENT` PNG, layered editable `SVG_LAYERING`, pixel-locked `BASE_IMAGE` + `MASK` edits, HEX color & font controls, and `UPSCALE`.
- Defaults to `nano-banana-3` on BeatAPI `POST /v1/images/tasks`; select `nano-banana-2.1` ($0.016/img) or `nano-banana-pro` ($0.039/img) anytime via `BEATAPI_MODEL`.
- Contract rules: `TRANSPARENT` requires PNG output, and custom `<width>x<height>` cannot be combined with `aspect_ratio`.

## Troubleshooting & HTTP Status Codes

| HTTP Status | Meaning | How to Fix |
| --- | --- | --- |
| `401 Unauthorized` | Missing or invalid `BEATAPI_API_KEY` | Generate or rotate your Bearer key at [beatapi.io/dashboard/apikeys](https://beatapi.io/dashboard/apikeys). |
| `402 Payment Required` | Insufficient USD balance for selected tier | Top up your BeatAPI balance; failed jobs are refunded automatically. |
| `413 / 415` | Upload file exceeds size limit or unsupported MIME | Keep images/audio ≤ 50 MB and videos ≤ 100 MB; send raw bytes with exact `Content-Type` & `Content-Length`. |
| `422 Unprocessable Entity` | Parameter outside live model contract | Verify resolution, aspect ratio, duration, and reference counts against the live model spec. |
| `429 Too Many Requests` | Short-term burst rate limit hit | Respect `Retry-After` and reuse the same `Idempotency-Key` when retrying safely. |
| `status: "failed"` | Upstream render or safety check failed | Inspect `task.error.message`; BeatAPI automatically refunds failed tasks. |

## Frequently Asked Questions (FAQ)

### 1. Is Neon Banana officially launched and available on BeatAPI?
Yes. **Neon Banana** was Google Antigravity IDE’s pre-release codename for **Nano Banana 3** (`gemini-nano-banana-3`), which Google officially launched on December 8, 2026. BeatAPI is rolling out live `nano-banana-3` access at [beatapi.io/nano-banana-3-api](https://beatapi.io/nano-banana-3-api), while live `nano-banana-2.1` and `nano-banana-pro` remain selectable on the exact same endpoint.

### 2. How much does it cost to run Neon Banana via BeatAPI?
Google official Nano Banana 3 (Neon Banana) list: standard 1K–4K from $0.0336/img · 8K $0.3402/img; BeatAPI verified NB 3 retail rates publish on beatapi.io/nano-banana-3-api (live NB 2.1: $0.016–$0.035/img). There is no monthly seat subscription—you only pay for succeeded output images.

### 3. How do I switch between `nano-banana-3`, `nano-banana-2.1`, and `nano-banana-pro`?
Pass the `model` parameter or set `BEATAPI_MODEL` (default `nano-banana-3`; live fallbacks `nano-banana-2.1` at $0.016/img and `nano-banana-pro` at $0.039/img). All variants share BeatAPI's exact same `POST /v1/images/tasks` and `GET /v1/tasks/{task_id}` contract.

### 4. Does Nano Banana 3 support transparent PNGs, layered SVG, masked edits, and 8K?
Yes. Official Nano Banana 3 (`gemini-nano-banana-3`) supports **native `TRANSPARENT` PNG cutouts**, **layer decomposition & editable `SVG_LAYERING` with live text**, **pixel-locked `BASE_IMAGE` + `MASK` editing**, **exact HEX colors & font naming**, and **512–8K / custom `<width>x<height>` outputs** alongside up to 14 reference images.

### 5. Do I get charged if a generation fails or hits content moderation?
No. BeatAPI automatically refunds 100% of the task charge when a job ends in `failed` or `canceled` status, and every `POST` request includes an `Idempotency-Key` to prevent duplicate billing on network retries.

### 6. Can I inspect pricing and specs before adding a BeatAPI API key?
Yes. The MCP server starts cleanly with no API key configured (passing Glama and local MCP inspection), and the read-only `neon_banana_pricing_and_specs` tool works offline without credentials.

## Testing

```bash
npm test
```

Runs strict TypeScript compilation (`tsc`) plus an end-to-end stdio JSON-RPC integration test (`initialize`, `tools/list`, and zero-key `neon_banana_pricing_and_specs`). CI also builds the non-root Docker image and probes `GET /health`.

## Related BeatAPI Projects

- **Live BeatAPI Model Page & Playground:** [beatapi.io/nano-banana-3-api](https://beatapi.io/nano-banana-3-api)
- **66+ Nano Banana 3 Prompt Gallery (EN/ZH/JA):** [beatapi.io/nano-banana-3-prompts](https://beatapi.io/nano-banana-3-prompts)
- **Nano Banana 3.0 Launch & Neon Banana Timeline:** [beatapi.io/blog/what-is-nano-banana-3](https://beatapi.io/blog/what-is-nano-banana-3)
- **Nano Banana 2.1 API ($0.016/img):** [beatapi.io/nano-banana-2-1-api](https://beatapi.io/nano-banana-2-1-api)
- **Nano Banana Pro API ($0.039/img):** [beatapi.io/nano-banana-pro-api](https://beatapi.io/nano-banana-pro-api)
- **BeatAPI/awesome-nano-banana-3-prompts:** [github.com/BeatAPI/awesome-nano-banana-3-prompts](https://github.com/BeatAPI/awesome-nano-banana-3-prompts)
- **All BeatAPI Models:** [beatapi.io/models](https://beatapi.io/models)
- **ComfyUI Custom Nodes:** [BeatAPI/neon-banana-comfyui](https://github.com/BeatAPI/neon-banana-comfyui)
- **n8n Community Node:** [BeatAPI/n8n-nodes-neon-banana](https://github.com/BeatAPI/n8n-nodes-neon-banana)
- **Python / Node.js / cURL Starter Kit:** [BeatAPI/neon-banana-api](https://github.com/BeatAPI/neon-banana-api)
- **BeatAPI CLI & Agent Skill:** [BeatAPI/beatapi-cli](https://github.com/BeatAPI/beatapi-cli) · [BeatAPI/beatapi-skill](https://github.com/BeatAPI/beatapi-skill)

## License

MIT — see [LICENSE](LICENSE).
