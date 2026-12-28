import assert from "node:assert/strict";
import { test } from "node:test";
import { initial, stats, schedule } from "./src/model.js";
import {
  deck,
  lessons,
  makeRound,
  methods,
  nextLesson,
  recordAnswer,
  reviews,
  shuffle,
  sources,
  tracks,
  units,
} from "./src/psych/course.js";

function nonempty(...values) {
  for (const value of values) {
    assert.ok(
      typeof value === "string" && value.trim().length > 0,
      "Missing course text",
    );
  }
}

function question(items) {
  assert.equal(items.length, 5);
  nonempty(...items);
  assert.equal(new Set(items.slice(1, 4)).size, 3, items[0]);
}

function reference(source) {
  nonempty(source.name, source.note, source.url);
  assert.equal(new URL(source.url).protocol, "https:");
}

test("Psychology Study has five tracks, 15 units and 60 addressable lessons", () => {
  assert.equal(tracks.length, 5);
  assert.equal(units.length, 15);
  assert.equal(new Set(units.map((u) => u.id)).size, 15);
  assert.equal(lessons.length, 60);
  assert.equal(new Set(lessons.map((l) => l.id)).size, 60);
  for (const track of tracks) {
    assert.equal(units.filter((u) => u.track === track).length, 3);
  }
  for (const unit of units) {
    nonempty(unit.title, unit.aim);
    assert.equal(unit.lessons.length, 4);
    for (const lesson of unit.lessons) {
      assert.equal(lesson.unit, unit.id);
      nonempty(lesson.id, lesson.title, lesson.body, lesson.practice);
      question(lesson.quiz);
      assert.ok(lesson.refs.length > 0, lesson.title);
      assert.deepEqual(
        lesson.sources,
        lesson.refs.map((i) => unit.sources[i]),
      );
      for (const source of lesson.sources) reference(source);
    }
  }
});

test("All 60 scenarios include four perspectives and individual feedback for each choice", () => {
  const cases = lessons.map((l) => l.scenario);
  assert.equal(new Set(cases.map((c) => c.title)).size, 60);
  for (const c of cases) {
    nonempty(c.title, c.scene, c.debrief);
    assert.equal(c.lenses.length, 4, c.title);
    nonempty(...c.lenses);
    assert.equal(new Set(c.lenses).size, 4, c.title);
    assert.equal(c.options.length, 3, c.title);
    for (const [answer, feedback] of c.options) nonempty(answer, feedback);
    assert.equal(new Set(c.options.map(([answer]) => answer)).size, 3, c.title);
    assert.equal(
      new Set(c.options.map(([, feedback]) => feedback)).size,
      3,
      c.title,
    );
  }
});

test("Every lesson supplies two flashcards with distinct scheduling IDs", () => {
  assert.equal(deck.length, 120);
  assert.equal(new Set(deck.map((c) => c.id)).size, 120);
  for (const lesson of lessons) {
    const cards = deck.filter((c) => c.lesson.id === lesson.id);
    assert.equal(cards.length, 2, lesson.title);
    for (const card of cards) nonempty(card.id, card.front, card.back);
    assert.deepEqual(
      cards.map((c) => [c.front, c.back]),
      lesson.cards,
    );
  }
});

test("Six worked methods and all unit references appear in a deduplicated bibliography", () => {
  assert.equal(methods.length, 6);
  for (const method of methods) {
    nonempty(method.title, method.concept, method.situation, method.limits);
    assert.ok(method.steps.length >= 4, method.title);
    for (const [prompt, worked] of method.steps) nonempty(prompt, worked);
    question(method.check);
  }
  const cited = [
    ...units.flatMap((u) => u.sources),
    ...methods.map((m) => m.source),
  ];
  for (const source of cited) reference(source);
  const urls = new Set(sources.map((s) => s.url));
  assert.equal(urls.size, sources.length);
  assert.deepEqual(urls, new Set(cited.map((s) => s.url)));
});

test("A round mixes four cases and four quizzes without repeating lessons or reordering the course", () => {
  const original = lessons.map((l) => l.id);
  const order = Object.freeze([0, 1, 2]);
  const reordered = shuffle(order);
  assert.notStrictEqual(reordered, order);
  assert.deepEqual(reordered.toSorted(), order);
  const round = makeRound();
  assert.equal(round.length, 8);
  assert.equal(round.filter((item) => item.caseMode === true).length, 4);
  assert.equal(round.filter((item) => item.caseMode === false).length, 4);
  assert.equal(new Set(round.map((item) => item.lesson.id)).size, 8);
  for (const { lesson } of round) assert.ok(original.includes(lesson.id));
  assert.deepEqual(
    lessons.map((l) => l.id),
    original,
  );
});

test("Resume chooses the unfinished bookmark, then the earliest gap, then a review", () => {
  assert.equal(nextLesson({}), lessons[0]);
  const state = {
    last: lessons[8].id,
    passed: { [lessons[0].id]: "2026-12-01" },
  };
  assert.equal(nextLesson(state), lessons[8]);
  state.passed[state.last] = "2026-12-02";
  assert.equal(nextLesson(state), lessons[1]);
  state.last = "removed";
  assert.equal(nextLesson(state), lessons[1]);
  state.passed = Object.fromEntries(lessons.map((l) => [l.id, "2026-12-03"]));
  assert.equal(nextLesson(state), lessons[0]);
});

test("Retry clears only the relevant miss and retains the original pass date", () => {
  const id = lessons[0].id;
  const day = "2026-12-01";
  const one = recordAnswer({}, "passed", id, false, day);
  assert.equal(one.passed?.[id], undefined);
  const both = recordAnswer(one, "cases", id, false, day);
  const retry = recordAnswer(both, "passed", id, true, day);
  assert.equal(Object.keys(both.missed).length, 2);
  assert.deepEqual(retry.missed, { ["cases-" + id]: day });
  const again = recordAnswer(retry, "passed", id, true, "2026-12-02");
  assert.equal(again.passed[id], day);
  const cleared = recordAnswer(again, "cases", id, true, "2026-12-02");
  assert.deepEqual(cleared.missed, {});
  assert.equal(cleared.cases[id], "2026-12-02");
  assert.equal(cleared.passed[id], day);
});

test("Spaced review prioritizes overdue cards, caps sessions at ten and honors same-day retries", () => {
  const [todayCard, later, old] = deck;
  const today = "2026-12-31";
  const records = {
    [todayCard.id]: schedule(null, false, today),
    [later.id]: schedule(null, true, today),
    [old.id]: schedule(null, true, "2026-12-28"),
  };
  const { due, fresh, queue } = reviews(deck, records, today);
  assert.deepEqual(due, [old, todayCard]);
  assert.deepEqual(fresh, deck.slice(3));
  assert.deepEqual(queue, [old, todayCard, ...deck.slice(3, 11)]);
  assert.deepEqual(reviews([later], records, today).queue, []);
  assert.deepEqual(reviews([later], records, "2027-01-01").due, [later]);
  const learned = schedule(records[later.id], true, "2027-01-01");
  assert.equal(learned.due, "2027-01-04");
  assert.deepEqual(schedule(learned, false, learned.due), {
    stage: 0,
    due: learned.due,
  });
});

test("Existing dashboards can gain study XP once per completed activity", () => {
  const data = initial();
  const day = "2026-12-01";
  const xp = () => stats(data, day).xp;
  assert.equal(xp(), 0);
  for (const [section, id, points] of [
    ["passed", "1.1", 25],
    ["cases", "1.1", 10],
    ["methods", 0, 25],
  ]) {
    const start = xp();
    data.psych = recordAnswer(data.psych || {}, section, id, false, day);
    assert.equal(xp(), start);
    for (const correct of [true, false, true]) {
      data.psych = recordAnswer(data.psych, section, id, correct, day);
      assert.equal(xp(), start + points);
    }
  }
  assert.equal(xp(), 60);
});
