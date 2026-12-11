import { describe, it, expect, vi } from 'vitest';
vi.mock('phaser', () => ({
  default: {
    Scene: class {},
    Math: { Clamp: (n: number, min: number, max: number) => Math.max(min, Math.min(max, n)) },
  },
}));
import { GameScene } from '../src/scenes/GameScene';
import { WorldSystem } from '../src/mechanics/world-system';
import { objectBody } from '../src/assets/layout';
import { levelSchema } from '../src/levels/schema';
import { readFileSync } from 'node:fs';
function setup(id = 'tutorial') {
  const l = levelSchema.parse(JSON.parse(readFileSync(`public/levels/${id}.json`, 'utf8')));
  const audio = {
    play: vi.fn(),
    stop: vi.fn(),
    start: vi.fn(),
    pause: vi.fn(),
    resume: vi.fn(),
  } as any;
  const hooks = { hud: vi.fn(), pause: vi.fn(), finish: vi.fn(), over: vi.fn() };
  const s = new GameScene(l, audio, hooks);
  s.level = l;
  s.objects = l.objects.map((b) => ({
    ...b,
    ...objectBody(b),
    ox: objectBody(b).x,
    oy: objectBody(b).y,
    alive: true,
    vy: 0,
    phase: 0,
    opened: false,
  }));
  s.p = s.createPlayer(l.spawn.x, l.spawn.y, true);
  s.checkpoint = { x: s.p.x, y: s.p.y };
  s.systems = new WorldSystem(s, () => {});
  s.keys = Object.fromEntries(
    ['left', 'right', 'up', 'down', 'jump', 'pause'].map((k) => [k, { isDown: false }]),
  ) as any;
  const step = (n: number) => {
    for (let i = 0; i < n && !s.paused && !s.run.finished; i++) s.tick(1 / 120);
  };
  return { s, step, hooks };
}
const id = 'jaap-thomas-voedselafval/level';
describe('Jaap en Thomas koelkast', () => {
  for (const loss of ['none', 'checkpoint-1', 'checkpoint-2', 'carrying', 'delivered'])
    it(`finishes with normal simulated input; life loss: ${loss}`, () => {
      const { s, step } = setup(id);
      const trace: unknown[] = [];
      let jumping = 0,
        release = 0,
        lost = false;
      for (let i = 0; i < 120 * 90 && !s.run.finished && !s.paused; i++) {
        const p = s.p;
        const delivered = s.run.claimed.has('interaction:toaster');
        s.keys.left.isDown = !!p.carrying && p.x > 4190;
        s.keys.right.isDown = !p.carrying || delivered;
        s.keys.up.isDown = p.x > 4120 && p.x < 4260 && !!p.carrying && i % 30 < 15;
        s.keys.down.isDown = p.x > 5230 && p.y < 220 && !p.carrying && !delivered && i % 30 < 15;
        if (p.x > 5290 && !p.carrying && !delivered) s.keys.right.isDown = false;
        const platforms = s.objects
          .filter(
            (o) =>
              ['platform', 'movingY'].includes(o.kind) &&
              o.x + o.w > p.x + 15 &&
              o.y >= p.y - 110 &&
              o.y < p.y + 150,
          )
          .sort((a, b) => a.x - b.x);
        const next = platforms.find((o) => o.x > p.x + 15 && o.y < p.y + p.h - 20);
        const under = platforms.find(
          (o) => p.x + 10 >= o.x && p.x + 10 <= o.x + o.w && Math.abs(p.y + p.h - o.y) < 20,
        );
        if (
          !p.carrying &&
          (!delivered || p.x < 4040) &&
          p.grounded &&
          i > release &&
          ((next && next.x - p.x < 85) || (under && under.x + under.w - p.x < 75 && p.x < 4040))
        ) {
          jumping = i + 64;
          release = i + 66;
        }
        s.keys.jump.isDown = i < jumping;
        step(1);
        if (
          !lost &&
          loss !== 'none' &&
          (loss === s.checkpointId ||
            (loss === 'carrying' && s.p.carrying) ||
            (loss === 'delivered' && s.run.claimed.has('interaction:toaster')))
        ) {
          s.loseLife();
          lost = true;
          jumping = 0;
          release = 0;
        }
        if (i % 120 === 0)
          trace.push({
            x: Math.round(s.p.x),
            y: Math.round(s.p.y),
            l: s.run.lives,
            h: s.run.hearts,
          });
      }
      expect(s.run.finished, JSON.stringify({ trace: trace.slice(-15), message: s.message })).toBe(
        true,
      );
      if (loss === 'none') {
        expect(s.run.seconds).toBeGreaterThanOrEqual(30);
        expect(s.run.seconds).toBeLessThan(60);
      } else expect(lost).toBe(true);
      expect(s.run.claimed.has('interaction:toaster')).toBe(true);
      console.log(
        loss,
        'completion seconds:',
        s.run.seconds,
        'hearts:',
        s.run.hearts,
        'lives:',
        s.run.lives,
      );
    });
  it('isolated interaction test: secret entrance, two rescues, no duplicate rewards, and return', () => {
    const { s, step } = setup(id);
    s.p.x = 2225;
    s.p.y = 980;
    s.keys.up.isDown = true;
    step(1);
    expect(s.p.y).toBeGreaterThan(1600);
    s.keys.up.isDown = false;
    step(100);
    for (const name of ['jaap', 'thomas']) {
      const npc = s.objects.find((o) => o.id === name)!;
      s.p.x = npc.x;
      s.p.y = npc.y;
      s.keys.up.isDown = true;
      step(1);
      s.keys.up.isDown = false;
      step(1);
      expect(s.run.claimed.has('interaction:' + name)).toBe(true);
    }
    const score = s.run.score;
    s.keys.up.isDown = true;
    step(1);
    expect(s.run.score).toBe(score);
    s.keys.up.isDown = false;
    step(100);
    s.p.x = 1980;
    s.p.y = 1620;
    s.keys.up.isDown = true;
    step(1);
    expect(s.p.x).toBeCloseTo(2240, 0);
    expect(s.p.y).toBeLessThan(1000);
    s.loseLife();
    expect(s.run.score).toBe(score);
  });
  it('isolated puzzle test: refuses empty hands and blocks finish; consumed bread stays consumed', () => {
    const { s, step, hooks } = setup(id);
    s.p.x = 4180;
    s.p.y = 510;
    s.keys.up.isDown = true;
    step(1);
    expect(s.objects.find((o) => o.id === 'exit-door')!.opened).toBe(false);
    s.keys.up.isDown = false;
    s.p.x = 5535;
    s.p.y = 510;
    step(1);
    expect(hooks.finish).not.toHaveBeenCalled();
    s.p.carrying = 'bread-to-carry';
    s.p.x = 4180;
    s.p.y = 510;
    s.keys.up.isDown = true;
    step(1);
    expect(s.objects.find((o) => o.id === 'exit-door')!.opened).toBe(true);
    expect(s.objects.find((o) => o.id === 'bread-to-carry')!.alive).toBe(false);
    s.loseLife();
    expect(s.objects.find((o) => o.id === 'exit-door')!.opened).toBe(true);
    expect(s.objects.find((o) => o.id === 'bread-to-carry')!.alive).toBe(false);
  });
  it('isolated damage test: slime hurts, three lost lives end the attempt', () => {
    const { s, step, hooks } = setup(id);
    s.p.x = 1700;
    s.p.y = 1440;
    step(1);
    expect(s.run.hearts).toBe(2);
    step(1);
    expect(s.run.hearts).toBe(2);
    for (let i = 0; i < 3; i++) s.loseLife();
    expect(hooks.over).toHaveBeenCalledOnce();
  });
  it('isolated enemy test: bread patrols, cheese approaches, boss shoots', () => {
    const { s, step } = setup(id);
    const bread = s.objects.find((o) => o.id === 'bread-guard')!;
    const cheese = s.objects.find((o) => o.id === 'cheese-chaser')!;
    const bx = bread.x,
      cx = cheese.x;
    s.p.x = 2200;
    s.p.y = 1070;
    step(100);
    expect(bread.x).not.toBe(bx);
    expect(cheese.x).toBeGreaterThan(cx);
    s.p.x = 3500;
    s.p.y = 700;
    step(1);
    expect(s.shots.length).toBeGreaterThan(0);
  });
});
