import { test } from "node:test";
import assert from "node:assert/strict";
import { initial, stats, challenge, schedule, shift } from "./src/model.js";
import { seal, unlock } from "./src/vault.js";
import { decks } from "./src/decks.js";
import { lessons } from "./src/course.js";
import { articles } from "./src/articles.js";
test("Local days, XP, bonus rotation, streak grace and level boundary", () => {
  const today = "2026-01-01",
    d = initial();
  assert.equal(shift(today, -1), "2025-12-31");
  assert.equal(shift("2024-02-28", 1), "2024-02-29");
  assert.equal(stats(d, today).xp, 0);
  d.logs["2025-12-31"] = [challenge("2025-12-31")];
  assert.equal(stats(d, today).streak, 1);
  d.logs[today] = [challenge(today)];
  assert.equal(stats(d, today).streak, 2);
  assert.notEqual(challenge(today).title, challenge("2025-12-31").title);
  assert.equal(stats(d, shift(today, 2)).streak, 0);
  d.read = [0, 1, 2, 3];
  d.lessons = Object.fromEntries(
    Array.from({ length: 10 }, (_, i) => [i, today]),
  );
  assert.equal(stats(d, today).level, 2);
});
test("Cards and review intervals", () => {
  assert.equal(decks.Kanji.length, 2136);
  assert.equal(decks.Hiragana.length, 104);
  for (const deck of Object.values(decks))
    for (const [front, back] of deck) assert.ok(front && back);
  for (const l of lessons) assert.ok(l.explain && l.right !== l.wrong);
  for (const a of articles) assert.equal(a.length, 10);
  const first = schedule(null, true, "2026-01-01");
  assert.equal(first.due, "2026-01-02");
  assert.equal(schedule(first, true, first.due).due, "2026-01-05");
  assert.equal(schedule(first, false, first.due).due, first.due);
});
test("Journal storage roundtrip, wrong password rejection, unique IV", async () => {
  const base = await unlock("test passphrase");
  base.entries = [{ title: "test words 日本語", text: "practice" }];
  const a = await seal(base);
  assert.notEqual((await seal(base)).iv, a.iv);
  assert.ok(!JSON.stringify(a).includes("practice"));
  assert.deepEqual((await unlock("test passphrase", a)).entries, base.entries);
  await assert.rejects(() => unlock("different password", a));
});

import { readFileSync } from "node:fs";
import {
  parseCourse,
  deck,
  adder,
  simulate,
  sample,
  bits,
} from "./src/computing/engine.js";
const course = parseCourse(
  readFileSync("src/computing/path.txt", "utf8"),
  JSON.parse(readFileSync("src/computing/links.json", "utf8")),
);
test("Computer course units, assessments, source links and review IDs", () => {
  assert.equal(course.length, 18);
  for (const u of course) {
    assert.equal(u.lessons.length, 6);
    assert.equal(u.tasks.length, 3);
    assert.match(u.url, /^https:\/\//);
    for (const l of u.lessons) {
      assert.ok(
        l.name &&
          l.body &&
          l.example &&
          l.question &&
          l.explain &&
          l.right &&
          l.wrong &&
          l.other,
      );
      assert.equal(new Set([l.right, l.wrong, l.other]).size, 3);
    }
  }
  const review = deck(course.flatMap((u) => u.lessons));
  assert.equal(new Set(review.map((c) => c.id)).size, 216);
});
test("Existing progress remains compatible and XP counts each pass once", () => {
  const d = initial(),
    today = "2026-12-28";
  d.lessons[5] = today;
  d.cards.a = { stage: 2, due: today };
  assert.equal(stats(d, today).xp, 30);
  d.computing = {
    done: { 1.1: today },
    reviews: { "1.1a": { stage: 1, due: today } },
  };
  d.computing.done["1.1"] = today;
  assert.equal(stats(d, today).xp, 60);
  assert.equal(d.cards.a.stage, 2);
});
test("Adder matches arithmetic and all eight-bit encodings are consistent", () => {
  for (let i = 0; i < 256; i++) {
    const b = bits(i);
    assert.equal(parseInt(b.binary, 2), i);
    assert.equal(parseInt(b.hex, 16), i);
    assert.equal(b.signed, i - 256 * (i >= 128));
  }
  for (let i = 0; i < 8; i++) {
    const a = i >> 2,
      b = (i >> 1) & 1,
      c = i & 1;
    const g = adder(a, b, c);
    assert.equal(g.sum + 2 * g.carry, a + b + c);
  }
});
test("Real two-qubit gates preserve norm and generate expected interference", () => {
  const bell = simulate(["HA", "CX"]);
  assert.deepEqual(bell, [Math.SQRT1_2, 0, 0, Math.SQRT1_2]);
  const shots = sample(bell, 256);
  assert.equal(shots[0] + shots[3], 256);
  assert.ok(Math.abs(simulate(["HA", "ZA", "HA"])[2] - 1) < 1e-8);
  for (const gate of ["XA", "XB", "HA", "HB", "ZA", "ZB", "CX"]) {
    const v = simulate(["HA", "CX", "ZB", gate, gate]);
    assert.ok(
      Math.abs(v[0] - Math.SQRT1_2) < 1e-8 &&
        Math.abs(v[3] + Math.SQRT1_2) < 1e-8,
    );
  }
});
