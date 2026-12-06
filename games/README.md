# 3D Games

This directory contains browser-game entry points and the list of 3D experiments.

## Available game

- **Coin Explorer 3D** — [Play](../index.html)
  - Engine: Three.js 0.160.0 (ES module loaded from jsDelivr)
  - Main page: `../index.html`
  - Styles: `../css/game.css`
  - Game code: `../js/coin-explorer.js`

The games in this directory are standalone experiments. They do not modify or inject code into the Galactic Client / Eaglercraft project.

## Adding another game

Create a separate folder for each new game, keep its HTML, CSS and JavaScript together, and add a card to `games/index.html`. Avoid replacing the existing Minecraft client or the Coin Explorer files.
