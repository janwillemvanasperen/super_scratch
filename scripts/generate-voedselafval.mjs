import { mkdirSync, writeFileSync, readFileSync } from 'node:fs';
import { Pixels } from './pixel-art.mjs';
const dir = 'public/assets/jaap-thomas-voedselafval',
  ld = 'public/levels/jaap-thomas-voedselafval';
mkdirSync(dir, { recursive: true });
mkdirSync(ld, { recursive: true });
const assets = {};
function art(id, w, h, draw, frames = 1) {
  const p = new Pixels(w * frames, h);
  for (let f = 0; f < frames; f++) {
    const q = new Pixels(w, h);
    draw(q, f);
    p.blit(q, f * w, 0);
  }
  p.save(`${dir}/${id}.png`);
  assets[id] =
    frames === 1
      ? { type: 'image', src: `assets/jaap-thomas-voedselafval/${id}.png` }
      : {
          type: 'sheet',
          src: `assets/jaap-thomas-voedselafval/${id}.png`,
          frameWidth: w,
          frameHeight: h,
          frameCount: frames,
        };
}
const dark = '#253c32',
  green = '#91b83e',
  light = '#e4e6a3',
  yellow = '#e5c253',
  brown = '#805731';
function mold(p, x, y) {
  p.ellipse(x, y, 7, 4, '#52783d');
  p.ellipse(x - 2, y - 2, 3, 2, '#b3cf62');
  p.dot(x + 3, y, light);
}
function face(p, x, y, f = 0) {
  p.rect(x, y, 4, 5, light);
  p.rect(x + 10, y, 4, 5, light);
  p.rect(x + 2, y + 2, 2, 3, dark);
  p.rect(x + 10, y + 2, 2, 3, dark);
  p.rect(x + 5, y + 9, 7, f ? 4 : 2, dark);
}
art(
  'student',
  32,
  40,
  (p, f) => {
    p.rect(4, 17, 8, 17, brown);
    p.rect(5, 19, 3, 12, yellow);
    p.rect(10, 16, 15, 16, '#5e8e91');
    p.rect(12, 18, 3, 12, '#bed1ac');
    p.rect(12, 31, 5, 7, dark);
    p.rect(21, 30, 5, 7, dark);
    p.rect(f % 2 ? 9 : 12, 36, 8, 4, brown);
    p.rect(f % 2 ? 23 : 20, 36, 8, 4, brown);
    p.rect(10, 3, 18, 14, '#daa06c');
    p.rect(8, 2, 21, 5, brown);
    p.rect(9, 6, 5, 6, brown);
    p.rect(22, 8, 3, 3, dark);
    p.rect(24, 14, 4, 2, '#994f38');
    p.rect(25, 20, 5, 10, '#daa06c');
  },
  4,
);
art('cheese', 64, 28, (p) => {
  p.poly(
    [
      [0, 4],
      [54, 0],
      [63, 8],
      [63, 27],
      [0, 27],
    ],
    brown,
  );
  p.poly(
    [
      [2, 5],
      [53, 2],
      [60, 9],
      [60, 24],
      [2, 24],
    ],
    yellow,
  );
  p.line(2, 7, 60, 10, '#fff0a0', 2);
  for (let i = 0; i < 5; i++) p.ellipse(8 + i * 12, 15 + (i % 2) * 5, 3, 3, '#b28a38');
  mold(p, 45, 19);
});
art('shelf', 64, 24, (p) => {
  p.rect(0, 0, 64, 24, '#52695b');
  p.rect(0, 0, 64, 6, '#c7d4a0');
  p.rect(0, 7, 64, 4, '#849b7d');
  p.rect(0, 19, 64, 5, dark);
  p.rect(3, 12, 55, 2, '#72846b');
  mold(p, 13, 5);
});
art('milk', 80, 70, (p) => {
  p.poly(
    [
      [0, 12],
      [13, 0],
      [68, 0],
      [79, 12],
      [79, 69],
      [0, 69],
    ],
    dark,
  );
  p.rect(3, 13, 73, 53, '#d7d6a4');
  p.poly(
    [
      [4, 11],
      [15, 3],
      [66, 3],
      [75, 11],
    ],
    '#9aa58d',
  );
  p.rect(10, 26, 60, 22, '#548c82');
  p.rect(13, 30, 8, 13, light);
  p.rect(25, 30, 4, 13, light);
  p.rect(35, 30, 12, 4, light);
  p.rect(35, 35, 4, 8, light);
  p.rect(52, 30, 13, 13, light);
  mold(p, 61, 57);
  p.line(3, 17, 75, 17, '#ffffce', 2);
});
art(
  'jar',
  56,
  66,
  (p, f) => {
    p.rect(6, 0, 44, 8, brown);
    p.rect(3, 8, 50, 53, dark);
    p.rect(6, 10, 44, 49, '#97a864');
    p.rect(9, 14, 5, 39, '#d3d9a0');
    p.rect(16, 25, 32, 22, '#d7c58c');
    p.ellipse(29, 35, 9, 7, '#789147');
    mold(p, 29 + f * 2, 53);
  },
  2,
);
art(
  'bread',
  40,
  42,
  (p, f) => {
    p.ellipse(20, 12, 19, 11, brown);
    p.rect(4, 12, 32, 29, brown);
    p.ellipse(20, 12, 15, 8, '#d5bb7b');
    p.rect(8, 14, 24, 23, '#d5bb7b');
    mold(p, 13, 16);
    mold(p, 28, 30);
    if (f !== 2) face(p, 13, 19, f);
  },
  3,
);
art(
  'ghost',
  48,
  44,
  (p, f) => {
    p.poly(
      [
        [3, 4],
        [37, 1],
        [46, 13],
        [42, 36],
        [34, 41],
        [27, 35],
        [20, 42],
        [10, 36],
        [3, 40],
      ],
      brown,
    );
    p.poly(
      [
        [5, 6],
        [36, 4],
        [43, 14],
        [39, 32],
        [32, 37],
        [26, 31],
        [20, 38],
        [10, 32],
        [5, 35],
      ],
      yellow,
    );
    p.ellipse(12, 10, 3, 3, '#ad8b3a');
    mold(p, 34, 12);
    face(p, 16, 17, f);
  },
  2,
);
art(
  'monster',
  96,
  112,
  (p, f) => {
    for (let i = 0; i < 8; i++) {
      p.ellipse(16 + i * 10, 48 + (i % 3) * 7, 15, 28, '#486839');
      p.line(12 + i * 10, 82, 8 + i * 11, 106, green, 5);
    }
    p.ellipse(48, 57, 38, 43, green);
    for (let i = 0; i < 8; i++) mold(p, 22 + ((i * 17) % 55), 30 + ((i * 23) % 55));
    p.rect(22, 38, 16, 18, light);
    p.rect(58, 38, 16, 18, light);
    p.rect(31, 43, 6, 11, dark);
    p.rect(58, 43, 6, 11, dark);
    p.ellipse(48, 73, 18, f ? 15 : 8, dark);
    p.rect(35, 65, 6, 7, light);
    p.rect(51, 65, 6, 7, light);
  },
  2,
);
art('coin', 20, 20, (p) => {
  p.ellipse(10, 10, 9, 9, brown);
  p.ellipse(10, 9, 7, 7, yellow);
  p.ellipse(7, 6, 2, 2, '#fff0a0');
  p.ellipse(13, 11, 2, 2, brown);
});
art('heart', 24, 24, (p) => {
  p.poly(
    [
      [2, 5],
      [7, 2],
      [12, 7],
      [17, 2],
      [22, 5],
      [22, 13],
      [12, 23],
      [2, 13],
    ],
    '#d87862',
  );
  p.rect(5, 5, 4, 5, '#ffd3a0');
});
art(
  'slime',
  64,
  32,
  (p, f) => {
    p.rect(0, 7, 64, 25, '#365a31');
    for (let i = 0; i < 7; i++) p.ellipse(i * 10, 8 + ((i + f) % 3), 9, 5, green);
    p.line(0, 14, 64, 14, '#b8d35a', 2);
    for (let i = 0; i < 5; i++) p.ellipse(i * 14 + f * 2, 23, 3, 2, '#78953b');
  },
  2,
);
art('drop', 12, 20, (p) => {
  p.poly(
    [
      [6, 0],
      [11, 13],
      [10, 18],
      [3, 19],
      [0, 14],
    ],
    '#d1dc8a',
  );
  p.rect(4, 10, 3, 6, light);
});
art(
  'lamp',
  64,
  30,
  (p, f) => {
    p.rect(0, 0, 64, 30, dark);
    p.rect(5, 4, 54, 22, f ? '#909b58' : '#f3ed9c');
    p.rect(10, 7, 44, 4, f ? '#aab06d' : '#fff7c0');
  },
  2,
);
art(
  'checkpoint',
  40,
  64,
  (p, f) => {
    p.rect(17, 10, 6, 54, '#95a38b');
    p.rect(4, 0, 32, 29, dark);
    p.rect(7, 3, 26, 23, f ? green : yellow);
    p.line(12, 15, 18, 21, light, 3);
    p.line(18, 21, 29, 8, light, 3);
    p.rect(6, 60, 30, 4, brown);
  },
  2,
);
art(
  'toaster',
  100,
  64,
  (p, f) => {
    p.poly(
      [
        [3, 34],
        [15, 12],
        [86, 12],
        [98, 34],
      ],
      dark,
    );
    p.rect(8, 29, 84, 29, '#838d61');
    p.rect(15, 35, 70, 17, brown);
    for (let i = 0; i < 8; i++) p.line(20 + i * 8, 36, 16 + i * 8, 50, '#c4a561', 2);
    p.rect(30, 4, 40, 9, dark);
    p.rect(35, 5, 30, 4, '#a5ad7f');
    p.rect(9, 55, 83, 8, dark);
    p.ellipse(83, 57, 3, 3, f ? '#e7d34e' : '#8c5138');
    mold(p, 17, 31);
  },
  2,
);
art('exit', 48, 100, (p) => {
  p.rect(0, 0, 48, 100, dark);
  p.rect(5, 4, 38, 94, '#dfe4a3');
  p.rect(9, 9, 29, 85, '#a1be6d');
  p.line(15, 48, 32, 48, dark, 5);
  p.line(25, 39, 34, 48, dark, 4);
  p.line(25, 57, 34, 48, dark, 4);
});
art(
  'friend',
  32,
  42,
  (p, f) => {
    p.rect(6, 17, 21, 23, f ? '#c1984e' : '#638d9b');
    p.ellipse(16, 11, 12, 10, '#d6a573');
    p.rect(3, 2, 25, 7, f ? brown : dark);
    face(p, 8, 10);
    p.rect(8, 37, 5, 5, dark);
    p.rect(22, 37, 5, 5, dark);
  },
  2,
);
art('backwall', 480, 540, (p) => {
  p.rect(0, 0, 480, 540, '#536957');
  for (let y = 0; y < 540; y += 90) {
    p.rect(15, y + 4, 450, 83, '#738471');
    p.line(22, y + 10, 459, y + 10, '#85937a', 3);
    p.line(460, y + 9, 460, y + 84, '#405749', 4);
  }
  for (let i = 0; i < 80; i++) {
    let x = (i * 173) % 480,
      y = (i * 97) % 540;
    p.rect(x, y, 2, 8, '#667b60');
  }
  p.rect(350, 40, 90, 90, '#42594a');
  for (let i = 0; i < 9; i++) p.rect(360, 48 + i * 8, 70, 3, '#8e9b7a');
});
art('pantry', 480, 540, (p) => {
  for (let i = 0; i < 5; i++) {
    let x = 15 + i * 95,
      y = 300 + (i % 2) * 60;
    p.rect(x + 15, y - 80, 38, 25, '#68774b');
    p.rect(x + 8, y - 55, 52, 130, '#89945b');
    p.rect(x + 15, y - 20, 38, 58, '#b9b77d');
    p.rect(x + 19, y - 14, 4, 45, '#d3cda0');
    mold(p, x + 35, y + 9);
  }
  p.rect(0, 481, 480, 16, '#394e40');
});
art('foreground', 480, 540, (p) => {
  for (let i = 0; i < 9; i++) {
    let x = i * 59;
    p.ellipse(x, 0, 30, 10, '#375530');
    p.rect(x, 0, 5, 18 + ((i * 19) % 58), '#375530');
    p.ellipse(x + 2, 18 + ((i * 19) % 58), 4, 5, '#537739');
  }
  p.poly(
    [
      [0, 540],
      [0, 470],
      [22, 480],
      [34, 512],
      [75, 540],
    ],
    brown,
  );
  p.poly(
    [
      [480, 540],
      [480, 481],
      [453, 492],
      [432, 540],
    ],
    '#435e32',
  );
});
// Original illustrated story panels, generated from the same pixel vocabulary.
for (const id of ['cover', 'intro', 'ending'])
  art(
    id,
    480,
    270,
    (p, f) => {
      p.rect(0, 0, 480, 270, '#253c32');
      p.rect(12, 12, 456, 246, '#617952');
      p.rect(27, 30, 230, 215, '#a5ae7e');
      p.rect(37, 40, 210, 195, '#334d3c');
      for (let i = 0; i < 3; i++) {
        p.rect(40, 95 + i * 60, 205, 8, '#c6cda0');
        for (let j = 0; j < 4; j++) {
          p.rect(50 + j * 45, 60 + i * 60, 26, 35, i === 1 ? yellow : '#90a56e');
          mold(p, 60 + j * 45, 75 + i * 60);
        }
      }
      p.rect(250 + (f % 2) * 4, 30, 65, 215, '#ccd2a4');
      p.rect(260, 115, 8, 50, dark);
      if (id === 'ending') {
        p.rect(320, 170, 135, 12, brown);
        p.ellipse(381, 115, 42, 55, green);
        face(p, 371, 100, 1);
        p.rect(350, 147, 63, 18, '#d0bc7c');
        for (let i = 0; i < 6; i++) mold(p, 330 + i * 20, 195);
      } else {
        p.rect(357 - f * 20, 145, 35, 52, '#598996');
        p.ellipse(375 - f * 20, 125, 20, 23, '#d6a273');
        p.rect(355 - f * 20, 101, 39, 12, brown);
        p.rect(350 - f * 20, 157, 12, 33, yellow);
        p.rect(360 - f * 20, 196, 10, 35, dark);
        p.rect(382 - f * 20, 196, 10, 35, dark);
        for (let i = 0; i < 5; i++)
          p.line(310 - i * 8, 135 + i * 10, 340 - i * 5, 130 + i * 12, green, 3);
      }
    },
    id === 'intro' ? 3 : 1,
  );
function wav(id, seconds, music = false) {
  let rate = 22050,
    n = Math.floor(rate * seconds),
    b = Buffer.alloc(44 + n * 2);
  b.write('RIFF');
  b.writeUInt32LE(36 + n * 2, 4);
  b.write('WAVEfmt ', 8);
  b.writeUInt32LE(16, 16);
  b.writeUInt16LE(1, 20);
  b.writeUInt16LE(1, 22);
  b.writeUInt32LE(rate, 24);
  b.writeUInt32LE(rate * 2, 28);
  b.writeUInt16LE(2, 32);
  b.writeUInt16LE(16, 34);
  b.write('data', 36);
  b.writeUInt32LE(n * 2, 40);
  let notes = [45, 52, 57, 58, 52, 48, 55, 51, 45, 57, 60, 58, 55, 52, 48, 46];
  for (let i = 0; i < n; i++) {
    let t = i / rate,
      k = Math.floor(t * 4),
      f = 440 * 2 ** ((notes[k % 16] - 69) / 12),
      env = music ? Math.exp(-((t * 4) % 1) * 5) : Math.exp(-t * 9),
      sample = music
        ? (Math.sin(2 * Math.PI * f * t) + 0.3 * Math.sin(2 * Math.PI * f * 2 * t)) * env * 0.16 +
          Math.sin(2 * Math.PI * 55 * t) * 0.03
        : Math.sin(2 * Math.PI * (170 * t + 35 * Math.sin(t * 23))) * env * 0.35;
    b.writeInt16LE(Math.round(sample * 28000), 44 + i * 2);
  }
  writeFileSync(`${dir}/${id}.wav`, b);
  assets[id] = { type: 'audio', src: `assets/jaap-thomas-voedselafval/${id}.wav` };
}
wav('music', 8, true);
wav('blub', 0.45);
wav('creak', 0.8);
wav('splat', 0.3);
const v = (asset, extra = {}) => ({ asset, ...extra }),
  anim = (asset) =>
    v(asset, {
      animations: {
        idle: { frames: [0, 1], fps: 3 },
        fly: { frames: [0, 1], fps: 4 },
        walk: { frames: [0, 1], fps: 4 },
      },
    });
const objects = [];
function o(id, kind, x, y, w, h, extra = {}) {
  const obj = { id, kind, x, y, w, h, ...extra };
  objects.push(obj);
  return obj;
}
const platform = (id, x, y, w = 145, asset = 'cheese', extra = {}) =>
  o(id, 'platform', x, y, w, 24, { visual: v(asset), ...extra });
const coin = (id, x, y) => o(id, 'coin', x, y, 20, 20);
function cp(id, x, y) {
  o(id, 'checkpoint', x, y - 150, 150, 150, {
    respawn: { x: x + 45, y: y - 30 },
    visual: v('checkpoint', {
      fit: 'native',
      offsetY: 86,
      animations: { active: { frames: [1] } },
    }),
  });
}
platform('start-shelf', 0, 1640, 480, 'shelf');
o('start-note', 'decoration', 120, 1550, 64, 30, {
  visual: v('lamp'),
  text: 'De koelkast zuigt je op! Klim naar rechts omhoog. ← → lopen • Spatie springen.',
});
for (let i = 0; i < 6; i++) {
  let x = 420 + i * 165,
    y = 1575 - i * 65;
  platform('milk-step-' + i, x, y, 145, i % 2 ? 'jar' : 'milk');
  coin('intro-coin-' + i, x + 60, y - 35);
}
platform('checkpoint-shelf-1', 1390, 1250, 280, 'shelf');
cp('checkpoint-1', 1440, 1250);
o('bread-guard', 'enemy', 1000, 1300, 40, 42, {
  visual: anim('bread'),
  enemy: {
    name: 'Broodspook',
    behavior: { move: 'patrol', flight: 14, speed: 45, range: 60 },
    damage: 1,
  },
});
o('slime-river', 'lava', 1680, 1450, 1050, 38, { visual: anim('slime') });
for (let i = 0; i < 6; i++) {
  let x = 1690 + i * 170,
    y = 1190 - i * 55;
  o('floating-cheese-' + i, 'movingY', x, y, 140, 28, {
    range: 12,
    speed: 22,
    visual: v('cheese'),
  });
  coin('river-coin-' + i, x + 55, y - 40);
}
o('cheese-chaser', 'enemy', 2050, 1070, 48, 44, {
  visual: anim('ghost'),
  enemy: {
    name: 'Kaasgeest',
    behavior: { move: 'chase', flight: 20, speed: 65, detect: 280, range: 190, reaction: 0.5 },
  },
});
platform('checkpoint-shelf-2', 2710, 900, 340, 'shelf');
cp('checkpoint-2', 2800, 900);
o('rest-heart', 'heart', 2910, 867, 24, 24);
// Hidden optional drawer, reversible portal and two one-time rescue interactions.
o('hidden-bread', 'teleporter', 2220, 960, 48, 65, {
  visual: v('bread', { frame: 2 }),
  text: 'Er ritselt iets achter het brood... ↑',
  portal: { destination: { x: 2020, y: 1640 }, secret: true },
});
platform('secret-shelf', 1960, 1680, 760, 'shelf');
o('secret-credit', 'secret', 2050, 1610, 70, 70, {
  text: 'De vergeten groentelade! Bevrijd Jaap en Thomas met ↑.',
});
o('drawer-return', 'teleporter', 1980, 1610, 40, 70, {
  visual: v('exit'),
  portal: { destination: { x: 2240, y: 960 } },
  text: '↑ Terug naar de kaasplanken',
});
for (let i = 0; i < 2; i++)
  o(i ? 'thomas' : 'jaap', 'npc', 2260 + i * 130, 1638, 32, 42, {
    visual: v('friend', { frame: i }),
    npc: {
      lines: [
        i
          ? 'Thomas: Vrij! Ik eet voorlopig alleen nog verse tosti’s.'
          : 'Jaap: Gered! Kijk uit voor de docent bovenaan...',
      ],
      reward: { kind: 'bonus' },
      repeatDialogue: false,
    },
  });
o('drawer-ghost', 'enemy', 2530, 1600, 40, 42, {
  visual: anim('bread'),
  enemy: { name: 'Ladebrood', behavior: { move: 'patrol', flight: 10, range: 55, speed: 38 } },
});
o('bonus-food', 'bonus', 2630, 1625, 40, 42, { visual: v('bread', { frame: 2 }) });
for (let i = 0; i < 6; i++) {
  let x = 3040 + i * 165,
    y = 840 - i * 60;
  platform('boss-step-' + i, x, y, 145, i % 2 ? 'milk' : 'cheese');
  coin('boss-coin-' + i, x + 60, y - 38);
}
o('mold-boss', 'enemy', 3600, 650, 96, 112, {
  visual: anim('monster'),
  enemy: {
    name: 'Het grote schimmelmonster',
    boss: true,
    hp: 12,
    bar: false,
    accepts: ['power'],
    intro: 'De gewone uitgang zit dicht! Ontwijk het slijm en klim boven het monster langs.',
    behavior: {
      move: 'stand',
      speed: 0,
      interval: 2.5,
      shoot: { speed: 135, direction: 'aim', pattern: 'single' },
    },
  },
});
platform('boss-perch', 3560, 762, 220, 'shelf');
platform('top-shelf', 4040, 540, 1600, 'shelf');
for (let i = 0; i < 6; i++)
  platform('bread-climb-' + i, 4380 + i * 170, 480 - i * 60, 145, i % 2 ? 'jar' : 'cheese');
o('bread-to-carry', 'crate', 5280, 138, 40, 42, {
  visual: v('bread', { frame: 2 }),
  resetOnDeath: true,
  carry: { throwable: false, defeatsEnemies: false },
});
o('bread-hint', 'decoration', 4080, 436, 64, 30, {
  visual: v('lamp'),
  text: 'Het brood ligt bovenaan rechts! Pak het met ↓ en breng het terug naar dit tosti-ijzer (↑).',
});
o('toaster', 'npc', 4160, 476, 100, 64, {
  visual: v('toaster', { animations: { talk: { frames: [1] } } }),
  npc: {
    receive: 'crate',
    consume: true,
    lines: ['KRRR... PLOP! De tosti is klaar. De geheime uitgang is open!'],
    actions: [{ type: 'object', target: 'exit-door', action: 'open' }],
    repeatDialogue: false,
  },
});
o('exit-door', 'door', 5430, 390, 48, 150, { visual: v('exit') });
o('finish', 'finish', 5530, 440, 48, 100, {
  visual: v('exit'),
  requirements: [
    {
      condition: { type: 'people', ids: ['toaster'] },
      label: 'Stop de boterham in het tosti-ijzer (↑)',
    },
  ],
});
// Non-colliding animation layer: mold, milk drops, jars, flickering lights and drawer scraps.
for (let i = 0; i < 35; i++) {
  let x = 150 + i * 140,
    y = Math.max(200, 1530 - i * 34);
  o('mold-detail-' + i, 'decoration', x, y + 95, 50, 20, {
    visual: v('slime', { alpha: 0.7 }),
    motion: { axis: 'x', distance: 8, period: 3 + (i % 4) },
  });
  if (i % 3 === 0)
    o('milk-drop-' + i, 'decoration', x + 70, y - 100, 10, 18, {
      visual: v('drop'),
      motion: { axis: 'y', distance: 75, period: 2.2, phase: i * 8 },
    });
  if (i % 4 === 0)
    o('wobble-jar-' + i, 'decoration', x + 10, y - 80, 56, 66, {
      visual: anim('jar'),
      motion: { axis: 'x', distance: 3, period: 2 },
    });
  if (i % 5 === 0)
    o('lamp-' + i, 'decoration', x, y - 160, 64, 30, {
      visual: v('lamp', { animations: { idle: { frames: [0, 0, 0, 0, 1, 0, 1], fps: 5 } } }),
    });
  if (i % 7 === 0)
    o('drawer-scrap-' + i, 'decoration', x + 60, y + 40, 32, 32, {
      visual: v('bread', { frame: 2 }),
      motion: { axis: 'y', distance: 15, period: 1.6 },
    });
}
const level = {
  id: 'jaap-thomas-voedselafval',
  version: 1,
  name: 'Escape from overtollig voedselafval',
  difficulty: 'Hard',
  tutorial: false,
  makers: [
    { name: 'Jaap', avatar: '#638d9b' },
    { name: 'Thomas', avatar: '#c1984e' },
  ],
  story:
    'Na de vakantie open je de koelkast in het Scratch-lokaal. Hij trilt... en zuigt je naar binnen! Klim door gigantische melkpakken, bedorven kaas en levende schimmel. De gewone uitgang is geblokkeerd. Misschien werkt dat vieze tosti-ijzer nog? Buiten wacht een besmet klaslokaal — zelfs de docent is een schimmelmonster!',
  goal: 'Klim omhoog, neem de boterham mee (↓) en activeer het tosti-ijzer (↑).',
  instructions:
    '← → lopen • Spatie springen • ↓ boterham dragen • ↑ praten / doorgang. Twee checkpoints; de geheime lade is optioneel.',
  palette: {
    sky: '#536957',
    far: '#738471',
    near: '#89945b',
    ground: '#805731',
    accent: '#e5c253',
  },
  character: {
    name: 'Leerling met rugzak',
    color: '#5e8e91',
    visual: v('student', {
      fit: 'native',
      offsetX: -5,
      offsetY: -10,
      animations: {
        idle: { frames: [0] },
        walk: { frames: [0, 1, 2, 3], fps: 10 },
        jump: { frames: [1] },
        fall: { frames: [2] },
        victory: { frames: [0, 3], fps: 5 },
      },
    }),
  },
  music: { tempo: 120, notes: [45, 52, 57, 58, 52, 48, 55, 51, 45, 57, 60, 58, 55, 52, 48, 46] },
  audio: {
    music: 'music',
    musicVolume: 0.45,
    effects: { coin: 'blub', hurt: 'splat', door: 'creak', finish: 'blub', jump: 'blub' },
  },
  world: { width: 5700, height: 1800 },
  camera: { axis: 'both', smoothing: 8 },
  spawn: { x: 80, y: 1610 },
  targetTime: 50,
  assets,
  styles: { coin: v('coin'), heart: v('heart'), projectile: v('slime') },
  background: {
    color: '#536957',
    layers: [
      {
        id: 'fridge-wall',
        visual: v('backwall'),
        width: 960,
        height: 1080,
        parallax: 0.12,
        parallaxY: 0.12,
        repeatY: true,
      },
      {
        id: 'food-packages',
        visual: v('pantry', { alpha: 0.6 }),
        width: 960,
        height: 1080,
        parallax: 0.35,
        parallaxY: 0.35,
        repeatY: true,
      },
      {
        id: 'foreground-slime',
        visual: v('foreground', { alpha: 0.65 }),
        width: 960,
        height: 540,
        parallax: 1.1,
        foreground: true,
      },
    ],
  },
  presentation: {
    card: 'cover',
    story: 'cover',
    completion: 'ending',
    intro: { asset: 'intro', duration: 3, animation: { frames: [0, 1, 2, 1], fps: 5 } },
  },
  objects,
};
level.assets['cover-illustrated'] = {
  type: 'image',
  src: 'assets/jaap-thomas-voedselafval/cover-illustrated.png',
};
level.presentation.card = 'cover-illustrated';
level.presentation.story = 'cover-illustrated';
level.assets['ending-illustrated'] = {
  type: 'image',
  src: 'assets/jaap-thomas-voedselafval/ending-illustrated.png',
};
level.presentation.completion = 'ending-illustrated';
writeFileSync(`${ld}/level.json`, JSON.stringify(level, null, 2) + '\n');
writeFileSync(
  `${dir}/CREDITS.txt`,
  'Originele procedurele pixelart, animaties en gesynthetiseerde audio voor het ontwerp van Jaap en Thomas. Generator: scripts/generate-voedselafval.mjs. cover-illustrated.png en ending-illustrated.png: ingebouwde image_gen, 11 december 2026; prompts in IMAGE_PROMPTS.txt. Geen gekopieerde game-assets. Ontwerpafbeeldingen waren nog niet aangeleverd.\n',
);
let index = JSON.parse(readFileSync('public/levels/index.json', 'utf8'));
if (!index.includes('jaap-thomas-voedselafval/level.json'))
  index.push('jaap-thomas-voedselafval/level.json');
writeFileSync('public/levels/index.json', JSON.stringify(index, null, 2) + '\n');
