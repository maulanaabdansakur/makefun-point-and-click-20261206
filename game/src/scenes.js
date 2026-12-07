// Painted scenes for The Lantern Keeper's Last Tide.
// Every backdrop is drawn from code: layered gradients, silhouettes and
// hand-placed shapes, so the game needs no image files or network.

const TAU = Math.PI * 2;

function grad(ctx, x0, y0, x1, y1, stops) {
  const g = ctx.createLinearGradient(x0, y0, x1, y1);
  for (const [at, colour] of stops) g.addColorStop(at, colour);
  return g;
}
function blob(ctx, x, y, rx, ry, colour) {
  ctx.fillStyle = colour;
  ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, TAU); ctx.fill();
}
function poly(ctx, points, colour) {
  ctx.fillStyle = colour;
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (const [x, y] of points.slice(1)) ctx.lineTo(x, y);
  ctx.closePath(); ctx.fill();
}
function box(ctx, x, y, w, h, colour, r = 0) {
  ctx.fillStyle = colour;
  ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.fill();
}
function line(ctx, x0, y0, x1, y1, colour, width = 3) {
  ctx.strokeStyle = colour; ctx.lineWidth = width; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke();
}
function circle(ctx, x, y, r, colour) { blob(ctx, x, y, r, r, colour); }
function cloud(ctx, x, y, s, colour) {
  blob(ctx, x, y, 70 * s, 24 * s, colour);
  blob(ctx, x + 48 * s, y + 5 * s, 54 * s, 19 * s, colour);
  blob(ctx, x - 52 * s, y + 7 * s, 46 * s, 16 * s, colour);
}
function stars(ctx, t, seed = 1) {
  ctx.fillStyle = '#fff8d6';
  for (let i = 0; i < 70; i++) {
    const x = (i * 173 + seed * 91) % 1280;
    const y = (i * 67 + seed * 37) % 250;
    ctx.globalAlpha = 0.35 + 0.35 * Math.sin(t / 700 + i);
    circle(ctx, x, y, i % 5 === 0 ? 2.2 : 1.2, '#fff8d6');
  }
  ctx.globalAlpha = 1;
}
function gulls(ctx, t) {
  ctx.strokeStyle = '#24344d'; ctx.lineWidth = 3;
  for (let i = 0; i < 4; i++) {
    const x = 760 + i * 105 + Math.sin(t / 900 + i) * 12;
    const y = 92 + (i % 2) * 42 + Math.cos(t / 700 + i) * 6;
    ctx.beginPath();
    ctx.moveTo(x - 18, y); ctx.quadraticCurveTo(x - 6, y - 10, x, y);
    ctx.quadraticCurveTo(x + 7, y - 10, x + 19, y);
    ctx.stroke();
  }
}
function lighthouse(ctx, x, y, s, lit) {
  poly(ctx, [[x, y], [x + 34 * s, y - 230 * s], [x + 82 * s, y - 230 * s], [x + 116 * s, y]], '#f3e5c3');
  poly(ctx, [[x + 12 * s, y - 62 * s], [x + 104 * s, y - 62 * s], [x + 97 * s, y - 112 * s], [x + 20 * s, y - 112 * s]], '#b84a39');
  poly(ctx, [[x + 25 * s, y - 158 * s], [x + 91 * s, y - 158 * s], [x + 86 * s, y - 198 * s], [x + 31 * s, y - 198 * s]], '#b84a39');
  box(ctx, x + 28 * s, y - 268 * s, 60 * s, 42 * s, '#26334d', 5 * s);
  circle(ctx, x + 58 * s, y - 247 * s, 15 * s, lit ? '#ffe98a' : '#93a7ba');
  poly(ctx, [[x + 18 * s, y - 268 * s], [x + 58 * s, y - 302 * s], [x + 98 * s, y - 268 * s]], '#26334d');
  if (lit) {
    const beam = grad(ctx, x + 58 * s, y - 247 * s, x + 620 * s, y - 190 * s,
      [[0, 'rgba(255,233,138,.75)'], [1, 'rgba(255,233,138,0)']]);
    poly(ctx, [[x + 58 * s, y - 247 * s], [x + 650 * s, y - 300 * s], [x + 650 * s, y - 120 * s]], beam);
  }
}
function boat(ctx, x, y, t) {
  const bob = Math.sin(t / 650) * 4;
  poly(ctx, [[x, y + bob], [x + 230, y + bob], [x + 192, y + 58 + bob], [x + 42, y + 58 + bob]], '#7a4326');
  box(ctx, x + 8, y - 12 + bob, 214, 16, '#a86a38', 5);
  line(ctx, x + 118, y - 8 + bob, x + 118, y - 148 + bob, '#4b2c1c', 7);
  poly(ctx, [[x + 124, y - 142 + bob], [x + 124, y - 24 + bob], [x + 196, y - 24 + bob]], '#fff1cf');
  poly(ctx, [[x + 112, y - 128 + bob], [x + 112, y - 28 + bob], [x + 58, y - 28 + bob]], '#d96f4e');
}
function drawCat(ctx, x, y, t, fed) {
  const tail = Math.sin(t / 420) * 8;
  blob(ctx, x, y, 34, 22, '#2d2a33');
  circle(ctx, x + 28, y - 20, 19, '#2d2a33');
  poly(ctx, [[x + 14, y - 34], [x + 20, y - 52], [x + 28, y - 36]], '#2d2a33');
  poly(ctx, [[x + 32, y - 36], [x + 42, y - 52], [x + 46, y - 32]], '#2d2a33');
  ctx.strokeStyle = '#2d2a33'; ctx.lineWidth = 8;
  ctx.beginPath(); ctx.moveTo(x - 30, y + 8);
  ctx.quadraticCurveTo(x - 58, y - 8 + tail, x - 48, y - 34 + tail); ctx.stroke();
  circle(ctx, x + 34, y - 22, 3, '#ffd166');
  if (fed) { ctx.fillStyle = '#ff9fb2'; ctx.fillRect(x + 43, y - 12, 7, 4); }
}
function drawBram(ctx, x, y, t) {
  const bob = Math.sin(t / 650) * 4;
  box(ctx, x - 17, y - 62 + bob, 36, 66, '#31556b', 13);
  circle(ctx, x + 1, y - 82 + bob, 20, '#c98d64');
  blob(ctx, x + 1, y - 66 + bob, 17, 13, '#e8e2d4');
  box(ctx, x - 25, y - 104 + bob, 52, 10, '#b84a39', 5);
  box(ctx, x - 14, y - 122 + bob, 30, 20, '#b84a39', 6);
  line(ctx, x + 15, y - 48 + bob, x + 48, y - 22 + bob, '#31556b', 11);
  circle(ctx, x + 50, y - 20 + bob, 7, '#c98d64');
}

export function drawHarbour(ctx, state, t) {
  ctx.fillStyle = grad(ctx, 0, 0, 0, 620, [[0, '#2d4066'], [0.42, '#c96f4a'], [0.68, '#f2b879'], [1, '#31556b']]);
  ctx.fillRect(0, 0, 1280, 620);
  stars(ctx, t, 1);
  circle(ctx, 1010, 205, 58, '#ffd98a');
  cloud(ctx, 250, 92, 1.1, 'rgba(55,48,82,.55)');
  cloud(ctx, 700, 70, 0.9, 'rgba(72,55,84,.5)');
  cloud(ctx, 1120, 118, 1.2, 'rgba(55,48,82,.6)');
  gulls(ctx, t);
  poly(ctx, [[0, 330], [250, 272], [520, 330], [1280, 310], [1280, 620], [0, 620]], '#31556b');
  ctx.strokeStyle = 'rgba(255,225,170,.55)'; ctx.lineWidth = 3;
  for (let i = 0; i < 18; i++) {
    const y = 350 + i * 14, x = 620 + ((i * 137) % 560) + Math.sin(t / 600 + i) * 8;
    line(ctx, x, y, x + 52, y, 'rgba(255,225,170,.45)', 3);
  }
  lighthouse(ctx, 72, 392, 1.05, state.flags.lampLit);
  // workshop cottage
  box(ctx, 300, 292, 250, 172, '#e8d3ac', 8);
  poly(ctx, [[282, 300], [425, 214], [568, 300]], '#7a3b2e');
  box(ctx, 398, 356, 62, 108, state.flags.workshopOpen ? '#4b2c1c' : '#6b4226', 6);
  circle(ctx, 448, 414, 5, '#ffd166');
  box(ctx, 326, 330, 48, 48, '#ffe9ad', 5); box(ctx, 482, 330, 48, 48, '#ffe9ad', 5);
  line(ctx, 350, 330, 350, 378, '#7a5a34', 4); line(ctx, 506, 330, 506, 378, '#7a5a34', 4);
  box(ctx, 386, 306, 88, 28, '#26334d', 6);
  ctx.fillStyle = '#ffe3a3'; ctx.font = '700 17px Georgia'; ctx.textAlign = 'center';
  ctx.fillText('WORKSHOP', 430, 326);
  // greenhouse path sign
  line(ctx, 590, 464, 590, 392, '#5b3a24', 8);
  box(ctx, 548, 382, 128, 34, '#31556b', 7);
  ctx.fillStyle = '#fff7e6'; ctx.font = '700 16px Georgia';
  ctx.fillText('GREENHOUSE →', 612, 404);
  // dock
  poly(ctx, [[0, 464], [1280, 438], [1280, 620], [0, 620]], '#8a5a34');
  for (let i = 0; i < 13; i++) line(ctx, i * 105, 466 - i, i * 105 - 50, 620, 'rgba(70,40,20,.45)', 4);
  line(ctx, 0, 510, 1280, 486, 'rgba(70,40,20,.35)', 4);
  // notice board, bench, crates, bucket
  box(ctx, 196, 354, 74, 92, '#6b4226', 5);
  box(ctx, 206, 364, 54, 66, '#fff3cf', 3);
  ctx.fillStyle = '#7a3b2e'; ctx.font = '700 13px Georgia';
  ctx.fillText('LAMP', 233, 386); ctx.fillText('OUT!', 233, 404);
  box(ctx, 620, 452, 150, 18, '#6b4226', 5);
  box(ctx, 636, 470, 14, 42, '#54331f'); box(ctx, 740, 470, 14, 42, '#54331f');
  box(ctx, 806, 414, 92, 92, '#a86a38', 6); box(ctx, 826, 356, 76, 66, '#bd7f45', 6);
  line(ctx, 806, 414, 898, 506, 'rgba(70,40,20,.5)', 5); line(ctx, 898, 414, 806, 506, 'rgba(70,40,20,.5)', 5);
  if (!state.flags.catFed) drawCat(ctx, 858, 344, t, false);
  else drawCat(ctx, 952, 486, t, true);
  poly(ctx, [[700, 500], [748, 500], [740, 548], [708, 548]], '#7d93a8');
  blob(ctx, 724, 498, 27, 9, '#b9d6e8');
  if (!state.flags.fishTaken) { blob(ctx, 724, 492, 20, 8, '#9fc6d8'); poly(ctx, [[742, 492], [758, 482], [758, 502]], '#9fc6d8'); }
  boat(ctx, 982, 438, t);
  drawBram(ctx, 1088, 438, t);
}

export function drawGreenhouse(ctx, state, t) {
  ctx.fillStyle = grad(ctx, 0, 0, 0, 620, [[0, '#20365a'], [0.55, '#7fa6a0'], [1, '#2e5941']]);
  ctx.fillRect(0, 0, 1280, 620);
  stars(ctx, t, 4);
  circle(ctx, 1120, 92, 38, '#f7ead0');
  // glass panes
  ctx.strokeStyle = 'rgba(220,245,255,.5)'; ctx.lineWidth = 5;
  for (let i = 0; i <= 8; i++) line(ctx, i * 160, 620, 640 + (i - 4) * 92, 40, 'rgba(220,245,255,.35)', 4);
  for (let i = 0; i < 5; i++) line(ctx, 0, 130 + i * 105, 1280, 130 + i * 105, 'rgba(220,245,255,.28)', 4);
  poly(ctx, [[0, 500], [1280, 500], [1280, 620], [0, 620]], '#3d6b4f');
  for (let i = 0; i < 40; i++) {
    const x = (i * 83) % 1280, y = 520 + (i * 29) % 80;
    line(ctx, x, y, x + Math.sin(t / 500 + i) * 5, y - 26, '#6fae7d', 3);
  }
  // shelves and pots
  for (const y of [330, 430]) {
    box(ctx, 90, y, 430, 16, '#6b4226', 5);
    for (let i = 0; i < 5; i++) {
      const x = 130 + i * 82;
      poly(ctx, [[x, y], [x + 44, y], [x + 36, y - 38], [x + 8, y - 38]], '#b85c38');
      blob(ctx, x + 22, y - 58, 30, 24, i % 2 ? '#4e9a63' : '#77b96f');
      circle(ctx, x + 8, y - 70, 7, ['#ffb3c7', '#ffd166', '#cdb4f6'][i % 3]);
      circle(ctx, x + 34, y - 78, 6, ['#ffd166', '#ffb3c7', '#ffffff'][i % 3]);
    }
  }
  // moonflower vine on the right
  ctx.strokeStyle = '#3f7d4e'; ctx.lineWidth = 9;
  ctx.beginPath(); ctx.moveTo(1010, 540);
  ctx.bezierCurveTo(940, 420, 1080, 340, 1000, 190); ctx.stroke();
  for (let i = 0; i < 9; i++) {
    const x = 990 + Math.sin(i * 1.7) * 55, y = 500 - i * 38;
    blob(ctx, x, y, 34, 17, '#5da46b');
    if (i % 2 === 0 && !(state.flags.flowerTaken && i === 4)) {
      circle(ctx, x + 28, y - 16, 17, '#fff7e6');
      circle(ctx, x + 28, y - 16, 7, '#ffd166');
    }
  }
  // watering can + shears
  blob(ctx, 700, 500, 58, 42, '#7d93a8');
  line(ctx, 752, 486, 818, 448, '#7d93a8', 13);
  ctx.strokeStyle = '#546b80'; ctx.lineWidth = 9;
  ctx.beginPath(); ctx.arc(690, 462, 42, Math.PI, TAU); ctx.stroke();
  if (!state.flags.shearsTaken) {
    line(ctx, 612, 520, 668, 478, '#d9e2ec', 7);
    line(ctx, 612, 478, 668, 520, '#d9e2ec', 7);
    circle(ctx, 604, 526, 13, '#b84a39'); circle(ctx, 604, 472, 13, '#b84a39');
  }
  box(ctx, 60, 468, 120, 70, '#31556b', 8);
  ctx.fillStyle = '#fff7e6'; ctx.font = '700 17px Georgia'; ctx.textAlign = 'center';
  ctx.fillText('← HARBOUR', 120, 510);
  // fireflies
  for (let i = 0; i < 16; i++) {
    const x = 180 + ((i * 211) % 920) + Math.sin(t / 600 + i * 2) * 18;
    const y = 180 + ((i * 97) % 300) + Math.cos(t / 700 + i) * 12;
    ctx.globalAlpha = 0.45 + 0.4 * Math.sin(t / 400 + i);
    circle(ctx, x, y, 4, '#ffe98a');
  }
  ctx.globalAlpha = 1;
}

export function drawWorkshop(ctx, state, t) {
  ctx.fillStyle = grad(ctx, 0, 0, 0, 620, [[0, '#5b4030'], [0.7, '#8a6242'], [1, '#4b3222']]);
  ctx.fillRect(0, 0, 1280, 620);
  for (let i = 0; i < 9; i++) line(ctx, 0, 70 + i * 62, 1280, 70 + i * 62, 'rgba(50,30,18,.28)', 3);
  // window with storm
  box(ctx, 880, 70, 270, 240, '#26334d', 12);
  for (let i = 0; i < 18; i++) circle(ctx, 902 + (i * 47) % 226, 92 + (i * 61) % 196, 1.6, '#fff8d6');
  cloud(ctx, 1010, 150, 1.0, 'rgba(30,36,58,.85)');
  ctx.strokeStyle = 'rgba(190,220,255,.75)'; ctx.lineWidth = 3;
  for (let i = 0; i < 22; i++) {
    const x = 900 + ((i * 53 + t / 9) % 230), y = 92 + ((i * 71 + t / 5) % 200);
    line(ctx, x, y, x - 8, y + 24, 'rgba(190,220,255,.6)', 3);
  }
  line(ctx, 1015, 70, 1015, 310, '#3d2a1c', 10); line(ctx, 880, 190, 1150, 190, '#3d2a1c', 10);
  box(ctx, 868, 58, 294, 264, 'rgba(0,0,0,0)', 12);
  ctx.strokeStyle = '#3d2a1c'; ctx.lineWidth = 14; ctx.strokeRect(880, 70, 270, 240);
  // shelves, jars, portrait
  box(ctx, 80, 190, 360, 16, '#4b3222', 5);
  for (let i = 0; i < 6; i++) {
    box(ctx, 105 + i * 56, 132 + (i % 2) * 12, 38, 58 - (i % 2) * 12,
      ['#7fa6a0', '#d96f4e', '#e9c46a', '#8ecae6', '#b5838d', '#90be6d'][i], 7);
  }
  box(ctx, 520, 84, 150, 190, '#d9b36c', 8);
  box(ctx, 534, 98, 122, 162, '#31556b', 5);
  lighthouse(ctx, 560, 250, 0.42, true);
  // workbench + crank + cloth
  box(ctx, 90, 408, 470, 28, '#6b4226', 6);
  box(ctx, 120, 436, 24, 104, '#4b3222'); box(ctx, 500, 436, 24, 104, '#4b3222');
  // tools and the keeper's notebook stay on the bench all game
  box(ctx, 128, 378, 74, 30, '#fff3cf', 4);
  ctx.fillStyle = '#7a3b2e'; ctx.font = '700 12px Georgia'; ctx.textAlign = 'center';
  ctx.fillText('GENERATOR', 165, 397);
  line(ctx, 360, 402, 424, 372, '#c9d4e0', 9);
  circle(ctx, 430, 368, 13, '#93a7ba');
  box(ctx, 222, 384, 42, 24, '#b84a39', 5);
  circle(ctx, 243, 396, 7, '#ffd166');
  if (!state.flags.crankTaken) {
    ctx.strokeStyle = '#c9d4e0'; ctx.lineWidth = 11;
    ctx.beginPath(); ctx.moveTo(250, 402); ctx.lineTo(330, 402); ctx.lineTo(330, 360); ctx.stroke();
    circle(ctx, 330, 352, 15, '#b84a39');
  }
  if (!state.flags.clothTaken) {
    poly(ctx, [[452, 300], [516, 300], [506, 408], [462, 408]], '#f4ead2');
    line(ctx, 452, 300, 516, 300, '#8a5a34', 7);
    ctx.fillStyle = '#b84a39'; ctx.font = '700 15px Georgia'; ctx.textAlign = 'center';
    ctx.fillText('LENS CLOTH', 484, 356);
  }
  // generator
  box(ctx, 650, 330, 250, 190, state.flags.powerOn ? '#2e6f5e' : '#546b80', 20);
  box(ctx, 682, 362, 86, 86, '#26334d', 12);
  circle(ctx, 725, 405, 30, state.flags.powerOn ? '#ffe98a' : '#93a7ba');
  for (let i = 0; i < 4; i++) box(ctx, 800, 366 + i * 30, 66, 13, '#26334d', 6);
  circle(ctx, 856, 344, 11, state.flags.powerOn ? '#7bf1a8' : '#d96f4e');
  ctx.fillStyle = '#fff7e6'; ctx.font = '700 19px Georgia'; ctx.textAlign = 'center';
  ctx.fillText(state.flags.powerOn ? 'GENERATOR HUMMING' : 'GENERATOR', 775, 552);
  if (state.flags.powerOn) {
    ctx.strokeStyle = 'rgba(255,233,138,.8)'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(900, 360);
    ctx.bezierCurveTo(980, 300, 1040, 420, 1120, 350); ctx.stroke();
  }
  // doors
  box(ctx, 52, 330, 92, 210, '#4b2c1c', 8);
  ctx.fillStyle = '#ffe3a3'; ctx.font = '700 15px Georgia';
  ctx.fillText('HARBOUR', 98, 356);
  box(ctx, 1090, 300, 120, 240, state.flags.powerOn ? '#7a4b24' : '#3d2a1c', 10);
  ctx.fillStyle = '#ffe3a3'; ctx.fillText('LAMP', 1150, 336); ctx.fillText('ROOM ↑', 1150, 360);
  if (state.flags.powerOn) { box(ctx, 1104, 380, 92, 140, '#ffe9ad', 8); }
  poly(ctx, [[0, 540], [1280, 540], [1280, 620], [0, 620]], '#3d2a1c');
  blob(ctx, 640, 578, 330, 34, '#7a3b2e');
  blob(ctx, 640, 578, 270, 24, '#a8543f');
}

export function drawLampRoom(ctx, state, t) {
  ctx.fillStyle = grad(ctx, 0, 0, 0, 620, [[0, '#16233f'], [0.6, '#31556b'], [1, '#1d2b45']]);
  ctx.fillRect(0, 0, 1280, 620);
  stars(ctx, t, 12);
  circle(ctx, 150, 105, 42, '#f7ead0');
  cloud(ctx, 360, 105, 1.1, 'rgba(24,32,54,.8)');
  cloud(ctx, 1050, 92, 1.25, 'rgba(24,32,54,.85)');
  // sea and boats below
  poly(ctx, [[0, 470], [1280, 440], [1280, 620], [0, 620]], '#22455e');
  for (let i = 0; i < 20; i++) {
    const x = (i * 173 + Math.sin(t / 700 + i) * 10) % 1280;
    line(ctx, x, 492 + (i % 5) * 24, x + 58, 492 + (i % 5) * 24, 'rgba(190,225,255,.4)', 3);
  }
  boat(ctx, 90, 470, t); boat(ctx, 930, 486, t + 400);
  if (state.flags.lampLit) {
    const beam = grad(ctx, 640, 250, 1280, 430, [[0, 'rgba(255,233,138,.8)'], [1, 'rgba(255,233,138,0)']]);
    poly(ctx, [[640, 250], [1280, 360], [1280, 560]], beam);
    const beam2 = grad(ctx, 640, 250, 0, 430, [[0, 'rgba(255,233,138,.55)'], [1, 'rgba(255,233,138,0)']]);
    poly(ctx, [[640, 250], [0, 380], [0, 540]], beam2);
  }
  // glass dome frame
  ctx.strokeStyle = '#d9b36c'; ctx.lineWidth = 10;
  ctx.beginPath(); ctx.arc(640, 470, 390, Math.PI, TAU); ctx.stroke();
  for (const a of [Math.PI, Math.PI * 1.22, Math.PI * 1.5, Math.PI * 1.78, TAU]) {
    line(ctx, 640, 470, 640 + Math.cos(a) * 390, 470 + Math.sin(a) * 390, 'rgba(217,179,108,.75)', 7);
  }
  // vines across the shutter
  if (!state.flags.vinesCut) {
    ctx.strokeStyle = '#3f7d4e'; ctx.lineWidth = 13;
    for (let i = 0; i < 5; i++) {
      ctx.beginPath();
      ctx.moveTo(470 + i * 70, 150 + (i % 2) * 30);
      ctx.bezierCurveTo(520 + i * 55, 260, 590 + i * 35, 300, 650 + i * 38, 410);
      ctx.stroke();
      blob(ctx, 540 + i * 58, 250 + (i % 3) * 45, 34, 17, '#5da46b');
    }
  }
  // great lens
  box(ctx, 548, 398, 184, 96, '#26334d', 14);
  const lensColour = state.flags.lampLit ? '#ffe98a' : state.flags.lensClean ? '#bfe3f2' : '#8fa6ad';
  blob(ctx, 640, 282, 104, 128, lensColour);
  blob(ctx, 640, 282, 72, 98, state.flags.lampLit ? '#fff6bf' : 'rgba(255,255,255,.35)');
  ctx.strokeStyle = '#d9b36c'; ctx.lineWidth = 9;
  ctx.beginPath(); ctx.ellipse(640, 282, 104, 128, 0, 0, TAU); ctx.stroke();
  for (const dx of [-62, -30, 0, 30, 62]) {
    ctx.beginPath(); ctx.ellipse(640, 282, Math.max(12, 104 - Math.abs(dx)), 128, 0, 0, TAU);
    ctx.strokeStyle = 'rgba(122,84,32,.45)'; ctx.lineWidth = 4; ctx.stroke();
  }
  if (!state.flags.lensClean) {
    ctx.fillStyle = 'rgba(240,248,250,.55)';
    for (let i = 0; i < 26; i++) circle(ctx, 565 + (i * 47) % 160, 185 + (i * 61) % 190, 5 + (i % 4), 'rgba(240,248,250,.5)');
  }
  if (state.flags.lampLit) circle(ctx, 640, 282, 34, '#ffffff');
  // telescope, logbook, stairs
  line(ctx, 300, 470, 410, 360, '#8a5a34', 18);
  line(ctx, 410, 360, 452, 322, '#d9b36c', 24);
  line(ctx, 330, 452, 300, 540, '#4b3222', 9); line(ctx, 360, 440, 390, 540, '#4b3222', 9);
  box(ctx, 830, 430, 150, 96, '#6b4226', 8);
  box(ctx, 848, 408, 114, 34, '#fff3cf', 5);
  ctx.fillStyle = '#7a3b2e'; ctx.font = '700 15px Georgia'; ctx.textAlign = 'center';
  ctx.fillText('KEEPER’S LOG', 905, 430);
  box(ctx, 1052, 420, 130, 120, '#4b2c1c', 10);
  ctx.fillStyle = '#ffe3a3'; ctx.fillText('DOWN ↓', 1117, 462);
  poly(ctx, [[210, 540], [1070, 540], [1180, 620], [100, 620]], '#5b4030');
}

export function drawMira(ctx, x, y, t, walking, face = 1) {
  const bob = walking ? Math.abs(Math.sin(t / 110)) * 7 : Math.sin(t / 650) * 2;
  const swing = walking ? Math.sin(t / 110) * 16 : 0;
  ctx.save();
  ctx.translate(x, y - bob);
  ctx.scale(face, 1);
  blob(ctx, 0, 8 + bob, 42, 10, 'rgba(0,0,0,.28)');
  // boots and legs
  line(ctx, -8, -58, -10 + swing, -4, '#26334d', 13);
  line(ctx, 10, -58, 12 - swing, -4, '#26334d', 13);
  box(ctx, -24 + swing, -10, 28, 11, '#33240d', 5);
  box(ctx, 2 - swing, -10, 28, 11, '#33240d', 5);
  // teal keeper coat with brass trim
  poly(ctx, [[-28, -142], [28, -142], [38, -48], [-38, -48]], '#177e89');
  poly(ctx, [[-28, -142], [0, -142], [4, -48], [-38, -48]], '#1b98a5');
  line(ctx, 2, -140, 5, -52, '#ffd166', 5);
  circle(ctx, 4, -112, 4, '#ffd166'); circle(ctx, 5, -84, 4, '#ffd166');
  box(ctx, -30, -66, 62, 10, '#7a4326', 5);
  // arms; front hand carries a small lantern glow
  line(ctx, -24, -132, -42 - swing * 0.5, -76, '#146b75', 14);
  line(ctx, 25, -132, 46 + swing * 0.5, -82, '#146b75', 14);
  circle(ctx, -43 - swing * 0.5, -72, 8, '#c98d64');
  circle(ctx, 47 + swing * 0.5, -78, 8, '#c98d64');
  box(ctx, 38 + swing * 0.5, -72, 22, 30, '#26334d', 5);
  circle(ctx, 49 + swing * 0.5, -57, 8, '#ffe98a');
  // head, bob hair, scarf
  circle(ctx, 0, -168, 27, '#d99a6c');
  ctx.fillStyle = '#3b2418';
  ctx.beginPath(); ctx.arc(0, -176, 29, Math.PI * 0.95, Math.PI * 2.05); ctx.fill();
  box(ctx, -30, -178, 16, 52, '#3b2418', 8);
  box(ctx, 15, -178, 15, 44, '#3b2418', 8);
  blob(ctx, 0, -196, 29, 15, '#4a2d1d');
  circle(ctx, 10, -168, 3.2, '#241812');
  ctx.strokeStyle = '#8a4b16'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(8, -156, 8, 0.15, Math.PI * 0.65); ctx.stroke();
  blob(ctx, 0, -140, 27, 11, '#e4572e');
  poly(ctx, [[14, -138], [38, -112], [20, -104], [4, -130]], '#e4572e');
  ctx.restore();
}

export function drawHotspots(ctx, hotspots, hoverId, t) {
  ctx.textAlign = 'center';
  for (const h of hotspots) {
    const active = h.id === hoverId;
    const pulse = 0.55 + 0.3 * Math.sin(t / 380 + h.x / 90);
    ctx.strokeStyle = active ? '#ffffff' : `rgba(255,209,102,${pulse})`;
    ctx.lineWidth = active ? 5 : 3;
    ctx.setLineDash([10, 8]);
    ctx.beginPath(); ctx.roundRect(h.x, h.y, h.w, h.h, 16); ctx.stroke();
    ctx.setLineDash([]);
    const label = h.label;
    ctx.font = '700 16px Georgia';
    const w = ctx.measureText(label).width + 22;
    const lx = Math.max(8, Math.min(1280 - w - 8, h.x + h.w / 2 - w / 2));
    const ly = Math.max(8, h.y - 34);
    box(ctx, lx, ly, w, 27, active ? '#fff3cf' : 'rgba(16,21,34,.82)', 999);
    ctx.fillStyle = active ? '#33240d' : '#ffe3a3';
    ctx.fillText(label, lx + w / 2, ly + 19);
  }
}

export const PAINTERS = {
  harbour: drawHarbour,
  greenhouse: drawGreenhouse,
  workshop: drawWorkshop,
  lamp: drawLampRoom,
};
export const SCENE_NAMES = {
  harbour: 'Saltmarsh Harbour — dusk',
  greenhouse: 'The Tide Greenhouse',
  workshop: 'Keeper’s Workshop',
  lamp: 'The Lamp Room',
};
