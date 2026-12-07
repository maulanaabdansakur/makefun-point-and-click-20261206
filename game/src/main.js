// Game shell: input, walking, dialogue, inventory and the render loop.
// Scene painting lives in scenes.js; puzzles and dialogue in story.js.

import { PAINTERS, SCENE_NAMES, drawMira, drawHotspots } from './scenes.js';
import { HOTSPOTS, ITEMS, SHOT_STATES, freshState, hintFor, interact, objectiveFor } from './story.js';
import { playClick, playGull, playPickup, playUnlock, playWin, toggleSound } from './audio.js';

const canvas = document.getElementById('scene');
const ctx = canvas.getContext('2d');
const speakerEl = document.getElementById('speaker');
const lineEl = document.getElementById('line');
const objectiveEl = document.getElementById('objective');
const sceneNameEl = document.getElementById('sceneName');
const inventoryEl = document.getElementById('inventory');
const toastEl = document.getElementById('toast');

let state = freshState();
let hoverId = null;
let focusIndex = -1;
let pending = null; // { hotspot } to use once Mira arrives
let toastTimer = 0;
let winAt = 0;
let lastGull = 0;

function say(speaker, line) {
  speakerEl.textContent = speaker;
  lineEl.textContent = line;
}
function toast(text) {
  toastEl.textContent = text;
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('show'), 3200);
}
function refreshPanel() {
  objectiveEl.textContent = objectiveFor(state);
  sceneNameEl.textContent = SCENE_NAMES[state.scene];
  inventoryEl.replaceChildren();
  if (state.inventory.length === 0) {
    const empty = document.createElement('span');
    empty.className = 'empty';
    empty.textContent = 'Inventory is empty';
    inventoryEl.append(empty);
    return;
  }
  for (const id of state.inventory) {
    const item = ITEMS[id];
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'item' + (state.selected === id ? ' selected' : '');
    btn.title = item.desc;
    btn.setAttribute('aria-label', `${item.name}. ${item.desc}`);
    const icon = document.createElement('span');
    icon.className = 'icon'; icon.textContent = item.icon;
    const name = document.createElement('span');
    name.className = 'name'; name.textContent = item.name;
    btn.append(icon, name);
    btn.addEventListener('click', () => {
      playClick();
      if (state.selected === id) {
        state.selected = null;
        say('Mira', item.desc);
      } else {
        state.selected = id;
        say('Mira', `${item.name} in hand. Now click where it belongs.`);
      }
      refreshPanel();
    });
    inventoryEl.append(btn);
  }
}

function applyResult(result) {
  say(result.speaker, result.line);
  if (result.toast) {
    toast(result.toast);
    if (result.toast.startsWith('Got:')) playPickup();
    else if (/unlocked|Power/.test(result.toast)) playUnlock();
    else playPickup();
  }
  if (result.scene) {
    state.scene = result.scene;
    state.miraX = result.scene === 'harbour' ? 430 : 300;
    state.targetX = state.miraX;
    hoverId = null; focusIndex = -1;
  }
  if (result.win) {
    winAt = performance.now();
    playWin();
  }
  state.selected = null;
  refreshPanel();
}

function activate(hotspot) {
  const result = interact(state, hotspot.id, state.verb, state.selected);
  applyResult(result);
}

function chooseHotspot(hotspot) {
  playClick();
  state.targetX = hotspot.walkX;
  state.face = hotspot.walkX >= state.miraX ? 1 : -1;
  if (Math.abs(hotspot.walkX - state.miraX) < 26) activate(hotspot);
  else pending = hotspot;
}

function visibleHotspots() {
  return HOTSPOTS[state.scene].filter((h) => !(h.id === 'vines' && state.flags.vinesCut));
}
function hotspotAt(x, y) {
  const list = visibleHotspots();
  // Later hotspots are drawn on top (vines over the lens, cat over crates).
  for (let i = list.length - 1; i >= 0; i--) {
    const h = list[i];
    if (x >= h.x && x <= h.x + h.w && y >= h.y && y <= h.y + h.h) return h;
  }
  return null;
}
function toSceneCoords(event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: (event.clientX - rect.left) * (canvas.width / rect.width),
    y: (event.clientY - rect.top) * (canvas.height / rect.height),
  };
}

canvas.addEventListener('mousemove', (event) => {
  const { x, y } = toSceneCoords(event);
  const h = hotspotAt(x, y);
  hoverId = h ? h.id : null;
  canvas.style.cursor = h ? 'pointer' : 'default';
  canvas.title = h ? `${state.selected ? ITEMS[state.selected].name + ' → ' : ''}${h.label}` : '';
});
canvas.addEventListener('click', (event) => {
  const { x, y } = toSceneCoords(event);
  const h = hotspotAt(x, y);
  if (h) chooseHotspot(h);
  else {
    state.targetX = Math.max(70, Math.min(1210, x));
    state.face = state.targetX >= state.miraX ? 1 : -1;
    pending = null;
  }
});

document.querySelectorAll('.verb').forEach((btn) => {
  btn.addEventListener('click', () => {
    state.verb = btn.dataset.verb;
    document.querySelectorAll('.verb').forEach((b) => b.classList.toggle('active', b === btn));
    playClick();
  });
});
document.getElementById('hintBtn').addEventListener('click', () => {
  say('Hint', hintFor(state));
  playClick();
});
document.getElementById('soundBtn').addEventListener('click', (event) => {
  const on = toggleSound();
  event.currentTarget.textContent = `Sound: ${on ? 'on' : 'off'}`;
  if (on) playGull();
});
document.getElementById('restartBtn').addEventListener('click', () => {
  state = freshState();
  pending = null; hoverId = null; focusIndex = -1; winAt = 0;
  document.querySelectorAll('.verb').forEach((b) => b.classList.toggle('active', b.dataset.verb === 'look'));
  say('Mira', 'The lamp went out at dusk. If I hurry, the fishing boats will still find home.');
  refreshPanel();
});

document.addEventListener('keydown', (event) => {
  const list = visibleHotspots();
  if (event.key === 'Tab') {
    event.preventDefault();
    focusIndex = (focusIndex + (event.shiftKey ? -1 : 1) + list.length) % list.length;
    hoverId = list[focusIndex].id;
    say('Mira', list[focusIndex].label);
  } else if (event.key === 'Enter' && focusIndex >= 0) {
    chooseHotspot(list[focusIndex]);
  } else if (event.key === 'Escape') {
    state.selected = null;
    refreshPanel();
  }
});

// Screenshot presets (?shot=1..4): genuine mid-game states for the dossier.
const shot = new URLSearchParams(location.search).get('shot');
if (shot && SHOT_STATES[shot]) {
  const preset = SHOT_STATES[shot];
  state.scene = preset.scene;
  state.miraX = preset.miraX;
  state.targetX = preset.miraX;
  state.inventory = [...preset.inventory];
  Object.assign(state.flags, preset.flags);
  if (preset.flags.lampLit) winAt = performance.now() - 900;
  say(preset.speaker, preset.line);
}

function drawWinBanner(t) {
  if (!winAt) return;
  const age = (t - winAt) / 1000;
  if (age < 0) return;
  for (let i = 0; i < 70; i++) {
    const x = (i * 181) % 1280;
    const y = ((i * 97 + age * 130) % 560);
    ctx.globalAlpha = Math.max(0, 0.9 - age / 7);
    ctx.fillStyle = ['#ffd166', '#ff9fb2', '#8ecae6', '#b8f1cc'][i % 4];
    ctx.beginPath(); ctx.arc(x, y, 4 + (i % 3), 0, Math.PI * 2); ctx.fill();
  }
  ctx.globalAlpha = 1;
  if (state.scene === 'lamp') {
    ctx.fillStyle = 'rgba(16,21,34,.78)';
    ctx.beginPath(); ctx.roundRect(390, 66, 500, 74, 18); ctx.fill();
    ctx.strokeStyle = '#ffd166'; ctx.lineWidth = 3; ctx.stroke();
    ctx.fillStyle = '#ffe3a3';
    ctx.font = '700 34px Georgia'; ctx.textAlign = 'center';
    ctx.fillText('✨ The lamp is lit ✨', 640, 102);
    ctx.font = '17px Georgia'; ctx.fillStyle = '#fff7e6';
    ctx.fillText('The boats are coming home. Thank you for playing.', 640, 128);
  }
}

let last = performance.now();
function frame(now) {
  const dt = Math.min(50, now - last);
  last = now;
  const dx = state.targetX - state.miraX;
  const walking = Math.abs(dx) > 4;
  if (walking) {
    const step = Math.sign(dx) * Math.min(Math.abs(dx), dt * 0.42);
    state.miraX += step;
    state.face = dx > 0 ? 1 : -1;
  } else if (pending) {
    const hotspot = pending;
    pending = null;
    activate(hotspot);
  }
  if (now - lastGull > 17000) { lastGull = now; playGull(); }

  PAINTERS[state.scene](ctx, state, now);
  drawMira(ctx, state.miraX, 566, now, walking, state.face);
  drawHotspots(ctx, visibleHotspots(), hoverId, now);
  drawWinBanner(now);
  requestAnimationFrame(frame);
}

refreshPanel();
requestAnimationFrame(frame);
