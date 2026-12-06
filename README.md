# PonySkin Studio

A local-first community toolkit for keeping exported Pony Town character files organized and portable.

**Website:** https://pony-skin-studio.pages.dev  
**Repository:** https://github.com/AGuyThatMakeVMs/PonySkin-Studio

## Current version: 0.0.4 beta

### Extension
- Rebuilt the popup interface to match the website's dark emerald visual identity.
- Import is file-based: select a local `.ptc`, `.pony` or `.txt` file. There is no paste-code field.
- Stores the original file bytes as Base64 in browser-local storage.
- Exports the same original filename and file contents, rather than renaming every export to `.pony`.
- Keeps the library local to the browser and does not upload files to a server.
- Does not render a pony or modify imported file data.

### Website
The website is the project homepage and works on modern mobile and desktop browsers. Browser extensions remain optional and depend on each browser's extension support.

## Important format note

Pony Town's exported character file format and import availability can vary by game version, server and account. This project preserves imported files without claiming to decode or convert their internal structure. The `.ptc`, `.pony` and `.txt` extensions are accepted as file containers, not a guarantee that every file is importable back into every Pony Town server.

## Version roadmap

- 0.0.1 Beta: initial file-handling baseline.
- 0.0.2 Beta: shared manifest compatibility cleanup.
- 0.0.3 Beta: website UI refresh and removal of the website Skin Reader.
- 0.0.4 Beta: file-only import, byte-preserving local library, original-name export and popup redesign.
- 0.0.5 Alpha: broader experimental feature set.
- 0.1.0: stable core milestone.

## Browser compatibility

The website is designed for modern mobile and desktop browsers. The extension uses Manifest V3 and requires compatible WebExtension APIs. Chrome and Edge desktop are suitable test targets; Firefox support depends on its add-on installation process; Kiwi support varies by release. No extension can be guaranteed to install in every mobile browser.
