# PonySkin Studio

A local-first website and browser extension for inspecting, previewing, organizing and exporting Pony Town skin files.

**Website:** https://pony-skin-studio.pages.dev  
**Repository:** https://github.com/AGuyThatMakeVMs/PonySkin-Studio

## Version 0.2.0 · Visualizer beta
- Import .pony and .txt files or paste source text.
- Detect JSON and common key/value text formats.
- Show a reader report and detected field names.
- Preview a stylized character using recognized name and color fields.
- Preserve and export original source text without rewriting unknown fields.
- Organize multiple skins locally in the browser extension.
- Use minimal inline SVG interface icons.

## Reader and preview notes
The Pony Town .pony format has not yet been verified against a user-provided sample. The reader therefore supports safe detection of JSON and common key/value text, and retains unrecognized data as-is. The character preview is illustrative, not an exact game renderer. Accessory IDs, patterns and every in-game asset are not yet rendered.

## Extension install
- **Kiwi:** use its extension loader if your version supports loading unpacked extensions.
- **Chrome desktop:** open Extensions, enable Developer mode, and select Load unpacked from the extension folder.
- **Firefox desktop:** use temporary add-on loading. Firefox Android requires a compatible signed add-on distribution.

## Project topics
pony-town, ponytown, pony-skin, skin-editor, skin-manager, browser-extension, firefox, kiwi-browser, cloudflare-pages, visualizer

See CHANGELOG.md for version history.
