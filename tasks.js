// THE CONTENT OF THE APP: four kinds of play about the seasons, the weather and what happens in
// nature. app.js is the engine (rounds, dragging, speech, Kotten, reward); art.js draws the child,
// the clothes, the weather and the tree. Every line that is read aloud is a recorded file ljud/<id>.mp3
// (ljud/lines.json); the text shown with it is for the adult.

export const APP = {
  title: 'Årstiderna med Kotten',
  storageKey: 'arstiderna',
};

export const SEASONS = {
  vinter: 'vinter',
  var: 'vår',
  sommar: 'sommar',
  host: 'höst',
};
export const ORDER = ['vinter', 'var', 'sommar', 'host'];

const shuffle = (list) => list.map((v) => [Math.random(), v]).sort((a, b) => a[0] - b[0]).map(([, v]) => v);
const pick = (list, n) => shuffle(list).slice(0, n);

// ---------- 1. Klä barnet efter vädret: drag two things onto the child ----------
const WEATHER = {
  regn: {
    say: 'Det regnar! Vad ska barnet ha på sig? Dra två saker till barnet.',
    right: [['regnjacka', 'stovlar']],
    wrong: ['sandaler', 'glasogon', 'keps'],
    hint: 'Nästan! Vad håller dig torr när det regnar? Prova en annan.',
    done: 'Ja! Nu kan barnet hoppa i vattenpölar utan att bli blött.',
  },
  sno: {
    say: 'Det snöar, och det är kallt! Vad ska barnet ha på sig? Dra två saker till barnet.',
    right: [['mossa', 'vantar']],
    wrong: ['sandaler', 'keps', 'glasogon'],
    hint: 'Nästan! Vad håller dig varm när det är kallt? Prova en annan.',
    done: 'Ja! Med mössa och vantar blir man inte kall.',
  },
  sol: {
    say: 'Solen skiner, och det är varmt! Vad ska barnet ha på sig? Dra två saker till barnet.',
    // any two of these – only two of them are ever in the tray
    right: [['keps', 'sandaler'], ['keps', 'glasogon'], ['sandaler', 'glasogon']],
    wrong: ['mossa', 'vantar', 'stovlar'],
    hint: 'Nästan! Den blir för varm när solen skiner. Prova en annan.',
    done: 'Ja! Nu är barnet klart för solen.',
  },
};

function dressTask(kind) {
  const w = WEATHER[kind];
  const right = pick(w.right, 1)[0];
  return {
    kind: 'dress',
    weather: kind,
    say: w.say, sound: `kla-${kind}`,
    hint: w.hint, hintSound: `kla-hint-${kind}`,
    done: w.done, doneSound: `kla-klar-${kind}`,
    right,
    options: shuffle([...right, ...pick(w.wrong, 2)]),
  };
}

// ---------- 2. Vilken årstid? drag a picture to one of the four seasons ----------
const SEASON_ITEMS = [
  { id: 'snogubbe', season: 'vinter', alt: 'en snögubbe', say: 'När bygger man en snögubbe? Dra den till rätt årstid.' },
  { id: 'pulka', season: 'vinter', alt: 'en pulka i snön', say: 'När åker man pulka? Dra den till rätt årstid.' },
  { id: 'tussilago', season: 'var', alt: 'gula tussilago', say: 'När kommer de första gula blommorna, tussilago? Dra dem till rätt årstid.' },
  { id: 'fagelbo', season: 'var', alt: 'ett fågelbo med ägg', say: 'När lägger fåglarna ägg i sina bon? Dra boet till rätt årstid.' },
  { id: 'bad', season: 'sommar', alt: 'ett barn som badar i sjön', say: 'När badar man i sjön? Dra bilden till rätt årstid.' },
  { id: 'blabar', season: 'sommar', alt: 'blåbär', say: 'När kan man plocka blåbär i skogen? Dra dem till rätt årstid.' },
  { id: 'lov', season: 'host', alt: 'löv som faller', say: 'När blir löven gula och röda och faller ner? Dra bilden till rätt årstid.' },
  { id: 'applen', season: 'host', alt: 'ett äppelträd med mogna äpplen', say: 'När är äpplena mogna? Dra dem till rätt årstid.' },
];
const SEASON_RIGHT = {
  vinter: 'Ja! På vintern.', var: 'Ja! På våren.', sommar: 'Ja! På sommaren.', host: 'Ja! På hösten.',
};

function seasonTask(item) {
  return {
    kind: 'season',
    picture: item.id, alt: item.alt,
    say: item.say, sound: `arstid-${item.id}`,
    hint: 'Nästan! Titta på träden. Prova igen.', hintSound: 'arstid-hint',
    answer: item.season,
    done: SEASON_RIGHT[item.season], doneSound: `arstid-ratt-${item.season}`,
  };
}

// ---------- 3. Trädet genom året: which tree comes next? ----------
const TREE_SAY = {
  vinter: 'Här är trädet på vintern. Vad kommer sen? Dra rätt träd till den tomma rutan.',
  var: 'Här är trädet på våren. Vad kommer sen? Dra rätt träd till den tomma rutan.',
  sommar: 'Här är trädet på sommaren. Vad kommer sen? Dra rätt träd till den tomma rutan.',
  host: 'Här är trädet på hösten. Vad kommer sen? Dra rätt träd till den tomma rutan.',
};
const TREE_RIGHT = {
  var: 'Ja! Efter vintern kommer våren.',
  sommar: 'Ja! Efter våren kommer sommaren.',
  host: 'Ja! Efter sommaren kommer hösten.',
  vinter: 'Ja! Efter hösten kommer vintern. Sen börjar det om igen.',
};

function treeTask(season) {
  const next = ORDER[(ORDER.indexOf(season) + 1) % 4];
  return {
    kind: 'tree',
    from: season,
    say: TREE_SAY[season], sound: `trad-${season}`,
    hint: 'Nästan! Vad händer med trädet sen? Prova igen.', hintSound: 'trad-hint',
    answer: next,
    options: shuffle(ORDER.filter((s) => s !== season)),
    done: TREE_RIGHT[next], doneSound: `trad-ratt-${next}`,
  };
}

// ---------- 4. Vad händer sen? what nature does next ----------
// A picture is a drawn file in bilder/ ('pol') or a weather symbol from art.js ('@sol').
const NEXT = [
  { id: 'snogubbe', before: ['snogubbe', '@sol'], alt: 'en snögubbe i solen', say: 'Solen skiner varmt på snögubben. Vad händer sen?',
    answer: 'pol', wrong: ['is', 'blomma'], done: 'Ja! Snön smälter och blir vatten.' },
  { id: 'pol', before: ['pol', '@kallt'], alt: 'en vattenpöl när det blir kallt', say: 'Det blir jättekallt ute. Vad händer med vattenpölen?',
    answer: 'is', wrong: ['blomma', 'fjaril'], done: 'Ja! Vattnet fryser till is.' },
  { id: 'fro', before: ['fro', '@regn'], alt: 'ett frö i jorden och regn', say: 'Fröet i jorden får regn och sol. Vad händer sen?',
    answer: 'blomma', wrong: ['fjaril', 'is'], done: 'Ja! Det växer upp en blomma.' },
  { id: 'agg', before: ['fagelbo'], alt: 'ett fågelbo med ägg', say: 'Äggen ligger varmt i boet. Vad händer sen?',
    answer: 'ungar', wrong: ['larv', 'pol'], done: 'Ja! Det kläcks små fågelungar.' },
  { id: 'larv', before: ['larv'], alt: 'en larv på ett blad', say: 'Larven äter och äter. Vad blir den sen?',
    answer: 'fjaril', wrong: ['ungar', 'blomma'], done: 'Ja! Larven blir en fjäril.' },
  { id: 'moln', before: ['@moln'], alt: 'stora mörka moln', say: 'Det kommer stora mörka moln. Vad händer sen?',
    answer: '@regn', wrong: ['@sol', 'fjaril'], done: 'Ja! Det börjar regna.' },
];
export const PICTURE_ALT = {
  pol: 'en vattenpöl', is: 'is', blomma: 'en blomma', fjaril: 'en fjäril', ungar: 'fågelungar i ett bo',
  larv: 'en larv', '@regn': 'regn', '@sol': 'sol',
};

function nextTask(n) {
  return {
    kind: 'next',
    before: n.before, alt: n.alt,
    say: n.say, sound: `sen-${n.id}`,
    hint: 'Nästan! Tänk efter en gång till.', hintSound: 'sen-hint',
    answer: n.answer,
    options: shuffle([n.answer, ...n.wrong]),
    done: n.done, doneSound: `sen-ratt-${n.id}`,
  };
}

// ---------- the four kinds of play, as the start screen shows them ----------
export const ACTIVITIES = [
  {
    id: 'kla', name: 'Klä barnet efter vädret',
    round() {
      const kinds = shuffle(Object.keys(WEATHER));
      return [...kinds, pick(kinds.slice(0, 2), 1)[0]].map(dressTask); // 4: every weather, one of them twice (not last-first)
    },
  },
  {
    id: 'arstid', name: 'Vilken årstid?',
    round() {
      // 6 of 8: every season at least once
      const bySeason = ORDER.map((s) => shuffle(SEASON_ITEMS.filter((i) => i.season === s)));
      const items = [...bySeason.map((l) => l[0]), ...pick(bySeason.map((l) => l[1]), 2)];
      return shuffle(items).map(seasonTask);
    },
  },
  {
    id: 'trad', name: 'Trädet genom året',
    round() {
      // follow the tree once round the year, from a random season
      const start = Math.floor(Math.random() * 4);
      return [0, 1, 2, 3].map((i) => treeTask(ORDER[(start + i) % 4]));
    },
  },
  {
    id: 'sen', name: 'Vad händer sen?',
    round() { return pick(NEXT, 4).map(nextTask); },
  },
];

export const LINES = {
  hello: { text: 'Hej! Jag heter Kotten. Vad vill du göra? Tryck på en bild.', sound: 'hej' },
  oneMore: { text: 'Bra! En sak till.', sound: 'kla-en-till' },
  show: { text: 'Titta! Här är det rätta. Prova du också.', sound: 'visa' },
  done: { text: 'Hurra! Du klarade det! Vill du spela en gång till?', sound: 'klart' },
};
