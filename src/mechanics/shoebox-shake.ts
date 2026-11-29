export function shoeboxShake({
  say,
  shake,
  music,
  cleanup,
}: {
  say: (text: string) => void;
  shake?: (seconds: number) => void;
  music?: (tense: boolean) => void;
  cleanup: (fn: () => void) => void;
}) {
  let triggered = false,
    time = -1,
    tense = false;
  const stop = () => {
    time = -1;
    shake?.(-1);
    if (tense) music?.(false);
    tense = false;
  };
  cleanup(() => shake?.(-1));
  return {
    event(e: { type: string; id?: string }) {
      if (e.type === 'collect' && e.id === 'tape' && !triggered) {
        triggered = true;
        time = 0;
        shake?.(0);
        say('Een hand! De doos gaat schudden. Er is ruimte om even te wachten.');
      } else if (e.type === 'life' && time >= 0) stop();
    },
    update(dt: number) {
      if (time < 0) return;
      time += dt;
      if (time >= 3.7) {
        stop();
        return;
      }
      if (time >= 1 && !tense) {
        tense = true;
        music?.(true);
      }
      shake?.(time);
    },
  };
}
