import { mkdirSync, writeFileSync, readFileSync } from 'node:fs';
import { Pixels } from './pixel-art.mjs';
const dir = 'public/assets/angry-ants',
  lev = 'public/levels/angry-ants';
for (const d of [dir, lev]) mkdirSync(d, { recursive: true });
const ink = '#281b2d',
  pink = '#f76ba9',
  rose = '#a83879',
  cream = '#ffd5ac',
  gold = '#ffcf74',
  mint = '#76ead1';
const assets = {};
function save(id, p, settings = {}) {
  p.save(dir + '/' + id + '.png');
  assets[id] = { type: 'image', src: 'assets/angry-ants/' + id + '.png', ...settings };
  return p;
}
function doll(f) {
  const p = new Pixels(32, 40),
    hop = f === 3 || f === 4,
    win = f >= 6,
    t = f === 7 ? -1 : 0;
  p.ellipse(15, 12, 8, 10, ink);
  p.rect(8, 9, 5, 14, '#a66343');
  p.ellipse(16, 9, 7, 7, '#efb963');
  p.rect(19, 6, 6, 3, pink);
  p.rect(23, 4, 3, 7, pink);
  p.ellipse(17, 13 + t, 6, 6, cream);
  p.rect(19, 13 + t, 2, 2, ink);
  p.rect(19, 16 + t, 3, 1, rose);
  if (win) {
    p.rect(12, 11, 12, 4, ink);
    p.rect(14, 11, 3, 1, mint);
    p.rect(20, 11, 2, 1, mint);
  }
  p.rect(14, 18, 5, 4, cream);
  p.rect(12, 21, 11, 7, rose);
  p.poly(
    [
      [13, 24],
      [22, 24],
      [27, 33],
      [7, 33],
    ],
    pink,
  );
  p.line(9, 32, 25, 32, '#ffb4da');
  p.rect(15, 22, 3, 3, gold);
  p.line(13, 23, 7, hop ? 17 : 27, cream, 2);
  p.line(22, 23, win ? 28 : 25, win ? 13 : hop ? 18 : 27, cream, 2);
  if (win) {
    p.rect(27, 7, 5, 9, ink);
    p.rect(28, 8, 3, 5, mint);
  }
  const gait = f === 1 ? -3 : f === 2 ? 3 : 0;
  p.line(13, 33, 12 + gait, 38, cream, 2);
  p.line(22, 33, win ? 26 : 21 - gait, hop ? 35 : 38, cream, 2);
  p.rect(11 + gait, 38, 5, 2, rose);
  p.rect(win ? 25 : 20 - gait, hop ? 35 : 38, 5, 2, rose);
  if (f === 5) p.line(2, 10, 6, 7, gold, 2);
  return p;
}
const hero = new Pixels(256, 40);
for (let i = 0; i < 8; i++) hero.blit(doll(i), 32 * i, 0);
save('baba', hero, { type: 'sheet', frameWidth: 32, frameHeight: 40, frameCount: 8 });
function ant(color, accent, f, kind) {
  const p = new Pixels(34, 24),
    y = f % 2;
  for (let i = 0; i < 3; i++) {
    p.line(9 + i * 6, 15, 4 + i * 9, 21 - y, ink, 2);
    p.line(9 + i * 6, 17, 8 + i * 8, 23 + y, accent);
  }
  p.ellipse(9, 12, 8, 7, ink);
  p.ellipse(9, 11, 6, 5, color);
  p.ellipse(19, 13, 6, 5, ink);
  p.ellipse(19, 12, 4, 4, color);
  p.ellipse(27, 10, 6, 6, ink);
  p.ellipse(27, 10, 4, 4, color);
  p.line(25, 7, 22, 2 + y, accent);
  p.line(29, 6, 33, 2 + y, accent);
  p.rect(28, 8, 3, 3, '#fff2d4');
  p.rect(30, 9, 1, 2, ink);
  if (kind === 'green')
    p.poly(
      [
        [7, 8],
        [11, 0],
        [16, 8],
      ],
      accent,
    );
  if (kind === 'purple') {
    p.rect(23, 12, 10, 3, '#f4d7eb');
    p.rect(30, 13, 4, 5, accent);
  }
  return p;
}
for (const [id, color, acc] of [
  ['red', '#ed5361', '#ffa677'],
  ['green', '#538e58', '#b9eb62'],
  ['purple', '#a35ccb', '#ffabd9'],
]) {
  const sheet = new Pixels(68, 24);
  for (let i = 0; i < 2; i++) sheet.blit(ant(color, acc, i, id), 34 * i, 0);
  save(id, sheet, { type: 'sheet', frameWidth: 34, frameHeight: 24, frameCount: 2 });
}
function mark(id, w, h, paint) {
  const p = new Pixels(w, h);
  paint(p);
  return save(id, p);
}
const cardboard = mark('cardboard', 40, 24, (p) => {
  p.rect(0, 0, 40, 24, '#93512e');
  p.rect(0, 0, 40, 4, '#eaa15e');
  for (let i = 0; i < 40; i += 5) {
    p.rect(i, 7, 2, 13, '#b97042');
    p.dot(i + 2, 22, '#5e342b');
  }
  p.line(0, 5, 39, 5, '#653628');
});
mark('crumble', 40, 18, (p) => {
  p.blit(cardboard, 0, 0);
  p.line(22, 1, 14, 8, ink, 2);
  p.line(14, 8, 24, 13, ink, 2);
  p.line(24, 13, 18, 17, ink, 2);
});
const medal = mark('medal', 40, 14, (p) => {
  p.ellipse(20, 8, 19, 6, ink);
  p.ellipse(20, 6, 18, 5, '#c98c49');
  p.ellipse(20, 5, 14, 4, gold);
  p.line(9, 5, 29, 5, '#ae6737');
});
mark('marbles', 45, 14, (p) => {
  for (let x = 7; x < 45; x += 15) {
    p.ellipse(x, 7, 7, 7, '#26395d');
    p.ellipse(x, 6, 5, 5, '#639fc6');
    p.line(x - 3, 3, x + 3, 9, '#a8f0e2', 2);
    p.dot(x - 2, 3, '#fff5ea');
  }
});
const token = mark('token', 18, 18, (p) => {
  p.ellipse(9, 9, 8, 8, '#8c512e');
  p.ellipse(9, 8, 7, 7, gold);
  p.poly(
    [
      [4, 10],
      [9, 3],
      [14, 7],
      [9, 13],
    ],
    '#e17c56',
  );
  p.dot(9, 6, '#fff5cf');
});
const ticket = mark('ticket', 33, 17, (p) => {
  p.rect(1, 1, 31, 15, '#df9b81');
  p.rect(3, 3, 27, 11, '#f8c3a2');
  for (let x = 19; x < 29; x += 2) p.rect(x, 5, 1, 7, '#824f5f');
  p.line(5, 7, 14, 7, '#aa655c');
  p.line(5, 10, 12, 10, '#aa655c');
});
mark('glue', 20, 28, (p) => {
  p.rect(7, 1, 6, 7, '#f67186');
  p.rect(3, 8, 14, 19, ink);
  p.rect(5, 9, 10, 16, '#fcf1d1');
  p.rect(5, 14, 10, 7, '#59a4bd');
  p.rect(8, 15, 4, 4, mint);
});
mark('patch', 24, 24, (p) => {
  p.rect(2, 3, 21, 19, '#563632');
  p.rect(3, 2, 19, 17, '#ce8a52');
  for (let x = 5; x < 21; x += 4) p.line(x, 4, x, 17, '#9c5f42');
  p.rect(5, 4, 6, 3, gold);
});
mark('tape', 24, 24, (p) => {
  p.ellipse(12, 12, 11, 10, '#3d304e');
  p.ellipse(12, 11, 10, 9, '#a7bce8');
  p.ellipse(12, 11, 5, 4, '#443452');
  p.line(18, 14, 23, 21, '#a7bce8', 3);
  p.rect(17, 5, 3, 2, '#eff5ff');
});
mark('firecard', 24, 30, (p) => {
  p.rect(1, 1, 22, 28, ink);
  p.rect(3, 3, 18, 24, gold);
  p.rect(5, 5, 14, 15, '#7b3458');
  p.poly(
    [
      [7, 18],
      [7, 13],
      [12, 6],
      [13, 12],
      [16, 10],
      [17, 16],
      [14, 19],
    ],
    '#ff774e',
  );
  p.poly(
    [
      [10, 18],
      [12, 12],
      [15, 17],
      [13, 19],
    ],
    '#ffe38b',
  );
  p.rect(6, 23, 12, 2, '#b97a51');
});
mark('paper', 12, 12, (p) => {
  p.poly(
    [
      [0, 6],
      [4, 1],
      [9, 2],
      [11, 7],
      [8, 11],
      [3, 10],
    ],
    '#f3dfbd',
  );
  p.line(4, 2, 5, 6, '#a78586');
  p.line(5, 6, 10, 7, '#a78586');
});
mark('checkpoint', 26, 44, (p) => {
  p.rect(4, 4, 3, 40, '#c99369');
  p.poly(
    [
      [7, 4],
      [25, 4],
      [21, 11],
      [25, 18],
      [7, 18],
    ],
    mint,
  );
  p.line(9, 7, 17, 7, '#4d9ba3');
});
const makers = mark('makers', 64, 43, (p) => {
  p.rect(0, 0, 64, 43, '#854f41');
  p.rect(3, 3, 58, 37, gold);
  p.rect(6, 6, 52, 31, '#54405f');
  for (const [x, a, b] of [
    [19, '#f3a05d', '#6587e6'],
    [44, '#82bd66', '#ed625d'],
  ]) {
    p.ellipse(x, 17, 7, 8, a);
    p.ellipse(x, 33, 13, 9, b);
    p.ellipse(x, 18, 5, 6, cream);
    p.rect(x - 2, 17, 1, 1, ink);
    p.rect(x + 2, 17, 1, 1, ink);
  }
});
const king = mark('king', 42, 48, (p) => {
  p.rect(0, 0, 42, 48, '#8e563c');
  p.rect(3, 3, 36, 42, gold);
  p.rect(6, 6, 30, 36, '#5b4060');
  p.ellipse(21, 27, 10, 10, '#854665');
  p.poly(
    [
      [11, 20],
      [10, 11],
      [17, 15],
      [21, 8],
      [26, 15],
      [33, 11],
      [31, 20],
    ],
    gold,
  );
  p.rect(17, 25, 2, 2, cream);
  p.rect(25, 25, 2, 2, cream);
});
function crack(p, x, y, closed = false) {
  p.line(x, y, x - 20, y + 39, gold, 3);
  p.line(x - 20, y + 39, x + 10, y + 68, ink, 5);
  p.line(x + 10, y + 68, x - 8, y + 112, ink, 5);
  if (closed) {
    p.rect(x - 18, y + 20, 32, 64, '#d49258');
    p.line(x - 25, y + 24, x + 22, y + 37, '#e9d6b9', 7);
    p.line(x - 20, y + 65, x + 24, y + 72, '#aabce2', 8);
  }
}
const wall = mark('wall', 320, 180, (p) => {
  p.rect(0, 0, 320, 180, '#392736');
  p.rect(0, 22, 320, 135, '#513242');
  p.rect(0, 153, 320, 27, '#55353b');
  p.line(0, 153, 319, 153, '#95563e', 2);
  for (let i = 0; i < 60; i++) {
    const x = (i * 83) % 319,
      y = (i * 31) % 164;
    p.rect(x, y, 3 + (i % 9), 1, i % 2 ? '#624053' : '#442c3a');
  }
  p.poly(
    [
      [221, 5],
      [236, 54],
      [288, 125],
      [200, 127],
      [228, 54],
    ],
    '#654359',
  );
  crack(p, 234, 3);
  p.rect(283, 56, 27, 61, '#493343');
  p.rect(290, 70, 14, 28, '#a57368');
  p.blit(ticket, 33, 104);
  p.blit(medal, 117, 128);
  p.line(0, 10, 319, 10, '#9c5d55');
});
mark('throne', 100, 90, (p) => {
  p.rect(4, 4, 92, 86, '#43314f');
  p.rect(10, 8, 80, 74, '#70445b');
  p.poly(
    [
      [28, 84],
      [30, 43],
      [39, 23],
      [62, 23],
      [70, 42],
      [75, 84],
    ],
    '#bc6a57',
  );
  p.rect(39, 31, 25, 35, '#884366');
  p.blit(king, 29, 3);
});
const open = mark('tear', 70, 120, (p) => {
  p.rect(1, 1, 68, 119, '#654139');
  crack(p, 38, 2);
});
const patched = mark('repaired', 70, 120, (p) => {
  p.rect(1, 1, 68, 119, '#84543f');
  crack(p, 38, 2, true);
});
mark('hand', 110, 60, (p) => {
  p.poly(
    [
      [0, 0],
      [86, 0],
      [101, 12],
      [108, 37],
      [101, 49],
      [93, 50],
      [82, 31],
      [73, 31],
      [77, 54],
      [68, 59],
      [58, 46],
      [47, 29],
      [12, 28],
      [0, 20],
    ],
    '#ad6865',
  );
  p.poly(
    [
      [0, 0],
      [84, 0],
      [98, 15],
      [103, 37],
      [98, 44],
      [91, 40],
      [79, 23],
      [68, 24],
      [72, 51],
      [64, 53],
      [55, 39],
      [43, 22],
      [5, 21],
      [0, 16],
    ],
    cream,
  );
  p.line(61, 18, 81, 19, '#d68b78', 2);
});
mark('cover', 320, 180, (p) => {
  p.blit(wall, 0, 0);
  p.poly(
    [
      [18, 112],
      [101, 86],
      [300, 102],
      [279, 164],
      [40, 167],
    ],
    '#b96e46',
  );
  p.poly(
    [
      [34, 115],
      [101, 94],
      [284, 107],
      [255, 146],
      [57, 149],
    ],
    '#4a2c3e',
  );
  p.blit(ticket, 70, 119);
  p.blit(medal, 189, 127);
  p.blit(makers, 234, 87);
  p.blit(doll(6), 139, 53, 2);
  p.blit(ant('#ed5361', '#ffa677', 0, 'red'), 96, 140);
  p.blit(ant('#a35ccb', '#ffabd9', 1, 'purple'), 216, 143);
});
mark('ending', 320, 180, (p) => {
  p.blit(wall, 0, 0);
  p.blit(patched, 205, 38);
  p.blit(doll(6), 77, 54, 2);
  for (const [x, y] of [
    [76, 45],
    [148, 100],
    [178, 45],
  ]) {
    p.line(x - 4, y, x + 4, y, gold);
    p.line(x, y - 4, x, y + 4, gold);
  }
});
function effect(id, seconds, signal) {
  const rate = 16000,
    n = Math.round(rate * seconds),
    pcm = Buffer.alloc(44 + n * 2);
  pcm.write('RIFF');
  pcm.writeUInt32LE(pcm.length - 8, 4);
  pcm.write('WAVEfmt ', 8);
  pcm.writeUInt32LE(16, 16);
  pcm.writeUInt16LE(1, 20);
  pcm.writeUInt16LE(1, 22);
  pcm.writeUInt32LE(rate, 24);
  pcm.writeUInt32LE(rate * 2, 28);
  pcm.writeUInt16LE(2, 32);
  pcm.writeUInt16LE(16, 34);
  pcm.write('data', 36);
  pcm.writeUInt32LE(n * 2, 40);
  for (let i = 0; i < n; i++)
    pcm.writeInt16LE(Math.round(signal(i / rate, i) * (1 - i / n) * 10000), 44 + i * 2);
  writeFileSync(dir + '/' + id + '.wav', pcm);
  assets[id] = { type: 'audio', src: 'assets/angry-ants/' + id + '.wav' };
}
effect('chirp', 0.24, (t) => Math.sin(2 * Math.PI * (1060 * t - 775 * t * t)) * 0.65);
effect(
  'rip',
  0.38,
  (t, i) => Math.sin(i * 1.618) * (0.3 + 0.22 * Math.sin(t * 210)) + 0.22 * Math.sin(i * 0.15),
);
const v = (asset, extra = {}) => ({ asset, ...extra });
const o = (id, kind, x, y, w, h, options = {}) => ({ id, kind, x, y, w, h, ...options });
const target = (target, action) => ({ type: 'object', target, action });
const items = (label, ...ids) => ({ label, condition: { type: 'items', ids } });
const event = (id, when, ...actions) => ({ id, when: [when], actions });
const cp = (id, x) =>
  o(id, 'checkpoint', x, 432, 26, 48, {
    respawn: { x: x + 34, y: 450 },
    enabled: false,
    visual: v('checkpoint'),
  });
const med = (id, x, y) =>
  o(id, 'movingX', x, y, 85, 21, { speed: 54, range: 22, visual: v('medal') });
const pickup = (id, x) => o(id, 'bonus', x, 448, 28, 30, { enabled: id === 'glue', visual: v(id) });
const antObject = (id, color, x, y = 450) => {
  const hp = { red: 1, green: 2, purple: 3 }[color],
    behavior =
      color === 'red'
        ? { move: 'patrol', speed: 38, range: 54 }
        : color === 'green'
          ? { move: 'patrol', speed: 28, range: 42, jump: 295, interval: 2.2 }
          : {
              move: 'stand',
              detect: 370,
              interval: 2.5,
              shoot: { direction: 'horizontal', speed: 135 },
            };
  return o(id, 'enemy', x, y, 42, 30, {
    visual: v(color, {
      animations: {
        walk: { frames: [0, 1], fps: 9 },
        idle: { frames: [0, 1], fps: 3 },
        attack: { frames: [1], fps: 3 },
      },
    }),
    enemy: {
      hp,
      damage: color === 'red' ? 1 : 2,
      bar: hp > 1,
      hitDelay: 0.65,
      accepts: ['stomp', 'power', 'throw'],
      behavior,
    },
  });
};
const floor = (id, x, w, y = 480) =>
  o(id, 'ground', x, y, w, 60, { visual: v('cardboard', { mode: 'tile', scale: 2 }) });
const l = {
  id: 'angry-ants',
  version: 1,
  name: 'Angry Ants',
  difficulty: 'Hard',
  story:
    'Jarenlang lag Baba de modepop vergeten in een oude schoenendoos. Maar wanneer een leger boze mieren probeert te ontsnappen, komt ze in actie. Vind lijm, karton en plakband, dicht de scheur en bescherm de mensenwereld. En pas op: de doos blijft niet altijd stilstaan!',
  goal: 'Vind lijm, karton en plakband in die volgorde. Bereik daarna de scheur.',
  makers: [
    { name: 'Jan Willem', avatar: '#ee995f' },
    { name: 'Mika', avatar: '#81b868' },
  ],
  palette: {
    sky: '#392736',
    far: '#704a58',
    near: '#ab7257',
    ground: '#70402e',
    accent: '#ffcf74',
  },
  character: {
    name: 'Baba de modepop',
    color: '#f76ba9',
    visual: v('baba', {
      fit: 'native',
      offsetX: -5,
      offsetY: -10,
      animations: {
        idle: { frames: [0] },
        walk: { frames: [1, 0, 2, 0], fps: 11 },
        jump: { frames: [3] },
        fall: { frames: [4] },
        hurt: { frames: [5] },
        victory: { frames: [6, 7], fps: 3 },
      },
    }),
  },
  music: { tempo: 132, notes: [72, 76, 79, 76, 74, 77, 81, 77, 71, 74, 79, 74, 72, 76, 84, 79] },
  audio: { effects: { enemy: 'chirp', hurt: 'chirp', finish: 'rip' } },
  world: { width: 7800, height: 540 },
  spawn: { x: 47, y: 446 },
  targetTime: 48,
  mechanic: 'shoebox-shake',
  instructions: 'Spring op de tickets. Vind eerst de lijm en kijk uit voor de mieren.',
  assets,
  presentation: { card: 'cover', story: 'cover', completion: 'ending' },
  background: {
    layers: [
      { id: 'doos', width: 960, height: 540, repeatX: true, parallax: 0.28, visual: v('wall') },
    ],
  },
  styles: { coin: v('token'), projectile: v('paper') },
  goals: [items('Lijm', 'glue'), items('Karton', 'patch'), items('Plakband', 'tape')],
  events: [
    event('found-glue', items('Lijm', 'glue'), target('patch', 'enable'), target('cp1', 'enable'), {
      type: 'message',
      text: 'Lijm gevonden. Zoek nu het karton.',
    }),
    event(
      'found-patch',
      items('Karton', 'patch'),
      target('tape', 'enable'),
      target('cp2', 'enable'),
      { type: 'message', text: 'Karton gevonden. Het plakband ligt voorbij de medailles.' },
    ),
    event(
      'repair',
      { label: 'Bij de scheur', condition: { type: 'visit', ids: ['at-tear'] } },
      target('finish', 'enable'),
    ),
  ],
  objects: [
    floor('floor-1', 0, 950),
    floor('floor-2', 1060, 880),
    floor('floor-3', 2040, 1050),
    floor('floor-4', 3210, 950),
    floor('floor-5', 4290, 840),
    floor('floor-6', 5250, 2550),
    o('photo', 'decoration', 7, 365, 112, 76, { visual: v('makers'), text: 'Jan Willem en Mika' }),
    o('first-crack', 'decoration', 145, 246, 58, 120, { visual: v('tear') }),
    o('first-ticket', 'surface', 215, 420, 118, 17, {
      surface: { type: 'oneWay' },
      visual: v('ticket'),
    }),
    o('first-coin', 'coin', 250, 392, 22, 22),
    o('mint-coin', 'coin', 438, 453, 22, 22),
    antObject('red-1', 'red', 700),
    med('medal-1', 965, 407),
    antObject('red-2', 'red', 1270),
    pickup('glue', 1515),
    cp('cp1', 1610),
    o('hint-1', 'decoration', 1815, 411, 65, 31, {
      text: 'Groene mieren springen. Raak ze twee keer of spring voorbij.',
      visual: v('ticket'),
    }),
    med('medal-2', 1950, 420),
    antObject('green-1', 'green', 2240),
    o('ticket-2', 'surface', 2400, 408, 115, 17, {
      surface: { type: 'oneWay' },
      visual: v('ticket'),
    }),
    o('portrait', 'switch', 2525, 412, 64, 68, {
      visual: v('king', { rotation: -7 }),
      trigger: {
        mode: 'once',
        on: [
          target('royal-door', 'enable'),
          target('portrait', 'hide'),
          { type: 'message', text: 'Achter het portret zit een poort. Druk nog eens omhoog.' },
        ],
      },
    }),
    o('royal-door', 'teleporter', 2536, 426, 36, 54, {
      enabled: false,
      portal: { destination: { object: 'return' } },
      visual: v('king', { alpha: 0.45 }),
    }),
    pickup('patch', 2830),
    cp('cp2', 2930),
    med('medal-3', 3100, 417),
    o('fire', 'invincible', 3440, 439, 28, 38, { duration: 7, visual: v('firecard') }),
    antObject('green-2', 'green', 3690),
    o('marble-run', 'surface', 3870, 466, 175, 14, {
      surface: { type: 'ice' },
      visual: v('marbles', { mode: 'tile', scale: 1.5 }),
    }),
    med('medal-4', 4168, 420),
    o('breaking', 'collapsePlatform', 4380, 411, 115, 18, {
      collapse: { delay: 0.65, returnAfter: 2.8 },
      visual: v('crumble'),
    }),
    antObject('purple-1', 'purple', 4630),
    o('paper-step', 'surface', 4775, 410, 120, 17, {
      surface: { type: 'oneWay' },
      visual: v('ticket'),
    }),
    antObject('red-3', 'red', 4930),
    med('medal-5', 5140, 426),
    pickup('tape', 5560),
    o('hint-2', 'decoration', 5470, 407, 62, 30, {
      text: 'Plakband vooruit. De brede bodem is een veilige wachtplek.',
      visual: v('ticket'),
    }),
    o('after-shake', 'surface', 6110, 421, 152, 18, {
      surface: { type: 'oneWay' },
      visual: v('ticket'),
    }),
    o('open', 'decoration', 6550, 311, 93, 169, { visual: v('tear') }),
    o('sealed', 'decoration', 6550, 311, 93, 169, { enabled: false, visual: v('repaired') }),
    o('at-tear', 'objective', 6550, 380, 100, 100),
    o('finish', 'finish', 6610, 392, 31, 88, {
      enabled: false,
      visual: v('repaired', { alpha: 0 }),
      requirements: [items('Alle materialen', 'glue', 'patch', 'tape')],
    }),
    o('throne-wall', 'wall', 6780, 0, 42, 480, { visual: v('cardboard', { mode: 'tile' }) }),
    o('return', 'teleporter', 7010, 419, 46, 61, {
      portal: { destination: { x: 2600, y: 450 } },
      visual: v('king'),
    }),
    o('throne', 'decoration', 7190, 300, 200, 180, { visual: v('throne') }),
    o('royal-secret', 'secret', 7210, 409, 140, 71, { text: 'De troonzaal van de mierenkoning!' }),
    ...[7120, 7180, 7240, 7300, 7360].map((x, i) => o('royal-coin-' + i, 'coin', x, 448, 22, 22)),
  ],
};
l.events[2].when.push(items('Alle materialen', 'glue', 'patch', 'tape'));
l.events[2].actions.push(target('open', 'hide'), target('sealed', 'enable'), {
  type: 'message',
  text: 'De scheur is dicht. Tijd voor een selfie!',
});

l.world.width=9000;
for(const obj of l.objects)if(obj.x>=5250)obj.x+=1200;
l.objects.push(floor('memory-walk',5250,1200),
  o('ticket-bridge','surface',5480,410,115,18,{surface:{type:'oneWay'},visual:v('ticket')}),
  o('memory-medal','decoration',5755,345,90,34,{visual:v('medal')}),
  o('paper-bank','surface',6050,403,124,17,{surface:{type:'oneWay'},visual:v('ticket')}),
  o('memory-note','decoration',6250,402,68,35,{visual:v('ticket'),text:'Het plakband ligt vlak voor je.'}));
writeFileSync(lev + '/level.json', JSON.stringify(l, null, 2) + '\n');
const registry = 'public/levels/index.json',
  list = JSON.parse(readFileSync(registry, 'utf8'));
if (!list.includes('angry-ants/level.json')) list.push('angry-ants/level.json');
writeFileSync(registry, JSON.stringify(list, null, 2) + '\n');
