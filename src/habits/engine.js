import { shift } from "../model.js";

// The six historical category IDs remain stable in backups and XP ledgers.
export const areas = [
  { title: "Physicality & abilities", short: "Physicality", color: "#54dfbc" },
  { title: "Mentality", short: "Mentality", color: "#ac8aff" },
  { title: "Looks & hygiene", short: "Looks & hygiene", color: "#65c5ff" },
  { title: "Relationships", short: "Relationships", color: "#ff88aa" },
];
export const groupOf = (q) => [0, 0, 1, 2, 2, 3][q.cat];
export const matches = (q, area) => area === -1 || groupOf(q) === area;
export const target = (q) => Math.max(1, q.target || 1);
export const when = (q) => q.when || "Anytime";
export const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
export function frequency(q) {
  if (!q.days || q.days.length === 7) return "Every day";
  if (q.days.length === 5 && q.days.every((n) => n > 0 && n < 6))
    return "Weekdays";
  if (q.days.length === 2 && q.days.includes(0) && q.days.includes(6))
    return "Weekends";
  return [1, 2, 3, 4, 5, 6, 0]
    .filter((n) => q.days.includes(n))
    .map((n) => weekdays[n])
    .join(", ");
}
export const signedDay = (day) => new Date(day + "T12:00:00").getDay();
export const scheduled = (q, day) =>
  (!q.start || q.start <= day) && (!q.days || q.days.includes(signedDay(day)));
export function planChange(data, habits, day) {
  // Keep dated versions so changing a schedule never changes a past goal.
  const plans = data.habitPlans || { "0000-01-01": data.habits };
  const validIds = new Set(
    habits.filter((q) => scheduled(q, day)).map((q) => q.id),
  );
  const partials = { ...data.habitAmounts?.[day] };
  for (const id of Object.keys(partials)) {
    const before = data.habits.find((q) => q.id === id),
      after = habits.find((q) => q.id === id);
    if (
      !validIds.has(id) ||
      after.unit !== before?.unit ||
      target(after) !== target(before)
    )
      delete partials[id];
  }
  return {
    habits,
    habitPlans: { ...plans, [day]: habits },
    habitAmounts: { ...data.habitAmounts, [day]: partials },
  };
}
export function dayView(data, day, area = -1, snapshot) {
  const logs = (data.logs[day] || []).filter((q) => matches(q, area));
  const completed = new Map(logs.map((q) => [q.id, q]));
  const versions = data.habitPlans;
  const base =
    snapshot ??
    (versions
      ? versions[
          Object.keys(versions)
            .sort()
            .reverse()
            .find((d) => d <= day)
        ]
      : null) ??
    data.habits;
  const saved = new Map((data.logs[day] || []).map((q) => [q.id, q]));
  const plan = base.filter(
    (q) => scheduled(q, day) && matches(saved.get(q.id) || q, area),
  );
  // A saved completion is also evidence of its original plan, even for removed legacy quests.
  const planned = new Map(plan.map((q) => [q.id, q]));
  const byArea = areas.map(() => 0);
  for (const q of logs) {
    if (q.id !== "bonus") planned.set(q.id, q);
    byArea[groupOf(q)] += q.xp;
  }
  const bonus = Number(completed.has("bonus")),
    done = logs.length - bonus;
  return {
    day,
    logs,
    completed,
    quests: [...planned.values()],
    planned: planned.size,
    bonus,
    done,
    byArea,
    xp: byArea.reduce((a, b) => a + b, 0),
  };
}
export function rangeRows(data, today, days, area = -1) {
  const versions = Object.keys(data.habitPlans || {}).sort();
  let i = -1;
  return Array.from({ length: days }, (_, j) => {
    const day = shift(today, j - days + 1);
    while (versions[i + 1] <= day) i++;
    return dayView(
      data,
      day,
      area,
      i < 0 ? data.habits : data.habitPlans[versions[i]],
    );
  });
}
export function amount(data, day, q) {
  return data.logs[day]?.some((l) => l.id === q.id)
    ? target(q)
    : Math.min(target(q) - 1, data.habitAmounts?.[day]?.[q.id] || 0);
}
export function record(data, day, q, value, time) {
  const n = Math.max(0, Math.min(target(q), Math.floor(Number(value) || 0)));
  const logs = data.logs[day] || [];
  const updated = logs.filter((l) => l.id !== q.id);
  const partials = { ...data.habitAmounts?.[day] };
  if (n === target(q)) {
    const existing = logs.find((l) => l.id === q.id);
    updated.push(existing || { ...q, finished: time });
  }
  if (n > 0 && n < target(q)) partials[q.id] = n;
  else delete partials[q.id];
  return {
    logs: { ...data.logs, [day]: updated },
    habitAmounts: { ...data.habitAmounts, [day]: partials },
  };
}
export function bestStreak(data, area = -1) {
  const active = Object.keys(data.logs)
    .filter((day) => data.logs[day].some((q) => matches(q, area)))
    .sort();
  let best = 0,
    run = 0;
  for (let i = 0; i < active.length; i++) {
    run = i && shift(active[i - 1], 1) === active[i] ? run + 1 : 1;
    best = Math.max(best, run);
  }
  return best;
}
export function habitSummary(rows) {
  const map = new Map();
  for (const r of rows)
    for (const q of r.quests) {
      const row = map.get(q.id) || { planned: 0, done: 0, xp: 0, streak: 0 };
      row.quest = q;
      row.planned++;
      if (r.completed.has(q.id)) {
        row.done++;
        row.xp += q.xp;
        row.streak++;
      } else if (r.day !== rows.at(-1).day) row.streak = 0;
      map.set(q.id, row);
    }
  return [...map.values()];
}
export function breakdown(rows) {
  return areas.map((a, i) => {
    let done = 0,
      planned = 0,
      xp = 0;
    for (const r of rows) {
      xp += r.byArea[i];
      for (const q of r.quests)
        if (groupOf(q) === i) {
          planned++;
          if (r.completed.has(q.id)) done++;
        }
    }
    return { ...a, done, planned, xp };
  });
}
const field = (s) => {
  const value = String(s ?? "");
  return (
    '"' +
    (/^[\s]*[=+@-]/.test(value) ? "'" : "") +
    value.replaceAll('"', '""') +
    '"'
  );
};
export function csv(data, rows) {
  const table = [
    [
      "Date",
      "Area",
      "Quest",
      "Reward type",
      "Status",
      "Amount",
      "Target",
      "Unit",
      "XP earned",
      "Completion time",
    ],
  ];
  for (const r of rows) {
    const bonus = r.completed.get("bonus");
    for (const q of bonus ? [...r.quests, bonus] : r.quests) {
      const log = r.completed.get(q.id),
        n = amount(data, r.day, q);
      table.push([
        r.day,
        areas[groupOf(q)].title,
        q.title,
        q.id === "bonus" ? "Bonus" : "Scheduled",
        log ? "Complete" : n ? "Partial" : "Open",
        n,
        target(q),
        q.unit || "check",
        log ? q.xp : 0,
        log?.finished,
      ]);
    }
  }
  return table.map((row) => row.map(field).join(",")).join("\r\n");
}
export function enroll(data, day) {
  return data.habitSince ? data : { ...data, habitSince: day };
}
export function recoveryDue(data, today) {
  const first = [data.habitSince || today, data.trialCleared || ""]
    .sort()
    .at(-1);
  if (first >= today) return null;
  // Empty schedules cannot create debt. Jump over gaps where no routine was active.
  const versions = Object.keys(data.habitPlans || {})
    .sort()
    .reverse();
  let d = shift(today, -1);
  while (d >= first) {
    const from = versions.find((v) => v <= d);
    const list = from ? data.habitPlans[from] : data.habits;
    if (!list.some((q) => !q.start || q.start <= d)) {
      if (!from || from <= first) break;
      d = shift(from, -1);
      continue;
    }
    const r = dayView(data, d, -1, list);
    if (r.done < r.planned) return { day: d, missed: r.planned - r.done };
    d = shift(d, -1);
  }
  return null;
}
export function secondsToMidnight(now) {
  const next = new Date(now);
  next.setHours(24, 0, 0, 0);
  return Math.max(0, Math.ceil((next - now) / 1000));
}
export function timeText(sec) {
  return [Math.floor(sec / 3600), Math.floor(sec / 60) % 60, sec % 60]
    .map((n) => String(n).padStart(2, "0"))
    .join(":");
}
