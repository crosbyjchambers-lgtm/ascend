export const dateKey = (d = new Date()) =>
  [
    d.getFullYear(),
    String(d.getMonth() + 1).padStart(2, 0),
    String(d.getDate()).padStart(2, 0),
  ].join("-");
export function shift(day, n) {
  const d = new Date(day + "T12:00:00");
  d.setDate(d.getDate() + n);
  return dateKey(d);
}
export const nice = (day, opts = { month: "short", day: "numeric" }) =>
  new Date(day + "T12:00:00").toLocaleDateString("en-US", opts);
export const attributes = [
  "Physicality",
  "Strength",
  "Mind",
  "Grooming",
  "Hygiene",
  "Relationships",
];
export const defaults = [
  "Take a 15-minute walk",
  "Strength training or recovery",
  "Read for 20 minutes",
  "Get ready for the day",
  "Complete dental care",
  "Check in with a friend",
];
export const initial = () => ({
  version: 1,
  name: "Hunter",
  habits: defaults.map((title, cat) => ({
    title,
    cat,
    id: "q" + cat,
    xp: [30, 40, 30, 15, 15, 20][cat],
    start: dateKey(),
  })),
  logs: {},
  lessons: {},
  cards: {},
  papers: [],
  vault: null,
  goals: [],
  library: [],
  sessions: [],
  bookmarks: [],
  read: [],
});
const bonus = [
  "Explore a new walking route",
  "Practice a balance exercise",
  "Explain one new idea in your own words",
  "Prepare an outfit for tomorrow",
  "Change your pillowcase",
  "Thank someone for something specific",
  "Take a screen-free stretch break",
  "Try a gentle mobility routine",
  "Practice five minutes of quiet focus",
  "Organize your wardrobe",
  "Clean your phone screen",
  "Ask someone about their day",
];
export function challenge(day) {
  const n =
    ((Math.floor(Date.parse(day) / 86400000) % bonus.length) + bonus.length) %
    bonus.length;
  return { id: "bonus", title: bonus[n], cat: n % 6, xp: 50 };
}
export function stats(data, today) {
  const totals = attributes.map(() => 0);
  let count = 0,
    streak = 0,
    day = data.logs[today]?.length ? today : shift(today, -1);
  while (data.logs[day]?.length) {
    streak++;
    day = shift(day, -1);
  }
  for (const list of Object.values(data.logs))
    for (const q of list) {
      totals[q.cat] += q.xp;
      count++;
    }
  const xp =
    totals.reduce((a, b) => a + b, 0) +
    Object.keys(data.lessons).length * 30 +
    data.read.length * 25 +
    Object.keys(data.computing?.done || {}).length * 30 +
    Object.keys(data.psych?.passed || {}).length * 25 +
    Object.keys(data.psych?.cases || {}).length * 10 +
    Object.keys(data.psych?.methods || {}).length * 25 +
    Object.keys(data.triad?.passed || {}).length * 25 +
    Object.keys(data.triad?.labs || {}).length * 40;
  const level = Math.floor(xp / 500) + 1;
  return {
    totals,
    count,
    xp,
    level,
    streak,
    rank: "EDCBAS"[Math.min(5, Math.floor((level - 1) / 5))],
  };
}
export function schedule(card, ok, today) {
  const stage = ok ? Math.min((card?.stage || 0) + 1, 7) : 0;
  return { stage, due: shift(today, [0, 1, 3, 7, 14, 30, 60, 120][stage]) };
}
