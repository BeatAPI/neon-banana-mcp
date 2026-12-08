# Changelog

All notable changes to **BeatAPI/neon-banana-mcp** are documented in this file.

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
