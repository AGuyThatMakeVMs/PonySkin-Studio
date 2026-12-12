# Changelog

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
