// Story, puzzles and dialogue for The Lantern Keeper's Last Tide.
// The chain is deliberately readable: every solution is hinted by a person,
// a sign, or the object itself, and Bram and Miso remember what Mira did.

export const ITEMS = {
  lantern: { icon: '🏮', name: 'Lantern', desc: 'My storm lantern. Still warm, still mine.' },
  matches: { icon: '🔥', name: 'Matches', desc: 'Dry matches in a waxed tin. For the great lamp, when it is ready.' },
  key: { icon: '🗝️', name: 'Brass key', desc: 'The workshop key, cold from under the bench.' },
  fish: { icon: '🐟', name: 'Silver fish', desc: 'A mackerel. Miso has already noticed it.' },
  oil: { icon: '🛢️', name: 'Whale oil', desc: 'A flask of generator oil, sealed with red wax.' },
  crank: { icon: '⚙️', name: 'Crank', desc: 'The generator crank. Heavy enough to mean business.' },
  cloth: { icon: '🧺', name: 'Lens cloth', desc: 'Soft linen, kept only for the great lens.' },
  shears: { icon: '✂️', name: 'Shears', desc: 'Greenhouse shears, sharp and faintly smelling of mint.' },
  flower: { icon: '🌼', name: 'Moonflower', desc: 'It opens only at dusk. Bram pretends not to like flowers.' },
};

export const HOTSPOTS = {
  harbour: [
    { id: 'notice', label: 'Notice board', x: 188, y: 346, w: 92, h: 112, walkX: 250 },
    { id: 'workshopDoor', label: 'Workshop door', x: 390, y: 286, w: 86, h: 182, walkX: 430 },
    { id: 'greenhousePath', label: 'Greenhouse →', x: 540, y: 372, w: 150, h: 100, walkX: 612 },
    { id: 'bench', label: 'Old bench', x: 610, y: 438, w: 170, h: 82, walkX: 695 },
    { id: 'bucket', label: 'Fish bucket', x: 692, y: 482, w: 72, h: 76, walkX: 724 },
    { id: 'crates', label: 'Oil crates · Miso', x: 798, y: 292, w: 112, h: 218, walkX: 852 },
    { id: 'bram', label: 'Bram the ferryman', x: 1032, y: 300, w: 150, h: 170, walkX: 1005 },
  ],
  greenhouse: [
    { id: 'harbourPath', label: '← Harbour', x: 48, y: 452, w: 150, h: 96, walkX: 150 },
    { id: 'shelves', label: 'Herb shelves', x: 82, y: 238, w: 448, h: 210, walkX: 320 },
    { id: 'shearsSpot', label: 'Shears by the can', x: 584, y: 448, w: 250, h: 112, walkX: 690 },
    { id: 'moonflower', label: 'Moonflower vine', x: 902, y: 132, w: 230, h: 420, walkX: 960 },
  ],
  workshop: [
    { id: 'harbourDoor', label: '← Harbour', x: 42, y: 320, w: 112, h: 226, walkX: 150 },
    { id: 'benchTools', label: 'Workbench', x: 82, y: 338, w: 300, h: 112, walkX: 280 },
    { id: 'clothSpot', label: 'Lens cloth', x: 438, y: 288, w: 96, h: 132, walkX: 484 },
    { id: 'portrait', label: 'Old keeper portrait', x: 512, y: 76, w: 166, h: 206, walkX: 595 },
    { id: 'generator', label: 'Generator', x: 640, y: 320, w: 272, h: 242, walkX: 760 },
    { id: 'lampDoor', label: 'Lamp room ↑', x: 1080, y: 290, w: 142, h: 256, walkX: 1120 },
  ],
  lamp: [
    { id: 'telescope', label: 'Telescope', x: 282, y: 306, w: 190, h: 240, walkX: 380 },
    { id: 'lens', label: 'Great lens', x: 522, y: 138, w: 236, h: 362, walkX: 640 },
    { id: 'vines', label: 'Storm vines', x: 448, y: 128, w: 390, h: 300, walkX: 640 },
    { id: 'logbook', label: 'Keeper’s log', x: 820, y: 398, w: 172, h: 138, walkX: 905 },
    { id: 'stairsDown', label: 'Down ↓', x: 1042, y: 408, w: 150, h: 140, walkX: 1100 },
  ],
};

export function freshState() {
  return {
    scene: 'harbour',
    inventory: ['lantern', 'matches'],
    selected: null,
    verb: 'look',
    flags: {
      keyTaken: false, fishTaken: false, catFed: false, oilTaken: false,
      workshopOpen: false, crankTaken: false, clothTaken: false,
      shearsTaken: false, flowerTaken: false, flowerGiven: false,
      generatorOiled: false, powerOn: false, vinesCut: false,
      lensClean: false, lampLit: false, bramMet: false,
    },
    miraX: 330, targetX: 330, face: 1,
  };
}

export function objectiveFor(state) {
  const f = state.flags;
  if (f.lampLit) return 'Objective complete: the harbour lamp is lit and the boats are coming home.';
  if (f.powerOn && f.vinesCut && f.lensClean) return 'Objective: light the great lamp with your matches.';
  if (f.powerOn) return 'Objective: clear the vines and clean the salt from the great lens.';
  if (f.workshopOpen) return 'Objective: wake the generator — oil first, then the crank.';
  if (f.keyTaken && f.oilTaken) return 'Objective: unlock the workshop with the brass key.';
  if (f.keyTaken && f.catFed) return 'Objective: take the whale oil from the crates Miso vacated.';
  if (f.keyTaken) return 'Objective: Miso is guarding the oil crates. She can be bribed.';
  return 'Objective: relight the harbour lamp before the storm reaches the boats.';
}

export function hintFor(state) {
  const f = state.flags;
  if (!f.keyTaken) return 'Look under the old bench. Keepers hide keys where only keepers look.';
  if (!f.catFed) return 'Take a fish from the bucket, select it, then click Miso on the oil crates.';
  if (!f.oilTaken) return 'Miso moved. Take the flask of whale oil from the crates.';
  if (!f.workshopOpen) return 'Select the brass key, then click the workshop door.';
  if (!f.crankTaken || !f.clothTaken) return 'In the workshop, take both the crank and the lens cloth.';
  if (!f.generatorOiled) return 'Select the whale oil, then click the generator.';
  if (!f.powerOn) return 'Select the crank, then click the oiled generator.';
  if (!f.shearsTaken) return 'The lamp-room vines need greenhouse shears. They wait by the watering can.';
  if (!f.vinesCut) return 'Select the shears, then click the storm vines in the lamp room.';
  if (!f.lensClean) return 'Select the lens cloth, then click the great lens.';
  if (!f.lampLit) return 'Select the matches, then click the clean, uncovered lens.';
  return 'You did it. Talk to Bram, or restart and try giving him the moonflower.';
}

function say(speaker, line, extra = {}) {
  return { speaker, line, ...extra };
}
function give(state, item) {
  if (!state.inventory.includes(item)) state.inventory.push(item);
}
function remove(state, item) {
  state.inventory = state.inventory.filter((id) => id !== item);
  if (state.selected === item) state.selected = null;
}

// One interaction. `verb` is look/take/use/talk; `item` is the selected
// inventory id (or null). Returns dialogue plus optional scene/toast/win.
export function interact(state, id, verb, item) {
  const f = state.flags;
  const using = (wanted) => item === wanted || (verb === 'use' && state.inventory.includes(wanted) && !item);

  switch (id) {
    case 'notice':
      return say('Notice board', '“Lamp out. Generator drinks whale oil. Lens hates salt. Vines hate shears.” Keeper shorthand, but honest.');
    case 'bench':
      if (!f.keyTaken) {
        f.keyTaken = true; give(state, 'key');
        return say('Mira', 'Under the bench, exactly where Gran always hid it: the brass workshop key.', { toast: 'Got: Brass key 🗝️' });
      }
      return say('Mira', 'Only splinters and a carved heart: “M + the sea, forever.” Gran had priorities.');
    case 'bucket':
      if (!f.fishTaken && !f.catFed) {
        f.fishTaken = true; give(state, 'fish');
        return say('Mira', 'One silver mackerel. Miso’s ears just rotated like harbour radar.', { toast: 'Got: Silver fish 🐟' });
      }
      return say('Mira', 'The rest of the fish are Bram’s supper. I am brave, not suicidal.');
    case 'crates':
      if (item === 'fish' && !f.catFed) {
        f.catFed = true; remove(state, 'fish');
        return say('Miso', 'Mrrp. (Translation: the oil flask is yours. We never speak of this.)', { toast: 'Miso moved off the crates' });
      }
      if (f.catFed && !f.oilTaken && verb !== 'talk') {
        f.oilTaken = true; give(state, 'oil');
        return say('Mira', 'A sealed flask of whale oil, still smelling of last winter’s generator.', { toast: 'Got: Whale oil 🛢️' });
      }
      if (verb === 'talk') {
        return say('Miso', f.catFed
          ? 'Purr. (She remembers the fish. Cats keep excellent accounts.)'
          : 'Mrow. (She is sitting on the oil, and she knows exactly what it is worth.)');
      }
      return say('Mira', f.catFed
        ? 'Crates of rope, tar and one very smug cat nearby.'
        : 'The oil flask is under Miso. Moving her by force would end our friendship and possibly me.');
    case 'bram': {
      if (item === 'flower' && !f.flowerGiven) {
        f.flowerGiven = true; remove(state, 'flower');
        return say('Bram', 'A moonflower? …Fine. It can ride in the bow. For luck. Not because it is pretty.');
      }
      if (f.lampLit) {
        return say('Bram', f.flowerGiven
          ? 'Lamp lit, boats safe, flower in the bow. Best bad night we have had in years, Mira.'
          : 'There she shines. Every boat on the water just breathed out at once.');
      }
      if (!f.bramMet) {
        f.bramMet = true;
        return say('Bram', 'Lamp’s out, storm’s coming, and your gran’s key is under the bench as always. Start there, keeper.');
      }
      if (!f.catFed) return say('Bram', 'Miso guards that oil like a tiny harbourmaster. A fish would settle the harbour dues.');
      if (!f.workshopOpen) return say('Bram', 'Key, oil, workshop. In that order. I will keep the boats pointed at where home ought to be.');
      if (!f.powerOn) return say('Bram', 'Oil the generator before you crank it. Your gran wrote that on the wall in letters of fire.');
      return say('Bram', 'I can hear the generator from here. Now the lens: cut the vines, wipe the salt, light her up.');
    }
    case 'workshopDoor':
      if (f.workshopOpen) return say('Mira', 'Into the workshop, where everything smells of oil and old storms.', { scene: 'workshop' });
      if (using('key')) {
        f.workshopOpen = true;
        return say('Mira', 'The brass key turns with a deep, satisfied clunk. The workshop is open.', { scene: 'workshop', toast: 'Workshop unlocked' });
      }
      return say('Mira', 'Locked. The keyhole is brass, the door is oak, and my optimism is not a tool.');
    case 'greenhousePath':
      return say('Mira', 'The greenhouse glows like a jar of captured summer.', { scene: 'greenhouse' });
    case 'harbourPath':
    case 'harbourDoor':
      return say('Mira', 'Back to the harbour, where the storm is clearing its throat.', { scene: 'harbour' });
    case 'shelves':
      return say('Mira', 'Mint, sage, and a label in Gran’s hand: “For storms, soup, and difficult ferrymen.”');
    case 'shearsSpot':
      if (!f.shearsTaken) {
        f.shearsTaken = true; give(state, 'shears');
        return say('Mira', 'Greenhouse shears, sharp enough for vines and ribbon-cuttings.', { toast: 'Got: Shears ✂️' });
      }
      return say('Mira', 'The watering can is full. The greenhouse is showing off.');
    case 'moonflower':
      if (!f.flowerTaken && verb !== 'look') {
        f.flowerTaken = true; give(state, 'flower');
        return say('Mira', 'One moonflower, open for exactly one dusk. Bram will pretend not to care.', { toast: 'Got: Moonflower 🌼' });
      }
      return say('Mira', 'Moonflowers open when the lamp should. Tonight they are early, or we are late.');
    case 'benchTools':
      if (!f.crankTaken) {
        f.crankTaken = true; give(state, 'crank');
        return say('Mira', 'The generator crank. Gran painted the handle red so nobody could “lose” it twice.', { toast: 'Got: Crank ⚙️' });
      }
      return say('Mira', 'Wrenches, fuses, and a notebook titled “Noises The Generator Makes And What They Mean.”');
    case 'clothSpot':
      if (!f.clothTaken) {
        f.clothTaken = true; give(state, 'cloth');
        return say('Mira', 'The lens cloth: soft linen, washed a hundred times, trusted with one job.', { toast: 'Got: Lens cloth 🧺' });
      }
      return say('Mira', 'The hook is empty. The cloth is with me, where it belongs.');
    case 'portrait':
      return say('Mira', 'Gran, first keeper of Saltmarsh. Her painted eyes say: oil before crank, Mira.');
    case 'generator':
      if (f.powerOn) return say('Mira', 'It hums a low, contented note. The lamp room stairs are lit.');
      if (item === 'oil' || (verb === 'use' && !item && state.inventory.includes('oil') && !f.generatorOiled)) {
        f.generatorOiled = true; remove(state, 'oil');
        return say('Mira', 'Oil in. The generator makes a small, hopeful glug.', { toast: 'Generator oiled' });
      }
      if (item === 'crank' || (verb === 'use' && !item && state.inventory.includes('crank'))) {
        if (!f.generatorOiled) return say('Mira', 'Cranking a dry generator would chew its gears. Oil first — Gran, the portrait, and Bram all agree.');
        f.powerOn = true; remove(state, 'crank');
        return say('Mira', 'One turn, two — and the workshop blooms with electric light!', { toast: 'Power on ⚡' });
      }
      return say('Mira', f.generatorOiled
        ? 'Oiled and waiting. It needs the crank from the workbench.'
        : 'Dry as a sermon. It needs whale oil, then the crank.');
    case 'lampDoor':
      if (!f.powerOn) return say('Mira', 'The lamp-room stairs are pitch dark. Power first; falling is not a puzzle solution.');
      return say('Mira', 'Up the iron stairs, toward the great glass eye of Saltmarsh.', { scene: 'lamp' });
    case 'stairsDown':
      return say('Mira', 'Down to the workshop. The generator hums me a working song.', { scene: 'workshop' });
    case 'telescope':
      return say('Mira', f.lampLit
        ? 'Through the telescope: fishing boats turning for home, lanterns bobbing like grateful stars.'
        : 'Through the telescope: six boats, one storm, and no light to steer by. Hurry, Mira.');
    case 'logbook':
      return say('Keeper’s log', '“Salt on the lens dims her by half. Vines do the rest. Clean, cut, then light — in any order but light last.”');
    case 'vines':
      if (f.vinesCut) return say('Mira', 'Cut vines curl on the floor like green punctuation.');
      if (item === 'shears' || (verb === 'use' && !item && state.inventory.includes('shears'))) {
        f.vinesCut = true;
        return say('Mira', 'Snip, snip, snip. The storm vines surrender the shutter.', { toast: 'Vines cut ✂️' });
      }
      return say('Mira', 'Storm vines have woven themselves across the shutter. I need something sharp — greenhouse sharp.');
    case 'lens': {
      if (f.lampLit) return say('Mira', 'She shines. Saltmarsh can find its way home tonight.');
      if (item === 'cloth' || (verb === 'use' && !item && state.inventory.includes('cloth') && !f.lensClean)) {
        if (f.lensClean) return say('Mira', 'Already clear enough to read tomorrow through.');
        f.lensClean = true;
        return say('Mira', 'Round and round with the linen. The salt film lifts, and the lens remembers the sky.', { toast: 'Lens cleaned ✨' });
      }
      if (item === 'matches' || (verb === 'use' && !item)) {
        if (!f.vinesCut) return say('Mira', 'Lighting her behind a curtain of vines would help nobody. Cut them first.');
        if (!f.lensClean) return say('Mira', 'A salt-filmed lens would scatter the light. Clean it with the linen cloth first.');
        f.lampLit = true;
        return say('Mira', 'The match catches. The great lamp wakes — and Saltmarsh harbour turns gold!', {
          toast: 'THE LAMP IS LIT ✨', win: true,
        });
      }
      return say('Mira', f.lensClean
        ? 'Clean, uncovered, waiting for a match.'
        : 'The great lens is filmed with salt. It needs the linen cloth from the workshop.');
    }
    default:
      return say('Mira', 'Nothing answers. The storm, rudely, does.');
  }
}

export const SHOT_STATES = {
  // Screenshot presets: real game states, reached through the same code
  // paths a player uses, so the cover shows a complete scene at a glance.
  1: { scene: 'harbour', miraX: 505, flags: { keyTaken: true, catFed: true, fishTaken: true },
       inventory: ['lantern', 'matches', 'key'], speaker: 'Bram',
       line: 'Lamp’s out, storm’s coming — and Miso just traded you the oil crates for a fish, keeper.' },
  2: { scene: 'greenhouse', miraX: 762, flags: { keyTaken: true, catFed: true, fishTaken: true, shearsTaken: true },
       inventory: ['lantern', 'matches', 'key', 'shears'], speaker: 'Mira',
       line: 'Shears by the watering can. The lamp-room vines will not enjoy this.' },
  3: { scene: 'workshop', miraX: 560, flags: { keyTaken: true, catFed: true, fishTaken: true, oilTaken: true, workshopOpen: true, crankTaken: true, clothTaken: true, generatorOiled: true, powerOn: true },
       inventory: ['lantern', 'matches', 'key', 'cloth'], speaker: 'Mira',
       line: 'Oil, crank, and the workshop blooms with light. Now for the lens.' },
  4: { scene: 'lamp', miraX: 430, flags: { keyTaken: true, catFed: true, fishTaken: true, oilTaken: true, workshopOpen: true, crankTaken: true, clothTaken: true, shearsTaken: true, generatorOiled: true, powerOn: true, vinesCut: true, lensClean: true, lampLit: true },
       inventory: ['lantern', 'matches', 'key', 'cloth', 'shears'], speaker: 'Mira',
       line: 'The match catches. The great lamp wakes — and Saltmarsh harbour turns gold!' },
};
