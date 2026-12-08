# WebGL Arena Game

A small top-down arena shooter in plain JavaScript and WebGL, with no game engine or libraries. Collect the coin, shoot the enemy ship, and don't let it touch you.

![Gameplay](gameplay.gif)

**Controls:** W / S to move, A / D to turn, Space to shoot

## How it works

- **Shaders:** GLSL vertex and fragment shaders. The vertex shader builds the rotation and translation matrices for each object.
- **Game objects:** a `GameObject` base class handles movement, collision and drawing. The player, enemy, wall, coin and bullet extend it.
- **Collision:** solid objects block each other. Trigger objects (coins and bullets) pass through and fire an event instead.
- **Movement:** rotation matrices calculate each ship's forward direction, so ships move and shoot the way they face.

## Files

| File | What it does |
| --- | --- |
| `index.html` | Page and GLSL shaders |
| `js/webgl_interface.js` | Compiles shaders and sets up WebGL |
| `js/game_objects.js` | Transform math, base class and every object in the game |
| `js/main.js` | Game loop, input, collision check, creating and destroying objects |

## Run it locally

Download the repo and open `index.html` in a browser. There is nothing to install.
