import { test } from "node:test";
import assert from "node:assert/strict";
import { challenge, dateKey, initial, shift, stats } from "./src/model.js";
import { bonusPool, catalog, starter } from "./src/habits/catalog.js";
import {
  amount,
  areas,
  bestStreak,
  breakdown,
  csv,
  dayView,
  enroll,
  frequency,
  groupOf,
  habitSummary,
  planChange,
  rangeRows,
  record,
  recoveryDue,
  scheduled,
  secondsToMidnight,
  target,
  timeText,
  when,
} from "./src/habits/engine.js";

const mon = "2026-03-02";
const tue = "2026-03-03";
const wed = "2026-03-04";
const thu = "2026-03-05";
const fri = "2026-03-06";
const legacy = { id: "q5", title: "Check in", cat: 5, xp: 20 };
const read = {
  id: "r",
  title: "Read",
  cat: 2,
  xp: 25,
  target: 10,
  unit: "min",
};
const profile = (habits, logs = {}) => ({ ...initial(), habits, logs });
const change = (d, day, habits) => ({ ...d, ...planChange(d, habits, day) });
const log = (d, day, quest, n, at = "09:10") => ({
  ...d,
  ...record(d, day, quest, n, at),
});
const counts = (quests) =>
  areas.map((_, i) => quests.filter((q) => groupOf(q) === i).length);

test("The catalog and starter plan cover all four areas", () => {
  assert.deepEqual(counts(catalog), [10, 10, 10, 10]);
  assert.deepEqual(counts(starter), [2, 2, 2, 2]);
  assert.equal(new Set(catalog.map((q) => q.title)).size, catalog.length);
  for (const q of catalog) {
    assert.ok(q.title && q.tip && q.when && q.unit && q.xp > 0);
    assert.ok(Number.isInteger(q.target) && q.target > 0);
    if (q.unit === "check") assert.equal(q.target, 1);
  }
  const { habits } = initial();
  assert.equal(new Set(habits.map((q) => q.id)).size, starter.length);
  assert.deepEqual(
    habits.map(({ id, start, ...q }) => q),
    starter,
  );
  const first = habits[0].start;
  assert.equal(dayView(profile(habits), shift(first, -1)).planned, 0);
  assert.equal(dayView(profile(habits), first).planned, starter.length);
});

test("Legacy completions retain all six XP balances and map to four areas", () => {
  const old = [30, 40, 30, 15, 15, 20].map((xp, cat) => ({
    id: "q" + cat,
    title: "Old quest " + cat,
    cat,
    xp,
  }));
  const d = profile(old.slice(0, 5), { [mon]: old });
  assert.equal(target(legacy), 1);
  assert.equal(when(legacy), "Anytime");
  assert.equal(frequency(legacy), "Every day");
  assert.deepEqual(old.map(groupOf), [0, 0, 1, 2, 2, 3]);
  assert.deepEqual(stats(d, mon).totals, [30, 40, 30, 15, 15, 20]);
  const view = dayView(d, mon);
  assert.deepEqual(view.byArea, [70, 30, 30, 20]);
  assert.equal(view.planned, 6);
  assert.equal(view.done, 6);
  assert.equal(amount(d, mon, legacy), 1);
  assert.equal(dayView(d, tue).planned, 5);
});

test("The daily bonus cycles through 28 distinct quests across leap day", () => {
  const first = "2024-02-19";
  const cycle = Array.from({ length: 28 }, (_, i) =>
    challenge(shift(first, i)),
  );
  assert.equal(bonusPool.length, 28);
  assert.equal(new Set(cycle.map((q) => q.title)).size, 28);
  assert.deepEqual(counts(cycle), [7, 7, 7, 7]);
  for (const [i, q] of cycle.entries()) {
    assert.equal(q.id, "bonus");
    assert.equal(q.xp, 50);
    assert.deepEqual(q, challenge(shift(first, i + 28)));
  }
});

test("Only completion earns XP, duplicate saves keep the original time, and undo reverses XP", () => {
  const start = profile([read, legacy], { [mon]: [legacy] });
  const partial = log(start, mon, read, 4.9);
  assert.equal(amount(partial, mon, read), 4);
  assert.equal(amount(partial, tue, read), 0);
  assert.deepEqual(stats(partial, mon), stats(start, mon));
  const done = log(partial, mon, read, 12);
  const again = log(done, mon, read, 10, "18:00");
  assert.equal(amount(again, mon, read), 10);
  assert.equal(dayView(again, mon).completed.get(read.id).finished, "09:10");
  assert.equal(stats(again, mon).xp, 45);
  assert.equal(stats(again, mon).count, 2);
  const revised = log(again, mon, read, 3);
  assert.equal(amount(revised, mon, read), 3);
  assert.deepEqual(stats(revised, mon), stats(start, mon));
  const undone = log(done, mon, read, 0);
  assert.equal(amount(undone, mon, read), 0);
  assert.deepEqual(undone.logs[mon], [legacy]);
  assert.equal(amount(partial, mon, read), 4);
});

test("Progress survives a rename but resets on duration, unit, day or removal changes", () => {
  const d = log(log(profile([read]), mon, read, 2), tue, read, 6);
  assert.equal(
    amount(change(d, tue, [{ ...read, title: "Study" }]), tue, read),
    6,
  );
  for (const plan of [
    [{ ...read, target: 5 }],
    [{ ...read, unit: "pages" }],
    [{ ...read, days: [1, 3] }],
    [],
  ]) {
    const edited = change(d, tue, plan);
    assert.equal(amount(edited, tue, read), 0);
    assert.equal(amount(edited, mon, read), 2);
  }
});

test("Dated plans preserve historical targets, rest days and unfinished goals after removal", () => {
  const revised = { ...read, target: 20, days: [5, 2, 3] };
  assert.equal(frequency(revised), "Tue, Wed, Fri");
  assert.equal(frequency({ days: [6, 0] }), "Weekends");
  assert.equal(frequency({ days: [1, 2, 3, 4, 5] }), "Weekdays");
  assert.equal(scheduled({ ...read, start: wed }, tue), false);
  const edited = change(profile([read]), tue, [
    revised,
    { ...legacy, start: wed },
  ]);
  const d = change(edited, fri, []);
  const rows = rangeRows(d, fri, 5);
  assert.deepEqual(
    rows.map((r) => r.planned),
    [1, 1, 2, 1, 0],
  );
  assert.deepEqual(
    rows.map((r) => r.day),
    [mon, tue, wed, thu, fri],
  );
  assert.deepEqual(rows[0].quests, [read]);
  assert.deepEqual(rows[1].quests, [revised]);
  for (const row of rows) assert.deepEqual(row, dayView(d, row.day));
});

test("A completed quest stays in its original area after same-day edits and removal", () => {
  const done = log(profile([read]), mon, read, 10);
  const revised = {
    ...read,
    cat: 5,
    title: "Share a book",
    target: 20,
    xp: 35,
  };
  const edited = change(done, mon, [revised]);
  assert.equal(dayView(edited, mon, 3).planned, 0);
  assert.equal(dayView(edited, mon, 1).done, 1);
  assert.deepEqual(dayView(edited, tue, 3).quests, [revised]);
  const removed = change(edited, mon, []);
  assert.deepEqual(dayView(removed, mon).quests, [
    { ...read, finished: "09:10" },
  ]);
  assert.equal(dayView(removed, tue).planned, 0);
  assert.equal(stats(removed, tue).xp, 25);
});

test("Area filters narrow both the schedule and the XP ledger without counting bonuses as planned", () => {
  const bonus = { id: "bonus", cat: 2, title: "Old challenge", xp: 50 };
  const d = profile([read, legacy], {
    [mon]: [legacy, read],
    [tue]: [legacy, bonus],
    [wed]: [read],
  });
  const rows = rangeRows(d, wed, 2, 1);
  assert.deepEqual(
    rows.map((r) => [r.day, r.done, r.planned, r.bonus, r.xp]),
    [
      [tue, 0, 1, 1, 50],
      [wed, 1, 1, 0, 25],
    ],
  );
  assert.deepEqual(rows[0].logs, [bonus]);
  assert.deepEqual(rows[0].quests, [read]);
  assert.deepEqual(
    breakdown(rangeRows(d, wed, 2)).map((a) => [a.done, a.planned, a.xp]),
    [
      [0, 0, 0],
      [1, 2, 75],
      [0, 0, 0],
      [1, 2, 20],
    ],
  );
  assert.deepEqual(habitSummary(rows), [
    { quest: read, done: 1, planned: 2, xp: 25, streak: 1 },
  ]);
});

test("Daily streaks include bonuses and allow today to remain open, but partial progress cannot extend a streak", () => {
  const d = profile([read], {
    [wed]: [read],
    [mon]: [read],
    [tue]: [{ id: "bonus", cat: 5, title: "Thank a friend", xp: 50 }],
  });
  const partial = log(d, thu, read, 5);
  assert.equal(stats(partial, thu).streak, 3);
  assert.equal(stats(partial, fri).streak, 0);
  const done = log(partial, fri, read, 10);
  assert.equal(stats(done, fri).streak, 1);
  assert.equal(bestStreak(done), 3);
  assert.equal(bestStreak(done, 1), 1);
  assert.equal(bestStreak(done, 3), 1);
  assert.equal(bestStreak(done, 2), 0);
});

test("Quest streaks skip rest days and reset only after a scheduled day goes unfinished", () => {
  const q = { ...read, days: [1, 3, 5] };
  const d = profile([q], { [mon]: [q], [wed]: [q] });
  const [open] = habitSummary(rangeRows(d, fri, 5));
  assert.deepEqual(open, { quest: q, planned: 3, done: 2, xp: 50, streak: 2 });
  const [missed] = habitSummary(rangeRows(d, shift(fri, 1), 6));
  assert.equal(missed.streak, 0);
});

test("The first recovery deadline is local midnight on the day of enrollment", () => {
  const before = new Date(2026, 2, 2, 23, 59, 59, 900);
  const midnight = new Date(before.getTime() + 100);
  assert.equal(secondsToMidnight(before.getTime()), 1);
  assert.equal(timeText(secondsToMidnight(midnight)), "24:00:00");
  assert.equal(timeText(3723), "01:02:03");
  const old = profile([read, legacy]);
  assert.equal(recoveryDue(old, mon), null);
  const d = enroll(old, dateKey(before));
  assert.equal(enroll(d, tue).habitSince, mon);
  assert.equal(recoveryDue(d, dateKey(before)), null);
  const partial = log(log(d, mon, read, 9), mon, legacy, 1);
  const bonus = log(partial, mon, challenge(mon), 1);
  assert.deepEqual(recoveryDue(bonus, dateKey(midnight)), {
    day: mon,
    missed: 1,
  });
  assert.equal(recoveryDue(log(partial, mon, read, 10), tue), null);
});

test("The midnight countdown follows 23- and 25-hour local days", (t) => {
  const original = process.env.TZ;
  t.after(() => {
    if (original === undefined) delete process.env.TZ;
    else process.env.TZ = original;
  });
  process.env.TZ = "America/New_York";
  assert.equal(secondsToMidnight(new Date(2026, 2, 8)), 23 * 3600);
  assert.equal(secondsToMidnight(new Date(2026, 10, 1)), 25 * 3600);
});

test("One trial clears all past misses, while the day of clearance has its own deadline", () => {
  const d = enroll(
    profile([legacy, read], { [tue]: [read], [wed]: [legacy, read] }),
    mon,
  );
  assert.deepEqual(recoveryDue(d, thu), { day: tue, missed: 1 });
  const cleared = { ...d, trialCleared: thu };
  assert.equal(recoveryDue(cleared, thu), null);
  assert.deepEqual(recoveryDue(cleared, fri), { day: thu, missed: 2 });
  const complete = log(log(cleared, thu, read, 10), thu, legacy, 1);
  assert.equal(recoveryDue(complete, fri), null);
  assert.equal(stats(complete, fri).xp, 115);
});

test("Empty periods, future starts and rest days create no trials and do not hide earlier misses", () => {
  const q = { ...legacy, days: [1, 3], start: tue };
  const d = enroll(profile([q]), mon);
  assert.equal(recoveryDue(d, wed), null);
  const empty = change(d, thu, []);
  assert.deepEqual(recoveryDue(empty, shift(thu, 60)), { day: wed, missed: 1 });
  const done = change(log(d, wed, q, 1), thu, []);
  assert.equal(recoveryDue(done, shift(thu, 60)), null);
  assert.equal(recoveryDue(enroll(profile([]), mon), fri), null);
});

test("CSV quotes user text, guards formulas, and separates partial, open and bonus rows", () => {
  const q = { ...read, title: ' =Review "A", B' };
  const bonus = { id: "bonus", title: "Recall", xp: 50, cat: 2 };
  const d = log(log(profile([q, legacy]), mon, q, 4), mon, bonus, 1);
  const lines = csv(d, rangeRows(d, mon, 1)).split("\r\n");
  assert.equal(lines.length, 4);
  assert.equal(
    lines[1],
    `"${mon}","Mentality","' =Review ""A"", B","Scheduled","Partial","4","10","min","0",""`,
  );
  assert.match(lines[2], /"Scheduled","Open","0","1","check","0",""$/);
  assert.match(lines[3], /"Bonus","Complete","1","1","check","50","09:10"$/);
  assert.doesNotMatch(csv(d, rangeRows(d, mon, 1, 1)), /Check in/);
});
