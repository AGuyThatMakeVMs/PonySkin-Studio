# PonySkin Studio

A local-first community toolkit for keeping Pony Town skin files organized, portable and under your control.

**Website:** https://pony-skin-studio.pages.dev  
**Repository:** https://github.com/AGuyThatMakeVMs/PonySkin-Studio

## Current version: 0.0.3 beta

### Website
- Rebuilt the landing page with a responsive, mobile-first visual design.
- Removed the entire website Skin Reader section and its input/export controls.
- Removed the website dependency on the skin parser script.
- Added clear feature, browser compatibility, roadmap and download sections.
- Added a compact mobile navigation menu and reduced-motion support.
- Kept the site focused on the project overview rather than pretending to render a pony.

### Extension
The browser extension remains a separate optional companion for compatible browsers. It can organize a local collection and import/export files. Browser extension support varies by browser and version; the website is the universal project homepage.

## Browser compatibility

The website is designed for modern mobile and desktop browsers. The extension uses Manifest V3 and requires compatible WebExtension APIs. Chrome and Edge desktop are suitable test targets; Firefox support depends on its add-on installation process; Kiwi support varies by release. No extension can be guaranteed to install in every mobile browser.

## Version roadmap

- 0.0.1 Beta: initial file-handling baseline.
- 0.0.2 Beta: shared manifest compatibility cleanup.
- 0.0.3 Beta: website UI refresh and removal of the website Skin Reader.
- 0.0.4 Beta: library and file-management improvements.
- 0.0.5 Alpha: broader experimental feature set.
- 0.1.0: stable core milestone.

## Format notes

The exact Pony Town .pony format still needs verification against genuine sample files. Do not assume every game-specific field is understood until tested.
