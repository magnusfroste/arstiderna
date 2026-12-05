// The engine: the start screen, rounds, dragging and tapping, recorded speech, Kotten's moods, the
// reward and what is kept on the device. Built on Skolappar's "grund" starter (store, report, tone,
// speech from ljud/); the content is in tasks.js and the pictures drawn in code in art.js.
import { APP, ACTIVITIES, LINES, SEASONS, PICTURE_ALT } from './tasks.js';
import { child, garment, weather, tree, SYMBOL, CLOTHES } from './art.js';

const $ = (id) => document.getElementById(id);
const screens = ['start', 'play', 'done'];
const show = (name) => {
  screens.forEach((s) => { $(s).hidden = s !== name; });
  $('home').hidden = name === 'start';
  $('progress').hidden = name === 'start';
};

// ---- kept on this device only (no account, nothing leaves the device) ----
const store = {
  read() {
    try { return JSON.parse(localStorage.getItem(APP.storageKey)) || {}; } catch { return {}; }
  },
  write(patch) {
    try { localStorage.setItem(APP.storageKey, JSON.stringify({ ...this.read(), ...patch })); } catch { /* private mode: play without saving */ }
  },
};

// ---- anonymous counts through skolappar's snippet (kotten.js), if it is loaded ----
const report = (name, value) => window.skolappar?.event(name, value);

(() => {
  const meta = (name) => document.querySelector(`meta[name="skolappar:${name}"]`)?.content?.trim();
  if (meta('version')) $('version').textContent = `Version ${meta('version')}${meta('updated') ? ` · uppdaterad ${meta('updated')}` : ''}`;
})();

// ---- small sounds made in the browser ----
let soundOn = store.read().sound !== false;
let audioCtx;
function tone(notes) {
  if (!soundOn) return;
  try {
    audioCtx ||= new (window.AudioContext || window.webkitAudioContext)();
    let at = audioCtx.currentTime;
    for (const [hz, seconds] of notes) {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.frequency.value = hz;
      gain.gain.setValueAtTime(0.12, at);
      gain.gain.exponentialRampToValueAtTime(0.001, at + seconds);
      osc.connect(gain).connect(audioCtx.destination);
      osc.start(at);
      osc.stop(at + seconds);
      at += seconds * 0.8;
    }
  } catch { /* no sound on this device: the app works without it */ }
}
const sounds = {
  right: () => tone([[660, 0.12], [880, 0.2]]),
  wrong: () => tone([[260, 0.18], [220, 0.22]]),
  done: () => tone([[523, 0.12], [659, 0.12], [784, 0.12], [1047, 0.3]]),
};
function paintSound() {
  $('sound').textContent = soundOn ? '🔊' : '🔇';
  $('sound').setAttribute('aria-pressed', String(soundOn));
  $('sound').setAttribute('aria-label', soundOn ? 'Ljud på' : 'Ljud av');
}

// ---- speech: recorded lines (ljud/<id>.mp3), never the browser's voice. say() resolves when the line
// has been played (or at once when the sound is off or the file cannot play). ----
let playing = null;
function stopSpeech() {
  if (playing) { playing.audio.pause(); playing.resolve(); playing = null; }
}
function say(text, sound, caption = $('caption')) {
  if (caption && text) caption.textContent = text;
  stopSpeech();
  if (!soundOn || !sound) return Promise.resolve();
  return new Promise((resolve) => {
    const audio = new Audio(`ljud/${sound}.mp3`);
    const entry = { audio, resolve };
    playing = entry;
    const end = () => { if (playing === entry) playing = null; resolve(); };
    audio.addEventListener('ended', end);
    audio.addEventListener('error', end);
    audio.play().catch(end);
  });
}
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
// let a spoken line finish, but never hold the child for long
const afterLine = (promise, min = 900, max = 6000) => Promise.all([wait(min), Promise.race([promise, wait(max)])]);

// ---- Kotten's mood ----
function mood(name) { $('kotten').src = `bilder/kotten-${name}.svg`; }

// ---- pictures ----
function picture(id, alt = '') {
  if (id.startsWith('@')) return `<span class="pic" role="img" aria-label="${alt}">${SYMBOL[id.slice(1)]}</span>`;
  return `<img class="pic" src="bilder/${id}.svg" alt="${alt}" draggable="false">`;
}
function pictureGroup(ids, alt) {
  // the main picture, and a weather symbol as a badge in its corner
  const [main, ...badges] = ids;
  return `<span class="pic-group" role="img" aria-label="${alt}">${picture(main)}${badges.map((b) => `<span class="badge">${picture(b)}</span>`).join('')}</span>`;
}

// ---- the start screen ----
const TILE_ART = {
  kla: () => `<span class="tile-scene">${weather('regn')}<span class="tile-child">${child(['regnjacka', 'stovlar'])}</span></span>`,
  arstid: () => `<span class="tile-grid">${['vinter', 'var', 'sommar', 'host'].map((s) => tree(s)).join('')}</span>`,
  trad: () => `<span class="tile-row">${tree('host')}<b aria-hidden="true">➜</b>${tree('vinter')}</span>`,
  sen: () => `<span class="tile-row">${pictureGroup(['snogubbe', '@sol'], '')}<b aria-hidden="true">➜</b>${picture('pol')}</span>`,
};
function paintTiles() {
  const played = store.read().played || {};
  $('tiles').replaceChildren(...ACTIVITIES.map((a, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = `tile tile-${a.id}`;
    b.setAttribute('aria-label', a.name);
    const n = Math.min(played[a.id] || 0, 5);
    b.innerHTML = `${TILE_ART[a.id]()}<span class="tile-name">${a.name}</span><span class="tile-stars" aria-hidden="true">${'★'.repeat(n)}</span>`;
    b.addEventListener('click', () => startRound(i));
    return b;
  }));
}

// ---- a round ----
let round = null; // { activity, index, tasks, i, firstTry, busy }
let task = null;  // the current task, with tries and what is worn/placed

function paintProgress() {
  const p = $('progress');
  const total = round.tasks.length;
  p.setAttribute('aria-valuemax', String(total));
  p.setAttribute('aria-valuenow', String(round.i));
  p.replaceChildren(...round.tasks.map((_, k) => {
    const d = document.createElement('span');
    d.className = k < round.i ? 'pip full' : k === round.i ? 'pip now' : 'pip';
    d.textContent = k < round.i ? '★' : '';
    return d;
  }));
}

function startRound(index) {
  const activity = ACTIVITIES[index];
  round = { activity, index, tasks: activity.round(), i: 0, firstTry: 0, busy: false };
  show('play');
  report('round_start');
  report('level', index + 1);
  showTask();
}

function showTask() {
  task = { ...round.tasks[round.i], tries: 0, missed: false, worn: [] };
  round.busy = false;
  paintProgress();
  mood('vantar');
  const stage = $('stage');
  stage.className = `stage stage-${task.kind}`;
  stage.innerHTML = BUILD[task.kind](task);
  bindDrag(stage);
  say(task.say, task.sound);
}

const SEASON_DEF = { vinter: 'vintern', var: 'våren', sommar: 'sommaren', host: 'hösten' };
const card = (value, inner, label) => `<button type="button" class="card drag" data-value="${value}" aria-label="${label}">${inner}</button>`;

const BUILD = {
  dress(t) {
    return `<div class="scene" data-drop="child">${weather(t.weather)}<div class="figure" id="figure">${child([])}</div></div>
      <div class="tray">${t.options.map((k) => card(k, garment(k), CLOTHES[k].name)).join('')}</div>`;
  },
  season(t) {
    return `<div class="item"><div class="card drag big" data-alt="${t.alt}" aria-label="${t.alt}" role="img">${picture(t.picture, t.alt)}</div></div>
      <div class="boxes">${Object.entries(SEASONS).map(([s, name]) => `<button type="button" class="box" data-drop="season" data-value="${s}" aria-label="${name}">${tree(s)}<span class="box-name">${name}</span></button>`).join('')}</div>`;
  },
  tree(t) {
    return `<div class="row"><div class="card fixed" role="img" aria-label="trädet på ${SEASON_DEF[t.from]}">${tree(t.from)}</div><b class="arrow" aria-hidden="true">➜</b><div class="card slot" data-drop="slot" aria-label="Tom ruta"><span class="q" aria-hidden="true">?</span></div></div>
      <div class="tray">${t.options.map((s) => card(s, tree(s), `trädet, ${SEASONS[s]}`)).join('')}</div>`;
  },
  next(t) {
    return `<div class="row"><div class="card fixed">${pictureGroup(t.before, t.alt)}</div><b class="arrow" aria-hidden="true">➜</b><div class="card slot" data-drop="slot" aria-label="Tom ruta"><span class="q" aria-hidden="true">?</span></div></div>
      <div class="tray">${t.options.map((v) => card(v, picture(v, PICTURE_ALT[v]), PICTURE_ALT[v])).join('')}</div>`;
  },
};

// ---- dragging and tapping: both work everywhere ----
// A card with a value (a garment, a tree, a picture) is chosen by dragging it to the target or by
// tapping it. In "Vilken årstid?" the picture has no value: it is dragged to a season, or the child
// taps the season.
function bindDrag(stage) {
  for (const el of stage.querySelectorAll('.drag')) {
    let start = null; let moved = false;
    el.addEventListener('pointerdown', (e) => {
      if (round.busy || el.classList.contains('used')) return;
      start = { x: e.clientX, y: e.clientY, id: e.pointerId };
      moved = false;
      try { el.setPointerCapture(e.pointerId); } catch { /* fine */ }
    });
    el.addEventListener('pointermove', (e) => {
      if (!start || e.pointerId !== start.id) return;
      const dx = e.clientX - start.x, dy = e.clientY - start.y;
      if (!moved && Math.hypot(dx, dy) < 10) return;
      moved = true;
      el.classList.add('dragging');
      el.style.transform = `translate(${dx}px, ${dy}px) scale(1.05)`;
      const over = dropAt(e.clientX, e.clientY, el);
      stage.querySelectorAll('.over').forEach((o) => o !== over && o.classList.remove('over'));
      over?.classList.add('over');
    });
    const end = (e) => {
      if (!start || e.pointerId !== start.id) return;
      start = null;
      stage.querySelectorAll('.over').forEach((o) => o.classList.remove('over'));
      if (!moved) { if (e.type === 'pointerup') tapCard(el); return; }
      const target = e.type === 'pointerup' ? dropAt(e.clientX, e.clientY, el) : null;
      el.classList.remove('dragging');
      el.style.transform = '';
      if (!target) return;
      const value = el.dataset.value ?? target.dataset.value;
      choose(value, el.dataset.value ? el : target);
    };
    el.addEventListener('pointerup', end);
    el.addEventListener('pointercancel', end);
    // taps come from the pointer events above; a click without a pointer is the keyboard
    el.addEventListener('click', (e) => { if (e.detail === 0) tapCard(el); });
  }
  for (const box of stage.querySelectorAll('.box')) onTap(box, () => { if (!round.busy) choose(box.dataset.value, box); });
}
function tapCard(el) {
  if (round.busy || el.classList.contains('used')) return;
  if (el.dataset.value) choose(el.dataset.value, el);
  else { el.classList.remove('nudge'); void el.offsetWidth; el.classList.add('nudge'); say(task.say, task.sound); }
}
// A tap: a press and a release on the same spot. Pointer events, so a tap counts at once on a tablet
// whatever the browser makes of the touches before it; Enter and space still work as a click.
function onTap(el, fn) {
  let down = null;
  el.addEventListener('pointerdown', (e) => { down = { x: e.clientX, y: e.clientY, id: e.pointerId }; });
  el.addEventListener('pointerup', (e) => {
    if (down && e.pointerId === down.id && Math.hypot(e.clientX - down.x, e.clientY - down.y) < 12) fn();
    down = null;
  });
  el.addEventListener('pointercancel', () => { down = null; });
  el.addEventListener('click', (e) => { if (e.detail === 0) fn(); });
}
function dropAt(x, y, dragged) {
  dragged.style.pointerEvents = 'none';
  const hit = document.elementFromPoint(x, y)?.closest('[data-drop]');
  dragged.style.pointerEvents = '';
  return hit;
}

// ---- right, wrong, and Kotten showing the answer ----
function isRight(value) {
  if (task.kind === 'dress') return task.right.includes(value) && !task.worn.includes(value);
  return value === task.answer;
}

function choose(value, el) {
  if (round.busy) return;
  if (!isRight(value)) return wrongTry(el);
  sounds.right();
  if (task.kind === 'dress') {
    task.worn.push(value);
    el.classList.add('used');
    el.classList.remove('show');
    el.setAttribute('aria-disabled', 'true');
    $('figure').innerHTML = child(task.worn);
    $('figure').querySelector(`.worn-${value}`)?.classList.add('pop');
    mood('gillar');
    if (task.worn.length < task.right.length) {
      say(LINES.oneMore.text, LINES.oneMore.sound);
      return;
    }
  } else if (task.kind === 'season') {
    const item = $('stage').querySelector('.item .card');
    el.insertAdjacentHTML('beforeend', `<span class="placed">${picture(task.picture)}</span><span class="tick" aria-hidden="true">✓</span>`);
    item.classList.add('used');
  } else {
    const slot = $('stage').querySelector('.slot');
    slot.innerHTML = `${el.innerHTML}<span class="tick" aria-hidden="true">✓</span>`;
    slot.classList.add('filled');
    el.classList.add('used');
  }
  taskDone();
}

async function taskDone() {
  round.busy = true;
  $('stage').querySelectorAll('.show').forEach((s) => s.classList.remove('show'));
  if (!task.missed) round.firstTry += 1;
  mood('gillar');
  await afterLine(say(task.done, task.doneSound), 1300);
  round.i += 1;
  if (round.i >= round.tasks.length) finish();
  else showTask();
}

function wrongTry(el) {
  task.tries += 1;
  task.missed = true;
  sounds.wrong();
  report('hint');
  el.classList.remove('wiggle');
  void el.offsetWidth; // restart the animation
  el.classList.add('wiggle');
  el.insertAdjacentHTML('beforeend', '<span class="nope" aria-hidden="true">✗</span>');
  setTimeout(() => el.querySelector('.nope')?.remove(), 1200);
  if (task.tries >= 2) {
    // after two tries Kotten shows the answer; the child puts it in place
    mood('granskar');
    const stage = $('stage');
    const right = task.kind === 'dress'
      ? task.right.filter((k) => !task.worn.includes(k)).map((k) => stage.querySelector(`.drag[data-value="${k}"]`))
      : task.kind === 'season' ? [stage.querySelector(`.box[data-value="${task.answer}"]`)]
        : [stage.querySelector(`.drag[data-value="${task.answer}"]`)];
    right.forEach((r) => r?.classList.add('show'));
    say(LINES.show.text, LINES.show.sound);
  } else {
    mood('forsok');
    say(task.hint, task.hintSound);
  }
}

function finish() {
  const { activity } = round;
  const played = store.read().played || {};
  played[activity.id] = (played[activity.id] || 0) + 1;
  store.write({ played });
  report('round_done', Math.round((round.firstTry / round.tasks.length) * 100));
  round.i = round.tasks.length;
  paintProgress();
  $('result').textContent = '★'.repeat(round.tasks.length);
  show('done');
  sounds.done();
  setTimeout(() => say(LINES.done.text, LINES.done.sound, null), 500);
}

function goHome() {
  stopSpeech();
  round = null;
  paintTiles();
  show('start');
}

// ---- wiring ----
paintSound();
paintTiles();
show('start');
$('hello').addEventListener('click', () => say(LINES.hello.text, LINES.hello.sound, $('hello-text')));
$('speak').addEventListener('click', () => { if (task) say(task.say, task.sound); });
$('again').addEventListener('click', () => startRound(round.index));
$('back').addEventListener('click', goHome);
$('home').addEventListener('click', goHome);
$('sound').addEventListener('click', () => {
  soundOn = !soundOn;
  store.write({ sound: soundOn });
  if (!soundOn) { stopSpeech(); report('sound_off'); }
  paintSound();
});
