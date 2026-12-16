/*
  The thread: one line that runs down the page behind the content. It starts as a tangle at the case
  files heading, weaves from side to side through the gaps between sections with fewer loops each time,
  and ends as a straight arrow at the closing button. Messy idea in, something clear out.

  Each point carries a key: the page position at which the line has been drawn that far. Loops go back
  on themselves, so their keys are spread over a stretch of scroll instead of following y.
*/

export type ThreadPoint = { x: number; y: number; key: number };

export type ThreadLayout = {
  width: number;
  /** x of the line when it runs down the left and right margins */
  left: number;
  right: number;
  /** The case files heading: the tangle is drawn behind it */
  tangle: { top: number; bottom: number };
  /** Where the line comes out from under the Experience timeline */
  timeline: { x: number; bottom: number };
  /** Tops of the sections after Outside work, in page order */
  gaps: number[];
  /** The closing button: the arrow points at its top edge */
  end: { x: number; y: number };
};

const TAU = Math.PI * 2;

export function buildThread(l: ThreadLayout): ThreadPoint[] {
  const points: ThreadPoint[] = [];
  const add = (x: number, y: number, key: number) => {
    const last = points[points.length - 1];
    points.push({ x, y, key: last ? Math.max(last.key, key) : key });
  };
  const radius = Math.min(58, Math.max(16, l.width * 0.045));
  const corner = Math.min(44, radius * 1.4);

  /** A run from one side to the other at height y, with loops on the way. `loose` (1 to 0) is how
      shaky the hand is: uneven loops and a wandering line at 1, a ruler at 0. */
  const cross = (fromX: number, toX: number, y: number, loops: number, loose: number) => {
    const dir = Math.sign(toX - fromX);
    const keyFrom = y - radius;
    const keySpan = 220 + loops * 60;
    const run: [number, number][] = [];
    for (let i = 0; i <= 8; i++) {
      const a = (i / 8) * (Math.PI / 2);
      run.push([fromX + dir * corner * (1 - Math.cos(a)), y - corner + corner * Math.sin(a)]);
    }
    for (let n = 0; n < loops; n++) {
      /* Uneven spacing and size, so the loops look drawn by hand */
      const at = fromX + (toX - fromX) * ((n + 1) / (loops + 1) + loose * (n % 2 ? 0.07 : -0.05));
      const r = radius * (n % 2 ? 0.66 : 1);
      const wide = 1 + loose * (n % 2 ? 0.2 : 0.75);
      for (let i = 0; i <= 40; i++) {
        const a = (i / 40) * TAU;
        const lean = loose * 0.55 * r * (1 - Math.cos(a));
        run.push([at + dir * (r * wide * Math.sin(a) + r * (i / 40 - 0.5) + lean), y - r * (1 - Math.cos(a))]);
      }
    }
    for (let i = 0; i <= 8; i++) {
      const a = (i / 8) * (Math.PI / 2);
      run.push([toX - dir * corner * (1 - Math.sin(a)), y + corner * (1 - Math.cos(a))]);
    }
    /* The long straight stretches need points of their own before the line can wander */
    const fine: [number, number][] = [];
    run.forEach((p, i) => {
      const q = run[i - 1];
      if (q) {
        const n = Math.floor(Math.hypot(p[0] - q[0], p[1] - q[1]) / 12);
        for (let k = 1; k < n; k++) fine.push([q[0] + ((p[0] - q[0]) * k) / n, q[1] + ((p[1] - q[1]) * k) / n]);
      }
      fine.push(p);
    });
    const size = loose * radius * 0.42;
    fine.forEach(([x, py], i) => {
      const t = i / (fine.length - 1);
      const hold = Math.sin(t * Math.PI); // the ends stay on the margins
      const wander = hold * size * (Math.sin(t * 17 + y) + 0.6 * Math.sin(t * 31 + 2));
      add(x, py + wander, keyFrom + t * keySpan);
    });
  };

  /* The tangle */
  const { top, bottom } = l.tangle;
  const height = bottom - top;
  const cx = l.width * 0.64;
  const cy = top + height * 0.5;
  const rx = l.width * 0.25;
  const ry = height * 0.5;
  const steps = 620;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const a = -Math.PI * 0.9 + t * TAU * 8.6;
    const wide = 0.66 + 0.34 * Math.sin(t * 19 + 1.2);
    const tall = 0.7 + 0.3 * Math.sin(t * 25 + 0.4);
    const drift = Math.sin(t * 9.1);
    add(
      cx + rx * wide * Math.cos(a) + rx * 0.35 * drift,
      cy + ry * tall * Math.sin(a + 0.8 * Math.sin(t * 11)),
      top - height * 0.7 + t * height * 1.4,
    );
  }

  /* Under the case files and the paper section, then out below the timeline */
  add(l.width * 0.5, bottom + 60, bottom + 60);
  const first = l.timeline.bottom + radius * 2 + 14;
  add(l.timeline.x, l.timeline.bottom - 80, l.timeline.bottom - 80);
  add(l.timeline.x, first - corner, l.timeline.bottom);
  cross(l.timeline.x, l.right, first, 2, 1);

  /* Side to side through the gaps: three loops, then fewer, then none */
  const loops = [3, 2, 1, 1, 0, 0];
  const loose = [1, 0.7, 0.45, 0.25, 0.1, 0];
  let side = l.right;
  l.gaps.slice(0, -1).forEach((gap, i) => {
    const next = side === l.right ? l.left : l.right;
    const y = gap + (loops[i] ? radius : 0);
    add(side, y - corner, y - corner);
    cross(side, next, y, loops[i] ?? 0, loose[i] ?? 0);
    side = next;
  });

  /* The last section: down the right margin, then straight at the button */
  const last = l.gaps[l.gaps.length - 1] ?? l.end.y;
  if (side === l.left) {
    add(side, last - corner, last - corner);
    cross(side, l.right, last, 0, 0);
  }
  const turn = l.end.y - (l.width < 768 ? 20 : 46);
  const c = Math.min(20, corner);
  add(l.right, turn - c, turn - 90);
  for (let i = 1; i <= 6; i++) {
    const a = (i / 6) * (Math.PI / 2);
    add(l.right - c * (1 - Math.cos(a)), turn - c + c * Math.sin(a), turn - 80);
  }
  const bend = Math.min(14, c);
  for (let i = 0; i <= 6; i++) {
    const a = (i / 6) * (Math.PI / 2);
    add(l.end.x + bend * (1 - Math.sin(a)), turn + bend * (1 - Math.cos(a)), turn - 20 + i * 2);
  }
  add(l.end.x, l.end.y, turn);
  return points;
}
