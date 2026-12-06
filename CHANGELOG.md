# Changelog

## [0.0.4] - 2026-12-06 (Beta)
### Changed
- Rebuilt the extension popup with a more polished emerald-and-violet interface.
- Changed the import flow to file selection only. Removed the pasted-code/text input.
- Added support for selecting .ptc, .pony and .txt files.
- Preserved imported file bytes in browser-local storage and export them with the original filename and extension.
- Added file size and original filename details to the library.
- Clarified that unknown file formats are stored unchanged rather than decoded or converted.

### Fixed
- Stopped renaming every exported item to .pony, which could misrepresent the original file format.
- Removed the popup's misleading claim that users can paste skin data.

## [0.0.3] - 2026-12-06 (Beta)
### Changed
- Rebuilt the website landing page with a responsive, polished interface.
- Added a new hero area, project feature cards, browser compatibility section, roadmap and download links.
- Added a mobile navigation menu and reduced-motion accessibility support.
- Updated site metadata and page title.

### Removed
- Removed the complete Skin Reader section from the website, including file upload, pasted source text, reader report and export controls.
- Removed website loading of the skin parser script. The extension remains separate.

### Notes
- The website is now a project homepage and information hub, not a web-based skin editor or reader.
- Browser extensions remain optional and their compatibility depends on each browser/version.

## [0.0.2] - 2026-12-06 (Beta)
### Fixed
- Removed browser_specific_settings from the shared Manifest V3 file because Kiwi reports it as an unrecognized manifest key.
- Clarified the difference between universal website access and browser-dependent extension support.

## [0.0.1] - 2026-12-06 (Beta)
### Changed
- Removed the character visual preview from the website and extension.
- Refocused the project on reading, inspecting and preserving source files.

## Planned version sequence
- 0.0.5 alpha: broader experimental feature set.
- 0.1.0: stable core milestone.
