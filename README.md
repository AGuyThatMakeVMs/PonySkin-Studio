# PonySkin Studio

A local-first toolkit for organizing, preserving and exporting Pony Town character files.

**Studio website:** https://pony-skin-studio.pages.dev  
**Community market:** https://pony-skin-market.pages.dev  
**Repository:** https://github.com/AGuyThatMakeVMs/PonySkin-Studio
**Extension package (latest 0.0.6 build):** https://github.com/AGuyThatMakeVMs/PonySkin-Studio/actions/runs/48998980447/artifacts/16627246931

The package link opens the GitHub Actions artifact page. Download the ZIP from the artifact panel; GitHub may require you to be signed in.

## Current version: 0.0.6 Alpha

### What's included
- A local file library with file-based import and original-byte export.
- An experimental Pony Town page detector for character selection, character editing and the game screen.
- A floating in-page **P** launcher on Pony Town pages for mobile browsers where the toolbar popup is hard to reach or unavailable.
- Quick links in the extension popup to the Skin Market, Studio website and GitHub repository.
- A Chromium Manifest V3 package and a separate Firefox Android-compatible Manifest V2 package.
- Local browser storage. Imported files are not uploaded to a server.
- No character renderer or skin preview.

### Browser installation notes
- **Chrome desktop / Edge desktop:** use the Chromium manifest and load the `extension/` folder as an unpacked extension.
- **Kiwi:** support depends on the installed Kiwi version and its extension implementation. The in-page P launcher is a fallback shortcut, not a native toolbar popup.
- **Firefox Android:** the Firefox package uses a separate Manifest V2 configuration. Firefox Android places the extension action under its Add-ons menu; the in-page P launcher provides a shortcut while on Pony Town. Normal installation may require a signed Mozilla add-on listing.
- **Firefox desktop:** use the Firefox manifest package.
- The website works independently of extension support on modern mobile and desktop browsers.

Browser compatibility is not guaranteed across every version. Store signing and publishing are separate steps.

### Experimental detection
The content script observes visible page labels and the presence of a game canvas to estimate whether Pony Town is showing character selection, the character editor or the game screen. These are heuristics and may be wrong when the game interface changes. The detector does not inspect private game APIs, bypass protections or collect hidden player data.

### File format and privacy
The library preserves the bytes of a selected file and exports those bytes with the original filename. Accepted extensions (.ptc, .pony and .txt) are file filters only; they do not prove that a file is a valid Pony Town export or can be imported by the game. Unknown formats are not decoded or converted.

Files are stored in extension-local browser storage. Removing extension data may remove the library, so export backups you want to keep.

## Version sequence
- 0.0.1 Beta: initial file-handling baseline.
- 0.0.2 Beta: shared manifest compatibility cleanup.
- 0.0.3 Beta: website UI refresh.
- 0.0.4 Beta: byte-preserving file library and file-only import.
- 0.0.5 Alpha: experimental game-screen detection and browser-specific manifest setup.
- 0.0.6 Alpha: mobile launcher, Firefox Android manifest variant, popup shortcuts and Skin Market integration.
- 0.1.0: planned stable core milestone.


### Pony Town file extension
Text-based Pony Town exports can be imported as-is. When exporting a file originally named `.txt`, Studio uses the `.pony` filename extension while preserving the original file bytes. This changes the filename only; it does not convert or rewrite the file format.
