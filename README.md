# PonySkin Studio

A local-first toolkit for organizing, preserving and exporting Pony Town character files.

**Studio website:** https://pony-skin-studio.pages.dev  
**Community market:** https://pony-skin-market.pages.dev  
**Repository:** https://github.com/AGuyThatMakeVMs/PonySkin-Studio

## Current version: 0.0.6 Alpha

### What's included
- A local file library with file-based import and original-byte export.
- An experimental Pony Town page detector for character selection, character editing and the game screen.
- A floating in-page **P** launcher on Pony Town pages for mobile browsers where the toolbar popup is hard to reach or unavailable.
- A Chromium Manifest V3 package and a separate Firefox Android-compatible Manifest V2 package.
- Local browser storage. Imported files are not uploaded to a server.
- No character renderer or skin preview.

### Browser installation notes

Kiwi is archived and no longer maintained, so it is not a recommended long-term browser. The extension's floating P button is a fallback UI on Pony Town pages, not a native browser toolbar popup.
- **Chrome desktop / Edge desktop:** use the Chromium manifest and load the `extension/` folder as an unpacked extension.
- **Kiwi:** support depends on the installed Kiwi version and its extension implementation. The in-page P launcher is intended to make the Studio easier to open while Pony Town is active, even when the browser's extension popup is not exposed normally.
- **Firefox Android:** the Firefox package uses a separate Manifest V2 configuration. Firefox Android places the extension action under its Add-ons menu and displays popup content as an overlay; the in-page P launcher provides a one-tap shortcut while on Pony Town. Normal installation may require a Firefox-supported signed add-on listing.
- **Firefox desktop:** use the Firefox manifest package.
- The website itself works independently of extension support on modern mobile and desktop browsers.

These are compatibility targets, not a claim that every browser/version has been tested or can install the extension. Browser-store signing and publishing are separate steps.

### Experimental detection
The content script observes visible page labels and the presence of a game canvas to estimate the current screen. It can report:
- Character selection menu (experimental)
- Character editor (experimental)
- Game screen (low-confidence heuristic)
- Unknown / not identified

Pony Town's interface can change, so these labels are estimates and may be wrong. The detector does not inspect private game APIs, bypass protections or collect hidden player data.

### Player skin copying
A player list and one-click skin copier are **not implemented**. They require a verified, permitted source of each player's appearance data. The extension will not pretend to copy a skin using only a visible player name, and it will not access private data or bypass game protections.

### File format and privacy
The library preserves the bytes of a selected file and exports those bytes with the original filename. Accepted extensions (.ptc, .pony and .txt) are file filters only; they do not prove that a file is a valid Pony Town export or can be imported by the game. Unknown formats are not decoded or converted.

Files are stored in the extension's local browser storage. Removing browser extension data may remove the library, so export backups you want to keep.

## Version sequence
- 0.0.1 Beta: initial file-handling baseline.
- 0.0.2 Beta: shared manifest compatibility cleanup.
- 0.0.3 Beta: website UI refresh.
- 0.0.4 Beta: byte-preserving file library and file-only import.
- 0.0.5 Alpha: experimental game-screen detection and browser-specific manifest setup.
- 0.0.6 Alpha: mobile in-page launcher, Firefox Android manifest variant and popup sizing fixes.
- 0.1.0: planned stable core milestone.
