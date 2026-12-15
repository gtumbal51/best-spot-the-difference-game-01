// Twin Lanterns — spot the difference.
// Two panels show the same scene; the right one carries seven quiet changes.
// Click a change in either panel to ring it on both. Find them all before
// the clock eats your score. Hints cost points, misses cost time.
import { LEVELS, SCENE_W, SCENE_H } from './scenes.js';
import { playFound, playMiss, playHint, playClear, setMuted, isMuted } from './audio.js';

const params = new URLSearchParams(location.search);
const shot = params.get('shot');
const panels = [document.getElementById('left'), document.getElementById('right')];
const msg = document.getElementById('msg');

const state = {
  level: 0,
  found: new Set(),
  score: 0,
  mistakes: 0,
  hints: 0,
  startedAt: performance.now(),
  finishedAt: null,
  hintId: null,
  hintUntil: 0,
  reticle: { x: 500, y: 460, panel: 0, visible: false },
  ripples: [],
};

function level() { return LEVELS[state.level]; }
function remaining() { return level().diffs.length - state.found.size; }

function startLevel(index, keepScore = true) {
  state.level = ((index % LEVELS.length) + LEVELS.length) % LEVELS.length;
  state.found = new Set();
  state.mistakes = 0;
  state.hints = 0;
  state.hintId = null;
  state.finishedAt = null;
  state.startedAt = performance.now();
  if (!keepScore) state.score = 0;
  say(`${level().name} — find ${level().diffs.length} differences!`);
  updateHud();
}

function say(text) { msg.textContent = text; }

function elapsedSeconds() {
  const end = state.finishedAt ?? performance.now();
  return Math.floor((end - state.startedAt) / 1000);
}

function updateHud() {
  document.querySelector('#levelPill b').textContent = state.level + 1;
  document.querySelector('#remainPill b').textContent = remaining();
  document.querySelector('#foundPill b').textContent =
    `${state.found.size}/${level().diffs.length}`;
  const s = elapsedSeconds();
  document.querySelector('#timePill b').textContent =
    `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  document.querySelector('#scorePill b').textContent = state.score;
}

function drawPanel(canvas, isTwin) {
  const c = canvas.getContext('2d');
  const sx = canvas.width / SCENE_W;
  const sy = canvas.height / SCENE_H;
  c.setTransform(sx, 0, 0, sy, 0, 0);
  level().draw(c, (id) => isTwin && level().diffs.some((d) => d.id === id));
  // rings on found differences, on both pictures
  for (const diff of level().diffs) {
    if (!state.found.has(diff.id)) continue;
    c.beginPath(); c.arc(diff.x, diff.y, diff.r, 0, Math.PI * 2);
    c.strokeStyle = '#06d6a0'; c.lineWidth = 10; c.stroke();
    c.beginPath(); c.arc(diff.x, diff.y, diff.r + 9, 0, Math.PI * 2);
    c.strokeStyle = 'rgba(255,255,255,0.85)'; c.lineWidth = 4; c.stroke();
    c.beginPath(); c.arc(diff.x + diff.r * 0.72, diff.y - diff.r * 0.72, 21, 0, Math.PI * 2);
    c.fillStyle = '#06d6a0'; c.fill();
    c.fillStyle = '#ffffff'; c.font = 'bold 30px Verdana, sans-serif';
    c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText('✓', diff.x + diff.r * 0.72, diff.y - diff.r * 0.72 + 2);
  }
  // pulsing hint ring
  if (state.hintId && performance.now() < state.hintUntil) {
    const diff = level().diffs.find((d) => d.id === state.hintId);
    const pulse = diff.r + 16 + Math.sin(performance.now() / 140) * 10;
    c.beginPath(); c.arc(diff.x, diff.y, pulse, 0, Math.PI * 2);
    c.strokeStyle = '#ffd166'; c.lineWidth = 8; c.setLineDash([18, 12]); c.stroke();
    c.setLineDash([]);
  }
  // keyboard reticle
  if (state.reticle.visible && state.reticle.panel === (isTwin ? 1 : 0)) {
    const { x, y } = state.reticle;
    c.strokeStyle = '#ffffff'; c.lineWidth = 5;
    c.beginPath(); c.arc(x, y, 34, 0, Math.PI * 2); c.stroke();
    c.beginPath();
    c.moveTo(x - 48, y); c.lineTo(x - 18, y); c.moveTo(x + 18, y); c.lineTo(x + 48, y);
    c.moveTo(x, y - 48); c.lineTo(x, y - 18); c.moveTo(x, y + 18); c.lineTo(x, y + 48);
    c.stroke();
  }
  // miss ripples
  for (const ripple of state.ripples) {
    if (ripple.panel !== (isTwin ? 1 : 0)) continue;
    const age = (performance.now() - ripple.at) / 600;
    if (age > 1) continue;
    c.beginPath(); c.arc(ripple.x, ripple.y, 14 + age * 52, 0, Math.PI * 2);
    c.strokeStyle = `rgba(239,71,111,${1 - age})`; c.lineWidth = 7; c.stroke();
    c.strokeStyle = `rgba(239,71,111,${1 - age})`;
    c.beginPath();
    c.moveTo(ripple.x - 16, ripple.y - 16); c.lineTo(ripple.x + 16, ripple.y + 16);
    c.moveTo(ripple.x + 16, ripple.y - 16); c.lineTo(ripple.x - 16, ripple.y + 16);
    c.stroke();
  }
  c.setTransform(1, 0, 0, 1, 0, 0);
  if (state.finishedAt) drawClearBanner(c, canvas, isTwin);
}

function drawClearBanner(c, canvas, isTwin) {
  if (isTwin) return;
  c.fillStyle = 'rgba(20,16,46,0.72)';
  c.fillRect(0, canvas.height / 2 - 92, canvas.width, 184);
  c.textAlign = 'center';
  c.fillStyle = '#ffd166'; c.font = 'bold 54px Georgia, serif';
  c.fillText('🎉 Scene cleared!', canvas.width / 2, canvas.height / 2 - 28);
  c.fillStyle = '#fff7e6'; c.font = '24px Verdana, sans-serif';
  c.fillText(`${level().diffs.length} differences in ${elapsedSeconds()}s · ` +
             `${state.mistakes} misses · score ${state.score}`,
             canvas.width / 2, canvas.height / 2 + 26);
  c.fillText('Press N for the next scene', canvas.width / 2, canvas.height / 2 + 64);
}

function guess(x, y, panel) {
  if (state.finishedAt) return;
  const diff = level().diffs.find((d) =>
    !state.found.has(d.id) && Math.hypot(d.x - x, d.y - y) <= d.r + 14);
  if (diff) {
    state.found.add(diff.id);
    state.hintId = null;
    const points = Math.max(40, 150 - elapsedSeconds());
    state.score += points;
    playFound();
    if (remaining() === 0) {
      state.finishedAt = performance.now();
      state.score += Math.max(0, 300 - elapsedSeconds() * 2 - state.mistakes * 25);
      playClear();
      say(`All ${level().diffs.length} found — ${diff.label} was the last!`);
    } else {
      say(`Found it: ${diff.label}! ${remaining()} left.`);
    }
  } else {
    state.mistakes++;
    state.score = Math.max(0, state.score - 15);
    state.ripples.push({ x, y, panel, at: performance.now() });
    playMiss();
    say(state.mistakes >= 3 ? 'No difference there — try a hint (H)!'
                            : 'No difference there — keep looking!');
  }
  updateHud();
}

panels.forEach((canvas, panel) => {
  canvas.addEventListener('click', (event) => {
    const box = canvas.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width * SCENE_W;
    const y = (event.clientY - box.top) / box.height * SCENE_H;
    state.reticle = { x, y, panel, visible: false };
    guess(x, y, panel);
  });
});

function useHint() {
  const left = level().diffs.filter((d) => !state.found.has(d.id));
  if (!left.length || state.finishedAt) return;
  const diff = left[Math.floor(Math.random() * left.length)];
  state.hintId = diff.id;
  state.hintUntil = performance.now() + 2600;
  state.hints++;
  state.score = Math.max(0, state.score - 30);
  playHint();
  say('Hint: look inside the dashed ring…');
  updateHud();
}

document.getElementById('hintBtn').addEventListener('click', useHint);
document.getElementById('nextBtn').addEventListener('click', () => startLevel(state.level + 1));
document.getElementById('restartBtn').addEventListener('click', () => startLevel(state.level));

window.addEventListener('keydown', (event) => {
  const key = event.key.toLowerCase();
  const step = event.shiftKey ? 90 : 34;
  if (key.startsWith('arrow')) {
    state.reticle.visible = true;
    if (key === 'arrowleft') state.reticle.x -= step;
    if (key === 'arrowright') state.reticle.x += step;
    if (key === 'arrowup') state.reticle.y -= step;
    if (key === 'arrowdown') state.reticle.y += step;
    state.reticle.x = Math.max(0, Math.min(SCENE_W, state.reticle.x));
    state.reticle.y = Math.max(0, Math.min(SCENE_H, state.reticle.y));
    event.preventDefault();
  } else if (key === 'enter' || key === ' ') {
    guess(state.reticle.x, state.reticle.y, state.reticle.panel);
    event.preventDefault();
  } else if (key === 'tab') {
    state.reticle.panel = 1 - state.reticle.panel;
    state.reticle.visible = true;
    event.preventDefault();
  } else if (key === 'h') useHint();
  else if (key === 'n') startLevel(state.level + 1);
  else if (key === 'r') startLevel(state.level);
  else if (key === 'm') { setMuted(!isMuted()); say(isMuted() ? 'Sound off.' : 'Sound on.'); }
  else if (['1', '2', '3'].includes(key)) startLevel(Number(key) - 1);
});

// Screenshot poses: ?shot=cover|play|beach|clear pre-finds some differences
// so a still frame shows rings, unfound changes and the remaining counter.
function poseForShot() {
  if (!shot) return;
  const poses = {
    cover: { level: 0, found: ['moon', 'cat', 'awning'], score: 420, seconds: 47 },
    play:  { level: 0, found: ['lantern', 'sign'], score: 260, seconds: 31, hint: 'cabin' },
    beach: { level: 1, found: ['sun', 'crab', 'sail'], score: 815, seconds: 58 },
    clear: { level: 2, found: LEVELS[2].diffs.map((d) => d.id), score: 1640, seconds: 74 },
  };
  const pose = poses[shot];
  if (!pose) return;
  startLevel(pose.level, false);
  state.found = new Set(pose.found);
  state.score = pose.score;
  state.startedAt = performance.now() - pose.seconds * 1000;
  if (pose.hint) { state.hintId = pose.hint; state.hintUntil = performance.now() + 60000; }
  if (shot === 'clear') state.finishedAt = performance.now();
  say(shot === 'clear' ? 'All 7 found!' :
      `Found ${state.found.size} — ${remaining()} differences left to find!`);
  updateHud();
}

startLevel(0, false);
poseForShot();

function frame() {
  drawPanel(panels[0], false);
  drawPanel(panels[1], true);
  if (!state.finishedAt && !shot) updateHud();
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
