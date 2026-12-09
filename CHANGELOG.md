# Changelog

All notable changes to **BeatAPI/neon-banana-mcp** are documented in this file.

## [2.1.0] - 2026-12-09

### Live on BeatAPI (`nano-banana-3-beta` Production Contract & Verified Pricing)
- Switched default model to BeatAPI's verified live gateway slug **`nano-banana-3-beta`** (1K `$0.025`, 2K `$0.025` 50% off, 4K `$0.035` 69% off, **8K `$0.05` — 85% off Google’s `$0.3402` list**).
- Strictly aligned all request payloads with BeatAPI's live OpenAPI schema `NanoBanana3BetaImageRequest` (`additionalProperties: false`):
  - `background`: `auto` | `opaque` | `transparent` (lowercase; PNG alpha)
  - `upscale: true`: 2K/4K/8K content-preserving enlargement (automatically omits `prompt` and `aspect_ratio`)
  - `layers: true`: 1K/2K PNG background + transparent foreground layer split (`prompt` optional)
  - `documents`: 1–3 HTTPS PDF URLs; `videos`: 1 HTTPS MP4 or public YouTube URL
  - `resolution`: `1K` | `2K` | `4K` | `8K` (`output_format` defaults to `jpeg` at 8K; pass `png` for PNG)
- Updated Prompt Gallery references to **110+ source-linked cases** at [beatapi.io/nano-banana-3-prompts](https://beatapi.io/nano-banana-3-prompts).

## [2.0.0] - 2026-12-09

### Changed (Official Google Nano Banana 3 Launch Release)
- Transitioned from pre-release watchlist to official **Google Nano Banana 3** (`gemini-nano-banana-3`, launched Dec 8, 2026) targeting `nano-banana-3` by default on BeatAPI (with live `nano-banana-2.1` & `nano-banana-pro` selectable anytime).
- Added official Nano Banana 3 parameter support: `512`–`8K` & custom `<width>x<height>`, 14 preset aspect ratios, native `TRANSPARENT` PNG, layered editable `SVG_LAYERING` (`output_format: "svg"`), content-preserving `UPSCALE`, and pixel-locked `BASE_IMAGE` + `MASK` edits.
- Linked BeatAPI's newly launched **[66+ Nano Banana 3 Prompt Gallery](https://beatapi.io/nano-banana-3-prompts)** alongside **[beatapi.io/nano-banana-3-api](https://beatapi.io/nano-banana-3-api)** and **[beatapi.io/blog/what-is-nano-banana-3](https://beatapi.io/blog/what-is-nano-banana-3)**.
- Preserved all registry, Docker non-root, lockfile, and native-workflow hardening.

## [1.2.0] - 2026-12-08

### Updated
- Linked directly to BeatAPI's newly launched **[Nano Banana 3.0 API page](https://beatapi.io/nano-banana-3-api)** and deep-dive release guide **[What Is Nano Banana 3.0? Release Timeline, SDK 3.8.0 & Real Use Cases](https://beatapi.io/blog/what-is-nano-banana-3)**.
- Added verified `@google/genai` 3.8.0 & `google-genai` 3.8.0 capability matrix (512–8K & custom pixel sizes, native `TRANSPARENT` PNG, layered `SVG_LAYERING`, batch `UPSCALE`, and `BASE_IMAGE` + `MASK` edits).
- Refreshed hero SVG banner and GitHub repository homepage/topics.

## [1.1.0] - 2026-12-08

### Added
- Custom vector hero banner (`assets/banner.svg`) and model-specific production Prompt & Workflow Cookbook.
- Community standards suite (`CHANGELOG.md`, `CONTRIBUTING.md`, `SECURITY.md`).
- Cursor plugin manifest (`.cursor-plugin/plugin.json`) and expanded tool/troubleshooting documentation.

## [1.0.0] - 2026-12-08

### Added
- Initial release integrating **Neon Banana / Nano Banana 3.0** (default live BeatAPI route `nano-banana-2.1`) against `POST https://api.beatapi.io/v1/images/tasks`, `GET /v1/tasks/{task_id}`, and `POST /v1/files`.
- Automated GitHub Actions CI (`.github/workflows/ci.yml`) validating build and test suite on every push.
