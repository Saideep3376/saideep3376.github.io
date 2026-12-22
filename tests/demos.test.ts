// The demos claim to show working control. These tests check that they do.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { auv } from '../src/demos/auv.ts';
import { dispenser } from '../src/demos/dispenser.ts';
import { fleet } from '../src/demos/fleet.ts';
import { jetbot } from '../src/demos/jetbot.ts';
import { line } from '../src/demos/line.ts';

const run = (demo: { step(dt: number): void }, seconds: number, each?: () => void) => {
  for (let i = 0; i < seconds * 60; i++) { demo.step(1 / 60); each?.(); }
};

test('the fleet holds its triangle and recovers from a knock', () => {
  const d = fleet();
  let sum = 0, n = 0;
  run(d, 120, () => { sum += d.error(); n++; });
  assert.ok(sum / n < 0.6, `average error ${sum / n}`);
  for (let k = 0; k < 20; k++) {
    d.act('knock');
    d.hover({ x: 500, y: 300, w: 880 });
    run(d, 25);
    assert.ok(d.error() < 0.3, `error after knock ${d.error()}`);
    d.hover(null);
    run(d, 7);
  }
});

test('a car without radio falls out of formation, then rejoins', () => {
  const d = fleet();
  d.act('link');
  run(d, 8);
  assert.ok(d.error() > 3, `error ${d.error()}`);
  d.act('link');
  d.hover({ x: 440, y: 250, w: 880 });
  run(d, 30);
  assert.ok(d.error() < 0.3, `error ${d.error()}`);
});

test('the vehicle holds depth, and floats up without its controller', () => {
  const d = auv();
  for (const target of [0.4, 2.4, 1.2]) {
    d.set('depth', target);
    run(d, 12);
    d.act('push');
    run(d, 8);
    assert.ok(Math.abs(d.depth() - target) < 0.12, `target ${target}, depth ${d.depth()}`);
  }
  d.act('power');
  run(d, 12);
  assert.ok(d.depth() < 0.3, `depth ${d.depth()}`);
});

test('the dispenser lands within 0.5 g with the scale, and misses without it', () => {
  const pour = (d: ReturnType<typeof dispenser>) => {
    while (d.miss() !== null) d.step(1 / 60);
    while (d.miss() === null) d.step(1 / 60);
    return Math.abs(d.miss()!);
  };
  const d = dispenser();
  for (const grams of [20, 65, 120]) {
    d.set('grams', grams);
    for (let i = 0; i < 50; i++) { const e = pour(d); assert.ok(e <= 0.5, `missed by ${e}`); }
  }
  d.act('scale');
  const misses = Array.from({ length: 50 }, () => pour(d));
  assert.ok(Math.max(...misses) > 5);
});

test('the robot crashes less after training', () => {
  const d = jetbot();
  run(d, 60);
  const before = d.rate();
  d.act('train');
  while (d.training()) d.step(1 / 60);
  const after: number[] = [];
  for (let i = 0; i < 5; i++) { run(d, 60); after.push(d.rate()); }
  const mean = after.reduce((a, b) => a + b) / 5;
  console.log(`crashes per minute: ${before} before, ${after} after`);
  assert.ok(before >= 5 && mean <= before / 5, `before ${before}, after ${after}`);
});

test('pallets never touch, and work continues with a station stopped', () => {
  const d = line();
  const check = () => {
    const p = d.spots();
    p.forEach((a, i) => p.slice(0, i).forEach((b) => {
      const gap = Math.max(Math.abs(a[0] - b[0]), Math.abs(a[1] - b[1]));
      assert.ok(gap > 6, `pallets ${gap} apart`);
    }));
  };
  const start = d.finished();
  run(d, 300, check);
  assert.ok(d.finished() - start >= 10, `finished ${d.finished() - start}`);
  d.act('stop');
  run(d, 60, check);
  d.act('stop');
  const paused = d.finished();
  run(d, 200, check);
  assert.ok(d.finished() > paused);
});
