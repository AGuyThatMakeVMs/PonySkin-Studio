# PonySkin Studio

A local-first toolkit for organizing, preserving and exporting Pony Town character files.

**Studio website:** https://pony-skin-studio.pages.dev  
**Community market:** https://pony-skin-market.pages.dev  
**Repository:** https://github.com/AGuyThatMakeVMs/PonySkin-Studio

## Extension downloads

Use these permanent public release links:

- [Chromium package for Chrome / Edge](https://github.com/AGuyThatMakeVMs/PonySkin-Studio/releases/latest/download/PonySkin-Studio-Chromium.zip)
- [Firefox package](https://github.com/AGuyThatMakeVMs/PonySkin-Studio/releases/latest/download/PonySkin-Studio-Firefox.zip)
- [All releases and version notes](https://github.com/AGuyThatMakeVMs/PonySkin-Studio/releases)

These links point to release assets, not temporary GitHub Actions artifacts. Both browser packages are published automatically when changes are pushed to main.

## Current version: 0.1.0

### What's included
- A local file library with file-based import and original-byte export.
- Experimental Pony Town page detection for character selection, character editing and the game screen.
- A touch-friendly floating P panel on Pony Town pages. Export skin locates and activates Pony Town's own Export character menu option for the character currently open in the editor; the game creates its native .ptc download.
- The local library's Import action stores a selected file in this browser. It does not apply a character to the game.
- Quick links to the Skin Market, Studio website and GitHub.
- Chromium Manifest V3 and Firefox-specific Manifest V2 packages.
- Local browser storage. Imported files are not uploaded to a server.
- No character renderer or skin preview.

### Browser installation notes
- **Chrome desktop / Edge desktop:** download the Chromium ZIP, extract it, then load the extracted folder as an unpacked extension.
- **Firefox:** download the Firefox ZIP and use Firefox's supported add-on installation workflow. Normal publishing may require Mozilla signing.
- **Kiwi:** support depends on the installed Kiwi version. The in-page P launcher is a shortcut, not a native toolbar popup.
- **Firefox Android:** uses its own add-on installation and signing rules. The in-page P launcher provides a shortcut on Pony Town.
- **Chrome Android:** standard Chrome for Android does not install desktop Chrome extensions.
- The website works independently of extension support on modern mobile and desktop browsers.

### Experimental detection
The content script observes visible page labels and character-preview elements to estimate the current screen. For export, it uses the visible character editor and the game's own Export character menu action. It does not read account credentials, query private server endpoints, or export other players' characters. Pony Town's native export is expected to produce a .ptc file. The extension does not rename JSON or plain text and pretend it is a valid .ptc file. The local library's per-item Export button downloads the original bytes of an imported file.

### File format and privacy
The library preserves selected file bytes. Text-based exports imported as .txt are exported with a .pony filename while keeping the original bytes unchanged. This changes the filename only; it does not convert or rewrite the file format.
Accepted extensions (.ptc, .pony and .txt) are file filters only; they do not prove that a file is valid or game-compatible. Unknown formats are not decoded.
Files are stored in extension-local browser storage. Export backups you want to keep before removing extension data.

## Version sequence
- 0.0.1 Beta: initial file-handling baseline.
- 0.0.2 Beta: shared manifest compatibility cleanup.
- 0.0.3 Beta: website UI refresh.
- 0.0.4 Beta: byte-preserving file library.
- 0.0.5 Alpha: experimental game-screen detection.
- 0.0.6 Alpha: mobile launcher, Firefox manifest variant and popup shortcuts.
- 0.0.7: permanent public downloads for Chromium and Firefox.
- 0.0.9: floating quick panel, experimental editor detection and in-panel local import/export.
- 0.1.0: Export skin now invokes Pony Town's native Export character action for the character open in the editor.

### 0.0.9 panel fix
- The main Export skin button now directly downloads the newest saved library item. If the library is empty, it opens the import picker.
- The close control is explicitly labeled Close panel and only hides the floating panel; it does not navigate away from Pony Town.
- Import gives an in-panel prompt and returns to the same panel after file selection.
