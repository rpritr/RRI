# Game Design Document — Survival: The Final Wave

## Overview

**Genre:** Top-down survival shooter  
**Platform:** Web browser  
**Technology:** HTML Canvas and vanilla JavaScript

Survive waves of enemies, earn points for defeating them, and use doors to
advance into new levels with randomized obstacles.

## Gameplay

The player moves around the canvas, aims with the mouse, and shoots at enemies.
Enemies pursue the player and cause damage on contact. The game ends when the
player's health reaches zero.

- Player health: 10 points
- Player movement speed: 220 pixels per second
- Sprint: 1.6× movement speed
- Walker: 70 pixels per second and 5 health
- Runner: 140 pixels per second and 2 health
- Each defeated enemy awards 10 points

## Progression

Each wave spawns as many enemies as its wave number. After every second wave
is cleared, a door appears. Entering it generates a new obstacle layout and
starts the next wave. A health pickup appears every third wave and restores up
to 3 health points.

## Controls

| Input | Action |
| --- | --- |
| W A S D or arrow keys | Move |
| Mouse click | Shoot |
| Shift | Sprint |
| P | Pause or resume |
| M | Mute or unmute music |
| F | Toggle fullscreen |
| R | Restart after game over |

## Interface and audio

The canvas displays health, score, current wave, and pause/game-over overlays.
Background music loops during play and can be toggled with **M**. The scoreboard
lists the five highest completed runs in the current browser session. In
restricted sandboxed hosting, it falls back to in-memory storage and is cleared
when the page reloads.

## Code organization

Game settings and asset references are kept in `js/config.js`. Shared mutable
game state and level obstacle generation live in `js/world.js`. Input,
simulation, rendering, session-scoreboard, and game-loop code are separated
into their corresponding files in `js/`.

## Assets

The `assets/` directory contains the player and enemy sprites, background and
wall textures, door texture, and looping background music.
