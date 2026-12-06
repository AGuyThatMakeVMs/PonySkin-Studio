# PonySkin Studio

A local-first website and browser extension for reading, organizing and exporting Pony Town skin files.

**Website:** https://pony-skin-studio.pages.dev  
**Repository:** https://github.com/AGuyThatMakeVMs/PonySkin-Studio

## Current version: 0.0.2 beta

This release removes a browser-specific manifest field that caused Kiwi to reject the extension package.

- Import .pony and .txt files or paste source text.
- Detect JSON and common key/value text formats.
- Show a reader report and detected field names.
- Preserve original source text and export it without rewriting unknown fields.
- Organize multiple skins locally in the browser extension.
- Shared Manifest V3 package without the Firefox-only browser_specific_settings key.
- Character preview remains removed from both the website and extension.

## Browser compatibility

### Website
The website reader works in modern browsers with JavaScript, file input, Blob downloads and local browser storage support. It is the universal option and does not require installing an extension.

### Extension
The extension uses a small Manifest V3 API surface (action and storage) and one shared codebase. It is intended for browsers that support compatible Manifest V3 WebExtensions, including Chrome and Edge desktop, and compatible Firefox builds. Kiwi compatibility depends on its specific release and extension implementation; this package no longer includes the unsupported browser_specific_settings key that triggered the reported error, but that alone cannot guarantee every Kiwi build supports all extension APIs.

- **Chrome / Edge desktop:** open Extensions, enable Developer mode, and select Load unpacked from the extension folder.
- **Firefox desktop:** load the extension folder as a temporary add-on for testing.
- **Firefox Android:** installation and distribution depend on Mozilla's supported add-on process and browser version.
- **Kiwi Android:** if the installed Kiwi version supports unpacked extensions, load the extension folder. If it still rejects the package or an API, use the website reader.

A browser extension cannot be guaranteed to install in every mobile browser. The website remains available as the cross-browser fallback.

## Version roadmap

- 0.0.1 Beta: reader-only baseline.
- 0.0.2 Beta: shared manifest compatibility cleanup.
- 0.0.3 Beta: expanded verified format coverage.
- 0.0.4 Beta: library and file-management improvements.
- 0.0.5 Alpha: broader experimental feature set.
- 0.1.0: stable core reader and library milestone.

## Format notes

The exact Pony Town .pony format still needs to be verified against real sample files. The reader currently detects JSON and common key/value text, and retains unrecognized data as-is. Do not assume every game-specific field is understood.

See CHANGELOG.md for version history.
