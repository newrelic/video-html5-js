## [5.0.3](https://github.com/newrelic/video-html5-js/compare/v5.0.2...v5.0.3) (2026-12-07)
- **Bug fix: release hardening (#85)**

## [5.0.2](https://github.com/newrelic/video-html5-js/compare/v5.0.1...v5.0.2) (2026-10-30)

### Changed

- **Video Core:** Updated the bundled `@newrelic/video-core` dependency to v5.1.1 and pinned it to this exact version (previously `^5.0.1`), so every build uses the same core release.
- **Dependency pinning:** `dependencies` and `devDependencies` are now pinned to the exact versions already resolved in `package-lock.json`, so a fresh install no longer picks up newly published releases of build tooling.

## [5.0.1](https://github.com/newrelic/video-html5-js/compare/v5.0.0...v5.0.1) (2026-08-06)

### Bug fixes

- Updated the bundled `@newrelic/video-core` dependency to v5.0.1, adding Japan (JP) region collector support for Vega/Fire TV tracking.

## [5.0.0] - 2026-07-29

### Added

- **Vega / Fire TV Support:** Added `VegaTracker` for monitoring video playback on Amazon Fire TV (Vega OS) devices. Import via `@newrelic/video-html5/vega`.
- **Browser Entry Point:** Added dedicated `@newrelic/video-html5/browser` import for browser environments.
- **Device Info:** `VegaTracker` accepts optional `deviceInfo` to enrich sessions with device metadata (model, OS version, build, etc.).
- **Regional Endpoint Selection:** Supports `endpoint` values `"US"`, `"EU"`, `"staging"`, and `"GOV"`.

### Changed

- **Package Version:** Bumped to `5.0.0` to reflect Vega platform support and the new browser/vega split entry points.

## [4.1.2](https://github.com/newrelic/video-html5-js/compare/v4.1.1...v4.1.2) (2026-06-29)


### Bug Fixes

* buffer end fix ([693ad73](https://github.com/newrelic/video-html5-js/commit/693ad73e602b6362d25b17fbed56a793229b26f8))

# Changelog

All notable changes to this project will be documented in this file.

### Update

## [4.1.1] - 2026-04-17

### Documentation

- **README Overhaul:** Restructured and expanded README with comprehensive installation guides, usage examples, best practices, configuration options, API reference, and support channels.

## [4.1.0] - 2025-09-25

- **IMA Ad Tracking Support:** Added support for the IMA Ad to enhance ad tracking capabilities.

## [4.0.0] - 2025-07-28

### Changed

- **Standalone Agent:** This tracker now operates independently with its own authorization details, removing the dependency on a browser agent.

## [3.1.1] - 2025-05-28

### Fix

- Fix UMD build to expose Html5Tracker as the global variable.

## [3.1.0] - 2025-05-26

### Enhancements

- **Publishing to npm:** The package can now be published to npm, making it easily accessible.

### Build

- **Distribution Formats:** Added `cjs`, `esm`, and `umd` builds to the `dist` folder, ensuring compatibility with CommonJS, ES Modules, and UMD module formats.

## [3.0.0] - 2025/02/21

### New Event Type Introduced [VideoAction, VideoErrorAction, VideoAdAction, VideoCustomAction]

- PageAction Deprecated.
- New Attributes Introduced.

## [0.2.2] - 2024/12/01

- Upgraded babel and npm dependency and add Player Name ="HTML5" and Player version = "package.json version"

## [0.1.2] - 2017/11/22

### Fix

- Fix `duration` and `playhead` not being reported in ms.

## [0.1.1] - 2017/10/26

### Lib

- Upgraded to use lib `0.5+`.

## [0.1.0]

- First Version
