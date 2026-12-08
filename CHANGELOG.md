# Changelog

All notable changes to **BeatAPI/neon-banana-mcp** are documented in this file.

## [1.1.0] - 2026-12-08

### Added
- Custom vector hero banner (`assets/banner.svg`) and model-specific production Prompt & Workflow Cookbook.
- Community standards suite (`CHANGELOG.md`, `CONTRIBUTING.md`, `SECURITY.md`).
- Cursor plugin manifest (`.cursor-plugin/plugin.json`) and expanded tool/troubleshooting documentation.

## [1.0.0] - 2026-12-08

### Added
- Initial release integrating **Neon Banana / Nano Banana 3** (default live BeatAPI route `nano-banana-2.1`) against `POST https://api.beatapi.io/v1/images/tasks`, `GET /v1/tasks/{task_id}`, and `POST /v1/files`.
- Automated GitHub Actions CI (`.github/workflows/ci.yml`) validating build and test suite on every push.
