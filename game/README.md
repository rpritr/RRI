# Survival: The Final Wave

A top-down survival shooter built with HTML Canvas and vanilla JavaScript.

## Run

Open `index.html` in a browser. The game uses relative asset paths and does not
require a build step or external libraries.

## Production build

Run `npm install` once, then `npm run build`. Upload the contents of `dist/`;
the build includes one compiled JavaScript file, the stylesheet, and required
assets.

## Controls

- **W A S D** or arrow keys: move
- **Mouse click**: shoot
- **Shift**: sprint
- **P**: pause or resume
- **M**: mute or unmute background music
- **F**: toggle fullscreen
- **R**: restart the game

## Gameplay

Survive increasingly large waves of enemies. Defeating all enemies advances
the wave; after every second wave, enter the door to move to a new level with
randomized walls. A health pickup appears every third wave and restores up to
three health points.

The scoreboard keeps the five highest completed runs for the current browser
session. If the page is hosted in a sandbox that blocks `sessionStorage`, scores
are kept in memory until the page is reloaded.

## Project structure

| File or directory | Responsibility |
| --- | --- |
| `index.html` | Canvas, controls, scoreboard, and script loading order |
| `style.css` | Page and scoreboard presentation |
| `js/config.js` | Game settings, asset paths, colors, and sprite-sheet data |
| `js/world.js` | Shared game state and randomized wall generation |
| `js/session.js` | Session scoreboard storage and rendering |
| `js/input.js` | Keyboard, mouse, fullscreen, and music controls |
| `js/player.js` | Player movement, damage, and pickups |
| `js/enemies.js` | Enemy waves, health pickups, and enemy movement |
| `js/bullets.js` | Shooting, projectile movement, and hit detection |
| `js/collision.js` | Collision helpers and player movement against obstacles |
| `js/render.js` | Canvas drawing and asset loading |
| `js/game.js` | Game lifecycle and animation loop |
| `assets/` | Sprites, textures, and background music |

Scripts are regular browser scripts rather than ES modules, so keep their
dependency order in `index.html`. Game tuning values and asset references
belong in `js/config.js`; temporary values used only within a function remain
local to that function.
