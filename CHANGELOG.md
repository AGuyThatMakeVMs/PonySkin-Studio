# Changelog

## [0.1.1] - 2026-12-12
### Fixed
- Avoided the delayed second synthetic click during export. Mobile browsers such as Kiwi can drop the original user-gesture permission after an asynchronous wait, preventing the native file download.
- If the extension can open the character menu, it now asks the user to tap Pony Town's own Export character option directly, keeping the download tied to a real tap.
- Added a manual fallback instruction for Kiwi when the menu trigger is not exposed to the content script: open the </> menu on the Body tab and tap Export character.

### Notes
- This release still relies on Pony Town's own native .ptc export. It does not construct or rename a fake character file.
- The exact menu interaction still needs confirmation on the user's Kiwi build and current Pony Town UI.

# Changelog

## [0.1.0] - 2026-12-12
### Fixed
- Corrected the main Export skin button: it now targets the character currently open in Pony Town's editor instead of downloading the newest item from the local library.
- Added detection for Pony Town's visible character preview and the editor's native Export character menu action.
- The game handles creation of its native .ptc download; the extension no longer presents a renamed text file as a real game export.
### Notes
- Export requires the character editor to be open. Menu labels/selectors can change with Pony Town updates, so real-device verification is still needed.
- The local library remains separate: its row-level Export button downloads the original bytes of an imported file.
- No custom-server login, private endpoint, or other-player data is accessed.

# Changelog

## [0.0.9] - 2026-12-12
### Fixed
- Made the main Export skin button download the newest saved skin directly instead of only scrolling to the library.
- If the library is empty, Export guides the user to import a file.
- Renamed the close control to Close panel; it only closes the floating panel and never navigates away from Pony Town.
- Added an in-panel import prompt and kept import/export workflows inside the floating panel.

## [0.0.8] - 2026-12-12
### Added
- Rebuilt the floating P launcher as a touch-friendly, accessible quick panel with visible open/close states.
- Added experimental screen-status detection for character selection, the character editor and the in-game canvas.
- Added Import skin for .pony, .ptc and .txt files to the browser-local library.
- Added Export skin actions for saved files, preserving original bytes and changing imported .txt filenames to .pony on download.
- Added a local-library list inside the floating panel.
### Changed
- Updated the Studio homepage and extension version labels to 0.0.8.
- Updated both browser manifests to version 0.0.8.
### Notes
- Import and export operate on the local Studio library. They do not inject a skin into the Pony Town editor or extract private game state.
- Browser-managed extension updates require publication through an official browser add-on store; a website cannot silently update a manually installed extension.


## [0.0.7] - 2026-12-12
### Fixed
- Replaced expiring or login-gated Actions artifact links with public GitHub Release download URLs.
- Added separate Chromium and Firefox download buttons to the homepage.
- Automated publication of both browser ZIP packages as release assets on main-branch updates.


## [0.0.6] - 2026-12-12 (Alpha)
### Pony file export
- Text-based imports ending in `.txt` now export with the `.pony` filename extension, without changing their contents.
### Download fix
- Added a clearly visible Download Extension ZIP button to the Studio homepage, linked to the successful browser-package build artifact.
### Added
- Added a floating PonySkin Studio launcher inside Pony Town pages for mobile browsers.
- Added quick links in the extension popup for PonySkin Market, the Studio website and GitHub.
- Added direct Skin Market, extension and project navigation to the Studio website.
- Built PonySkin Market separately on Cloudflare Pages with D1 metadata, KV file storage, required skin details, image uploads, tags, likes, downloads, reports and Cloudflare Turnstile verification.
- Added a Firefox Android-specific Manifest V2 package configuration.

### Changed
- Removed the roadmap / changelog-style version timeline from the public Studio website. The full changelog remains in this repository.
- Updated the public website's version label to 0.0.6 Alpha.
- Updated the in-page mobile launcher to use the Cloudflare Pages Skin Market URL and added Studio / GitHub shortcuts.
- Updated installation notes for Firefox Android and Kiwi's mobile popup limitations.

### Fixed
- Fixed active-tab hostname detection in the popup.
- Made the popup fit smaller mobile overlay dimensions.
- Fixed extension packaging to include the background worker and validate its JavaScript.

### Notes
- Screen detection remains experimental and uses visible interface hints only.
- Browser compatibility must still be tested on real devices and browser versions.
- The library preserves selected file bytes; it does not decode or guarantee game compatibility for unknown file formats.
