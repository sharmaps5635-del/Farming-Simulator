# Green Valley Simulator — modular starter project

This is a modular browser-game foundation, not a finished commercial simulator. It separates the game into systems so each can be tested and expanded.

## Run on a computer
1. Extract `Green_Valley_Simulator.zip`.
2. Open the extracted folder in VS Code.
3. Install the **Live Server** extension.
4. Right-click `index.html` → **Open with Live Server**.
5. Keep an internet connection: Three.js is loaded from jsDelivr in `js/main.js` (see import URL below).

## Run on Android tablet
1. Extract the ZIP using Files / My Files.
2. Upload the extracted folder to a static host (GitHub Pages, Netlify, or itch.io) OR use a local web-server app that serves the folder.
3. Open the resulting `https://` address in Chrome.
4. Landscape orientation is recommended. Touch controls appear on narrow screens.

Opening `index.html` directly as `file://` may fail because browsers restrict JavaScript modules. Use a local or hosted web server.

## How files combine into one game
- `index.html` is the entry page and loads `js/main.js`.
- `main.js` imports the other JavaScript modules.
- `world.js` builds terrain, roads, river and village.
- `vehicles.js` creates the tractor and rear implement.
- `farming.js` handles field work.
- `missions.js` handles mission actions.
- `state.js` stores current game state.
- `ui.js` updates the HUD and buttons.
- `map.js` contains map location data.
- `css/game.css` controls the interface.

Do not merge the files manually. ES module imports assemble them into one running game automatically.

## Current prototype scope
A starter countryside scene, tractor, rear plough, field-row ploughing, basic chapter transition, map panel and touch driving controls are included. The map panel is currently a simple location overview; animal husbandry, detailed vehicle garage, complete crop lifecycle, NPC schedules, story cinematics, save slots, sound and full mission chains are future development tasks.

## Next development order
1. Verify tractor steering, implement attachment and row-work on target devices.
2. Add complete soil → seed → growth → harvest pipeline.
3. Add vehicle classes and interchangeable implements.
4. Add livestock behaviours and animal buildings.
5. Add village NPCs, contracts and delivery routes.
6. Replace placeholder map panel with interactive world map and navigation.
7. Add asset packs (GLB/GLTF models, PBR textures, sounds) and optimise mobile rendering.
