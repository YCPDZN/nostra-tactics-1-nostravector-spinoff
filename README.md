# Obsidnia — NOSTRAVECTOR prequel

Front end for Obsidnia, styled as a 2001 PS2 game after the Dynasty Warriors 2 menus. It runs in a fixed 4:3, 640×480 frame upscaled like a CRT.

Screens: title, rotating-cube main menu (Campaign, Free mode, Options), stage select, officer select, and a battle briefing on a 3D terrain map with blue and red unit markers and movement arrows. The briefing has Background, Conditions, Allies, Enemies, Private and Fight options, like DW2.

## Run it

Open `index.html` in a browser. It works offline and straight from disk, with no server or build step needed.

Controls: mouse or touch, arrow keys with Enter and Esc, or a gamepad (D-pad or stick, A to confirm, B to go back).

## Files

| File | What it is |
| --- | --- |
| `index.html` | The menu: scene, cubes, panels, audio and input |
| `battle.js` | The battle: field, soldiers, officers, combat, HUD, victory and defeat |
| `three-bundle.js` | three.js r160 with GLTFLoader and SkeletonUtils, bundled for offline use |
| `fonts.css` | Archivo Narrow and PT Serif, embedded |
| `model.js` | The Obsidnia model as base64, so the page can load it from disk |
| `models/*.js` | The other officers, same format. Loaded when picked on officer select |
| `assets/*.glb` | Source models. The game doesn't load these directly |

Keep `index.html`, `battle.js`, `three-bundle.js`, `fonts.css`, `model.js` and the `models` folder together.

## Officers

Obsidnia, Tyromairon, Archamus, Lord Zark, Taredesiba I, Tyronihlus, Tyrotaronus and Apolinothanatus. Each one's stats and weapon are in the `ROSTER` array in `index.html` (placeholder numbers). To add an officer, pack the `.glb` into `models/<id>.js` in the same format and add a `ROSTER` entry with `file:'models/<id>.js'`.

## Updating the model

After changing Obsidnia's `.glb`, rebuild `model.js` (the files in `models/` use the same encoding, wrapped as `(window.OBSIDNIA_MODELS=window.OBSIDNIA_MODELS||{})["<id>"]="…"`):

```sh
python3 -c "import base64;d=open('assets/NOSTRAVECTOR_Obsidnia_Remaster.glb','rb').read();open('model.js','w').write('window.OBSIDNIA_GLB=\"'+base64.b64encode(d).decode()+'\";\n')"
```

## Campaign

Chapter 1: The Apotheosis, the Infernal Legion against the Order of Archamus.

- Infernal Legion: Lord Zark (leader, 6★) with officers Obsidnia, Tyromairon, Tyronihlus and Tyrotaronus.
- Order of Archamus: Archamus (leader, 7★) with officer Apolinothanatus.

In Campaign, officer select offers only the Infernal Legion's five. The chosen one is marked "(you)" on the briefing map. The chapter is the `CAMPAIGN` object in `index.html`. `{you}` in its text is replaced with the chosen officer's name.

## Battle

Choosing Fight on the briefing loads a DW2-style battle on a sandy field, laid out from the briefing map. Every officer on the map is there with their own model and squad of spear soldiers. Allied and enemy officers fight each other, and the enemy gets reinforcements while its commander stands.

HUD: Morale bar, enemy officer name and life, radar and compass at top right. Portrait, name, life and Vector gauge at bottom left. K.O. count at bottom right. Battle messages ("X has begun battle with Y!!") in the middle.

| Action | Keyboard | Gamepad |
| --- | --- | --- |
| Move | WASD or arrows | Left stick or D-pad |
| Attack (4-hit combo) | J or Enter, or click | Square / X |
| Charge attack | K | Triangle / Y |
| Vector attack (when the gauge is full) | L or Space | Circle / B |
| Pause | Esc | Start |

Defeat the enemy commander to win. You lose if you fall, your commander falls, or time runs out.
