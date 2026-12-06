# Changelog

## [0.0.5] - 2026-12-06 (Alpha)
### Added
- Added an experimental content script that estimates whether Pony Town is showing character selection, the character editor or the game screen.
- Added a separate Firefox manifest file so Firefox-specific metadata does not break Chromium/Kiwi manifest parsing.
- Added narrowly scoped Pony Town host permissions for the detector.

### Changed
- Updated the extension version to 0.0.5.
- Updated documentation with browser-specific installation notes and clear compatibility limits.
- Clarified that player skin copying is not implemented until a permitted, verifiable appearance-data source exists.

### Safety and accuracy
- The detector uses visible interface text and canvas presence only. Results are heuristic and may be inaccurate when Pony Town changes its interface.
- No private game APIs, hidden player data or protection bypasses are used.
- The file library continues to preserve imported bytes without claiming to decode unknown formats.

## [0.0.4] - 2026-12-06 (Beta)
### Changed
- Rebuilt the extension popup with a polished emerald-and-violet interface.
- Changed import to file selection only.
- Preserved imported file bytes in browser-local storage and export them with the original filename and extension.
- Added file size and original filename details to the library.

### Fixed
- Stopped renaming every exported item to .pony.
- Removed misleading paste-code messaging.

## [0.0.3] - 2026-12-06 (Beta)
### Changed
- Refreshed the website landing page with responsive navigation and feature sections.
- Added browser compatibility guidance and a project roadmap.

### Removed
- Removed the website Skin Reader interface and its parser script.

## [0.0.2] - 2026-12-06 (Beta)
### Fixed
- Removed browser_specific_settings from the shared Chromium manifest because Kiwi rejected the unrecognized key.

## [0.0.1] - 2026-12-06 (Beta)
### Changed
- Removed the character visual preview.
- Focused the project on preserving and organizing source files.

## Planned
- 0.1.0: stable core milestone.
