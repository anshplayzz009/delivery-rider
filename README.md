# Delivery Rider: City Stories

A compact, browser-based third-person bicycle delivery game. Explore a stylized Indian-inspired city, talk to five characters, complete deliveries and a timed race, and upgrade your bicycle. All world models and signs are generated in JavaScript.

## Run

Upload the **contents** of this folder to a GitHub repository, with `index.html` at the repository root. In GitHub, open **Settings > Pages**, choose **Deploy from a branch**, select `main` and `/ (root)`, then Save. Open the published URL after deployment. No build step is needed.

For local testing, open a terminal in this folder and run `python -m http.server 8000`, then visit `http://localhost:8000`. Opening `index.html` as a file may fail because of JavaScript modules.

**Internet required:** Three.js 0.160.1 loads from `https://cdn.jsdelivr.net/npm/three@0.160.1/build/three.module.js`. The CDN must be reachable. To self-host, download that exact file into `vendor/three.module.js` and change the first import in `js/world.js` to `../vendor/three.module.js`. Include the Three.js MIT license when redistributing it. No other external assets are used.

## Controls

- Desktop: WASD or arrows to move/steer; Shift to run; E interact; F mount/park; Space brake; B bell; mouse drag to look; C recenter; M map; J journal; Esc pause.
- Touch: left stick to walk or steer, hold Pedal to accelerate and Brake to slow, use Talk and Ride/Park, drag the world to rotate the camera. Landscape recommended.
- Map: tap to place a waypoint, or track the active mission. Gold marks the mission, blue marks the parked bicycle.

## Gameplay

Talk to Ravi to begin First Delivery. Collect the parcel at the gold marker and speak to Meera at House 01. Asha offers The Missing Parcel: inspect the address, ask Meera and choose delivery or return. Kabir offers a timed checkpoint race while mounted. Other jobs include repeat lunch orders, a spare part, a riverside letter and Station Rush. Talk to Mr. Sen to buy upgrades or colors. Only one mission can be active at a time. Progress autosaves to browser localStorage and can be manually saved or reset in the pause menu. Timers pause while menus are open.

## Files

- `index.html`: canvas, HUD, overlay and touch controls.
- `style.css`: responsive game UI.
- `js/main.js`: game loop, controls, missions, dialogue, map, menus and camera.
- `js/world.js`: procedural world, models, signs and geometry helpers.
- `js/data.js`: character, mission and district definitions.
- `js/state.js`: versioned local save and initial state.
- `js/audio.js`: generated Web Audio effects and ambient tones.

## Extend

Add a character to `people` in `js/data.js`, then add dialogue branches in `npcDialogue` in `js/main.js`. Add jobs to `jobs` with pickup and destination coordinates, giver, item, reward and reputation; attach the mission to the giver and add any special dialogue conditions. Coordinates are X/Z in world units. Expand `makeWorld` in `js/world.js`, adding obstacles for buildings, and update map drawing and bounds in `main.js` if expanding the map.

## Assets and limitations

All models, signs, interface art and synthesized audio are procedural. Three.js is MIT licensed: https://github.com/mrdoob/three.js/blob/r160/LICENSE . No external art or audio files are required.

This is a compact first playable implementation, not a full production open world. NPCs idle at fixed positions; daily walking schedules, walkable interiors, multi-item carrying, detailed character portraits, full dialogue trees and the extended mystery storyline are not implemented. Bag upgrade changes displayed capacity, but jobs currently carry one item at a time. Weather is manually selected in Settings. The mission system supports one active job. Rain is visual and synthesized ambience is minimal. No full cinematic opening or animated mount transition. Graphics quality changes pixel ratio and rain density; no real-time shadow maps. The world uses simple collision shapes. Browser storage can be cleared by the browser. A WebGL-capable browser and CDN access are required.

## Testing

JavaScript syntax was checked with Node. No interactive browser, Android device or performance benchmark was available for this delivery. Test walking, riding, simultaneous touches, all mission paths, saving and loading on your device before publishing. If the city does not load, check WebGL support and access to the Three.js CDN.
