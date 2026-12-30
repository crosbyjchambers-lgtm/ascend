import { test } from "node:test";
import assert from "node:assert/strict";
import {
  units,
  lessons,
  deck,
  award,
  grade,
  dueCards,
  next,
  mix,
} from "./src/triad/course.js";
import {
  agreement,
  compare,
  mapping,
  people,
  followup,
  labs,
  workshop,
  calibration,
} from "./src/triad/training.js";
import { initial, stats } from "./src/model.js";
const now = "2026-12-30";
test("Dark Triad covers six units with 24 cited lessons and 72 distinct review cards", () => {
  assert.equal(units.length, 6);
  assert.equal(new Set(lessons.map((l) => l.id)).size, 24);
  for (const unit of units) {
    assert.equal(unit.lessons.length, 4);
    assert.ok(labs[unit.index]);
    for (const l of unit.lessons) {
      assert.equal(l.index, unit.index);
      for (const str of [
        l.title,
        l.body,
        l.hook,
        l.appeal,
        l.cost,
        l.skill,
        l.scene,
        ...l.options.flat(),
        ...l.cards.flat(),
      ])
        assert.ok(str.trim());
      assert.ok(l.body.split(/\n+/).length >= 2);
      assert.ok(l.refs.length > 0);
      for (const i of l.refs) {
        const source = unit.sources[i];
        assert.equal(new URL(source.url).protocol, "https:");
        assert.ok(source.name && source.note);
      }
      assert.equal(l.cards.length, 3);
      assert.equal(l.options.length, 3);
      assert.equal(new Set(l.options.map((o) => o[0])).size, 3);
      assert.equal(new Set(l.options.map((o) => o[1])).size, 3);
    }
  }
  assert.equal(deck.length, 72);
  assert.equal(new Set(deck.map((c) => c.id)).size, 72);
  assert.equal(new Set(deck.map((c) => c.q)).size, 72);
  assert.deepEqual(mix(Object.freeze([0, 1, 2])).sort(), [0, 1, 2]);
});
test("Dark Triad progress rewards each first completion once and preserves the original date", () => {
  const data = initial();
  data.psych = { passed: { 1.1: now } };
  data.triad = { last: lessons[4].id };
  assert.equal(next(data.triad), lessons[4]);
  for (let i = 0; i < 2; i++) {
    const day = i ? "2026-12-31" : now;
    data.triad = award(data.triad, "passed", lessons[4].id, day);
    data.triad = award(data.triad, "labs", 0, day);
    assert.equal(stats(data, now).xp, 25 + 25 + 40);
    assert.equal(data.triad.passed[lessons[4].id], now);
  }
  assert.equal(next(data.triad), lessons[0]);
});
test("Triad reviews prioritize retries, preserve future dates and respect the selected unit", () => {
  const all = dueCards(deck, undefined, now);
  assert.equal(all.ready.length, 12);
  let cards = grade(undefined, deck[0], true, now);
  cards = grade(cards, deck[25], false, now);
  const pool = dueCards(deck, cards, now);
  assert.equal(pool.ready[0], deck[25]);
  assert.equal(pool.fresh.length, 70);
  assert.equal(dueCards(deck.slice(0, 12), cards, now).ready.length, 11);
  assert.equal(dueCards(deck, cards, "2026-12-31").due.length, 2);
});
test("Each studio allocation must work for both groups within the pianist’s availability", () => {
  for (let minutes = 5; minutes < 60; minutes += 5)
    for (const first of ["Choir", "Theater"])
      for (const setup of ["Separate teams", "Unassigned", "One team"]) {
        const a = agreement(minutes, first, setup);
        assert.equal(a.theater + minutes, 60);
        assert.equal(
          a.success,
          [25, 30].includes(minutes) &&
            first === "Choir" &&
            setup === "Separate teams",
        );
      }
});
test("Practice labs compute accuracy separately from confidence and show changed outcomes", () => {
  assert.equal(calibration.length, 6);
  assert.deepEqual(
    compare([
      { confidence: 70, ok: true },
      { confidence: 90, ok: false },
    ]),
    { accuracy: 50, certainty: 80, gap: 30 },
  );
  for (const [, i] of mapping) assert.ok(people[i]);
  for (const s of workshop) assert.equal(s.lines.length, 4);
  const base = followup([0, 1, 0]);
  const alt = followup([1, 1, 0]);
  assert.notEqual(base[0], alt[0]);
  assert.notEqual(base[1], alt[1]);
  assert.equal(base[2], alt[2]);
  assert.notEqual(base[2], followup([0, 1, 2])[2]);
});
