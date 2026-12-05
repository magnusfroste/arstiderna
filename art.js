// Pictures drawn in code: the child and its clothes, the weather, the same tree in four seasons and a
// few weather symbols. One outline colour and soft flat shapes, like Shipholm's drawn pictures in bilder/.
const INK = '#3b2a20';

// ---------- the child (viewBox 0 0 200 300) and its clothes, in the same coordinates ----------
// Every piece of clothing is drawn where it sits on the child, so the same drawing is both the card
// in the tray (cropped to its box) and the clothes the child wears.
export const CLOTHES = {
  regnjacka: {
    name: 'regnjacka',
    box: [30, 22, 140, 186],
    back: `<path d="M56 74 Q52 24 100 22 Q148 24 144 74 Q146 104 130 112 L70 112 Q54 104 56 74 Z" fill="#f5c518" stroke="${INK}" stroke-width="4"/>`,
    front: `<path d="M64 108 Q100 98 136 108 L160 122 Q166 160 162 196 L142 196 L140 150 L140 204 L60 204 L60 150 L58 196 L38 196 Q34 160 40 122 Z" fill="#f5c518" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
      <path d="M100 110 L100 204" stroke="${INK}" stroke-width="3"/>
      <circle cx="108" cy="132" r="4" fill="${INK}"/><circle cx="108" cy="156" r="4" fill="${INK}"/><circle cx="108" cy="180" r="4" fill="${INK}"/>
      <path d="M70 172 L90 172 M110 172 L130 172" stroke="#c99a00" stroke-width="4" stroke-linecap="round"/>`,
  },
  stovlar: {
    name: 'gummistövlar',
    box: [58, 214, 84, 72],
    front: `<path d="M66 222 L98 222 L98 266 Q98 276 92 278 L62 278 Q58 270 66 262 Z" fill="#3c9a4e" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
      <path d="M102 222 L134 222 L134 262 Q142 270 138 278 L108 278 Q102 276 102 266 Z" fill="#3c9a4e" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
      <path d="M62 278 L98 278 M102 278 L138 278" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>
      <path d="M66 230 L98 230 M102 230 L134 230" stroke="#2a7038" stroke-width="5"/>`,
  },
  mossa: {
    name: 'mössa',
    box: [52, -6, 96, 72],
    front: `<path d="M60 54 Q58 12 100 10 Q142 12 140 54 Z" fill="#d9534f" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
      <rect x="56" y="44" width="88" height="17" rx="8.5" fill="#f3f0ea" stroke="${INK}" stroke-width="4"/>
      <circle cx="100" cy="4" r="10" fill="#f3f0ea" stroke="${INK}" stroke-width="4"/>
      <path d="M80 24 L80 42 M100 18 L100 42 M120 24 L120 42" stroke="#b33c39" stroke-width="4" stroke-linecap="round"/>`,
  },
  vantar: {
    name: 'vantar',
    box: [30, 174, 140, 46],
    // on a card the two mittens sit side by side
    card: { box: [28, 172, 80, 48], shift: 42 },
    front: `<path d="M40 180 Q38 178 42 176 L60 176 Q64 178 62 182 L64 204 Q64 216 51 216 Q38 216 38 204 Z" fill="#d9534f" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
      <path d="M38 192 Q30 190 31 198 Q32 204 40 204" fill="#d9534f" stroke="${INK}" stroke-width="4"/>
      <path d="M138 182 Q136 178 140 176 L158 176 Q162 178 160 180 L162 204 Q162 216 149 216 Q136 216 136 204 Z" fill="#d9534f" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
      <path d="M162 192 Q170 190 169 198 Q168 204 160 204" fill="#d9534f" stroke="${INK}" stroke-width="4"/>
      <path d="M40 184 L62 184 M138 184 L160 184" stroke="#f3f0ea" stroke-width="5"/>`,
  },
  keps: {
    name: 'keps',
    box: [56, 20, 102, 50],
    front: `<path d="M64 58 Q64 26 100 26 Q136 26 136 58 Z" fill="#3a7bd5" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
      <path d="M60 58 Q100 50 154 58 Q152 68 100 66 Q62 66 60 58 Z" fill="#2a5ca8" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
      <circle cx="100" cy="27" r="4" fill="${INK}"/>`,
  },
  sandaler: {
    name: 'sandaler',
    box: [58, 250, 84, 34],
    front: `<ellipse cx="82" cy="270" rx="18" ry="10" fill="#f2c9a0" stroke="${INK}" stroke-width="4"/>
      <ellipse cx="118" cy="270" rx="18" ry="10" fill="#f2c9a0" stroke="${INK}" stroke-width="4"/>
      <path d="M62 278 L102 278 M98 278 L138 278" stroke="#a0662f" stroke-width="7" stroke-linecap="round"/>
      <path d="M68 264 L96 264 M104 264 L132 264" stroke="#a0662f" stroke-width="6" stroke-linecap="round"/>`,
  },
  glasogon: {
    name: 'solglasögon',
    box: [64, 56, 72, 32],
    front: `<circle cx="85" cy="72" r="13" fill="#2b2b33" stroke="${INK}" stroke-width="4"/>
      <circle cx="115" cy="72" r="13" fill="#2b2b33" stroke="${INK}" stroke-width="4"/>
      <path d="M98 70 Q100 66 102 70" fill="none" stroke="${INK}" stroke-width="4"/>
      <path d="M79 66 L84 63 M109 66 L114 63" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`,
  },
};

// the left mitten alone, for the card
CLOTHES.vantar.card.half = CLOTHES.vantar.front.split('\n').filter((l) => /M40 180|M38 192/.test(l)).join('')
  + '<path d="M40 184 L62 184" stroke="#f3f0ea" stroke-width="5"/>';

const CHILD = `
  <path d="M62 50 Q60 26 100 24 Q140 26 138 50 Q140 64 132 70 L68 70 Q60 64 62 50 Z" fill="#7a4a2a" stroke="${INK}" stroke-width="4"/>
  <rect x="68" y="186" width="30" height="84" rx="10" fill="#2f4a7a" stroke="${INK}" stroke-width="4"/>
  <rect x="102" y="186" width="30" height="84" rx="10" fill="#2f4a7a" stroke="${INK}" stroke-width="4"/>
  <ellipse cx="82" cy="272" rx="18" ry="10" fill="#fff" stroke="${INK}" stroke-width="4"/>
  <ellipse cx="118" cy="272" rx="18" ry="10" fill="#fff" stroke="${INK}" stroke-width="4"/>
  <rect x="40" y="114" width="24" height="70" rx="12" fill="#8ec5e8" stroke="${INK}" stroke-width="4"/>
  <rect x="136" y="114" width="24" height="70" rx="12" fill="#8ec5e8" stroke="${INK}" stroke-width="4"/>
  <circle cx="51" cy="192" r="12" fill="#f2c9a0" stroke="${INK}" stroke-width="4"/>
  <circle cx="149" cy="192" r="12" fill="#f2c9a0" stroke="${INK}" stroke-width="4"/>
  <path d="M62 120 Q62 108 78 106 L122 106 Q138 108 138 120 L138 196 L62 196 Z" fill="#8ec5e8" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
  <rect x="90" y="96" width="20" height="14" fill="#f2c9a0" stroke="${INK}" stroke-width="4"/>
  <circle cx="100" cy="68" r="36" fill="#f2c9a0" stroke="${INK}" stroke-width="4"/>
  <path d="M66 58 Q70 34 100 32 Q130 34 134 58 Q118 46 100 50 Q82 46 66 58 Z" fill="#7a4a2a" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
  <circle cx="86" cy="72" r="5" fill="${INK}"/><circle cx="114" cy="72" r="5" fill="${INK}"/>
  <circle cx="78" cy="84" r="6" fill="#f0a39a" opacity=".7"/><circle cx="122" cy="84" r="6" fill="#f0a39a" opacity=".7"/>
  <path d="M90 88 Q100 96 110 88" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`;

// The child wearing a list of clothes (keys of CLOTHES)
export function child(worn = []) {
  const back = worn.map((k) => CLOTHES[k].back || '').join('');
  // order: boots/sandals, jacket, mittens, then what goes on the head
  const order = ['sandaler', 'stovlar', 'regnjacka', 'vantar', 'glasogon', 'mossa', 'keps'];
  const front = order.filter((k) => worn.includes(k)).map((k) => `<g class="worn worn-${k}">${CLOTHES[k].front}</g>`).join('');
  return `<svg viewBox="0 -12 200 312" class="child" aria-hidden="true">${back}${CHILD}${front}</svg>`;
}

// One piece of clothing on its own, as a card picture
export function garment(key) {
  const c = CLOTHES[key];
  const [x, y, w, h] = c.card?.box || c.box;
  const pad = 8;
  // a card with two halves far apart (mittens): the left half twice, side by side
  const body = c.card ? `${c.card.half}<g transform="translate(${c.card.shift} 0)">${c.card.half}</g>` : c.front;
  return `<svg viewBox="${x - pad} ${y - pad} ${w + pad * 2} ${h + pad * 2}" aria-hidden="true">${c.back || ''}${body}</svg>`;
}

// ---------- the weather behind the child (viewBox 0 0 300 300, fills its box) ----------
function cloud(x, y, s, fill) {
  return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M10 50 Q0 50 0 38 Q0 24 16 24 Q20 4 42 6 Q58 -6 74 10 Q96 6 98 28 Q112 32 108 44 Q106 52 94 52 Z" fill="${fill}" stroke="${INK}" stroke-width="${4 / s}" stroke-linejoin="round"/></g>`;
}
function sun(x, y, r) {
  const rays = Array.from({ length: 10 }, (_, i) => {
    const a = (i / 10) * Math.PI * 2;
    return `<path d="M${(x + Math.cos(a) * (r + 6)).toFixed(1)} ${(y + Math.sin(a) * (r + 6)).toFixed(1)} L${(x + Math.cos(a) * (r + 18)).toFixed(1)} ${(y + Math.sin(a) * (r + 18)).toFixed(1)}" stroke="#f0a500" stroke-width="6" stroke-linecap="round"/>`;
  }).join('');
  return `<g class="sun">${rays}<circle cx="${x}" cy="${y}" r="${r}" fill="#ffd23f" stroke="${INK}" stroke-width="4"/></g>`;
}
function flake(x, y, s, cls = '') {
  return `<g class="${cls}"><g transform="translate(${x} ${y}) scale(${s})"><path d="M0 -10 L0 10 M-8.7 -5 L8.7 5 M-8.7 5 L8.7 -5" stroke="#fff" stroke-width="5" stroke-linecap="round"/><path d="M0 -10 L0 10 M-8.7 -5 L8.7 5 M-8.7 5 L8.7 -5" stroke="#9fb6cc" stroke-width="2" stroke-linecap="round"/></g></g>`;
}
function drops(n, seed) {
  let s = seed;
  const rnd = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
  return Array.from({ length: n }, (_, i) => {
    const x = 40 + rnd() * 220, y = 70 + rnd() * 170;
    return `<path class="fall" style="animation-delay:-${(rnd() * 1.2).toFixed(2)}s" d="M${x.toFixed(0)} ${y.toFixed(0)} q-5 10 0 14 q5 -4 0 -14 Z" fill="#4f8fd6" stroke="#2c5f99" stroke-width="1.5"/>`;
  }).join('');
}

export function weather(kind) {
  if (kind === 'regn') {
    return `<svg viewBox="0 0 300 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="300" height="300" fill="#c6d2dd"/>
      <path d="M0 240 Q150 226 300 240 V300 H0 Z" fill="#8fae7e"/>
      <ellipse cx="206" cy="268" rx="40" ry="9" fill="#7fa9d6" stroke="${INK}" stroke-width="3"/>
      ${cloud(34, 14, 1.0, '#8d99a6')}${cloud(150, 6, 1.05, '#9aa6b2')}
      ${drops(26, 7)}</svg>`;
  }
  if (kind === 'sno') {
    let s = 3;
    const rnd = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
    const flakes = Array.from({ length: 22 }, () => flake((40 + rnd() * 220).toFixed(0), (60 + rnd() * 180).toFixed(0), (0.5 + rnd() * 0.5).toFixed(2), 'drift')).join('');
    return `<svg viewBox="0 0 300 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="300" height="300" fill="#d5e1ec"/>
      <path d="M0 232 Q150 218 300 232 V300 H0 Z" fill="#fbfdff" stroke="#c4d2df" stroke-width="3"/>
      ${cloud(36, 12, 1.0, '#eef3f8')}${cloud(152, 4, 1.05, '#e6edf4')}
      ${flakes}</svg>`;
  }
  return `<svg viewBox="0 0 300 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <rect width="300" height="300" fill="#bfe6fb"/>
    <path d="M0 236 Q150 222 300 236 V300 H0 Z" fill="#7cc35a"/>
    ${sun(226, 50, 20)}
    <g fill="#ffd23f" stroke="${INK}" stroke-width="2"><circle cx="60" cy="258" r="5"/><circle cx="80" cy="272" r="5"/><circle cx="236" cy="276" r="5"/></g></svg>`;
}

// ---------- small weather symbols for the picture cards (viewBox 0 0 120 120) ----------
export const SYMBOL = {
  sol: `<svg viewBox="0 0 120 120" aria-hidden="true">${sun(60, 60, 28)}</svg>`,
  regn: `<svg viewBox="0 0 120 120" aria-hidden="true">${cloud(6, 8, 1, '#8d99a6')}
    <g fill="#4f8fd6" stroke="#2c5f99" stroke-width="1.5"><path d="M30 74 q-6 12 0 17 q6 -5 0 -17Z"/><path d="M58 84 q-6 12 0 17 q6 -5 0 -17Z"/><path d="M86 74 q-6 12 0 17 q6 -5 0 -17Z"/><path d="M44 98 q-5 10 0 14 q5 -4 0 -14Z"/><path d="M72 100 q-5 10 0 14 q5 -4 0 -14Z"/></g></svg>`,
  moln: `<svg viewBox="0 0 120 120" aria-hidden="true">${cloud(4, 30, 1.05, '#5f6873')}${cloud(14, 18, 0.7, '#77818c')}</svg>`,
  kallt: `<svg viewBox="0 0 120 120" aria-hidden="true">${flake(60, 60, 4.2)}</svg>`,
};

// ---------- the same tree through the year (viewBox 0 0 200 200) ----------
function crown(circles, fill) {
  const outline = circles.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${INK}" stroke="${INK}" stroke-width="8"/>`).join('');
  const inside = circles.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`).join('');
  return outline + inside;
}
const CROWN = [[100, 70, 40], [68, 88, 28], [132, 88, 28], [82, 52, 28], [118, 52, 28], [100, 96, 26]];
const TRUNK = `<path d="M88 168 C93 146 94 126 95 100 L105 100 C106 126 107 146 112 168 Z" fill="#8a5a33" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>`;
const BRANCHES = (extra = '') => {
  const d = `M97 128 L72 96 M103 118 L130 90 M100 104 L100 64 M84 108 L66 84 M114 106 L136 74 ${extra}`;
  return `<path d="${d}" stroke="${INK}" stroke-width="11" stroke-linecap="round" fill="none"/><path d="${d}" stroke="#8a5a33" stroke-width="6" stroke-linecap="round" fill="none"/>`;
};

export function tree(season) {
  const sky = { vinter: '#dbe6f0', var: '#e2f3fb', sommar: '#c9ecfb', host: '#f5e8d2' }[season];
  const ground = { vinter: '#fbfdff', var: '#a6d97a', sommar: '#6fbf4a', host: '#c9a66b' }[season];
  let art = '';
  if (season === 'vinter') {
    art = BRANCHES('M72 96 L62 80 M130 90 L142 80 M100 64 L92 50 M100 64 L108 50') + TRUNK
      + `<path d="M66 92 Q72 86 78 94 M124 86 Q130 80 136 88 M94 62 Q100 56 106 62 M60 80 Q64 76 68 82 M130 72 Q136 66 140 74" stroke="#fff" stroke-width="7" stroke-linecap="round" fill="none"/>`
      + [[30, 40], [160, 30], [46, 120], [170, 110], [140, 140], [24, 90], [100, 26]].map(([x, y]) => flake(x, y, 0.7)).join('');
  } else if (season === 'var') {
    const buds = [[72, 96], [66, 86], [62, 80], [130, 90], [138, 84], [100, 66], [94, 60], [106, 58], [66, 84], [136, 74], [128, 78], [76, 102], [100, 76], [112, 98], [88, 100]];
    art = BRANCHES() + TRUNK
      + buds.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="#9ad66b" stroke="${INK}" stroke-width="2.5"/>`).join('')
      + [[40, 176], [56, 184], [150, 178], [166, 186], [130, 186]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="#ffd23f" stroke="${INK}" stroke-width="2"/>`).join('');
  } else if (season === 'sommar') {
    art = TRUNK + BRANCHES() + crown(CROWN, '#3f9b3a')
      + `<path d="M76 70 Q86 62 96 70 M108 84 Q118 76 128 84" stroke="#2f7a2b" stroke-width="4" fill="none" stroke-linecap="round"/>`
      + sun(162, 40, 14);
  } else {
    const spots = [[86, 62, '#f2c14e'], [116, 78, '#c8442b'], [74, 92, '#f2c14e'], [128, 58, '#c8442b'], [100, 92, '#f2c14e']];
    const falling = [[46, 124, 20], [154, 120, -30], [60, 150, 50], [140, 150, 10], [170, 96, 70], [32, 100, -40]];
    art = TRUNK + BRANCHES() + crown(CROWN.slice(0, 5), '#e8862a')
      + spots.map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="8" fill="${c}"/>`).join('')
      + falling.map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="9" ry="5" transform="rotate(${r} ${x} ${y})" fill="#e8862a" stroke="${INK}" stroke-width="2.5"/>`).join('')
      + [[52, 182], [76, 188], [132, 184], [158, 190]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="9" ry="4" fill="#c8442b" stroke="${INK}" stroke-width="2"/>`).join('');
  }
  return `<svg viewBox="0 0 200 200" aria-hidden="true"><rect width="200" height="200" fill="${sky}"/>
    <path d="M0 164 Q100 152 200 164 V200 H0 Z" fill="${ground}" ${season === 'vinter' ? 'stroke="#c4d2df" stroke-width="3"' : ''}/>${art}</svg>`;
}
