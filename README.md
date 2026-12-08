<p align="center">
  <img src="assets/banner.svg" alt="Neon Banana / Nano Banana 3.0 MCP Server by BeatAPI" width="100%" />
</p>

# Neon Banana / Nano Banana 3.0 API MCP Server — Claude, Cursor & Windsurf (by BeatAPI)

[![CI](https://github.com/BeatAPI/neon-banana-mcp/actions/workflows/ci.yml/badge.svg)](https://github.com/BeatAPI/neon-banana-mcp/actions/workflows/ci.yml)
[![Release](https://img.shields.io/github/v/release/BeatAPI/neon-banana-mcp?style=flat-square&color=1258ff)](https://github.com/BeatAPI/neon-banana-mcp/releases)
[![Powered by BeatAPI](https://img.shields.io/badge/Powered%20by-BeatAPI-1258ff?style=flat-square)](https://beatapi.io/nano-banana-3-api)
[![MCP Compatible](https://img.shields.io/badge/MCP-1.0%20Compatible-22c55e?style=flat-square)](https://modelcontextprotocol.io)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)](LICENSE)

**[Connect to Hosted MCP](https://beatapi.io/mcp)** in a Streamable HTTP client with a private Bearer credential. Use the hosted discovery tools to inspect the live image model before generating. The local server below adds model-specific tools and offline pricing. [Client setup](https://docs.beatapi.io/integrations/mcp)

[Prompt examples on GitHub](https://github.com/BeatAPI/awesome-nano-banana-3-prompts) · [Upcoming BeatAPI prompt gallery](https://beatapi.io/nano-banana-3-prompts?utm_source=github&utm_medium=readme&utm_campaign=neon-banana-mcp)

> **Watchlist Notice:** **Neon Banana** is the pre-release codename spotted in Google Antigravity IDE for **[Nano Banana 3.0](https://beatapi.io/nano-banana-3-api)** (also tracked as `Gempix 3 Pro` / `GEMPIX 3`; see **[What Is Nano Banana 3.0? Release Timeline & SDK 3.8.0 Breakdown](https://beatapi.io/blog/what-is-nano-banana-3)**). While Nano Banana 3.0 is coming soon to BeatAPI (adding 512–8K & custom sizes, `TRANSPARENT` PNG, layered `SVG_LAYERING`, `UPSCALE`, and `BASE_IMAGE` + `MASK` edits verified in `google-genai` 3.8.0), this repository ships production-ready BeatAPI integrations running today on live **Nano Banana 2.1** (`nano-banana-2.1`) and **Nano Banana Pro** (`nano-banana-pro`), with `BEATAPI_MODEL` overridable on Day 0.

Production-ready **TypeScript Model Context Protocol (MCP) server** for **Neon Banana / Nano Banana 3.0** on BeatAPI (`POST /v1/images/tasks`, default live route `nano-banana-2.1`). Supports both **stdio** (Claude Desktop, Claude Code, Cursor, Windsurf, Cline, Glama) and **Streamable HTTP** (`/mcp`) with built-in `Idempotency-Key` protection, local file uploads via `POST /v1/files`, and zero-key offline pricing inspection.

- **Live Model Page & Playground:** [beatapi.io/nano-banana-3-api](https://beatapi.io/nano-banana-3-api)
- **Release Timeline & SDK 3.8.0 Guide:** [What Is Nano Banana 3.0? Release Timeline, SDK 3.8.0 & Real Use Cases](https://beatapi.io/blog/what-is-nano-banana-3)
- **All BeatAPI Models:** [beatapi.io/models](https://beatapi.io/models)
- **Get a BeatAPI API Key:** [beatapi.io/dashboard/api-keys](https://beatapi.io/dashboard/apikeys)

## Architecture

```mermaid
flowchart LR
  A["Claude / Cursor / Windsurf / Cline"] --> B["BeatAPI Neon Banana MCP Server"]
  B -->|"Optional local media"| C["POST /v1/files"]
  C -->|"Public HTTPS URL"| B
  B -->|"Idempotency-Key + model=nano-banana-2.1"| D["POST /v1/images/tasks"]
  D -->|"task_id"| E["Poll GET /v1/tasks/{id} or Webhook"]
  E -->|"succeeded"| F["PNG / JPEG Image URL + Usage Receipt"]
  E -->|"failed / moderated"| G["100% Automatic Refund"]
```

## Why Use BeatAPI for Neon Banana?

| Capability | BeatAPI (`nano-banana-2.1`) | Typical Third-Party Wrappers |
| --- | --- | --- |
| **Verified Pay-As-You-Go Rates** | 1K (nano-banana-2.1, live): **$0.016**/img · 2K (nano-banana-2.1, live): **$0.018**/img · 4K (nano-banana-2.1, live): **$0.035**/img | Often marked up or bundled into expiring credits |
| **Pricing Benchmark** | Flat per-image billing from $0.016/img (1K) to $0.035/img (4K) today; verified Nano Banana 3.0 rates publish at launch | Opaque credit multipliers |
| **Failed / Moderated Jobs** | **100% automatic refund** to balance | Frequently non-refundable |
| **Idempotency & Retries** | Native `Idempotency-Key` header prevents duplicate charges | Rare or manual |
| **Unified Multi-Model Gateway** | One Bearer key unlocks image, video, audio, and LLM routes on `api.beatapi.io` | Separate keys & schemas per vendor |
| **Zero-Code Day-0 Upgrade** | Override `BEATAPI_MODEL` when next-gen model ID ships | Hardcoded routes require rewrites |

## Verified Live BeatAPI Pricing

| Tier | BeatAPI Rate | Notes |
| --- | --- | --- |
| `1K (nano-banana-2.1, live)` | **$0.016** / image | $0.016 per image (up to 14 free refs) |
| `2K (nano-banana-2.1, live)` | **$0.018** / image | $0.018 per image (up to 14 free refs) |
| `4K (nano-banana-2.1, live)` | **$0.035** / image | $0.035 per image (up to 14 free refs) |
| `4K (nano-banana-pro, live)` | **$0.044** / image | $0.044 per image (Pro tier) |

Failed or moderation-blocked jobs are refunded automatically on BeatAPI. Pay-as-you-go with one Bearer API key across all video, image, audio, and LLM endpoints.

## Local MCP Tools & Resources

The file upload tool reads files on the machine running stdio. HTTP clients use public reference URLs and send their own Bearer credential with each request.

| Tool | BeatAPI Endpoint | Description |
| --- | --- | --- |
| `neon_banana_generate_image` | `POST /v1/images/tasks` | Generate 1K, 2K, or 4K PNG/JPEG images from text across 11 aspect ratios. |
| `neon_banana_edit_image` | `POST /v1/images/tasks` | Edit, relight, or remix 1 to 14 reference images in 1K–4K resolution. |
| `neon_banana_get_task` | `GET /v1/tasks/{task_id}` | Fetch task status, usage receipt, and final image URL (optional `wait_until_done`). |
| `neon_banana_upload_file` | `POST /v1/files` | Upload a local PNG/JPEG/WebP file (≤50 MB) and receive a public HTTPS URL. |
| `neon_banana_pricing_and_specs` | *(offline, zero-key)* | Inspect live BeatAPI `nano-banana-2.1` specs, watchlist status, and verified per-image rates. |

- **MCP Resource:** `neon-banana://specs` — machine-readable JSON contract, live model list, and pricing tiers.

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
npm install && npm test
BEATAPI_API_KEY=sk-your-key npm start            # stdio transport (default)
npm run start:http   # Streamable HTTP at http://localhost:8000/mcp
```

### 4. Docker (stdio & HTTP)

```bash
docker build -t beatapi-neon-banana-mcp .

# Stdio mode (Claude Desktop / Glama inspection)
docker run --rm -i -e BEATAPI_API_KEY="$BEATAPI_API_KEY" beatapi-neon-banana-mcp

# Streamable HTTP mode (remote gateways)
docker run --rm -p 127.0.0.1:8000:8000 -e MCP_TRANSPORT=http beatapi-neon-banana-mcp
```

## Example Agent Prompts

- *"Run `neon_banana_pricing_and_specs` to compare 1K, 2K, and 4K BeatAPI pricing before generating."*
- *"Generate a 2K 16:9 editorial product shot of matte titanium headphones on dark slate with `neon_banana_generate_image`."*
- *"Upload `./product.png` and `./background.png` via `neon_banana_upload_file`, then composite them with natural window shadows using `neon_banana_edit_image`."*
- *"Switch to `nano-banana-pro` for a 4K poster with crisp headline typography."*

## Neon Banana & Nano Banana 3.0 (Verified in `google-genai` 3.8.0)

Pre-release traces spotted in Google's Antigravity IDE (`Neon Banana`), copyright citation backend (`Gempix 3 Pro`), and Gemini Web (`GEMPIX 3`) all point to **[Nano Banana 3.0](https://beatapi.io/nano-banana-3-api)**. Read BeatAPI's full timeline and SDK 3.8.0 analysis in **[What Is Nano Banana 3.0?](https://beatapi.io/blog/what-is-nano-banana-3)** — covering **512–8K & custom pixel sizes**, **native `TRANSPARENT` PNG**, **layered editable `SVG_LAYERING`**, **batch `UPSCALE`**, and **`BASE_IMAGE` + `MASK` masked edits**.

## Production Prompt & Workflow Cookbook (Live NB 2.1 & Pro Today)

Built for **luminous editorial lighting, product compositing, and Day-0 Nano Banana 3.0 / Neon Banana migration** on top of live `nano-banana-2.1` and `nano-banana-pro`:

### Recipe 1: Specular Glass & Neon Editorial Product Shots
> *"Macro commercial photography of a translucent cobalt-and-amber glass speaker resting on wet black obsidian, crisp cyan rim lighting and subtle refraction caustics, phase-one medium format sharpness."*
- Tier: `model: "nano-banana-2.1"`, `resolution: "2K"`, `aspect_ratio: "4:5"` (**$0.018/image**).

### Recipe 2: Multi-Subject Scene Remixing (Up to 14 References)
- Combine character refs, lighting references, and environment plates in `images: [...]` while instructing exact relighting and color grading changes.

### Recipe 3: Zero-Code Day-0 Model Switch
- Pin `BEATAPI_MODEL` in your environment variables so the moment the official Nano Banana 3.0 gateway slug goes live on [beatapi.io/nano-banana-3-api](https://beatapi.io/nano-banana-3-api), your pipelines switch immediately without code edits.

## Raw BeatAPI REST Equivalent

```bash
curl -sS -X POST "https://api.beatapi.io/v1/images/tasks" \
  -H "Authorization: Bearer $BEATAPI_API_KEY" \
  -H "Content-Type: application/json" \
  -H "Idempotency-Key: $(uuidgen)" \
  -d '{
    "model": "nano-banana-2.1",
    "prompt": "Minimalist architectural studio photo of a cobalt glass decanter on travertine stone, morning sun.",
    "resolution": "1K",
    "aspect_ratio": "1:1",
    "output_format": "png"
  }'
```

## Configuration

| Environment Variable | Default | Purpose |
| --- | --- | --- |
| `BEATAPI_API_KEY` | *(required for generation)* | Bearer key from [beatapi.io/dashboard/api-keys](https://beatapi.io/dashboard/apikeys). `neon_banana_pricing_and_specs` works with no key. |
| `BEATAPI_MODEL` | `nano-banana-2.1` | Runtime model override for Day-0 switching (live options: `nano-banana-2.1`, `nano-banana-pro`, `nano-banana-2`). |
| `BEATAPI_BASE_URL` | `https://api.beatapi.io` | BeatAPI gateway base URL. |
| `MCP_TRANSPORT` | `stdio` | Set to `http` (or pass `--http`) to serve Streamable HTTP MCP at `/mcp`. |
| `PORT` | `8000` | HTTP port when running in Streamable HTTP mode. |

## Live Gateway Contract & Practical Notes

- **Gateway Base URL:** `https://api.beatapi.io`
- **Create Task Endpoint:** `POST /v1/images/tasks`
- **Task Status Endpoint:** `GET /v1/tasks/{task_id}`
- **Media Upload Endpoint:** `POST /v1/files` (raw binary body + exact `Content-Type` + explicit `Content-Length`)
- **Default Live Model:** `nano-banana-2.1` (selectable live models: `nano-banana-2.1`, `nano-banana-pro`, `nano-banana-2`)
- Neon Banana is the Google Antigravity IDE pre-release trace tied to **[Nano Banana 3.0](https://beatapi.io/nano-banana-3-api)** (`Gempix 3 Pro` / `google-genai` 3.8.0: 512–8K, `TRANSPARENT` PNG, `SVG_LAYERING`, `UPSCALE`, and `BASE_IMAGE` + `MASK` edits).
- Runs today on live `nano-banana-2.1` and `nano-banana-pro` via `POST /v1/images/tasks` with 1K–4K outputs and up to **14 reference images**.
- Set `BEATAPI_MODEL=<official-slug>` on launch day to switch without changing client code.

## Troubleshooting & HTTP Status Codes

| HTTP Status | Meaning | How to Fix |
| --- | --- | --- |
| `401 Unauthorized` | Missing or invalid `BEATAPI_API_KEY` | Generate or rotate your Bearer key at [beatapi.io/dashboard/api-keys](https://beatapi.io/dashboard/apikeys). |
| `402 Payment Required` | Insufficient USD balance for selected tier | Top up your BeatAPI balance; failed jobs are refunded automatically. |
| `413 / 415` | Upload file exceeds size limit or unsupported MIME | Keep images/audio ≤ 50 MB and videos ≤ 100 MB; send raw bytes with exact `Content-Type` & `Content-Length`. |
| `422 Unprocessable Entity` | Parameter outside live model contract | Verify resolution, aspect ratio, duration, and reference counts against the live model spec. |
| `429 Too Many Requests` | Short-term burst rate limit hit | Respect `Retry-After` and reuse the same `Idempotency-Key` when retrying safely. |
| `status: "failed"` | Upstream render or safety check failed | Inspect `task.error.message`; BeatAPI automatically refunds failed tasks. |

## Frequently Asked Questions (FAQ)

### 1. Is Neon Banana / Nano Banana 3.0 officially released yet?
No. Google (Nano Banana / Gemini Image family) has not launched a confirmed public `neon-banana` API endpoint yet. Rather than shipping fake placeholders, this MCP server runs today against BeatAPI’s live **`nano-banana-2.1`** production route and lets you switch on Day 0 via `BEATAPI_MODEL`.

### 2. How much does it cost to run Neon Banana via BeatAPI?
Nano Banana 3.0 (Neon Banana) pricing publishes at launch on beatapi.io/nano-banana-3-api. Live today — Nano Banana 2.1: 1K $0.016 · 2K $0.018 · 4K $0.035/img; Pro: $0.039–$0.044/img. There is no monthly seat subscription—you only pay for succeeded output images.

### 3. How do I switch models when a new Neon Banana model ID launches?
Set `BEATAPI_MODEL=<new-model-id>` (or pass the `model` parameter directly in your MCP server). Because BeatAPI normalizes `POST /v1/images/tasks` and `GET /v1/tasks/{task_id}`, your integration keeps working without rewriting request or polling logic.

### 4. Does this support multi-image editing and 4K output?
Yes. Live `nano-banana-2.1` supports text-to-image and multi-image editing with up to **14 reference images** at **1K, 2K, and 4K** in PNG or JPEG format.

### 5. Do I get charged if a generation fails or hits content moderation?
No. BeatAPI automatically refunds 100% of the task charge when a job ends in `failed` or `canceled` status, and every `POST` request includes an `Idempotency-Key` to prevent duplicate billing on network retries.

### 6. Can I inspect pricing and specs before adding a BeatAPI API key?
Yes. The MCP server starts cleanly with no API key configured (passing Glama and local MCP inspection), and the read-only `neon_banana_pricing_and_specs` tool works offline without credentials.

## Testing

```bash
npm test
```

Runs strict TypeScript compilation (`tsc`) plus an end-to-end stdio JSON-RPC integration test (`initialize`, `tools/list`, and zero-key `neon_banana_pricing_and_specs`).

## Related BeatAPI Projects

- **Live BeatAPI Model Page & Playground:** [beatapi.io/nano-banana-3-api](https://beatapi.io/nano-banana-3-api)
- **What Is Nano Banana 3.0? (Neon Banana & SDK 3.8.0 Guide):** [beatapi.io/blog/what-is-nano-banana-3](https://beatapi.io/blog/what-is-nano-banana-3)
- **Live Nano Banana 2.1 API ($0.016/img):** [beatapi.io/nano-banana-2-1-api](https://beatapi.io/nano-banana-2-1-api)
- **Live Nano Banana Pro API ($0.039/img):** [beatapi.io/nano-banana-pro-api](https://beatapi.io/nano-banana-pro-api)
- **BeatAPI/awesome-nano-banana-3-prompts:** [github.com/BeatAPI/awesome-nano-banana-3-prompts](https://github.com/BeatAPI/awesome-nano-banana-3-prompts)
- **All BeatAPI Models:** [beatapi.io/models](https://beatapi.io/models)
- **ComfyUI Custom Nodes:** [BeatAPI/neon-banana-comfyui](https://github.com/BeatAPI/neon-banana-comfyui)
- **n8n Community Node:** [BeatAPI/n8n-nodes-neon-banana](https://github.com/BeatAPI/n8n-nodes-neon-banana)
- **Python / Node.js / cURL Starter Kit:** [BeatAPI/neon-banana-api](https://github.com/BeatAPI/neon-banana-api)
- **BeatAPI CLI & Agent Skill:** [BeatAPI/beatapi-cli](https://github.com/BeatAPI/beatapi-cli) · [BeatAPI/beatapi-skill](https://github.com/BeatAPI/beatapi-skill)

## License

MIT — see [LICENSE](LICENSE).
