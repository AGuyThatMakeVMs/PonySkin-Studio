# PonySkin Studio

A local-first website and browser extension for reading, organizing and exporting Pony Town skin files.

**Website:** https://pony-skin-studio.pages.dev  
**Repository:** https://github.com/AGuyThatMakeVMs/PonySkin-Studio

## Current version: 0.0.1 beta

This is an early beta focused on a reliable reader and safe file handling.

- Import .pony and .txt files or paste source text.
- Detect JSON and common key/value text formats.
- Show a reader report and detected field names.
- Preserve original source text and export it without rewriting unknown fields.
- Organize multiple skins locally in the browser extension.
- Minimal inline SVG interface icons.
- Character preview removed from both the website and extension while it is redesigned.

## Version roadmap

The project follows a gradual pre-release sequence:

- `0.0.1 beta`: reader-only baseline; visual preview removed.
- `0.0.2 beta`: reader reliability and clearer format diagnostics.
- `0.0.3 beta`: expanded verified format coverage.
- `0.0.4 beta`: library and file-management improvements.
- `0.0.5 alpha`: first broader feature-complete experimental build.
- `0.1.0`: first stable milestone for the core reader and library.

Versions will advance in small steps. No jump from 1.0 to 2.0 for ordinary iterative improvements.

## Format notes

The exact Pony Town .pony format still needs to be verified against real sample files. The reader currently detects JSON and common key/value text, and retains unrecognized data as-is. Do not assume every game-specific field is understood.

## Extension install

- **Kiwi:** use its extension loader if your version supports loading unpacked extensions.
- **Chrome desktop:** open Extensions, enable Developer mode, and select Load unpacked from the extension folder.
- **Firefox desktop:** use temporary add-on loading. Firefox Android requires a compatible signed add-on distribution.

See CHANGELOG.md for version history.
