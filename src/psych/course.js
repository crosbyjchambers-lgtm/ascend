import traits from "./traits.js";
import influence from "./influence.js";
import power from "./power.js";
import patient, { accountability } from "./patient.js";
import care from "./care.js";
import methods from "./methods.js";
export { methods };

export const tracks = [
  "Evidence & personality",
  "Social influence",
  "Power & credibility",
  "Patient perspectives",
  "Supervised care",
];
const groups = [traits, influence, power, [...patient, accountability], care];
export const units = groups.flatMap((group, t) =>
  group.map((unit, i) => {
    const id = t * 3 + i + 1;
    return {
      ...unit,
      id,
      track: tracks[t],
      lessons: unit.lessons.map((item, j) => ({
        ...item,
        unit: id,
        id: id + "." + (j + 1),
        sources: item.refs.map((n) => unit.sources[n]),
      })),
    };
  }),
);
export const lessons = units.flatMap((u) => u.lessons);
export const deck = lessons.flatMap((l) =>
  l.cards.map(([front, back], i) => ({
    id: l.id + "-" + i,
    lesson: l,
    front,
    back,
  })),
);
export const sources = [
  ...new Map(
    [...units.flatMap((u) => u.sources), ...methods.map((m) => m.source)].map(
      (s) => [s.url, s],
    ),
  ).values(),
];
export const pad = (n) => String(n).padStart(2, "0");
export function shuffle(list) {
  const items = [...list];
  for (let i = items.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [items[i], items[j]] = [items[j], items[i]];
  }
  return items;
}
export function reviews(pool, records, today) {
  const due = pool
    .filter((c) => records[c.id]?.due <= today)
    .sort((a, b) => records[a.id].due.localeCompare(records[b.id].due));
  const fresh = pool.filter((c) => !records[c.id]);
  return { due, fresh, queue: [...due, ...fresh].slice(0, 10) };
}
export function makeRound() {
  const items = shuffle(lessons).slice(0, 8);
  return shuffle(items.map((lesson, i) => ({ lesson, caseMode: i >= 4 })));
}
export function recordAnswer(state, section, id, correct, today) {
  const key = section + "-" + id;
  const missed = { ...state.missed };
  if (correct) delete missed[key];
  else missed[key] = today;
  return {
    ...state,
    missed,
    ...(correct
      ? {
          [section]: { ...state[section], [id]: state[section]?.[id] || today },
        }
      : {}),
  };
}
export function nextLesson(state) {
  return (
    lessons.find((l) => l.id === state.last && !state.passed?.[l.id]) ||
    lessons.find((l) => !state.passed?.[l.id]) ||
    lessons[0]
  );
}
