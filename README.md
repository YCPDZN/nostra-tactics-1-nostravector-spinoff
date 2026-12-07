# Obsidnia — NOSTRAVECTOR prequel

Main menu for Obsidnia: a dark sci-fi 3D title screen modelled on the rotating-cube menu from Dynasty Warriors 2. The Obsidnia model stands on a lit plinth, and three translucent holo-cubes (Campaign, Free mode and Options) tumble around it.

## Run it

Open `index.html` in a browser. It works offline and straight from disk, with no server or build step needed.

Controls: mouse or touch, arrow keys with Enter and Esc, or a gamepad (D-pad or stick, A to confirm, B to go back).

## Files

| File | What it is |
| --- | --- |
| `index.html` | The menu: scene, cubes, panels, audio and input |
| `three-bundle.js` | three.js r160 with GLTFLoader, bloom and post-processing, bundled for offline use |
| `fonts.css` | Chakra Petch and Rajdhani, embedded |
| `model.js` | The Obsidnia model as base64, so the page can load it from disk |
| `assets/NOSTRAVECTOR_Obsidnia_Remaster.glb` | Source model. The menu doesn't load it directly |

Keep the first four files in the same folder.

## Updating the model

After changing the `.glb`, rebuild `model.js`:

```sh
python3 -c "import base64;d=open('assets/NOSTRAVECTOR_Obsidnia_Remaster.glb','rb').read();open('model.js','w').write('window.OBSIDNIA_GLB=\"'+base64.b64encode(d).decode()+'\";\n')"
```

## Hooking in the game

The Deploy and Launch buttons call `deploy()` in `index.html`, which currently plays a loading bar and returns to the menu. Replace that with your scene transition. The campaign acts, stages and stats are placeholder content (see the `CH`, `STAGES` and `DIFFS` arrays).
