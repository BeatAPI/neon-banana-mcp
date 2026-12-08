# Neon Banana API MCP Server (by BeatAPI)

[![Powered by BeatAPI](https://img.shields.io/badge/Powered%20by-BeatAPI-1258ff?style=flat-square)](https://beatapi.io/nano-banana-2-1-api)
[![MCP Compatible](https://img.shields.io/badge/MCP-1.0%20Compatible-22c55e?style=flat-square)](https://modelcontextprotocol.io)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)](LICENSE)

> **Watchlist Notice:** Neon Banana is an unconfirmed rumored image model with no public API route yet. This repository provides production-ready BeatAPI integrations running today on live **Nano Banana 2.1** (`nano-banana-2.1`) and **Nano Banana Pro** (`nano-banana-pro`), with a configurable `BEATAPI_MODEL` override for instant Day-0 migration.

Connect Claude Desktop, Claude Code, Cursor, Windsurf, Cline, or any Model Context Protocol (MCP) client directly to **BeatAPI's Neon Banana workflow** (`POST /v1/images/tasks`, default live model `nano-banana-2.1`).

- **Live Model Page & Playground:** [beatapi.io/nano-banana-2-1-api](https://beatapi.io/nano-banana-2-1-api)
- **All BeatAPI Models:** [beatapi.io/models](https://beatapi.io/models)
- **Get an API Key:** [beatapi.io/dashboard/api-keys](https://beatapi.io/dashboard/api-keys)

## Verified Live BeatAPI Pricing

| Tier | BeatAPI Rate | Notes |
| --- | --- | --- |
| `1K (nano-banana-2.1)` | **$0.016** / image | $0.016 per image |
| `2K (nano-banana-2.1)` | **$0.018** / image | $0.018 per image |
| `4K (nano-banana-2.1)` | **$0.035** / image | $0.035 per image |
| `4K (nano-banana-pro)` | **$0.044** / image | $0.044 per image (Pro tier) |

Failed or moderation-blocked jobs are refunded automatically on BeatAPI. Pay-as-you-go with one API key across every video, image, and audio model.

## Quick Start

### Claude Desktop / Cursor / Windsurf (`mcp.json`)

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

### Claude Code

```bash
claude mcp add neon-banana -e BEATAPI_API_KEY=sk-your-beatapi-key -- npx -y github:BeatAPI/neon-banana-mcp
```

### Local & Docker

```bash
git clone https://github.com/BeatAPI/neon-banana-mcp.git
cd neon-banana-mcp
npm install && npm test
BEATAPI_API_KEY=sk-your-key npm start       # stdio (default)
BEATAPI_API_KEY=sk-your-key npm run start:http  # Streamable HTTP at :8000/mcp
```

## Configuration

| Variable | Default | Purpose |
| --- | --- | --- |
| `BEATAPI_API_KEY` | *(required for generation)* | Bearer key from [beatapi.io/dashboard/api-keys](https://beatapi.io/dashboard/api-keys). `neon_banana_pricing_and_specs` works with no key. |
| `BEATAPI_MODEL` | `nano-banana-2.1` | Override target model slug at runtime for instant Day-0 upgrades (supported live models: `nano-banana-2.1`, `nano-banana-pro`, `nano-banana-2`). |
| `BEATAPI_BASE_URL` | `https://api.beatapi.io` | BeatAPI gateway base URL. |
| `MCP_TRANSPORT` | `stdio` | Set to `http` (or pass `--http`) for Streamable HTTP MCP. |

## Related BeatAPI Projects

- **Live BeatAPI Model Page:** [beatapi.io/nano-banana-2-1-api](https://beatapi.io/nano-banana-2-1-api)
- **Nano Banana Pro API:** [beatapi.io/nano-banana-pro-api](https://beatapi.io/nano-banana-pro-api)
- **BeatAPI Model Directory:** [beatapi.io/models](https://beatapi.io/models)
- **BeatAPI/awesome-nano-banana-3-prompts:** [github.com/BeatAPI/awesome-nano-banana-3-prompts](https://github.com/BeatAPI/awesome-nano-banana-3-prompts)
- **ComfyUI Custom Nodes:** [BeatAPI/neon-banana-comfyui](https://github.com/BeatAPI/neon-banana-comfyui)
- **n8n Community Node:** [BeatAPI/n8n-nodes-neon-banana](https://github.com/BeatAPI/n8n-nodes-neon-banana)
- **Python / Node / cURL Starter Kit:** [BeatAPI/neon-banana-api](https://github.com/BeatAPI/neon-banana-api)
- **BeatAPI CLI & SDK:** [BeatAPI/beatapi-cli](https://github.com/BeatAPI/beatapi-cli) · [BeatAPI/beatapi-skill](https://github.com/BeatAPI/beatapi-skill)

## License

MIT — see [LICENSE](LICENSE).
