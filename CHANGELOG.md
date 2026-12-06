# Changelog

All notable project changes are recorded here. Versions follow a gradual pre-release path.

## [0.0.2] - 2026-12-06 (Beta)
### Fixed
- Removed browser_specific_settings from the shared Manifest V3 file because Kiwi reports it as an unrecognized manifest key.
- Kept a single shared extension manifest for browsers with compatible WebExtension APIs.
- Clarified the difference between universal website access and browser-dependent extension support.
- Updated installation guidance for Chrome, Edge, Firefox desktop, Firefox Android and Kiwi.

### Notes
- Removing the unsupported key fixes that specific manifest validation error; it does not guarantee extension support in every browser/version.
- The website remains the cross-browser fallback and does not require an extension.
- Genuine .pony format compatibility still needs validation against sample files.

## [0.0.1] - 2026-12-06 (Beta)
### Changed
- Removed the character visual preview from the website and extension.
- Refocused both interfaces on reading, inspecting and preserving source files.

### Kept
- Import .pony and .txt files or paste source text.
- Detect JSON and common key/value text formats.
- Show recognized field names and reader status.
- Preserve original source text and export it unchanged.
- Save and manage a local skin library in the extension.

## Planned version sequence
- 0.0.3 beta: broader verified format support.
- 0.0.4 beta: library and file-management improvements.
- 0.0.5 alpha: expanded experimental feature set.
- 0.1.0: stable core reader and library milestone.
