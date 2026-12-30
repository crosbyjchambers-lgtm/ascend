import strategy from "./strategy.js";
import traits from "./traits.js";
import voice from "./voice.js";
import { schedule } from "../model.js";
export const topics = [
  "Power principles",
  "Machiavellianism",
  "Narcissism",
  "Psychopathy",
  "Charisma",
  "Leadership",
];
export const units = [...strategy, ...traits, ...voice].map((unit, index) => ({
  ...unit,
  index,
  topic: topics[index],
  lessons: unit.lessons.map((lesson, i) => ({
    ...lesson,
    id: index + 1 + "." + (i + 1),
    index,
    position: i,
  })),
}));
export const lessons = units.flatMap((u) => u.lessons);
export const deck = lessons.flatMap((l) =>
  l.cards.map(([q, a], i) => ({ id: l.id + "-" + i, lesson: l, q, a })),
);
export function next(state) {
  return (
    lessons.find((l) => state.last === l.id && !state.passed?.[l.id]) ||
    lessons.find((l) => !state.passed?.[l.id]) ||
    lessons[0]
  );
}
export function dueCards(pool, cards = {}, day) {
  const due = pool
    .filter((c) => cards[c.id]?.due <= day)
    .sort((a, b) => cards[a.id].due.localeCompare(cards[b.id].due));
  const fresh = pool.filter((c) => !cards[c.id]);
  return { due, fresh, ready: [...due, ...fresh].slice(0, 12) };
}
export function grade(cards, card, ok, today) {
  return { ...cards, [card.id]: schedule(cards?.[card.id], ok, today) };
}
export function award(state, kind, id, today) {
  return {
    ...state,
    [kind]: { ...state[kind], [id]: state[kind]?.[id] || today },
  };
}
export function mix(items) {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
