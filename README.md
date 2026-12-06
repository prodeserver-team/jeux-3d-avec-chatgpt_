# Hack In Minecraft

**Created by PRODESERVER**

Hack In Minecraft is an experimental client-side project for the supplied Galactic Client 8.0.0 HTML build of Eaglercraft 1.12.2.

This repository also contains a separate **Three.js 3D browser-game area**. The 3D games are independent projects; they do not modify the Minecraft client.

## Current package — 0.1.1-beta

The updated ZIP includes a separately modified client HTML, the HIM logo and favicon, editable JavaScript source, and documentation.

### Included modules

- Full Bright (visual canvas filter)
- Auto Sprint (keyboard simulation)
- Auto Walk (while pointer lock is active)
- Auto Sneak (while pointer lock is active)
- Active HUD
- ClickGUI: floating HIM button, fn + F7, F7, or F6
- Panic Off

**Important:** JavaScript syntax and ZIP integrity checks passed for the supplied 0.1.1 package. Gameplay behavior still needs live testing. Synthetic keyboard events may be ignored by some input paths.

Advanced HAVOOK features such as ESP, Fly, Elytra Boost, Trigger Bot, Chest ESP, Mob ESP, Player ESP, Item ESP, Hitman Radar and Trajectories are not implemented yet.

## 3D browser games — Three.js

The repository includes **Coin Explorer 3D**, a standalone browser game built with **Three.js 0.160.0**.

- Explore a small 3D island.
- Collect 12 golden coins.
- Avoid moving obstacles and manage 3 hearts.
- Keyboard controls and on-screen touch controls.
- Start, pause, sound, replay, win and game-over screens.

### 3D game files

- [Open the 3D games hub](games/index.html)
- [Play Coin Explorer 3D](index.html)
- [Game styles](css/game.css)
- [Three.js game source](js/coin-explorer.js)

Three.js is imported as an ES module from jsDelivr; the library itself is not copied into this repository. The game code and styling are kept in separate files so future 3D projects can be added without mixing them into the Minecraft client.

## Repository layout

- `index.html` — Coin Explorer 3D entry page
- `css/game.css` — game interface styles
- `js/coin-explorer.js` — Three.js scene and gameplay
- `games/` — 3D game hub and game-project notes
- `mod/` — Hack In Minecraft package notes
- `docs/` — version status, compatibility, installation and roadmap notes

## Installation

The 0.1.1 ZIP is available as a downloadable build in the conversation. It is not yet attached as a GitHub Release asset.

- [MacBook Air installation notes](docs/MACOS-INSTALLATION.md)
- [Browser compatibility (WasmGC + JSPI)](docs/BROWSER-COMPATIBILITY.md)
- [Mod package installation and file details](mod/README.md)

## Documentation

- [Alpha 0.1.1 feature status](docs/ALPHA-0.1.1.md)
- [Compatibility notes](docs/COMPATIBILITY.md)
- [Development roadmap](docs/ROADMAP.md)

## Target

- Minecraft / Eaglercraft: 1.12.2
- Supplied client: Galactic Client 8.0.0 WASM-GC
- Project version: 0.1.1-beta
- 3D browser game engine: Three.js 0.160.0

The original uploaded Galactic Client HTML is preserved; the package uses a separate modified copy. Coin Explorer is a separate 3D project and does not replace either client HTML file.
