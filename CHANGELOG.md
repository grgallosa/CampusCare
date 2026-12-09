# Changelog

All notable changes to this project are documented here.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

- ESLint and Prettier configuration.
- Vitest + Testing Library test suite.
- GitHub Actions CI workflow (lint, format check, test, build).
- `CONTRIBUTING.md` and this changelog.
- MIT license.

### Changed

- Moved the app from `campusit/` to the repository root.
- Rewrote the README with setup, usage, configuration, and troubleshooting.
- Expanded `.gitignore` for Node/Vite projects.
- Added package metadata, scripts, and a Node version pin.

### Removed

- Unused `recharts` dependency.
- Dead seed entries `CIT-2026-1040` and `CIT-2026-1041` from the AI sample map.

### Fixed

- `LIFE_IDX` was missing the `Triaged` status, so the lifecycle stepper fell back to `Assigned`.

## [0.1.0] - 2026-01-01

### Added

- Initial React + Vite prototype: Tier 0 chat, ticket lifecycle, agent workspace, SLA monitor, simulated RPA, RBAC, audit log, and governance pages.

[Unreleased]: https://github.com/grgallosa/CampusCare/compare/v0.1.0...HEAD
[0.1.0]: https://github.com/grgallosa/CampusCare/releases/tag/v0.1.0
