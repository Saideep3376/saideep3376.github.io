import { blue, font, ink, pale, type Demo } from './types.ts';

const NOMINAL = 14; // grams per second the pump should deliver

/** Pour to a target weight, with the scale in the loop or by time alone. */
export function dispenser() {
  let weight = 0, target = 80, flow = 0, rest = 0, time = 0, bias = 1, closed = true;

  function start() {
    weight = rest = time = 0;
    bias = 0.82 + 0.36 * Math.random();
  }

  function step(dt: number) {
    time += dt;
    const left = target - weight;
    const command = closed
      ? left > 0.25 ? Math.min(NOMINAL, 1 + left * 0.8) : 0
      : time < target / NOMINAL ? NOMINAL : 0;
    flow = command * bias * (0.9 + 0.2 * Math.random());
    weight += flow * dt;
    if (!command && (rest += dt) > 5) start();
  }

  function draw(c: CanvasRenderingContext2D, w: number, h: number) {
    const cx = w * 0.42, base = h - 78, bw = Math.min(150, w * 0.36), full = h - 170;
    const y = (g: number) => base - (g / 145) * full;
    c.fillStyle = pale;
    c.fillRect(0, 0, w, h);
    c.strokeStyle = blue;
    c.lineWidth = 12;
    c.beginPath();
    c.moveTo(-10, 34); c.lineTo(cx - 24, 34); c.quadraticCurveTo(cx, 34, cx, 60);
    c.stroke();
    c.fillStyle = '#2f9fd8';
    if (flow) { const s = 2 + flow / 4; c.fillRect(cx - s / 2, 60, s, y(weight) - 60); }
    c.fillRect(cx - bw / 2, y(weight), bw, base - y(weight));
    c.strokeStyle = ink;
    c.lineWidth = 4;
    c.beginPath();
    c.moveTo(cx - bw / 2, base - full); c.lineTo(cx - bw / 2, base);
    c.lineTo(cx + bw / 2, base); c.lineTo(cx + bw / 2, base - full);
    c.stroke();
    c.strokeStyle = '#c8330f';
    c.lineWidth = 2;
    c.beginPath(); c.moveTo(cx - bw / 2, y(target)); c.lineTo(cx + bw / 2 + 22, y(target)); c.stroke();
    c.fillStyle = ink;
    c.font = font(700, 15);
    c.fillText(`Target ${target} g`, cx + bw / 2 + 28, y(target) + 5);
    c.beginPath();
    c.roundRect(cx - bw * 0.85, base + 6, bw * 1.7, 52, 6);
    c.fill();
    c.fillStyle = '#fff';
    c.font = font(800, 24);
    c.textAlign = 'center';
    c.fillText(`${weight.toFixed(1)} g`, cx, base + 41);
    c.textAlign = 'left';
  }

  for (let i = 0; i < 240; i++) step(1 / 60);

  return {
    step,
    draw,
    act(name: string) {
      let label: string | undefined;
      if (name === 'scale') {
        closed = !closed;
        label = closed ? 'Ignore the scale' : 'Use the scale';
      }
      start();
      return label;
    },
    set(_: string, value: number) { target = value; start(); },
    readout: () => (rest ? `${weight - target >= 0 ? '+' : '−'}${Math.abs(weight - target).toFixed(1)} g` : 'pouring'),
    miss: () => (rest ? weight - target : null),
  } satisfies Demo & { miss(): number | null };
}
