// Three hand-drawn scenes. Each scene is drawn twice: once plain, once with
// its differences applied. A difference is {id, x, y, r, label} in scene
// coordinates (1000 x 920); draw functions ask `changed(id)` whether this
// panel carries the altered version of that detail.

export const SCENE_W = 1000;
export const SCENE_H = 920;

export const LEVELS = [
  {
    name: 'Pasar Malam — Night Market',
    diffs: [
      { id: 'moon',    x: 850, y: 120, r: 62, label: 'the moon changed shape' },
      { id: 'lantern', x: 300, y: 205, r: 48, label: 'a lantern went dark' },
      { id: 'cabin',   x: 655, y: 300, r: 52, label: 'a ferris-wheel cabin changed colour' },
      { id: 'awning',  x: 185, y: 520, r: 66, label: 'the stall awning lost its stripes' },
      { id: 'cat',     x: 470, y: 845, r: 56, label: 'the cat vanished' },
      { id: 'balloon', x: 905, y: 470, r: 54, label: 'a balloon is missing' },
      { id: 'sign',    x: 500, y: 430, r: 70, label: 'the sign lost a letter' },
    ],
    draw: drawNightMarket,
  },
  {
    name: 'Pantai Pagi — Morning Beach',
    diffs: [
      { id: 'sun',     x: 140, y: 130, r: 64, label: 'the sun lost its rays' },
      { id: 'sail',    x: 720, y: 330, r: 62, label: 'the sail changed colour' },
      { id: 'umbrella',x: 300, y: 610, r: 66, label: 'the umbrella flipped its stripes' },
      { id: 'crab',    x: 620, y: 835, r: 54, label: 'the crab walked away' },
      { id: 'cloud',   x: 480, y: 150, r: 66, label: 'a cloud drifted off' },
      { id: 'bucket',  x: 855, y: 770, r: 52, label: 'the bucket changed colour' },
      { id: 'gull',    x: 560, y: 260, r: 50, label: 'a seagull is missing' },
    ],
    draw: drawBeach,
  },
  {
    name: 'Taman Kota — City Garden',
    diffs: [
      { id: 'clock',   x: 500, y: 320, r: 62, label: 'the clock tells a different time' },
      { id: 'kite',    x: 820, y: 170, r: 58, label: 'the kite changed colour' },
      { id: 'fountain',x: 500, y: 640, r: 70, label: 'the fountain spray shrank' },
      { id: 'dog',     x: 205, y: 830, r: 58, label: 'the dog lost its spot' },
      { id: 'flowers', x: 800, y: 800, r: 62, label: 'the flower bed changed colour' },
      { id: 'bench',   x: 180, y: 650, r: 62, label: 'a bench slat is missing' },
      { id: 'bird',    x: 300, y: 330, r: 52, label: 'the bird on the branch flew off' },
    ],
    draw: drawGarden,
  },
];

function circle(c, x, y, r, fill) {
  c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fillStyle = fill; c.fill();
}
function rect(c, x, y, w, h, fill) { c.fillStyle = fill; c.fillRect(x, y, w, h); }
function tri(c, x1, y1, x2, y2, x3, y3, fill) {
  c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.lineTo(x3, y3);
  c.closePath(); c.fillStyle = fill; c.fill();
}
function line(c, x1, y1, x2, y2, stroke, w) {
  c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2);
  c.strokeStyle = stroke; c.lineWidth = w; c.stroke();
}
function text(c, s, x, y, size, fill, align = 'center') {
  c.fillStyle = fill; c.font = `bold ${size}px Georgia, serif`;
  c.textAlign = align; c.textBaseline = 'middle'; c.fillText(s, x, y);
}
function person(c, x, y, s, shirt, skin = '#f2c094') {
  circle(c, x, y - 52 * s, 17 * s, skin);
  rect(c, x - 16 * s, y - 36 * s, 32 * s, 52 * s, shirt);
  rect(c, x - 15 * s, y + 16 * s, 12 * s, 42 * s, '#2b2d5c');
  rect(c, x + 3 * s, y + 16 * s, 12 * s, 42 * s, '#2b2d5c');
}
function lantern(c, x, y, colour, lit = true) {
  line(c, x, y - 46, x, y - 22, '#3b2d5c', 4);
  c.beginPath(); c.ellipse(x, y, 26, 34, 0, 0, Math.PI * 2);
  c.fillStyle = lit ? colour : '#4a4368'; c.fill();
  c.strokeStyle = lit ? '#fff3c4' : '#6b6390'; c.lineWidth = 3;
  for (const dx of [-14, 0, 14]) {
    c.beginPath(); c.ellipse(x + dx * 0.4, y, 10, 33, 0, 0, Math.PI * 2); c.stroke();
  }
  if (lit) circle(c, x, y, 9, '#fff7d6');
}

function drawNightMarket(c, changed) {
  const sky = c.createLinearGradient(0, 0, 0, 920);
  sky.addColorStop(0, '#171243'); sky.addColorStop(0.55, '#3b2a72'); sky.addColorStop(1, '#6d3b8a');
  rect(c, 0, 0, 1000, 920, sky);
  // stars (seeded positions, same in both panels)
  let seed = 42;
  const rnd = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; };
  for (let i = 0; i < 90; i++) circle(c, rnd() * 1000, rnd() * 380, 1.6 + rnd() * 2, '#fff7d6');
  // moon
  if (changed('moon')) {
    circle(c, 850, 120, 52, '#ffeeb0');
    circle(c, 822, 104, 46, '#241a58');
  } else {
    circle(c, 850, 120, 54, '#ffeeb0');
    circle(c, 832, 102, 10, '#f2d98c'); circle(c, 868, 138, 8, '#f2d98c');
  }
  // ferris wheel
  const fx = 655, fy = 330;
  line(c, fx, fy, fx - 95, 640, '#8ecae6', 10); line(c, fx, fy, fx + 95, 640, '#8ecae6', 10);
  c.beginPath(); c.arc(fx, fy, 185, 0, Math.PI * 2);
  c.strokeStyle = '#ffd166'; c.lineWidth = 9; c.stroke();
  c.beginPath(); c.arc(fx, fy, 130, 0, Math.PI * 2);
  c.strokeStyle = '#f4a261'; c.lineWidth = 5; c.stroke();
  const cabinColours = ['#ef476f', '#06d6a0', '#118ab2', '#ffd166', '#c77dff', '#ff8fa3', '#4cc9f0', '#f72585'];
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + 0.4;
    const cx = fx + Math.cos(a) * 185, cy = fy + Math.sin(a) * 185;
    line(c, fx, fy, cx, cy, '#ffe29a', 4);
    const colour = (i === 1 && changed('cabin')) ? '#06d6a0' : cabinColours[i];
    rect(c, cx - 26, cy - 4, 52, 44, colour);
    tri(c, cx - 30, cy - 4, cx + 30, cy - 4, cx, cy - 30, '#fff3c4');
    circle(c, cx, cy + 16, 9, '#fff7e6');
  }
  circle(c, fx, fy, 22, '#ef476f'); circle(c, fx, fy, 10, '#fff3c4');
  // string of lanterns
  c.beginPath(); c.moveTo(-10, 150); c.quadraticCurveTo(300, 250, 620, 150);
  c.strokeStyle = '#2b2d5c'; c.lineWidth = 5; c.stroke();
  const lanternColours = ['#ef476f', '#ffd166', '#06d6a0', '#4cc9f0', '#ff8fa3', '#ffd166'];
  lanternColours.forEach((colour, i) => {
    const x = 60 + i * 96, y = 185 + Math.sin(i * 1.1) * 18;
    lantern(c, x, y + 34, colour, !(i === 2 && changed('lantern')));
  });
  // ground
  rect(c, 0, 700, 1000, 220, '#2e1a47');
  rect(c, 0, 700, 1000, 14, '#ffd166');
  for (let i = 0; i < 12; i++) circle(c, 40 + i * 84, 790 + (i % 3) * 42, 5, '#57407e');
  // main sign
  rect(c, 330, 386, 340, 88, '#7c2d12');
  rect(c, 342, 398, 316, 64, '#9a3412');
  text(c, changed('sign') ? 'PASAR MALA' : 'PASAR MALAM', 500, 432, 44, '#ffd166');
  line(c, 380, 474, 380, 560, '#5b3413', 12); line(c, 620, 474, 620, 560, '#5b3413', 12);
  // food stall (left)
  rect(c, 60, 560, 250, 190, '#8a4b2a');
  rect(c, 60, 640, 250, 16, '#6d3410');
  for (let i = 0; i < 6; i++) {
    const stripe = changed('awning') ? '#ef476f' : (i % 2 ? '#fff3c4' : '#ef476f');
    tri(c, 40 + i * 48, 560, 88 + i * 48, 560, 64 + i * 48, 486, stripe);
  }
  for (let i = 0; i < 5; i++) { circle(c, 95 + i * 46, 610, 17, '#ffd166'); circle(c, 95 + i * 46, 610, 8, '#f4a261'); }
  text(c, 'SATE', 185, 700, 34, '#ffe29a');
  person(c, 185, 800, 0.9, '#06d6a0');
  // toy stall (right)
  rect(c, 760, 580, 210, 170, '#5b4b8a');
  for (let i = 0; i < 5; i++) tri(c, 745 + i * 48, 580, 793 + i * 48, 580, 769 + i * 48, 512, i % 2 ? '#4cc9f0' : '#fff3c4');
  text(c, 'MAINAN', 865, 700, 30, '#ffe29a');
  // balloons
  const balloons = changed('balloon') ? 2 : 3;
  [['#ef476f', 880, 420], ['#ffd166', 930, 455], ['#06d6a0', 905, 395]].slice(0, balloons)
    .forEach(([colour, x, y]) => {
      c.beginPath(); c.ellipse(x, y, 30, 38, 0, 0, Math.PI * 2); c.fillStyle = colour; c.fill();
      line(c, x, y + 38, 880, 600, '#fff3c4', 3);
    });
  person(c, 880, 815, 0.95, '#ef476f');
  // crowd
  person(c, 350, 830, 1.0, '#118ab2'); person(c, 405, 845, 0.8, '#ffd166');
  person(c, 610, 835, 1.0, '#c77dff'); person(c, 665, 850, 0.75, '#06d6a0');
  // cat
  if (!changed('cat')) {
    c.beginPath(); c.ellipse(470, 858, 42, 24, 0, 0, Math.PI * 2); c.fillStyle = '#f4a261'; c.fill();
    circle(c, 512, 838, 21, '#f4a261');
    tri(c, 498, 824, 506, 802, 514, 822, '#f4a261'); tri(c, 514, 822, 524, 802, 530, 824, '#f4a261');
    circle(c, 506, 836, 3.4, '#241a58'); circle(c, 520, 836, 3.4, '#241a58');
    c.beginPath(); c.arc(432, 838, 26, Math.PI * 0.9, Math.PI * 1.9);
    c.strokeStyle = '#f4a261'; c.lineWidth = 11; c.stroke();
  }
}

function drawBeach(c, changed) {
  const sky = c.createLinearGradient(0, 0, 0, 560);
  sky.addColorStop(0, '#8ecae6'); sky.addColorStop(1, '#e0f7ff');
  rect(c, 0, 0, 1000, 560, sky);
  // sun
  if (!changed('sun')) {
    c.strokeStyle = '#ffb703'; c.lineWidth = 9;
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      line(c, 140 + Math.cos(a) * 72, 130 + Math.sin(a) * 72,
              140 + Math.cos(a) * 98, 130 + Math.sin(a) * 98, '#ffb703', 9);
    }
  }
  circle(c, 140, 130, 58, '#ffd166'); circle(c, 122, 118, 7, '#7c2d12'); circle(c, 158, 118, 7, '#7c2d12');
  c.beginPath(); c.arc(140, 140, 26, 0.15 * Math.PI, 0.85 * Math.PI);
  c.strokeStyle = '#7c2d12'; c.lineWidth = 6; c.stroke();
  const cloud = (x, y, s) => {
    circle(c, x, y, 42 * s, '#ffffff'); circle(c, x + 48 * s, y + 8 * s, 34 * s, '#ffffff');
    circle(c, x - 48 * s, y + 10 * s, 30 * s, '#ffffff'); rect(c, x - 70 * s, y, 140 * s, 30 * s, '#ffffff');
  };
  cloud(760, 120, 1);
  if (!changed('cloud')) cloud(480, 150, 0.9);
  cloud(250, 250, 0.65);
  // seagulls
  const gull = (x, y) => {
    c.beginPath(); c.arc(x - 22, y, 22, Math.PI * 1.15, Math.PI * 1.95);
    c.arc(x + 22, y, 22, Math.PI * 1.05, Math.PI * 1.85);
    c.strokeStyle = '#33566e'; c.lineWidth = 6; c.stroke();
  };
  gull(350, 300); gull(640, 210);
  if (!changed('gull')) gull(560, 260);
  // sea
  const sea = c.createLinearGradient(0, 430, 0, 700);
  sea.addColorStop(0, '#219ebc'); sea.addColorStop(1, '#023e8a');
  rect(c, 0, 430, 1000, 270, sea);
  c.strokeStyle = '#caf0f8'; c.lineWidth = 6;
  for (let row = 0; row < 4; row++) {
    c.beginPath();
    for (let x = 0; x <= 1000; x += 20) {
      const y = 470 + row * 58 + Math.sin(x / 55 + row * 2) * 9;
      x === 0 ? c.moveTo(x, y) : c.lineTo(x, y);
    }
    c.stroke();
  }
  // sailboat
  tri(c, 720, 210, 720, 420, 820, 420, changed('sail') ? '#ef476f' : '#ffffff');
  tri(c, 706, 250, 706, 420, 628, 420, '#ffd166');
  line(c, 713, 200, 713, 440, '#5b3413', 10);
  c.beginPath(); c.moveTo(610, 440); c.lineTo(845, 440); c.lineTo(800, 492); c.lineTo(652, 492);
  c.closePath(); c.fillStyle = '#9a3412'; c.fill();
  rect(c, 610, 440, 235, 14, '#ef476f');
  person(c, 730, 445, 0.62, '#06d6a0');
  // sand
  rect(c, 0, 690, 1000, 230, '#ffe5b4');
  c.beginPath(); c.ellipse(500, 692, 560, 34, 0, 0, Math.PI); c.fillStyle = '#fff3d6'; c.fill();
  // palm
  c.beginPath(); c.moveTo(90, 880); c.quadraticCurveTo(120, 660, 190, 540);
  c.strokeStyle = '#8a5a2b'; c.lineWidth = 26; c.stroke();
  for (let i = 0; i < 6; i++) {
    const a = -0.3 - i * 0.5;
    c.beginPath(); c.moveTo(190, 540);
    c.quadraticCurveTo(190 + Math.cos(a) * 130, 540 + Math.sin(a) * 110 - 30,
                       190 + Math.cos(a) * 200, 540 + Math.sin(a) * 150 + 40);
    c.strokeStyle = '#2a9d5c'; c.lineWidth = 15; c.stroke();
  }
  circle(c, 178, 556, 17, '#6d3410'); circle(c, 208, 560, 15, '#6d3410');
  // umbrella + towel
  line(c, 300, 610, 330, 820, '#5b3413', 9);
  for (let i = 0; i < 6; i++) {
    const a1 = Math.PI + (i / 6) * Math.PI, a2 = Math.PI + ((i + 1) / 6) * Math.PI;
    c.beginPath(); c.moveTo(300, 610);
    c.arc(300, 610, 165, a1, a2); c.closePath();
    c.fillStyle = (i % 2 === 0) !== changed('umbrella') ? '#ef476f' : '#ffffff'; c.fill();
  }
  rect(c, 380, 820, 190, 62, '#4cc9f0'); rect(c, 380, 840, 190, 14, '#ffffff'); rect(c, 380, 864, 190, 14, '#ffffff');
  person(c, 475, 800, 0.8, '#ffd166');
  // bucket & spade
  c.beginPath(); c.moveTo(822, 738); c.lineTo(888, 738); c.lineTo(876, 812); c.lineTo(834, 812);
  c.closePath(); c.fillStyle = changed('bucket') ? '#06d6a0' : '#ef476f'; c.fill();
  rect(c, 818, 726, 74, 16, '#ffd166');
  line(c, 900, 812, 936, 742, '#118ab2', 12); circle(c, 940, 734, 17, '#118ab2');
  // crab
  if (!changed('crab')) {
    c.beginPath(); c.ellipse(620, 848, 46, 30, 0, 0, Math.PI * 2); c.fillStyle = '#e63946'; c.fill();
    circle(c, 566, 818, 22, '#e63946'); circle(c, 674, 818, 22, '#e63946');
    circle(c, 604, 818, 8, '#ffffff'); circle(c, 636, 818, 8, '#ffffff');
    circle(c, 604, 818, 4, '#22223b'); circle(c, 636, 818, 4, '#22223b');
    for (const dx of [-52, -38, 38, 52]) line(c, 620 + dx, 866, 620 + dx * 1.5, 892, '#e63946', 9);
  }
  // shells
  for (const [x, y] of [[180, 860], [720, 880], [90, 780]]) {
    c.beginPath(); c.arc(x, y, 20, Math.PI, 0); c.fillStyle = '#ffb4a2'; c.fill();
    line(c, x, y, x, y - 20, '#e5989b', 4);
  }
}

function drawGarden(c, changed) {
  const sky = c.createLinearGradient(0, 0, 0, 620);
  sky.addColorStop(0, '#a8dadc'); sky.addColorStop(1, '#f1faee');
  rect(c, 0, 0, 1000, 640, sky);
  circle(c, 110, 105, 46, '#ffd166');
  const cloud = (x, y, s) => {
    circle(c, x, y, 38 * s, '#ffffff'); circle(c, x + 44 * s, y + 6 * s, 30 * s, '#ffffff');
    circle(c, x - 44 * s, y + 8 * s, 27 * s, '#ffffff'); rect(c, x - 62 * s, y, 124 * s, 26 * s, '#ffffff');
  };
  cloud(260, 110, 0.9); cloud(700, 90, 0.75);
  // kite
  const kiteColour = changed('kite') ? '#06d6a0' : '#ef476f';
  tri(c, 820, 96, 884, 170, 820, 244, kiteColour);
  tri(c, 820, 96, 756, 170, 820, 244, '#ffd166');
  c.beginPath(); c.moveTo(820, 244); c.quadraticCurveTo(790, 330, 735, 430);
  c.strokeStyle = '#457b9d'; c.lineWidth = 4; c.stroke();
  for (let i = 0; i < 4; i++) tri(c, 806 - i * 20, 282 + i * 38, 830 - i * 20, 296 + i * 38, 800 - i * 20, 306 + i * 38, '#4cc9f0');
  // clock tower
  rect(c, 448, 300, 104, 340, '#b08968');
  tri(c, 428, 300, 572, 300, 500, 196, '#9a3412');
  circle(c, 500, 210, 0, '#ffffff');
  rect(c, 442, 262, 116, 116, '#7f5539');
  circle(c, 500, 320, 52, '#fff7e6');
  c.beginPath(); c.arc(500, 320, 52, 0, Math.PI * 2); c.strokeStyle = '#5b3413'; c.lineWidth = 8; c.stroke();
  const hourA = changed('clock') ? -Math.PI / 2 + 2.6 : -Math.PI / 2 + 1.05;
  line(c, 500, 320, 500 + Math.cos(hourA) * 30, 320 + Math.sin(hourA) * 30, '#22223b', 9);
  line(c, 500, 320, 500, 282, '#22223b', 6);
  circle(c, 500, 320, 7, '#ef476f');
  rect(c, 476, 540, 48, 100, '#5b3413');
  c.beginPath(); c.arc(500, 540, 24, Math.PI, 0); c.fillStyle = '#5b3413'; c.fill();
  // buildings
  rect(c, 40, 380, 150, 260, '#f4a261'); rect(c, 810, 360, 150, 280, '#e9c46a');
  for (let r = 0; r < 4; r++) for (let col = 0; col < 3; col++) {
    rect(c, 62 + col * 44, 406 + r * 56, 28, 36, '#fff3c4');
    rect(c, 832 + col * 44, 386 + r * 56, 28, 36, '#caf0f8');
  }
  // trees
  const tree = (x, y, s) => {
    rect(c, x - 13 * s, y, 26 * s, 120 * s, '#7f5539');
    circle(c, x, y - 60 * s, 78 * s, '#2a9d5c');
    circle(c, x - 58 * s, y - 18 * s, 52 * s, '#38b26a');
    circle(c, x + 58 * s, y - 18 * s, 52 * s, '#1f7a45');
    for (const [dx, dy] of [[-40, -80], [30, -110], [55, -30], [-65, -25]])
      circle(c, x + dx * s, y + dy * s, 9 * s, '#ef476f');
  };
  tree(300, 560, 1); tree(700, 570, 0.9); tree(120, 640, 0.7);
  // bird on branch
  if (!changed('bird')) {
    c.beginPath(); c.ellipse(300, 332, 30, 22, -0.4, 0, Math.PI * 2); c.fillStyle = '#118ab2'; c.fill();
    circle(c, 326, 314, 16, '#118ab2');
    tri(c, 340, 314, 362, 320, 340, 326, '#ffb703');
    circle(c, 330, 310, 4, '#22223b');
    tri(c, 274, 340, 240, 366, 282, 356, '#023e8a');
  }
  // lawn + path
  rect(c, 0, 640, 1000, 280, '#57cc6a');
  c.beginPath(); c.moveTo(430, 920); c.lineTo(478, 640); c.lineTo(522, 640); c.lineTo(580, 920);
  c.closePath(); c.fillStyle = '#e9d8a6'; c.fill();
  // fountain
  c.beginPath(); c.ellipse(500, 716, 150, 42, 0, 0, Math.PI * 2); c.fillStyle = '#90e0ef'; c.fill();
  c.beginPath(); c.ellipse(500, 706, 150, 42, 0, 0, Math.PI * 2); c.fillStyle = '#caf0f8'; c.fill();
  rect(c, 486, 620, 28, 84, '#adb5bd');
  c.beginPath(); c.ellipse(500, 622, 62, 18, 0, 0, Math.PI * 2); c.fillStyle = '#ced4da'; c.fill();
  const spray = changed('fountain') ? 34 : 78;
  c.strokeStyle = '#48cae4'; c.lineWidth = 7;
  for (const dx of [-70, -35, 0, 35, 70]) {
    c.beginPath(); c.moveTo(500, 596);
    c.quadraticCurveTo(500 + dx * 0.7, 596 - spray, 500 + dx * 1.5, 700);
    c.stroke();
  }
  circle(c, 500, 590, 13, '#90e0ef');
  // bench
  rect(c, 96, 668, 170, 16, '#8a5a2b');
  if (!changed('bench')) rect(c, 96, 696, 170, 16, '#8a5a2b');
  rect(c, 96, 724, 170, 16, '#a06a35');
  rect(c, 108, 740, 14, 52, '#495057'); rect(c, 240, 740, 14, 52, '#495057');
  person(c, 180, 726, 0.72, '#ef476f');
  // flower bed
  c.beginPath(); c.ellipse(800, 818, 150, 58, 0, 0, Math.PI * 2); c.fillStyle = '#6d3410'; c.fill();
  const petal = changed('flowers') ? '#c77dff' : '#ef476f';
  let seed = 7;
  const rnd = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; };
  for (let i = 0; i < 26; i++) {
    const x = 680 + rnd() * 240, y = 782 + rnd() * 66;
    for (let p = 0; p < 5; p++) {
      const a = (p / 5) * Math.PI * 2;
      circle(c, x + Math.cos(a) * 9, y + Math.sin(a) * 9, 8, petal);
    }
    circle(c, x, y, 6, '#ffd166');
  }
  // dog
  c.beginPath(); c.ellipse(205, 848, 56, 34, 0, 0, Math.PI * 2); c.fillStyle = '#ffffff'; c.fill();
  if (!changed('dog')) circle(c, 190, 838, 20, '#8a5a2b');
  circle(c, 262, 822, 27, '#ffffff');
  c.beginPath(); c.ellipse(248, 806, 12, 24, 0.5, 0, Math.PI * 2); c.fillStyle = '#8a5a2b'; c.fill();
  circle(c, 270, 816, 4.5, '#22223b'); circle(c, 288, 828, 6, '#22223b');
  for (const dx of [-38, -14, 26, 44]) rect(c, 205 + dx, 872, 13, 34, '#ffffff');
  c.beginPath(); c.arc(150, 824, 30, Math.PI * 0.8, Math.PI * 1.7);
  c.strokeStyle = '#ffffff'; c.lineWidth = 13; c.stroke();
  person(c, 640, 850, 0.9, '#118ab2'); person(c, 355, 858, 0.8, '#ffd166');
}
