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
