# NOSTRA TACTICS I — NOSTRAVECTOR prequel

Front end for NOSTRA TACTICS I, styled as a 2001 PS2 game after the Dynasty Warriors 2 menus. It runs in a fixed 4:3, 640×480 frame upscaled like a CRT.

Screens: title, rotating-cube main menu (Campaign, Free mode, Codex, Options), stage and side select, officer select, and a battle briefing on a 3D terrain map with blue and red markers for leaders and officers only, and movement arrows for the officers. The briefing has Background, Conditions, Allies, Enemies, Private and Fight options, like DW2.

## Run it

Open `index.html` in a browser. It works offline and straight from disk, with no server or build step needed.

Controls: mouse or touch, arrow keys with Enter and Esc, or a gamepad (D-pad or stick, A to confirm, B to go back).

On phones and tablets it fits the screen in either orientation; landscape gives the biggest picture, and in portrait the menus suggest turning the phone (tap the tip to hide it). On a touch screen the long lists (the battles in Free mode, the officers, the Codex) use bigger rows and scroll, and the stage select shows its battles in two columns instead of three, Everything that was set with ← → has tappable ◂ ▸ arrows: the difficulty on the stage select and Archamus's outfit on the officer select. In battle, touch screens get an on-screen stick and ATTACK, CHARGE, VECTOR, GUARD (hold), MAP and pause buttons, placed in the black bars in landscape and under the picture in portrait. Tapping the picture also attacks, skips cutscenes and closes the results. When you fall in battle, whoever you are playing, your own defeat plays first with your last words, then DEFEAT and GAME OVER, as it always did for a commander. Touch screens never mention keys: the buttons read just "Select", "Back", "Next" or "Skip", the title says TAP TO START, a cutscene says "Tap · Skip", and GAME OVER says TAP TO CONTINUE (`kbWrap` in `index.html` hides the key part of any label that starts "Enter · " or "Esc · ", including labels that appear later). Those buttons are bigger on touch screens too, and on the officer select they sit to the right, clear of the stats panel.

## Files

| File | What it is |
| --- | --- |
| `index.html` | The menu: scene, cubes, panels, audio and input |
| `battle.js` | The battle: field, soldiers, officers, combat, HUD, victory and defeat |
| `ending.js` | The endings: Obsidnia's, Primercer's and each Tyro brother's cutscene after Chapter 5, then the ending book |
| `three-bundle.js` | three.js r160 with GLTFLoader and SkeletonUtils, bundled for offline use |
| `fonts.css` | Archivo Narrow and PT Serif, embedded |
| `model.js` | The Obsidnia model as base64, so the page can load it from disk |
| `models/*.js` | The other officers, same format. Loaded when picked on officer select |
| `assets/*.glb` | Source models. The game doesn't load these directly |

Keep `index.html`, `battle.js`, `ending.js`, `three-bundle.js`, `fonts.css`, `model.js` and the `models` folder together.

## Officers

Obsidnia, Tyromairon, Archamus, Lord Zark, Taredesiba I, Tyronihlus, Tyrotaronus, Apolinothanatus and Primercer, and in Free mode also Hamadalia IX, Horpmala, Librae, Alenia, Archamostra, Gor'er'garen'dur and Thomas Hawthorne. Each one's stats and weapon are in the `ROSTER` array in `index.html` (placeholder numbers). To add an officer, pack the `.glb` into `models/<id>.js` in the same format and add a `ROSTER` entry with `file:'models/<id>.js'`.

### Healing items

As with the meat buns in Dynasty Warriors 2, healing items lie about the field. Walk over one to pick it up; only you can.

| Item | Looks like | Restores |
|---|---|---|
| Vital Orb | A green crystal | 30% of your life |
| Greater Vital Orb | A larger gold crystal | All your life |

Every battle starts with twelve (two of them Greater), always in the same places for that battle. A beaten enemy or third-party officer drops a Vital Orb, or a Greater one if they lead an army, whether they fall or retreat; about one trooper in 25 drops a Vital Orb. They show as green and gold diamonds on the radar, the wide map and the pause map, and battle saves keep the ones still lying about. The items are `ITEM` in `battle.js`.

### Movesets

Every officer fights in a way that fits who they are. Each one has their own four-hit combo, charge attack and Vector attack pose (`MOVES` in `battle.js`). Enemy and allied officers use the same moves. Quicker moves hit lighter and slower ones harder, so no one is simply stronger.

| Officer | Style | Combo (the fourth hit is the finisher) | Charge |
|---|---|---|---|
| Obsidnia | Destruction: brute force | Right and left hammer-fists, a double overhead smash, then a leap and ground-pound that hits all round | Shoulder charge |
| Lord Zark | The Prime Evil: savage | Forearm-blade sweeps from each side, a cross-slash with wings flared, then a spinning wing-slash that hits twice | Winged pounce |
| Primercer | Chaos: no pattern | Every blow is picked at random from spinning backfists, flailing double swings, a headbutt lunge, a jump kick and a wild hook, each at a random speed | Whirlwind that hits three times |
| Tyromairon | Darkness: patient and sly | Low darting thrusts from each side, a feint to the side, then a long-reaching twin blast | Shadow dash |
| Tyronihlus | Order: drilled and exact | Upright straight jabs in strict rhythm, then a stamp and two-arm drive | Marching triple thrust |
| Tyrotaronus | Neutrality: balance | Mirrored sweeps, a double push, then an even full turn | Both arms raised and brought down, hitting all round |
| Archamus | The Prime Good: righteous | Overhead hammer blow, wide hammer swing, uppercut, then a leaping judgment smash | Hammer thrust |
| Apolinothanatus | Light: graceful | Flowing sweeps that lift him off his feet, a pirouette, then a rising full pirouette | Gliding dash |
| Taredesiba I | The Emperor: the quickest fighter | Jab, cross, front kick (with his knee joints), then a spinning roundhouse | Flying knee |
| Alenia | The Empress: poised and precise | Crystal-staff sweeps from each side, a thrust, then the crystal raised for a burst of light all round her | Gliding thrust |
| Archamostra | His father's strength, but quicker | A rising cut, a hammer-fist, a spinning cleave that hits twice, then a leap that brings both fists down all round him | Shoulder ram |
| Librae | A duellist's footwork | A lunging thrust, a backhand cut, two crossing cuts, then a leap that brings her blade down all round her | A long running thrust, the fastest charge |
| Thomas Hawthorne | The Grand Imperarch: a drilled soldier of the Third World War | A short thrust from the hip, a backhand cut, his off hand driven in behind the blade, then a leap and a two-handed slam that hits all round | Shoulder barge that hits twice |
| Josiah Richards | The Prime Secretary: unhurried and exact | Long lashes of his golden chains from each hand, a double overhead chain slam, then a spinning sweep that hits three times all round | Both chains thrown forward, the longest reach of any move |

Josiah Richards's golden chains run from each hand and follow his arms (`addChains` in `index.html`).

**Energy swords.** The officers who fight unarmed carry energy swords from their bracer emitters: Obsidnia (violet), Tyromairon (a black core with a crimson edge), Tyronihlus (a steady teal), Tyrotaronus (silver), Apolinothanatus (radiant gold), Taredesiba I (cyan), Thomas Hawthorne (a steady Terra Imperia cyan, the colour of his suit's lights), and Primercer, who is unpredictable, wields two at once (green and magenta) that flicker and change length. Lord Zark keeps his forearm blades and Archamus his hammer. The blades are added to the models when they load (`BLADES` and `addBlades` in `index.html`), so they appear in the menu, in battle and on the GAME OVER screen, and follow every swing.

A press during a swing is held until the next blow can start, so mashing the attack button always chains the combo.

## Updating the model

After changing Obsidnia's `.glb`, rebuild `model.js` (the files in `models/` use the same encoding, wrapped as `(window.OBSIDNIA_MODELS=window.OBSIDNIA_MODELS||{})["<id>"]="…"`):

```sh
python3 -c "import base64;d=open('assets/NOSTRAVECTOR_Obsidnia_Remaster.glb','rb').read();open('model.js','w').write('window.OBSIDNIA_GLB=\"'+base64.b64encode(d).decode()+'\";\n')"
```

## Campaign

Chapter 1: The Apotheosis, the Infernal Legion against the Order of Archamus.

- Infernal Legion: Lord Zark (leader, 6★) with officers Obsidnia and Primercer.
- Tyromairon's Forces, allied with the Legion: Tyromairon (leader, 5★) with officers Tyrotaronus and Tyronihlus. They fight as a separate force in dark red, with their own leader, stars and officers.
- Order of Archamus: Archamus (leader, 7★) with officers Apolinothanatus and Librae.

On the briefing's Allies and Enemies pages only the leaders are shown, with yellow morale stars and troops. When a side has more than one force, left and right switch between their leaders. Officers are listed under their leader without stars; a leader with no officers has no Officers box.

A side's forces are `allyForces` and `enemyForces` in the stage data, each with `cmd`, `off`, `name`, `morale` and `troops`.

### Army colours

Each army takes its leader's colour, set in `FORCE` in `index.html`. It colours the leader and officer boxes on the briefing's Allies and Enemies pages, the troops' uniforms in battle and the leader's name on the target display. Morale stars stay yellow for every army.

| Leader | Colour |
| --- | --- |
| Lord Zark | Red |
| Archamus | Yellow |
| Primercer | Green |
| Josiah Richards | Gold |
| Taredesiba I (Taredesiban Empire) | Cyan |
| Tyromairon | Dark red |
| Obsidnia (chapter 3) | Dark purple |

Leaders not in the list fall back to blue for allies and red for enemies.

In Campaign, every character has their own campaign, set in `STORIES` in `index.html`. Only Obsidnia's is available from the start. The others open as you finish campaigns:

| Campaign | Opens after |
|---|---|
| Obsidnia | Available from the start |
| Primercer, Taredesiba I, Tyronihlus, Tyrotaronus | Obsidnia's campaign |
| Tyromairon | Tyronihlus', Primercer's and Tyrotaronus' campaigns |
| Archamus | Taredesiba I's campaign |
| Lord Zark | Obsidnia's, Tyromairon's and Archamus' campaigns |
| Josiah Richards, the Prime Secretary | Every other campaign (hidden until then) |
| Thomas Hawthorne (Free mode only, no campaign) | All 9 campaigns, Josiah Richards' included |

A character whose campaign isn't open yet is shown as a black silhouette, with what opens it under their stats. Once it is open but has no missions yet, it says "Campaign coming soon" and can't be picked. Each campaign is a list of chapters (`chapters` in `STORIES`) and is complete once every chapter has been won; a finished campaign is marked "Complete". Progress is only kept when you save it (see Saving and loading). For now only Obsidnia's campaign has chapters: Chapter 1, `CAMPAIGN` (The Apotheosis), Chapter 2, `CHAPTER2` (Exodus from Obra-Spira), Chapter 3, `CHAPTER3` (Invasion of Steca), Chapter 4, `CHAPTER4` (Invasion of the Minotaurus and Hamadalians), and Chapter 5, `CHAPTER5` (Invasion of the Taredesibans). His campaign is complete, and the campaigns it opens become available, once all five are won. Every campaign has five chapters (`CHAPTERS`). Primercer, Tyromairon, Tyronihlus and Tyrotaronus start the same way: Chapter 1 is the Apotheosis, on Lord Zark's side as in Obsidnia's, and Chapter 2 is the Exodus from Obra-Spira from their own army's side (`obraChapter`): Primercer leads his own forces as the third party, and the other three fight for Tyromairon's forces against Obsidnia. Primercer's, Tyronihlus's, Tyrotaronus's and Tyromairon's campaigns have all five chapters (see below). Once a campaign's written chapters are won, its pick list shows the next one as **Coming soon**, and it isn't complete, and opens nothing, until all five are won. So Tyromairon's campaign stays locked until Primercer's, Tyronihlus's and Tyrotaronus's each have all five. Gor'er'garen'dur, Alenia, Librae, Horpmala and Hamadalia IX have no campaigns and never will: they aren't in `STORIES`, so Campaign doesn't list them, and they are played in Free mode only. Picking an open character in Campaign gives a choice: **Continue: Chapter N** (when you have already won chapters of theirs since the game was opened), **Load progress…** (pick a save; each slot shows how far that character has got, and loading takes you straight to their next chapter's briefing, or back into the battle if it was saved mid-battle), or **Start from Chapter 1**. Starting over never loses progress you have already won. To add missions to another campaign, put its chapter objects in that campaign's `chapters`. The chosen character is marked "(you)" on the briefing map, and `{you}` in a chapter's text is replaced with their name.

### Chapter 1 intro

Starting Chapter 1 in Campaign plays an intro first (`intro:'reset'` on the chapter; Free mode never shows it). At night, in a shopping centre in a reality that no longer exists, a man seen only as a black silhouette is chased down the hall by men with torches and cornered at a dry fountain. He raises his arms, his golden chains light up, everything goes white, and the universe begins again from a single point that spreads out and settles into a turning spiral. The captions say that two sons were born in that new beginning, the Prime Evil and the Prime Good, and it ends on the title CHAPTER 1, THE APOTHEOSIS before the briefing. He isn't named, and nothing says where the shopping centre was. Enter, Esc or a click skips it. It is all built in `buildIntro` and played by `introFrame` in `index.html`; the captions are `CAPS`.

### Chapter 2: Exodus from Obra-Spira, and third parties

Chapter 2 puts three armies on one field:

| Force | Colour | Leader | Officers |
|---|---|---|---|
| Obsidnia's Forces (you, blue on the maps) | Purple | Obsidnia | none |
| Tyromairon's Forces (enemy, red on the maps) | Dark red | Tyromairon | Tyronihlus, Tyrotaronus, Librae, and sub-officers Skotarion and Nyxaeon |
| Primercer's Forces (third party, yellow on the maps) | Green | Primercer | Sub-officers Kaotheron, Ataxion, Dysnomar and Strobion |

The colour is each army's own (its briefing box, uniforms and flags), from `FORCE`. On the maps, allies are always blue, enemies red and third parties yellow.

Primercer's forces are a **third party**: they fight both other armies, and both fight them. On the briefing map their leader and officers are yellow T shapes with yellow arrows, and the briefing has a **Third Party** page alongside Allies and Enemies. The overview lists all three armies. In battle they are yellow on the radar and maps (officers as T shapes), in messages and in the pause screen's force boxes. Third-party officers go after the nearest officer of either other army, their troopers rush you like enemy troopers do, and in the Campaign Primercer retreats when beaten rather than falling. You win by defeating Tyromairon. The sub-officers are Oilkoumene with names of their own (`SUBS` in `index.html`). In battle they use the Oilkoumene model, a clone of Tyrotaronus's, tinted towards their army's colour with a blade to match, and fight with his moves. They have no encounter or defeat cutscenes, and in the Campaign they fall when beaten instead of retreating. The battlefield has no Solar Sanctum (`noSanctum`): Obsidnia's and Primercer's HQs are stone forts, Tyromairon's a basalt fort in scorched ground.

Any chapter can have a third party: give it `third` (the army's name), `thirdCmd` and `thirdOff`, a third entry in `morale` and `troops`, and optionally `cols` to set each leader's colour for that chapter. Its HQ goes in the top-left of the field.

### Chapter 3: Invasion of Steca

Obsidnia travels to Steca, a planet of blue land and red rivers, to take it from the Conqrix Tribes.

| Force | Colour | Leader | Officers |
|---|---|---|---|
| Obsidnia's Forces (you) | Purple | Obsidnia | none |
| Conqrix Tribes (enemy) | Bronze | Gor'er'garen'dur | Alenia, and his brother Trigor'garen'dur as a sub-officer |

Steca is its own world (`land:'steca'`): blue ground, grass and trees, dark blue roads, glowing red rivers, purple mountains under a violet sky, and none of Zark's scorched ground or lava. The briefing map is blue with red rivers too. Win by defeating Gor'er'garen'dur.

**Gor'er'garen'dur** is built from parts (`mkGorer` in `index.html`): a hunched, domed body in worn brown armour with brass bands and glowing purple cables, a great hammer on a long arm raised over his head, a cannon on his left shoulder, two lower arms each with a long blade and a hooked claw, and short clawed legs. He fights slowly and crushingly: a hammer blow, a blade slash, both together, then a leap that brings the hammer down all round him; his charge is a blades-first rush. He has his own encounter, defeat and retreat lines and a Codex entry. **Trigor'garen'dur** uses his brother's model in a steel tint. **Alenia**, Empress of the Conqrix Empire, has her own model (`mkAlenia`): a slender alien queen with pale lavender skin and large dark eyes, a spiked crown of glowing purple crystal with a halo, a tall flared collar, glossy black armour with purple panels and gold trim, a long purple cape, and a staff topped with a glowing crystal. She keeps her own colours in battle and fights with staff sweeps, a thrust and a burst of light all round her. As sub-officers, neither has cutscenes.

**Codex after Chapter 3:** once Obsidnia's Chapter 3 is won, his Codex entry changes to *Emperor of the Conqrix Empire*, and Alenia's says she rules beside him and is to be his wife. Codex entries can change like this with `alt` and a `when` test.

Free mode offers Invasion of Steca once Chapter 2 is won, from Obsidnia's side or the Conqrix Tribes'.

### Chapter 4: Invasion of the Minotaurus and Hamadalians

Two invaders come for Steca at once, and they fight each other as well as you. It is a three-way battle on Steca, and **you win only once both leaders have fallen** (`beatAll`); only you can finish either of them off. When one falls, a message says who is left.

| Force | Colour | Leader | Officers |
|---|---|---|---|
| Conqrix Empire (you) | Purple | Obsidnia | Alenia, Gor'er'garen'dur, Trigor'garen'dur |
| Hamadalian Empire (enemy) | Teal | Hamadalia IX | Sub-officers Varrox, Cassivex, Septimar, Aurelix, Decimor |
| Minotaurus Scourge (third party) | Lava orange | Horpmala | Minotaurus Gorvath (ash), Skarnox (bone), Velkrath (green), Murgash (blue), Thraxis (black), Zhulgor (orange) |

**Hamadalia IX**, Emperor of the Hamadalian Empire (`mkHamadalia`): green skin, pointed ears and yellow eyes, a bronze helmet with a red crest, segmented iridescent armour lined with glowing cyan, an eagle buckle, an armoured skirt, a ragged red cape, a glowing cyan gladius and a tall scutum with a cyan winged emblem. He fights like a drilled legionary: thrusts from behind the shield, a shield bash, a rising cut and a shield slam. His sub-officers use the same model without the helmet, and fight as he does.

**Horpmala**, Demon King of the Minotaurus Scourge (`mkHorpmala`): crimson hide split by glowing lava cracks, curled ram horns and two upright ones, burning eyes and fangs, spiked iron pauldrons hung with chains, a spiked belt, clawed hands, digitigrade legs, a barbed tail, and tattered bat wings with clawed tips. His wings and tail move like Lord Zark's. He fights savagely: raking claws, a horn gore and a winged leap that crashes down all round him. The Minotaurus use his model, each tinted its own colour.

Both have encounter, defeat and retreat lines and Codex entries. Free mode offers the battle (as *Minotaurus and Hamadalians*) from any of the three armies once Chapter 3 is won; whichever side you lead, both other leaders must fall. Long chapter titles shrink, and wrap onto two lines if they must, to fit their banners.

### Chapter 5: Battle of Timpur

With the Hamadalians and the Minotaurus Scourge now marching under his banner, Obsidnia turns the Conqrix Empire against the Taredesiban Empire.

| Force | Colour | Leader | Officers |
|---|---|---|---|
| Conqrix Empire (you) | Purple | Obsidnia | Horpmala, Alenia, Trigor'garen'dur, Gor'er'garen'dur, Hamadalia IX |
| Taredesiban Empire (enemy) | Cyan | Taredesiba I | none |

Win by defeating Taredesiba I, who stands alone at the head of his troops (with reinforcements while he stands). The field has no Solar Sanctum and none of Zark's scorched ground (`noScorch`). Free mode offers it, as the Battle of Timpur, from either side once Chapter 4 is won.

**At night** (`night`). The battle is fought under the same starry violet sky as Obsidnia's ending: `SKY.night` sets a dark gradient sky and fog, `lighting(true)` swaps the daylight for cool moonlight with a violet rim light, the mountain ring turns dusky purple, and a star field with a faint galaxy follows the camera. Every other battle calls `lighting(false)` and keeps the daylight. Free mode's Battle of Timpur is at night too.

**The burning camp** (`tareFire`, in `battle.js`). Once in the battle, when you enter Taredesiba I's camp or after five minutes of fighting (`FIRE_T`), whichever comes first, a cutscene plays:

1. Taredesiba I raises his blade and brings it down: "You want my camp? Then take it in ashes!"
2. A wide shot of his camp going up in flames, wall by wall.
3. Back on him, four duplicates of him appear round him one by one, each in a flash: "Now… which of us will you fight?"

Behind the fade back to battle the five change places, then scatter to five points fanned out from the camp, each leading troops of his own. They are identical, with the same name, banner, colour, model, life and moves, and each has his own army in the pause screen's force boxes. Only one is real. Beating a duplicate makes it vanish in a flash ("That Taredesiba I was only a duplicate!!") and costs its army morale; its troops fight on. Beating the real one wins as before. Reinforcements now arrive round any of the five, so they don't give the real one away.

The camp burns for the rest of the battle. Its fire drains the life of anyone not on Taredesiba's side who stands in it, but never their last point: it leaves them for the enemy to finish. The fire, the duplicates and their troops survive saving and loading mid-battle. Playing the Taredesiban side (his campaign's Chapter 1, or Free mode) the fire is his and yours: see Taredesiba I's campaign.

### The ending

Winning Chapter 5 in Campaign ends Obsidnia's campaign with his ending (`ending:'obsidnia'` on the chapter). Free mode never plays it.

1. **The cutscene.** This is the Taredesiban nightmare from NOSTRAVECTOR Remastered (`?ending=tared` there), shot for shot and line for line, in this game's look. It is 12,000,000,000 BC, on a world of the Conqrix Empire: dark basalt split by violet fire, under newborn blue stars and a young galaxy, with the black spires of the Conqrix citadel on the horizon. Taredesiba I, crowned, leads his host in ranks under cyan banners. The Conqrix legion stands behind Obsidnia, with Horpmala, Alenia, Hamadalia IX and Gor'er'garen'dur at its head. Both hosts turn to follow the fight and flinch from the blows.
   - Obsidnia mocks him, then breaks his ward of light with three bolts of dark magic.
   - He beats Taredesiba down blow by blow and throws him on his back.
   - Taredesiba calls on Archamus. A shaft of light answers, and the light wins the struggle between the two beams.
   - Obsidnia flees through a rift, promising to come back for the children of Timpur.

   Captions show who is speaking. Enter (A) goes to the next shot, and Esc (B) skips to the book.
2. **The ending book.** An open book tells what became of Obsidnia afterwards, with his head beside it, turned towards the pages. It follows the Nostrapedia: the Taredesibans worship Archamus from then on, and Obsidnia rules the Conqrix Empire with Alenia for more than a billion years. He builds the Grob Robotic Collective, which overthrows him eleven billion years ago, and he serves Lord Zark still. Enter turns the page. On the last page, or with Esc, the book closes.

Then the save screen comes up ("Obsidnia's campaign is complete!"), and from there you go back to the menu.

It is all in `ending.js`: the shots are `SHOTS`, what happens in each is `act`, and the book's pages are `PAGES`. To watch it without winning Chapter 5, add `?ending=obsidnia` to the game's address and press Start on the title screen. Nothing is saved.

## Endings for everyone

Every character with a campaign has an ending: a cutscene, then a book with their head beside it (`FILMS` and `BOOKS` in `ending.js`). Enter skips to the next shot, Esc to the book. Add `?ending=<id>` to the game's address and press Start on the title screen to watch any of them; nothing is saved.

| Character | Ending | `?ending=` | Plays after |
|---|---|---|---|
| Obsidnia | The Light at the Edge of the Dark | `obsidnia` | his Chapter 5 |
| Tyromairon | The Fall of Obra-Spira | `tyromairon` | his Chapter 5 |
| Tyronihlus | The Oath of Tyronihlus | `tyronihlus` | his Chapter 5 |
| Tyrotaronus | The Exile of Tyrotaronus | `tyrotaronus` | his Chapter 5 |
| Primercer | What Happens to Rulers | `primercer` | his Chapter 5 |
| Taredesiba I | **The Crown and the Light** | `taredesiba` | his Chapter 5, the Siege of Obra-Spira |
| Archamus | **Finding Archiostal** | `archamus` | his Chapter 5, Lord Zark Returns |
| Lord Zark | **A Prince Corrupted** | `lordzark` | winning Gardens of Archiostal, the last chapter of his campaign |
| The Prime Secretary | **Returning Home** | `primesecretary` | his Chapter 5, The Prime Secretary Walks Alone in Steca |

- **Taredesiba I: The Crown and the Light.** Timpur at dawn, after the wars. Crowned, he walks the processional between his host in ranks under cyan banners, remembering the night at the gates of the Conqrix when he called out and was answered. A shaft of light falls at its end and Archamus comes down in it. Taredesiba kneels and bows to him, and his host kneels behind him, row by row; Archamus tells him to rise, and goes back up into the light. The book: the Taredesibans have worshipped Archamus ever since, with no Order and no priesthood, only the oath every ruler of Timpur swears.
- **Archamus: Finding Archiostal.** The Malana Prime system: Archiostal, the Grek's garden station from NOSTRAVECTOR Remastered, turning over Malana, with the Sanctum Ring, the Seven Wards curving up like petals, and the Spire of Archamus at its centre, still dark. His light crosses the stars to it. Inside the ring, among the gardens and the lake under the golden ribs of the canopy, with the hull walls' lit decks on either side and the ring curving up ahead, he comes down hooded before five Grek wardens. They built the station to have somewhere to pray, and never knew to whom; he offers to guide them, and they kneel. He calls Apolinothanatus and leaves him to keep the light on, and the Spire's light kindles. The Grek are the Sevirrus project's rigged Grek (`models/grek.js`, `assets/grek.glb`).
- **Lord Zark: A Prince Corrupted.** Aridaxx, 1780 AD: the throne hall of Alphinos Keep at night, moonlight through tall windows, braziers along a red carpet to an empty throne. A prince stands at the foot of the dais (the Sevirrus project's model, `models/prince.js`, `assets/prince_1780.glb`; he is never named). The braziers gutter, and a voice in the dark asks why he should wait sixty years. Lord Zark comes out of the shadows, wings spread, and offers to show him how to take it, asking only to watch. The prince's eyes catch red, he snaps his neck to one side, walks up the dais and sits on the throne.
- **The Prime Secretary: Returning Home.** Norwich, 1980 AD, on a wet night: the hospital's lit windows and its MATERNITY sign, sodium lamps, a car of the time at the kerb. He walks up to the doors in the rain. In a quiet ward, by a bedside lamp, with rain on the window and the clock ticking, a mother sits up in bed with her newborn in her arms, talking to him. The Prime Secretary stands at the foot of her bed and watches, and his face never moves; she never sees him. He turns and is gone in a drift of gold. The mother and baby are built for the film (`mkMother` in `ending.js`).

## The Tyro brothers' campaigns

After the Apotheosis and the Exodus from Obra-Spira, Tyromairon, Tyronihlus and Tyrotaronus fight on under Tyromairon, with Librae and each other, in the same three chapters (`DISCIPLE`, `OBRA_DEF` and `CONQRIX_WAR` in `index.html`). Tyromairon leads in all three; if he falls, you lose. Playing Tyromairon, you are that leader.

### Chapter 3: The Disciple of Archamus

Lord Zark has not been seen since the Apotheosis, and Tyromairon blames Archamus and Apolinothanatus. He storms the Solar Sanctum, with Primercer's forces marching beside his own.

| Army | Leader | Officers |
|---|---|---|
| Tyromairon's Forces (you) | Tyromairon | Librae, Tyrotaronus, Tyronihlus |
| Primercer's Forces (allied, at first) | Primercer | none |
| Order of Archamus (enemy) | Archamus | sub-officers Heliodor, Solarian, Lumeron, Auricel and Phaethos |
| Apolinothanatus's Forces (enemy) | Apolinothanatus | sub-officers Elpidion, Anastor and Photiel |

All eight are Oilkoumene sub-officers (the Oilkoumene model, as Skotarion and the others are): Archamus's five are each tinted a light of their own, Apolinothanatus's three their own pale shades. Apolinothanatus's army is ivory. The field has the Solar Sanctum but no scorched ground. Win by defeating Archamus.

**Primercer changes sides** (`defect:'Primercer'`, `defectTo:'Archamus'`, in `battle.js`). After 200 seconds (`DEFECT_T`), or as soon as Apolinothanatus is beaten, Primercer gets a cutscene of his own, like an encounter: *"Tyromairon, you are so dull! Archamus, take me as your disciple!"* (one of three lines, `DEFECT_LINES`). Then he and his whole army go over to Archamus. He still leads them himself, under his own banner, and fights from where he stands. If he falls before then, he never changes sides. A save made after it keeps him on Archamus's side.

### Chapter 4: Defense of Obra-Spira

At night, under the same sky as the Battle of Timpur. Tyromairon holds Obra-Spira's castle with Librae, Tyrotaronus and Tyronihlus. Primercer, now Archamus's disciple, comes with his sub-officers Kaotheron, Ataxion, Dysnomar and Strobion, and will stop at nothing to destroy it.

**The castle** (`castle:'Tyromairon'`, in `battle.js`). Tyromairon's HQ is a castle: high walls with battlements, great towers with slate roofs, a keep at the back with lit windows and its own flag, and fires at every gate. The ground round it is kept clear. Its strength is the CASTLE bar under the timer. Primercer's troops and officers head for it through its gates, and every attacker inside its walls wears it down: troopers a little, officers more, Primercer most of all. Primercer joins the assault himself after two and a half minutes (`CASTLE_CMD_T`). It never mends. Messages warn when it drops below 75%, 50% and 25%. If it falls, you lose.

Win by defeating Primercer, or by holding the castle until time runs out (30 minutes): *Obra-Spira has held until dawn!!* (`timeWin` can now carry its own victory message.)

### Chapter 5: War with the Conqrix Empire

What if Tyromairon had taken the war to Steca, against his brother Obsidnia, Emperor of the Conqrix Empire?

| Army | Leader | Officers |
|---|---|---|
| Tyromairon's Forces (you) | Tyromairon | Tyrotaronus, Librae, Tyronihlus |
| Conqrix Empire (enemy) | Obsidnia | Alenia, Archamostra, Horpmala, Hamadalia IX, Trigor'garen'dur, Gor'er'garen'dur |

This battle is a **what if**: it never happened, and its briefing (in Campaign and in Free mode) opens by saying so. It is there only so that each brother's campaign has five chapters. Nothing else in the game follows from it, and no ending speaks of it. Win by defeating Obsidnia. Winning it completes the campaign, and plays that brother's own ending (`ending:'self'`: the brother you play).

**Archamostra** is Obsidnia's son, an Oilkoumene on his father's model in a cobalt of his own (`of:'obsidnia'`, `tint`). He has his own encounter, defeat and retreat lines, his own moveset and GAME OVER colour, a Codex entry, and he can be played in Free mode.

### Their endings

Each brother gets a cutscene of his own and then his own ending book, with his head beside it, the way Obsidnia does. They are in `ending.js`: the films are `FILMS`, each with its sets, cast and shots, and the books are `BOOKS`. Enter skips to the next shot and Esc skips to the book. To watch one without winning, add `?ending=tyromairon`, `?ending=tyrotaronus` or `?ending=tyronihlus` to the game's address and press Start on the title screen.

- **Tyromairon: The Fall of Obra-Spira.** This is the Oilkoumene nightmare from NOSTRAVECTOR Remastered, line for line, set in the same time. Tyromairon sits on the throne of the Oilkoumene Empire on Obra-Spira, among black glass spires, with Cyrannus filling the sky. Tyronihlus reports that the Rim has stopped paying, and strikes down one of three kneeling Oilkoumene ("Order is kept."). Tyrotaronus walks up the processional to warn his brother, refuses to stand with anyone, and leaves. Then comes the night it falls: the spires broken, a world burning in the sky, embers in the air. Tyromairon lets it burn and goes into the dark. The nightmare's last shot, which speaks to NOSTRAVECTOR's dreamer, is left out. The book ends with Tyromairon going into hiding.
- **Tyrotaronus: The Exile of Tyrotaronus.** On a world of Cyrannus, he parts from his brothers and walks away. In the Andromeda Galaxy he rules, standing giant above the galaxy with his arms held out over it. Then he comes down as a streak of light onto Tamez, in the Milky Way, a world of silver grass and black glass peaks, and sits in exile on a rock while days and nights pass. A card reads 2127 AD, and an astronaut walks up to him, and he lifts his head. The astronaut is NOSTRAVECTOR's own model (its `human_astronaut.glb`, in `models/astronaut.js`), with its arms and legs hung on pivots at the shoulders and hips as NOSTRAVECTOR does. The book ends with word reaching him that his father has returned.
- **Tyronihlus: The Oath of Tyronihlus.** On a burning world of the Order of Archamus at dusk, he cuts down the Order's gold troopers, then duels the acolyte Heliodor, beats him to his knees and demands to know where Archamus hides. "In the light." He strikes Heliodor down and swears to find Archamus and kill him. The book ends with him going into exile too, like Tyrotaronus.

None of them tells more of NOSTRAVECTOR than that.

### In Free mode

All three appear in Free mode once the chapter before them has been won, from either side. **The Disciple of Archamus** from the Order's side: defeat Tyromairon; Primercer changes sides to yours after 200 seconds. **Defense of Obra-Spira** from Primercer's side: win by destroying the castle (get your troops inside its walls) or defeating Tyromairon. **War with the Conqrix Empire** from the Conqrix side: defeat Tyromairon. Free mode never plays an ending. If you play Primercer, he does not change sides.

## Primercer's campaign

After the Apotheosis and the Exodus from Obra-Spira, where he leads his own forces as the third party, Primercer has become Archamus's disciple (as he does in the brothers' Chapter 3). In all three of his last chapters he leads his own forces with his four sub-officers, Kaotheron, Ataxion, Dysnomar and Strobion (`PRIM_OFF`). Winning Chapter 5 completes his campaign and plays his own ending (`ending:'primercer'`).

| Chapter | Battle | Enemy | Win by |
|---|---|---|---|
| 3 | **Siege of Obra-Spira** (`OBRA_SIEGE`): the Defense of Obra-Spira from his side, at night | Tyromairon, with Librae, Tyrotaronus and Tyronihlus, holding his castle | destroying the castle, or defeating Tyromairon |
| 4 | **Battle against Apolinothanatus** (`APOLIN`), before the Solar Sanctum | Apolinothanatus, with Elpidion, Anastor and Photiel | defeating Apolinothanatus |
| 5 | **Siege of Steca** (`STECA_SIEGE`), 45 minutes | Obsidnia, with Alenia, Horpmala, Hamadalia IX and Gor'er'garen'dur, holding his castle on Steca | destroying the castle, or defeating Obsidnia |

The two sieges use the castle from the Defense of Obra-Spira (`castle:` the leader whose HQ it is): your troops make for it, and every one inside its walls wears it down. In Free mode, the Battle against Apolinothanatus and the Siege of Steca can be played from either side once Primercer has reached them. From the Conqrix side of the Siege of Steca you hold the castle: win by defeating Primercer or holding out until time runs out (*Steca has held!!*), and lose if the castle falls. The Siege of Obra-Spira is Free mode's Defense of Obra-Spira, from Primercer's side.

### His ending

**What Happens to Rulers** (`FILMS.primercer` and `BOOKS.primercer` in `ending.js`; watch it with `?ending=primercer`). It follows NOSTRAVECTOR's Codex: Primercer is why the Oilkoumene Empire fell, though no one saw him do it.

- On a world of the Rim at dusk, Primercer talks three crowned kings of the Rim into no longer paying his brother. When one asks what happens when the Emperor comes for them, he promises that Tyromairon will not have time, and laughs in a burst of green fire.
- That same night he stands on a black rock above Obra-Spira, watching it burn as the fleets go in: "Chaos is not a ruler, brother. It is what happens to rulers."
- Later Tyromairon comes down onto the rock and finds only green embers. He swears to collect what Primercer owes him.
- Primercer walks into a ring of green fire, laughing, and is gone.

The book: no one saw him do it. He never took the throne, he was Archamus's disciple only until it stopped being fun, and he has never stayed anywhere long enough to be found.

## Taredesiba I's campaign

Opens once Obsidnia's campaign is complete. Taredesiba I leads the Taredesiban Empire in all five chapters, alone at the head of his troops with no officers (`TARE_TIMPUR`, `HAMA_PRIME`, `MINTROPOLIS`, `TARE_CONQRIX` and `TARE_OBRA` in `index.html`). Winning Chapter 5 plays his ending, *The Crown and the Light* (see Endings for everyone), then the save screen ("Taredesiba I's campaign is complete!"), and opens Archamus's campaign.

| Chapter | Battle | Enemy | Win by |
|---|---|---|---|
| 1 | **Battle of Timpur**, Obsidnia's last mission from Taredesiba's side, at night | Obsidnia, with Horpmala, Alenia, Trigor'garen'dur, Gor'er'garen'dur and Hamadalia IX | defeating Obsidnia |
| 2 | **Offensive on Hamadalia Prime**, a desert world (`land:'desert'`) | Hamadalia IX, with Varrox, Cassivex, Septimar, Aurelix and Decimor | defeating Hamadalia IX |
| 3 | **Siege of Mintropolis**, city of the Minotaurus Scourge (`land:'mintropolis'`), 45 minutes | Horpmala, with Gorvath, Skarnox, Velkrath, Murgash, Thraxis and Zhulgor, holding his castle | destroying the castle, or defeating Horpmala |
| 4 | **War on the Conqrix Empire**, on Steca: his version, without Horpmala or Hamadalia IX, whom he has beaten | Obsidnia, with Alenia, Archamostra, Trigor'garen'dur and Gor'er'garen'dur | defeating Obsidnia |
| 5 | **Siege of Obra-Spira**, at night, 45 minutes: one of the hardest fights in the game | Tyromairon, with Tyrotaronus, Tyronihlus, Primercer, Librae, Skotarion and Nyxaeon, holding his castle | destroying the castle, or defeating Tyromairon |

**The burning camp, from his side** (`tareFire:'ally'`, in `battle.js`). In Chapter 1 the fire is Taredesiba's own trick. When a Conqrix officer breaks into his camp, or after five minutes, the same cutscene plays with you as Taredesiba: he turns on the nearest Conqrix officer, raises his blade, the camp goes up in flames, and four duplicates of him appear. You stay where you are; the duplicates go out to points fanned across the field, each leading troops of his own, and fight as allied officers. The fire hurts only his enemies, never below their last point. A beaten duplicate vanishes ("One of your duplicates has vanished!!"). Free mode's Battle of Timpur from the Taredesiban side works the same way, even if you play an officer under him.

**Hamadalia Prime** is gold sand with paler dunes under a hot orange sky, red sandstone mesas and mountains, and an oasis river of turquoise water with palms and scrub only along its banks. **Mintropolis** stands on black basalt and ash under a sky lit red from below: its river is lava, its trees are dead, no grass grows, the ground round Horpmala's city is scorched and cracked with lava, and his castle is built of black stone. Both are themes in `start()` in `battle.js` (`DS` and `MT`, with `landLight` for their daylight), and the briefing map takes their colours too.

**Toughness** (`tough` on a chapter). The Siege of Obra-Spira has `tough:1.45`: the enemy's officers and leader have 45% more life and hit about a quarter harder, their reinforcements come that much more often (and more of them can be on the field), and the castle wears down that much more slowly. It only ever strengthens the enemy side; Free mode turns it off when you hold the castle.

**In Free mode** all four new battles can be played from either side once Taredesiba has reached them: Offensive on Hamadalia Prime, Siege of Mintropolis (from the Minotaurus side, hold until time runs out: *Mintropolis has held!!*), War on the Conqrix Empire, and Siege of Obra-Spira (from Tyromairon's side, hold until dawn).

## Archamus's campaign

Opens once Taredesiba I's campaign is complete. Archamus leads the Order of Archamus in all five chapters (`ARCH_APO`, `ARCH_HUNT`, `ARCH_MINTRO`, `DIRE` and `ZARK_RETURNS` in `index.html`). From Chapter 3 on, his five acolytes (Heliodor, Solarian, Lumeron, Auricel, Phaethos) are his sub-officers, and Apolinothanatus leads forces of his own beside him with Elpidion, Anastor and Photiel. Winning Chapter 5 plays his ending, *Finding Archiostal* (see Endings for everyone), then the save screen ("Archamus's campaign is complete!").

| Chapter | Battle | Against | Win by |
|---|---|---|---|
| 1 | **The Apotheosis**, from his side, with the intro | Lord Zark's Infernal Legion and Tyromairon's forces | defeating Lord Zark, or holding until the rite is complete |
| 2 | **Hunting Down the Remnants of Zark**: four armies on one field | Tyromairon's forces (Tyromairon, with Tyrotaronus and Tyronihlus each leading an army of his own), Obsidnia's forces (third party, yellow) and Primercer's forces (fourth party, cyan) | defeating Tyromairon, Obsidnia and Primercer |
| 3 | **Purifying Mintropolis**, Archamus hooded, 45 minutes | Horpmala and his six Minotaurus, holding his castle | destroying the castle, or defeating Horpmala |
| 4 | **Taredesiba in Dire Straits**, at Timpur at night | Obsidnia's Conqrix Empire: Alenia, Archamostra, Horpmala, Gor'er'garen'dur, Trigor'garen'dur and Hamadalia IX. Taredesiba I is a third party at peace with you | defeating Obsidnia; you lose if Taredesiba I falls |
| 5 | **Lord Zark Returns**, at the Solar Sanctum, with Apolinothanatus and Taredesiba I beside you | The Forces of Zark: Lord Zark, with Primercer (and his four sub-officers), Tyromairon (with Tyronihlus, Tyrotaronus, Skotarion, Nyxaeon and Librae) and Obsidnia (with his six) each leading an army | defeating Lord Zark |

**A fourth party** (`fourth`, `fourthCmd`, `fourthOff` and a fourth entry in `morale` and `troops`). It works like a third party, fighting every other army, but is cyan: cyan T shapes and arrows on the briefing map (its HQ is in the bottom-right), a **Fourth Party** page on the briefing, cyan on the radar, maps, messages and its pause box. Hunting Down the Remnants of Zark is the only battle with one. With `beatAll`, the fourth party's leader must fall too.

**Truce, protect and besiege** (in Taredesiba in Dire Straits):
- `truce:['Archamus','Taredesiba I']`: the armies of those two leaders never fight each other, whoever you play, in the Campaign and in Free mode. Neither side's officers or troopers target the other, and your own blows pass through the other side's troops.
- `protect:'Taredesiba I'`: if he falls, you lose (unless he is your own commander). He never retreats; he falls.
- `besiege:'Taredesiba I'`: the enemy's officers march on him instead of holding their ground.

**Hooded Archamus** (`models:{Archamus:'archamushooded'}` on a chapter). In Purifying Mintropolis Archamus wears his hood: `models/archamushooded.js`, packed from NOSTRAVECTOR Remastered's `archamus_hooded.glb` (kept in `assets/`). It has the same rig as his usual model and fights with the same moves. Any chapter can give a character another model this way. **In Free mode you choose his outfit**: on the officer select, ← → switches Archamus between unhooded and hooded (`OUTFITS` in `index.html`; the choice is kept with the settings as `hood`). Hooded, he fights the battle in the hooded model. The face on your plate in battle is always taken from the model you're fighting in, so it shows his hood whenever he wears it, in Free mode and in Purifying Mintropolis.

Armies with three or four leaders on a side (Lord Zark Returns) stand a ring further out on the briefing map so their markers don't overlap.

**In Free mode** all four battles after the Apotheosis can be played once Archamus has reached them: Hunting Down the Remnants of Zark from the Order's side or Tyromairon's, Purifying Mintropolis from either side (the Minotaurus hold until time runs out: *Mintropolis has held!!*), Taredesiba in Dire Straits from any of its three armies (the Order and the Taredesibans are at peace whichever you lead; from the Conqrix side both Archamus and Taredesiba must fall), and Lord Zark Returns from either side.

## Lord Zark's campaign

Opens once Obsidnia's, Tyromairon's and Archamus's campaigns are complete. Lord Zark leads the Infernal Legion in all five chapters (`CAMPAIGN`, `ZARK_FLIGHT`, `ZARK_CARAX`, `ZARK_UPSTART` and `ZARK_GARDENS` in `index.html`). Winning the last chapter plays his ending, **A Prince Corrupted**.

| Chapter | Battle | Your side | Against | Win by |
|---|---|---|---|---|
| 1 | **The Apotheosis**, as in every other campaign | Lord Zark with Obsidnia and Primercer, Tyromairon's forces | the Order of Archamus | defeating Archamus |
| 2 | **Archamus' Flight**, 30 minutes | Lord Zark (with Obsidnia), Tyromairon (with Tyrotaronus and Tyronihlus), Primercer | Archamus with Apolinothanatus | defeating Archamus before he reaches the gate of light |
| 3 | **Zark Lands on Carax**, close to Sagittarius A* | as in Chapter 2, with more morale and troops | the Conqrix Tribes (Gor'er'garen'dur with Trigor'garen'dur and Alenia), and Apolinothanatus's forces (with Elpidion, Anastor and Photiel) fighting beside them | defeating Gor'er'garen'dur |
| 4 | **That Foolish Upstart**: four armies on one field | Lord Zark; Obsidnia (with Alenia, Archamostra, Gor'er'garen'dur and Trigor'garen'dur); Tyromairon (with Tyrotaronus, Tyronihlus, Librae, Skotarion, Nyxaeon, Erebion and Achlyon); Primercer (with his four sub-officers) | Taredesiba I, alone; Horpmala and his six Minotaurus (third party, yellow); Hamadalia IX and his five Hamadalians (fourth party, cyan) | defeating all three leaders |
| 5 | **Gardens of Archiostal**, the Grek's garden station | as in Chapter 4, with Hamadalia IX and Horpmala now among Obsidnia's officers | Archamus, hooded, with his five acolytes; Taredesiba I with six knights; Grekitan with six Grek wardens; Apolinothanatus with his three | defeating Archamus |

Each chapter after the first has a field of its own: `flight`, `landing`, `upstart` and `gardens` in `LAYOUTS`. In That Foolish Upstart, Taredesiba I's city stands across a river to the north, the Minotaurus hold the west and the Hamadalians the east. The Gardens of Archiostal are fought inside the Grek's garden station, as Archamus's ending shows it (`land:'archiostal'`, `AR` in `battle.js`):

- **The field:** deep green meadow and groves, a chain of lakes along a winding stream, pale gravel paths lit by lamps, and a temple city of white walls and golden domes round the Spire at Archamus's HQ.
- **The station:** instead of mountains on the horizon, the hull walls of the Sanctum Ring run down the long sides of the field, decks of lit windows with teal strips and gold buttresses. Beyond either end the ring's floor curves up and over, and golden ribs arch across the glass from wall to wall.
- **The sky:** stars and the blue glow of Malana show in the open sky.

The camera sees further on this field so that the station stays in view.

**Carax** (`land:'carax'`) is a world close to Sagittarius A*, the black hole at the heart of the galaxy. Its ground is dark violet rock with glowing teal moss and crystal spires, and its rivers are blue-white plasma. Over the mountains rises Sagittarius A* itself, a black disc inside a blazing ring, among the crowded stars of the galaxy's centre, and its orange light falls across the field. It has none of Zark's scorched ground. The theme is `CX` in `start()` in `battle.js`, with its own sky, light and briefing-map colours.

**Escape** (`escape:true` on a chapter, with `X` on its layout). In Archamus' Flight a gate of light, a gold ring and a beam into the sky, stands at the far side of the field. It is also marked on the briefing map, with arrows showing Archamus's way to it, and on the wide map. Six seconds in, Archamus runs for it ("Archamus is making for the gate of light!!"). He moves at a bit over half his speed and only stops to fight whoever is right on top of him. His troopers go with him, his reinforcements arrive round him, and his officers keep close to him unless you come near. Once he has covered two thirds of the way, "Archamus has nearly reached the gate!!" warns you. If he reaches it, the battle is lost ("Archamus has escaped!!"). An escaping commander never makes the march on your camp. A mid-battle save remembers whether he is running.

**New sub-officers** (`SUBS` in `index.html`). Sub-officers have no cutscenes.

| Sub-officer | Model | Serves |
|---|---|---|
| Erebion, Achlyon | the Oilkoumene model, in Tyromairon's colour | Tyromairon |
| Taredon, Vaskiel, Orimund, Selvara, Halcyra, Brennoch (`TARE_KNIGHTS`) | Taredesiba I's model, each in a blue of its own | Taredesiba I |
| Thessik, Ulmagrek, Orrovin, Kessavar, Vaalmok, Iruthek (`GREK_WARDENS`) | the Grek model, each in a garden colour of its own | Grekitan |

**Grekitan**, warden of Archiostal, is the first Grek you can play. He uses the Grek model from Archamus's ending (`models/grek.js`; roster id `grek`) and leads the Grek Empire in green. The Grek model is painted in its vertices (`COLOR_0`) rather than with materials, so `prep` keeps vertex colours on, and `greenGrek` turns the skin of its face, ears and hands from the model's grey-khaki to green. Every Grek has it: Grekitan, his wardens (tinted on top, each in a colour of his own) and the Grek of Archamus's ending. He fights patiently and heavily: open-palmed strikes from each side, a two-handed shove, then a burst of the garden's light all round him. His charge is a shoulder-first rush. He has his own encounter, defeat and retreat lines, a GAME OVER colour and a Codex entry. Like every other character, he can be played in any Free mode battle where he isn't one of the enemy leaders.

**In Free mode** Lord Zark's four new battles can be played once his campaign has reached them. Archamus' Flight and That Foolish Upstart are played from the Legion's side. Zark Lands on Carax can also be played from the Conqrix Tribes' side, with Apolinothanatus's forces on your side, and the Gardens of Archiostal from the Order's side, where Grekitan leads his own army. With more than 18 battles, the stage select's list grows a row and the map moves back to make room.

## The Prime Secretary's campaign

Opens once every other campaign is complete. Josiah Richards leads the Secretariat, with no officers of his own. Once all eight of the other campaigns are complete he can also be played in Free mode and in custom battles; until then he is a locked "???" on Free mode's officer select. It has five chapters.

| Chapter | Battle | Against | Win by |
|---|---|---|---|
| 1 | **An Unauthorised Apotheosis** (`PS_APO`), with the reset intro | Lord Zark's Infernal Legion (Obsidnia, Primercer, and Tyromairon's forces with Tyrotaronus and Tyronihlus), and the Order of Archamus (Archamus with Apolinothanatus and Librae) as a third party at war with everyone | defeating both Lord Zark and Archamus before the rite is complete |
| 2 | **A Father's Mercy** (`PS_MERCY`), 30 minutes | Lord Zark's Legion (Obsidnia, Primercer, and Tyromairon's forces with Tyrotaronus and Tyronihlus); Archamus, with Apolinothanatus and Librae, is on your side | getting Archamus to the gate of light |
| 3 | **Richards on Carax** (`PS_CARAX`), on Carax by Sagittarius A* | Lord Zark's Legion (Zark with Obsidnia, Tyromairon with Tyrotaronus and Tyronihlus, Primercer). On your side the Prime Secretary leads Apolinothanatus, Librae, Elpidion, Anastor and Photiel, and Archamus leads his five acolytes | defeating Lord Zark |
| 4 | **Purification of Mintropolis** (`PS_PURIFY`), on Mintropolis | the Minotaurus Scourge (Horpmala and his six Minotaurus, holding his castle) and the Hamadalian Empire (Hamadalia IX and his five sub-officers, a third party at peace with the Scourge). On your side are the same officers as Chapter 3, with Archamus hooded | destroying the castle, or defeating both Horpmala and Hamadalia IX |
| 5 | **The Prime Secretary Walks Alone in Steca** (`PS_ALONE`), on Steca | the Allied Coalition: Lord Zark with Horpmala; Archamus with Taredesiba I, his six knights and the five acolytes; Apolinothanatus with his three and Librae; Tyromairon with Skotarion, Nyxaeon, Erebion, Achlyon, Tyronihlus and Tyrotaronus; Primercer with his four; Obsidnia with Alenia, Archamostra, Gor'er'garen'dur, Trigor'garen'dur, Hamadalia IX and Hamadalia's five; Grekitan with his six wardens. The Prime Secretary has no officers and no troops | defeating all seven leaders. Ends the campaign with **Returning Home** |

Neither of his sons asked their father, and nowhere in the rules he wrote does a son become a god. The field is the Apotheosis field (`unauthorised` in `LAYOUTS`, with the same river). Lord Zark and Archamus stand where they did in Chapter 1, and the Prime Secretary's camp is in the corner that was empty. The Sanctum stands round Archamus's HQ even though he leads a third party, and Lord Zark's scorched ground round his. The first bridge he comes near, Lord Zark brings down, as Archamus does in Chapter 1 on Zark's side, but with hellfire instead of light: he raises his arms and says "You will not cross this river, Father!". A column of fire then falls on the bridge, leaving burning wreckage and flames on its broken ends (`bridgeCut:{line, fire:true}` on the chapter; `bridgeCut:true` is still Archamus's golden light). Both shots now pick a camera position with no tree or rock in the way. Once both sons have fallen, a closing scene plays before VICTORY (`winCut:{line}` on the chapter). It opens on a wide shot from behind the Prime Secretary, standing alone and looking out over the field towards where they were. It then goes close on his face as he bows his head and says, to himself, "I don't want to hurt either of you." The line is set in quiet italics, with no name, because it's said to himself. If the last son's retreat scene is still playing, the closing scene waits for it to finish, and like the other cutscenes it can be skipped. Both sons have their own lines for meeting their father, set with `lines` on the chapter, which takes the place of a character's usual encounter lines in that chapter. The intro's closing title now shows the chapter it opens: here, AN UNAUTHORISED APOTHEOSIS.

## Custom battles

The last entry in Free mode's list, **✚ Make your own battle**, opens the custom battle maker. Every setting has ◂ ▸ arrows; ← → also change the selected one, and Enter steps it on. A map of the field beside the list shows the battle as it stands.

| Setting | Choices |
|---|---|
| Battlefield | any chapter's field (`LAYOUTS`) |
| World | Day, Night, Steca, Hamadalia Prime, Mintropolis, Carax, Archiostal |
| Time limit | 15, 30, 45 or 60 minutes |
| Win by | defeat the enemy leader; defeat every leader; stop the enemy leader escaping (a gate of light appears on any field); hold out until time runs out; storm the enemy castle; hold your castle |
| Enemy strength | Normal, Tough or Brutal (`tough`) |
| Your army, the enemy army | a leader, up to four officers, and Few, Normal or Many troops |
| A third army, and then a fourth | optional, each a leader with up to three officers; they fight everyone |

**Who can take part:**
- **Leaders:** any named character. Lord Sevirrus counts once he is open, and Josiah Richards once his campaign is.
- **Officers:** any of those, or any sub-officer.
- No one can be in two places at once.

The Solar Sanctum appears only when Archamus leads an army, and Lord Zark's scorched ground only round his own camp.

**Saving and playing:**
- **FIGHT!** saves the battle and goes on to the officer select. Choose anyone who isn't an enemy leader; anyone not already in your army joins it.
- **Save and go back** keeps it for later.
- Saved battles (up to six, kept in this browser under `obsidnia-custom`) are listed in Free mode with a ★. Picking one offers **Fight it**, **Edit it** and **Delete it** (Delete asks twice).
- A battle saved mid-fight from a custom battle carries its description, so it can always be loaded.

The code is `customStage`, `cbRows` and the `s-custom` screen in `index.html`.

## Thomas Hawthorne

Thomas Hawthorne, Grand Imperarch of Terra Imperia, comes from NOSTRAVECTOR Remastered, far in this reality's future.

- **The model:** `assets/thomas_hawthorne.glb`, packed into `models/hawthorne.js` (roster id `hawthorne`). It is Remastered's `assets/models/terra_imperia/thomas_hawthorne.glb`, rigged with Remastered's `nightmare/tools/haw_rig.py`: his parts are flattened, he is scaled to 1.9 m, and he gets the same 18-bone armature as Lord Sevirrus, knees included. The parts the rigging left behind unused were stripped out afterwards.
- **Unlocking:** he opens once all nine campaigns are complete, Josiah Richards' included. Until then he is a locked "???" on the officer select (saying "Complete all 9 campaigns") and in the Codex, as Lord Sevirrus is before his unlock. A locked character's name no longer shows under their silhouette either, for Lord Sevirrus and Josiah Richards as well.
- **Where to play him:** Free mode and custom battles. He has no campaign. He leads his own army in Terra Imperia crimson (`FORCE`), and can be any army's leader or officer in a custom battle.
- **Fighting style:** a drilled soldier with a Terra Imperia energy blade from his bracer (`BLADES`): a short thrust, a backhand cut, his off hand driven in behind the blade, then the slam from his fight on the Cygnus. His charge is a shoulder barge, and for the Vector attack he raises the blade to call the falling stars down.
- **Lines:** like Lord Sevirrus, beaten as an enemy he falls back instead of falling (`NO_CAMP` in `battle.js`), with one of three retreat lines, such as "Enough… Enough! This changes nothing." Falling while you play him, he says one of three last words, such as "Not here… not like this… There are older powers than mine… I see that now…". He has three encounter lines too, starting with "I survived the Third World War. I will survive you."
- **The rest:** a Terra Imperia crimson GAME OVER and a Codex entry.

## Lord Sevirrus

The prince from Lord Zark's ending (`models/prince.js`), crowned at last: Lord Sevirrus, King of Aridaxx.

- **Unlocking:** he can be played in Free mode and custom battles once Josiah Richards' campaign is complete. Until then he is a locked "???" on the officer select and in the Codex.
- **Fighting style:** he fights like a fencer from a court of 1780, with a crimson energy sabre that was Lord Zark's gift: quick thrusts, a backhand cut, a riposte, a long lunge, and a low fleche for his charge.
- **His last words:** he has no campaign, so his two kinds of last words are split between Free mode's two ways to meet him. Beaten as an enemy (in Free mode or a custom battle), he falls back like a campaign officer instead of falling, with one of three retreat lines, such as "Everyone kneels. Some of them just need help." Falling while you play him, he says only "Father, I'm sorry." He means his own father, not Lord Zark.
- **The rest:** he has his own encounter lines, a crimson GAME OVER and a Codex entry.

### A Father's Mercy

Archamus' Flight from the other side: the Prime Secretary won't hurt either son, so he covers Archamus's escape.

**The field.** `mercy` in `LAYOUTS` is the flight field with the sides swapped. The Prime Secretary and Archamus start at the Sanctum, the Legion lands to the south across the river, and the gate of light waits in the far north-east.

**The escape.**
- A few seconds in, Archamus runs for the gate ("Archamus is making for the gate of light!! Protect him!!").
- He pushes past troopers and stops only for officers, which means troopers can still hit him as he passes.
- He takes half damage, and if he falls the battle is lost.
- Getting him to the gate wins.

**The Legion.**
- Lord Zark hunts Archamus himself, at full speed, fighting only Archamus or you if you stand in his way. Left alone, he catches up about halfway.
- The Legion's officers all go for Archamus unless you come near them.
- Beating Zark only drives him back ("The Legion still hunts him!!"). The gate is the only way to win.
- Zark has his own lines for meeting his father here ("You'd let him go, Father? After everything?").

**The closing scene.** At the gate, Archamus turns his back to it, so its light shines behind him, and says "Thank you, Father." Then he steps through.

**How it's built.** A chapter's `runner` names who runs for the gate (by default, the enemy commander). A runner on your side wins by reaching it. `winCut` can take `who`, to give the closing line to someone else; it is spoken aloud, in quotes.

**Forts.** Officers leaving a fort now line up with the gate in the middle of the wall on the side they're heading for. Before, they could walk into the wall, and the enemy commander's march could get stuck the same way.

### Richards on Carax

Zark Lands on Carax from the other side. The gate of light carried Archamus to Carax, and his father went with him.

- **The field:** `caraxhold` in `LAYOUTS` is the landing field with the sides swapped. The Prime Secretary and Archamus hold the north-east, where the Tribes stood in Zark's chapter, and the Legion comes down in the south-west across the river of plasma.
- **Sagittarius A\*:** on Carax the black hole always hangs in the sky over the far side of the field from your camp, so it fills the view ahead of you whichever corner you start in. From the north-east here it sits in the south-west.
- **Your side:** for the first time the Prime Secretary has officers of his own: Apolinothanatus, Librae and Apolinothanatus's three. Archamus fights beside him with his acolytes.
- **Zark** has new lines for meeting his father here ("You saved him once. You will not save him twice.").

### Purification of Mintropolis

The Prime Secretary takes on two armies at once on Mintropolis.

- **The field:** `purify` in `LAYOUTS`. Horpmala's castle stands in the north and the Hamadalian camp in the east. A river of lava runs between both of them and your camp in the south-west, and only its bridges cross it.
- **Two enemies, one side:** the Hamadalians are a third party (yellow) at peace with the Scourge (`truce`), so the two armies never fight each other. Both fight you, and both leaders must fall (`beatAll`). Bringing down the castle wins outright.
- **Lines:** Horpmala and Hamadalia IX each have new lines for meeting the Prime Secretary.

### The Prime Secretary Walks Alone in Steca

The last chapter is the largest battle in the game and the hardest. Every army the Prime Secretary has fought, and every one that fought beside him, has joined the Allied Coalition against him: seven leaders, fifty officers and over 850 troopers.

- **Alone** (`alone`): he has no officers and no troops at all. The loose troop blocks and garrisons that would be his are left off the field, so every trooper on it is the coalition's.
- **The field:** `alone` in `LAYOUTS`. He comes up a valley in the south of Steca. Lord Zark holds the north, beyond a winding river, and the other six armies stand in an arc round the field. Their HQs are set by `EP` in the layout, one per entry of `enemyForces`, in order. Any layout can use `EP`.
- **Every leader** (`beatForces`): every enemy army's leader must fall, not just Lord Zark. The "Now defeat…" message lists the ones still standing.
- **Harder** (`tough:1.35`): the coalition's officers have more life and hit harder. Its garrisons are bigger, and Lord Zark's reinforcements come faster while he stands.
- **Lines:** Lord Zark and Archamus each have new lines for their father, and Archamus fights hooded.
- **The ending:** winning plays **Returning Home**, the Prime Secretary's ending, and completes his campaign. That also unlocks Lord Sevirrus.

**The Prime Secretary's battles in Free mode.** All five are listed once his campaign is open and has reached them. Until it is open, none of them is listed, so it stays a secret. Each can be played from the Secretariat's side or from the armies he fights:

| Battle | Other sides | Notes |
|---|---|---|
| An Unauthorised Apotheosis (`psApoFree`) | Infernal Legion, Order of Archamus | Three armies, each against the other two. The Order can also win by holding until the Apotheosis is complete (`timeWin`). Zark's bridge cutscene, the closing scene and the father lines are the Secretariat's only. |
| A Father's Mercy (`psMercyFree`) | Infernal Legion | Archamus' Flight on its own field (`flight`), with the Prime Secretary leading a force for Archamus: stop Archamus before he reaches the gate. |
| Richards on Carax (`psCaraxFree`) | Infernal Legion | The Legion lands in the south-west, as in Zark Lands on Carax (`landing`). Defeat the Prime Secretary. |
| Purification of Mintropolis (`psPurifyFree`) | Minotaurus Scourge, Hamadalian Empire | From the Scourge's side you hold the castle (`purifyhold`): lose it and you lose. From the Hamadalians' side you camp in the east and the castle belongs to the Scourge, the third party (`purifyhama`). If it falls, the battle goes on. Either way the other army is at peace with you, and you must defeat the Prime Secretary. |
| The Prime Secretary Walks Alone (`psAloneFree`) | Allied Coalition | You fight for the coalition, round Lord Zark in the north (`alonerev`, its armies' HQs set by `AP`). The Prime Secretary walks in alone (`alone:'enemy'`: no troops and no reinforcements) and twice as tough (`tough:2`), with lines of his own. |

## Saving and loading

Saves are only made when you choose to, but your progress is never lost to a refresh:

- **Refreshing the page** keeps the campaign progress you have made since opening the game, saved or not (it is kept for that browser tab).
- **Opening the game fresh** (a new tab, or after closing the browser) loads the progress from your most recent save slot automatically. Progress you never saved is gone once the tab is closed.

You can save:

- **After a campaign victory**, when the save screen comes up before the next chapter. Pick a slot, or "Continue without saving". Either way you go straight on to the next chapter's briefing (with its intro, if it has one); once that character's campaign is complete you go back to the menu instead.
- **Any time from Options**, with Save game and Load game.
- **During a battle**, from the pause menu (Esc), which has Resume, Save, Load and Retreat. A battle save holds the fight as it stands as well as your campaign progress: the time left, K.O. count, morale, the Vector gauge, whether the bridge is down, which officer cutscenes have played, and every unit's place, health and whether they have fallen or retreated, including reinforcements. Loading it, from the pause menu or from Options, rebuilds that battle and carries on from there, in Campaign or Free mode. Its slot shows the battle, who you were playing and the time left.

Each save goes where you choose: one of three slots kept in this browser (shown with how many campaigns are complete and when you saved), or a file. Saving to a file lets you pick the folder and name where the browser supports it (Chrome and Edge), and otherwise downloads `NOSTRA TACTICS I save.json`. Loading from a file opens that file again. Saving over a used slot, or loading one, asks you to press Enter again to confirm. Options (volume, difficulty and so on) are still kept on their own.

### Moving your data (itch.io)

A browser keeps the game's data for one web address only, so a copy of the game at a new address (on itch.io, say) starts empty. **Options → Move your data** carries everything across:

- **Export all data to a file…** writes one file, `NOSTRA TACTICS I all data.json`, holding everything the game keeps in this browser: the campaign progress you are playing now (and with it every unlock, such as Josiah Richards and Lord Sevirrus), all three save slots, your custom battles and your options (`allData`).
- **Import all data from a file…**, in the new copy, replaces all of that with the file's (`importAll`). It asks first, since it overwrites everything. A single save file from *Save to a file…* works here too, and loads its campaign progress only.

Inside another site's frame, as on itch.io, the browser refuses the save picker, so the file is downloaded instead, to the Downloads folder or wherever the browser asks (`writeFile`, also used by *Save to a file…*).

### Erasing your data

**Options → Erase save data** lets you start over:

- **Slot 1–3** erases that one save (`eraseSlot`). It asks you to press Enter again to confirm. An empty slot can't be picked.
- **Erase everything…** takes the game back to how it was the first time you opened it (`eraseAll`). It erases the campaign progress you are playing now, along with every unlock, such as Josiah Richards, Lord Sevirrus and Thomas Hawthorne. It also erases this tab's copy of that progress, all three save slots and your custom battles. It asks twice, since it can't be undone. Your options (volume, difficulty and so on) are kept.

Save files on your computer are left alone. You can still load one, or import an *all data* file, afterwards.

## Codex

The fourth cube on the main menu. It has an entry for each character, plus the Prime Secretary and the Oilkoumene, and shows the character's model next to the text. Each Vector's entry starts with their title and alignment. The entries are `CODEX` in `index.html`.

The lore so far:

- The Prime Secretary, an entity with no name, only a title, reset reality back to the Big Bang, and two sons were born from it: Lord Zark, the Prime Evil, and his brother Archamus, the Prime Good.
- The Oilkoumene is the species that all of Zark's sons belong to: Obsidnia, Tyromairon, Tyrotaronus, Tyronihlus, Primercer and Apolinothanatus. They are biological brothers, and each is a Vector.
- Librae is a female Oilkoumene, married to Tyromairon. She is an officer under Archamus in the Apotheosis, and under Tyromairon in the Exodus from Obra-Spira, and playable in Free mode. She uses the Oilkoumene model in a rose colour of her own on either side (`of` and `tint` on her `ROSTER` entry).

| Character | Title | Alignment |
| --- | --- | --- |
| Lord Zark | The Prime Evil | Chaotic Evil |
| Archamus | The Prime Good | Lawful Good |
| Obsidnia | Vector of Destruction | Chaotic Evil |
| Tyromairon | Vector of Darkness | Neutral Evil |
| Primercer | Vector of Chaos | Chaotic Neutral |
| Tyronihlus | Vector of Order | Lawful Evil |
| Tyrotaronus | Vector of Neutrality | True Neutral |
| Apolinothanatus | Vector of Light (once the Vector of Despair) | Neutral Good (once Neutral Evil) |

Titles and alignments follow the Nostrapedia in NOSTRAVECTOR Remastered. The Prime Secretary, father of Zark and Archamus, has no name here, only his title: this is the first game in the series, and his name doesn't come until a later one. His Codex entry shows golden chains, the only form he appears in, instead of a model (Lawful Evil, as in Remastered). Once every other campaign is complete, his entry changes: it reveals his full name, Josiah Richards, and shows his model (`models/primesecretary.js`), and his own campaign opens. He isn't offered in Free mode.

## Free mode

Free mode offers every campaign battle you have reached (`FREE` in `index.html`). The first chapter of a campaign is always there; a later chapter appears once the chapter before it has been won, in this session or in a save you have loaded. So The Apotheosis is always available, and Exodus from Obra-Spira appears once Obsidnia's Chapter 1 is won. In Free mode beaten officers fall instead of retreating, and there are no cutscene intros.

**Exodus from Obra-Spira** can be played from any of its three armies. The one you lead is your side. Tyromairon's Forces stay the enemy unless you lead them, in which case Obsidnia's Forces are the enemy, and the army left over is the third party:

- **Obsidnia's Forces**: as in the campaign. Defeat Tyromairon; Primercer's Forces are the third party.
- **Tyromairon's Forces**: defeat Obsidnia; Primercer's Forces are the third party.
- **Primercer's Forces**: defeat Tyromairon; Obsidnia's Forces are the third party.

The leaders of the other two armies can't be picked as your officer for that side.

**The Apotheosis**: after picking it you choose a side:

- **Order of Archamus**: start under Archamus. Win by defeating Lord Zark, or by protecting Archamus until time runs out and the Apotheosis is complete.
- **Infernal Legion**: start under Lord Zark. The same battle as Chapter 1.

Officer select then offers every officer except the other side's leader:

- If you pick that side's leader, you lead the army.
- If you pick an officer from that side, you play them in their usual place.
- If you pick anyone else, such as Taredesiba I, you join as an officer under that side's leader.
- An officer from the other side changes sides and is no longer in the enemy army. For example, Obsidnia with the Order, or Apolinothanatus with the Legion.

The side choice is `SIDES` and `freeStage()` in `index.html`.

## Battle

Choosing Fight on the briefing loads a DW2-style battle laid out from the briefing map at 20 times its size: an 800×600 field, about a minute's run corner to corner. Roads and the river from the briefing map are on the ground, and each side's HQ is a walled fort with a gate on every side and flags in its army's colour. The land changes across the field:

- **The Solar Sanctum**, around Archamus's HQ: a white marble fort with a tiled plaza, a golden sun emblem, a colonnade, braziers, and a spire crowned with a turning sun. Its roads are paved and lined with golden-capped obelisks.
- **Lord Zark's ground**, around his HQ: scorched earth, glowing lava cracks and pools with embers, a burning sigil in a basalt fort, dead trees and obsidian spikes.
- **The river and meadows**: green banks and meadows with cypress and broadleaf trees, grass and flowers, and wooden bridges where the roads cross. The river can't be waded: the only way over is a bridge, and there's at least one in each third of its length. Officers and troops whose target is across the water head for the nearest bridge.
- **Between the HQs**: sandstone mesas, temple ruins with standing and fallen columns, violet crystal clusters on high ground, boulders and craters.
- **Around the field**: a ring of mountains on the horizon.

### Battlefields

Every chapter has a field of its own, set by `layout` on the chapter and described in `LAYOUTS` in `index.html`. A layout places each HQ, runs the river, lays the roads and adds the features below. The briefing map shows the same layout. A chapter played from the other side, like the Apotheosis on Archamus's side or Timpur on Taredesiba I's, keeps its field, with your HQ always at `A`.

| Layout | Chapter | The field |
| --- | --- | --- |
| `classic` | The Apotheosis | The original field: the camps in opposite corners, a river between them. |
| `exodus` | Exodus from Obra-Spira | A pass between two ridges, Tyromairon across the way out, Primercer coming over the northern ridge, the outskirts of Obra-Spira behind you. |
| `serpent` | Invasion of Steca | A red river in a great S across the field. |
| `plateau` | Invasion of the Minotaurus and Hamadalians | High ground in the middle, ringed with rock and moated on its far side; the two invaders' camps in the northern corners. |
| `timpur` | Battle of Timpur | The city of Timpur between the camps, its streets on a grid. |
| `disciple` | The Disciple of Archamus | The Sanctum on a hill, its river round it, open only at the back. |
| `obra` | Defense / Siege of Obra-Spira | A belt of forest between the castle and the enemy, with two roads through it. |
| `ridge` | War with the Conqrix Empire | A long ridge across the field with three passes. |
| `highlands` | Battle against Apolinothanatus | Rough hills and boulders, a stream that runs down from the north and ends in the field. |
| `moat` | Siege of Steca | Obsidnia's castle inside a moat of red water. |
| `canyon` | Offensive on Hamadalia Prime | A winding canyon of red rock, the oasis river along the south. |
| `lavamoat` | Siege of Mintropolis | Horpmala's castle ringed by lava, a basalt ridge to the north. |
| `lavaline` | Purifying Mintropolis | From the east this time, over a lava river between two walls of rock. |
| `marsh` | War on the Conqrix Empire | North against south, over a river that winds back and forth. Five bridges. |
| `funnel` | Taredesiba's Siege of Obra-Spira | Up a valley that narrows between cliffs to the castle gates. |
| `island` | Hunting Down the Remnants of Zark | Four camps in four corners round an island of ruins. |
| `outskirts` | Taredesiba in Dire Straits | The streets of Timpur round Taredesiba, a river cutting off your camp. |
| `zarkreturns` | Lord Zark Returns | The Sanctum on your side, a broad river across the field, many mesas. |

What a layout can set:

- `A`, `E`, `T`, `F`: where your HQ, the enemy's and a third and fourth party's stand, in briefing-map units (x −20 to 20, z −15 to 15). A third or fourth party the layout doesn't place gets the free corner furthest from the others.
- `river`: one river, lava flow or moat. It can be `ns` or `ew` (meandering across the field), `line` (from `a` to `b`), `wave` (a big S), `ring` (round a point, closed or an arc from `a0` to `a1`), or `pts` (a stream along given points, which can end in the field). The river is always kept clear of the HQs, except a moat drawn round one. `bridges` sets the least number of bridges; more go wherever a road crosses.
- `via`: the main road's bends from your HQ to the enemy's. `spurs` are other roads. `roadT`/`roadF` are a third or fourth party's road, which otherwise runs to the nearest point of the main road.
- `ridges`: lines of cliffs on raised ground. Wherever a road crosses one there is a pass.
- `plateau`: raised high ground `{c, r, h}` with rocks round its rim, open where the roads climb up.
- `lakes`: still water, a list of ellipses `{c, rx, rz, a}` (`a` turns it). Lakes block movement and lower the ground, as the river does.
- `forest`: dense woods, a list of `{c, r}`. `city`: streets of houses `{c, hw, hd}`, some of them burnt-out shells, all of which block movement.
- `hills` (how rough the ground is), `trees` (a multiple), and how many `mesas`, `ruins`, `boulders` and `crystals`.

A chapter without a `layout` gets the classic field.

The Sanctum is always around Archamus's HQ, whichever side you play. Units walk around rocks and mesas, and the wide map shows all of the above. Static scenery is merged into one mesh, and units past the fog aren't drawn. Every officer on the map is there with their own model and squad of troopers (11 for an enemy officer, 14 for the enemy commander, 8 for an allied officer), and loose squads of troopers hold their ground around the field. Allied and enemy officers fight each other, and the enemy gets reinforcements while its commander stands.

HUD: Morale bar, target and map at top right. Portrait, name, life and Vector gauge at bottom left. K.O. count at bottom right. Battle messages in the middle. "X has begun battle with Y!!" is announced once, between the two leaders, when the battle starts; officers fighting each other are not announced.

In Chapter 1 on Lord Zark's side (and the same battle in free mode on the Infernal Legion's side), the first bridge you come near never gets crossed. Before you reach it, a cutscene plays:

1. Archamus raises his arms in the Sanctum ("None of you will set foot in the Sanctum!") and calls down the light.
2. A beam of light falls on the bridge and blows it apart.

That bridge is gone for the rest of the battle, so the river can only be crossed at the others. Skipping the cutscene still destroys the bridge. The stage turns this on with `bridgeCut` in `index.html`.

Beaten officers get a cutscene, as in Dynasty Warriors 2. This covers enemy officers and leaders with their own model, but only when you beat them yourself. When an ally officer beats one, no cutscene plays: they still retreat (Campaign) or fall (Free mode). Only you can defeat the enemy commander: allies can wear him down, but never below 1 HP. What happens depends on the mode:

- **Campaign:** they retreat instead of dying, so they can come back in later chapters. The screen cuts to them reeling as they say a retreat line, then they turn and run off the field. "X has retreated!!" counts as a defeat for morale and your officer count. When the enemy commander retreats, you win.
- **Free mode:** they're defeated. It cuts to them staggering, dropping to one knee for their last words, then collapsing. The enemy commander's defeat plays before VICTORY.

Your own commander never retreats. If Lord Zark falls while you fight for Zark, or Archamus falls while you fight for Archamus, his death cutscene plays in every mode, even in the Campaign. This happens whoever beats him, and even when you are the commander yourself. Then DEFEAT comes up, followed by a GAME OVER screen for the character you were playing. Their model kneels in defeat with their name below, and the glow, embers and torn flags are in their own colour (`GO_COL` in `battle.js`): Lord Zark red, Obsidnia purple, Primercer green, Tyromairon dark red, Tyronihlus teal, Tyrotaronus silver-cyan, Archamus gold, Apolinothanatus pale gold, Taredesiba I cyan, Josiah Richards gold. Every character you can play has one, Grekitan and hooded Archamus included. Those who carry no Oilkoumene standard leave their own things on the floor instead of torn flags (`PROPS` in `gameOver`):

- **Josiah Richards:** broken golden chains
- **Hamadalia IX:** his legion's eagle standard and a split shield
- **Horpmala:** a snapped horn, iron chains and glowing cracks
- **Alenia:** shards of crystal and her broken staff
- **Gor'er'garen'dur:** his great hammer
- **Grekitan:** a fallen garden lamp among scattered leaves
- **Thomas Hawthorne:** Terra Imperia's black-and-crimson standard, his reactor heart cracked and guttering, and his service ribbons torn off

The GAME OVER colours for the newer characters: Hamadalia IX teal, Horpmala orange, Alenia violet, Librae rose, Archamostra cobalt, Gor'er'garen'dur bronze, Grekitan green, Thomas Hawthorne Terra Imperia crimson. Thomas Hawthorne bends his knees to kneel too. Taredesiba I bends his knees to kneel, since his rig has knee bones. The reason is shown under GAME OVER: if you fell, it says that you have fallen; if you are still standing but your commander fell, your character is still shown and it says that Lord Zark (or Archamus) has fallen. Press Start (Enter) to go back to the menu.

Nothing here is tied to Lord Zark or Archamus: your commander is whoever the chapter sets as `allyCmd`. To give a new chapter a new commander, set `allyCmd`/`enemyCmd` on it in `CAMPAIGN`, give him a `ROSTER` entry with a model, and optionally a colour in `FORCE` (`index.html`) and `GO_COL` plus last words in `DEFEAT_LINES` (`battle.js`). Without those he uses his army's colour and a default line. His death cutscene, "*X* has fallen" and the GAME OVER screen follow automatically. One thing is still per-commander: the battlefield puts Archamus's Solar Sanctum around his HQ and Lord Zark's scorched ground around any other commander's.

Each officer has three retreat lines and three last words (`RETREAT_LINES` and `DEFEAT_LINES` in `battle.js`). If two cutscenes come at once, the second plays straight after the first.

Enemy troopers are a real threat, as in the older Dynasty Warriors games:

- When you're close, they come for you and surround you, each from its own side.
- They attack fast and hit you two and a half times as hard as they hit other soldiers, scaled by the difficulty.
- Every hit stops your combo and staggers you for a moment. Five hits in a row knock you down, and you're briefly safe while you get up.
- Stand still in a crowd and it will kill you. Keep moving, guard, or clear them with the Vector attack, which works even while you're staggered.

**Troop numbers.** Battles are crowded: a chapter starts with roughly 350 to 700 soldiers.

- **Garrisons** cover the whole field. A block of troopers stands about every 80 paces, wherever there's open ground outside the camps, the river and the rocks.
- Each block belongs to the army whose HQ is nearest. The enemy's reach is a fifth further than anyone else's, so most of the field is his.
- A block wears the colour of its side's nearest leader and holds its ground until something comes near.
- Enemy blocks are the biggest (about 7 troopers to your side's 4), scaled by each side's `troops` and by `tough`.
- **Enemy reinforcements** come every 22 seconds in waves of ten round the commander, for as long as the enemy has lost more than a tenth of the troopers it started with.
- To keep the frame rate up, troopers past the fog aren't drawn.

Enemy officers don't wait at their posts. A few seconds into the battle, each one leaves its post and takes the fight to you. It heads for you if you're anywhere near, otherwise for the nearest of your side's officers, otherwise for your camp, with its troopers following. Officers see you from further away than troopers do, go for you over anyone else when you're in reach, and attack almost twice as often as before. An officer under orders of its own keeps them: in Dire Straits they still march on Taredesiba I, and in a siege the attackers still make for the castle.

**The commander's march.** When the battle turns against the enemy, its commander leaves his HQ and marches on your camp. His troops go with him, and his reinforcements arrive round him on the way. "*X* is marching on our camp!!" announces it. This happens, checked once a second after the first 40 seconds, when any of these is true:

- His own army is down to two morale stars.
- His side is two stars behind yours on average.
- Half his officers have been beaten, or his only one.
- The last third of the time is running out and his side is no better off than yours.

Once he's inside your camp ("*X* has broken into our camp!!"), your commander's army loses a star of morale every 8 seconds. Only you can beat him, so go back and stop him. An enemy commander already attacking a castle (after the first two and a half minutes of a siege) carries on with that instead. A mid-battle save remembers whether he is marching.

Encounters work like Dynasty Warriors 2: the first time you come within reach of a playable enemy officer, the screen fades to black and cuts to them. The battle freezes, and in a letterboxed shot the officer turns to face you and strikes a pose. Their leader's name and their own name come up, and they say a line. Then it fades back to the battle. Each officer gets one cutscene per battle. Enter, J, Space or Esc (A, X or Start on a gamepad) skips it, and Options › Subtitles Off hides the line. Each officer has three lines, and one is picked at random each time. They're the same in every chapter and in free mode, except where an officer has lines for one army: a key `Name@Leader` is used when they fight under that leader. Librae speaks differently under Archamus than at her husband's side, and Alenia differently defending Steca under Gor'er'garen'dur than as Obsidnia's Empress. The lines are `LINES` in `battle.js`, and `RETREAT_LINES` and `DEFEAT_LINES` work the same way.

The target display works like Dynasty Warriors: the army's leader on top in the army's colour, then the unit you hit. Hitting Archamus shows "Archamus / Archamus", hitting his officer shows "Archamus / Apolinothanatus", and hitting one of his soldiers shows "Archamus / Trooper". Your own plate does the same, for example "Lord Zark / Obsidnia".

Map: M (or Tab, or Select on a gamepad) switches between the minimap (the area around you) and the wide map (the whole field). Options › Battle map sets which one a battle starts with, and the last one you used is remembered. The pause screen shows the whole field with officer names, and a box for each force in its army colour, as on the briefing: leader, morale stars and officers. An officer who has been defeated is removed from their leader's officer list. When a leader has no officers left, the Officers heading goes too.

Morale stars change during battle:

- Each force has its own stars. Every 20 troopers a force loses costs its leader one star ("Archamus's morale has fallen!!").
- When an officer is defeated, their army loses a star and the army that defeated them gains one.
- Stars stay between 0 and 8.

The stars show next to the leader's name on the target display and on your own plate, and on the pause screen. The Morale bar at the top compares the two sides' stars, adding up each side's forces.

| Action | Keyboard | Gamepad |
| --- | --- | --- |
| Move | WASD or arrows | Left stick or D-pad |
| Attack (4-hit combo) | J or Enter, or click | Square / X |
| Charge attack | K | Triangle / Y |
| Vector attack (when the gauge is full) | L or Space | Circle / B |
| Guard (hold; blocks hits from the front) | Shift or U | LB / RB |
| Minimap / wide map | M or Tab | Select |
| Pause | Esc | Start |

Defeat the enemy commander to win. You lose if you fall, your commander falls, or time runs out. Every defeat ends on the GAME OVER screen.
