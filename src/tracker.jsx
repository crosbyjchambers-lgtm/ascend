import React, { useState } from "react";
import {
  Footprints,
  Dumbbell,
  Brain,
  Sparkles,
  Droplets,
  Users,
  Check,
  Plus,
  Pencil,
  ScrollText,
  ArrowRight,
  ChartNoAxesCombined,
  Hexagon,
  CalendarDays,
  Flame,
  Zap,
  Trash2,
  CalendarCheck,
  ChevronRight,
  Info,
  RotateCcw,
} from "lucide-react";
import { useApp, Bar, Modal, Banner } from "./ui";
import { attributes, shift, nice, challenge } from "./model";
const icons = [Footprints, Dumbbell, Brain, Sparkles, Droplets, Users];
const colors = [
  "#58dcb2",
  "#ff9269",
  "#8cb7ff",
  "#dc9aff",
  "#63d8f7",
  "#ff82af",
];
function Edit({ q, close }) {
  const { update, today } = useApp();
  const [title, set] = useState(q?.title || ""),
    [cat, choose] = useState(q?.cat || 0),
    [xp, points] = useState(q?.xp || 25);
  function submit(e) {
    e.preventDefault();
    if (!title.trim()) return;
    const entry = {
      ...q,
      title: title.trim(),
      cat,
      xp,
      id: q?.id || crypto.randomUUID(),
      start: q?.start || today,
    };
    update((d) => ({
      habits: q
        ? d.habits.map((a) => (a.id === q.id ? entry : a))
        : [...d.habits, entry],
    }));
    close();
  }
  return (
    <Modal title={q ? "Edit daily quest" : "New daily quest"} close={close}>
      <form onSubmit={submit} className="stack">
        <label>
          Daily requirement
          <input
            required
            autoFocus
            maxLength="100"
            placeholder="e.g. Practice Japanese for 10 minutes"
            value={title}
            onChange={(e) => set(e.target.value)}
          />
        </label>
        <label>
          Attribute
          <select value={cat} onChange={(e) => choose(+e.target.value)}>
            {attributes.map((a, i) => (
              <option key={a} value={i}>
                {a}
              </option>
            ))}
          </select>
        </label>
        <label>
          Reward
          <select value={xp} onChange={(e) => points(+e.target.value)}>
            {Array.from({ length: 10 }, (_, i) => (
              <option key={i} value={(i + 1) * 5}>
                {(i + 1) * 5} XP
              </option>
            ))}
          </select>
        </label>
        <div className="row">
          {q && (
            <button
              className="link danger"
              type="button"
              onClick={() => {
                if (
                  confirm(
                    "Remove from your daily list? Past completions will stay in your history.",
                  )
                ) {
                  update((d) => ({
                    habits: d.habits.filter((a) => a.id !== q.id),
                  }));
                  close();
                }
              }}
            >
              <Trash2 size={16} />
              Remove
            </button>
          )}
          <button className="btn primary right" disabled={!title.trim()}>
            Save quest
          </button>
        </div>
      </form>
    </Modal>
  );
}
function Task({ q, edit }) {
  const { data, update, today, toast, st } = useApp(),
    I = icons[q.cat];
  const logs = data.logs[today] || [],
    checked = logs.some((a) => a.id === q.id);
  function toggle() {
    update({
      logs: {
        ...data.logs,
        [today]: checked ? logs.filter((a) => a.id !== q.id) : [...logs, q],
      },
    });
    if (!checked)
      toast(
        ((st.xp % 500) + q.xp >= 500 ? "Level up! " : "Quest complete  ") +
          " +" +
          q.xp +
          " XP",
      );
  }
  return (
    <div
      className={"task row " + (checked ? "checked" : "")}
      style={{ "--hue": colors[q.cat] }}
    >
      <button
        role="checkbox"
        aria-checked={checked}
        className="row"
        onClick={toggle}
      >
        <i className="box">{checked && <Check size={14} strokeWidth={3} />}</i>
        <span className="taskicon">
          <I size={17} />
        </span>
        <span className="taskname">{q.title}</span>
        <strong className="right">+{q.xp} XP</strong>
      </button>
      {edit && (
        <button
          className="icon"
          aria-label={"Edit " + q.title}
          onClick={() =>
            checked ? toast("Uncheck this quest before editing it.") : edit(q)
          }
        >
          <Pencil size={15} />
        </button>
      )}
    </div>
  );
}
export function Quests({ home }) {
  const { data, today, go } = useApp(),
    [edit, set] = useState(false);
  const done = data.habits.filter((h) =>
    data.logs[today]?.some((q) => h.id === q.id),
  ).length;
  return (
    <section className="panel quests">
      <div className="row title">
        <ScrollText />
        <h2>Daily quests</h2>
        <small className="pill">
          {done}/{data.habits.length}
        </small>
        {home ? (
          <button className="link right" onClick={() => go(1)}>
            View all{" "}
          </button>
        ) : (
          <button className="link right" onClick={() => set(true)}>
            <Plus size={17} />
            Add quest
          </button>
        )}
      </div>
      {data.habits.map((q) => (
        <Task key={q.id} q={q} edit={!home && set} />
      ))}
      {!data.habits.length && <p>Add a daily quest to begin.</p>}
      {edit && (
        <Edit close={() => set(false)} q={edit === true ? null : edit} />
      )}
    </section>
  );
}
export function Radar() {
  const { st, go } = useApp(),
    [help, set] = useState(false);
  const levels = st.totals.map((n) => 1 + Math.floor(n / 100));
  const max = Math.max(2, ...levels);
  const point = (i, r) => [
    180 + r * Math.sin((i * Math.PI) / 3),
    146 - r * Math.cos((i * Math.PI) / 3),
  ];
  const polygon = (arr) => arr.map((v, i) => point(i, v).join(",")).join(" ");
  return (
    <section className="panel radar">
      <div className="row title">
        <Hexagon />
        <h2>Attributes</h2>
        <button
          className="icon right"
          aria-label="About attributes"
          onClick={() => set(true)}
        >
          <Info size={16} />
        </button>
      </div>
      <svg
        viewBox="0 0 360 295"
        role="img"
        aria-label={attributes
          .map((a, i) => a + " level " + levels[i])
          .join(", ")}
      >
        <defs>
          <linearGradient id="fill" x1="0" x2=".8" y2="1">
            <stop stopColor="#be90ff" stopOpacity=".65" />
            <stop offset="1" stopColor="#6f38ff" stopOpacity=".25" />
          </linearGradient>
        </defs>
        {[1, 2, 3, 4, 5].map((n) => (
          <polygon
            key={n}
            points={polygon(levels.map(() => n * 20))}
            stroke="#383546"
            fill="#9a66ff06"
          />
        ))}
        {attributes.map((a, i) => {
          let [x, y] = point(i, 100),
            [tx, ty] = point(i, 127);
          return (
            <g key={a}>
              <path d={`M180 146L${x} ${y}`} stroke="#373243" />
              <text x={tx} y={ty - 2} textAnchor="middle">
                {a}
              </text>
              <text x={tx} y={ty + 15} fill={colors[i]} textAnchor="middle">
                Lv. {levels[i]}
              </text>
            </g>
          );
        })}
        <polygon
          points={polygon(levels.map((n) => (100 * n) / max))}
          fill="url(#fill)"
          stroke="#ac80ff"
          strokeWidth="2"
        />
        {levels.map((n, i) => {
          let [x, y] = point(i, (n * 100) / max);
          return (
            <circle
              key={i}
              cx={x}
              cy={y}
              r="4"
              stroke="#e6dbff"
              fill="#a572ff"
            />
          );
        })}
      </svg>
      {help && (
        <Modal title="Attribute levels" close={() => set(false)}>
          <p>
            Each attribute starts at level 1. Every 100 quest XP in that area
            raises it one level. The chart scales to your highest level,
            starting at 2. These scores track your routines, not your appearance
            or abilities.
          </p>
          <button
            className="btn"
            onClick={() => {
              set(false);
              go(5);
            }}
          >
            Open analytics
          </button>
        </Modal>
      )}
    </section>
  );
}
export function Heatmap() {
  const { data, today } = useApp(),
    [filter, setFilter] = useState(-1),
    [day, select] = useState(null);
  const offset = (new Date(today + "T12:00").getDay() + 6) % 7;
  const list = (d) =>
    (data.logs[d] || []).filter((q) => filter === -1 || q.cat === filter);
  const start = shift(today, -51 * 7 - offset);
  return (
    <section className="panel heat">
      <div className="row title">
        <CalendarDays />
        <h2>Activity heatmap</h2>
        <select
          className="right"
          aria-label="Filter activity"
          value={filter}
          onChange={(e) => setFilter(+e.target.value)}
        >
          <option value="-1">All attributes</option>
          {attributes.map((a, i) => (
            <option key={a} value={i}>
              {a}
            </option>
          ))}
        </select>
      </div>
      <div
        className="scrollheat"
        ref={(el) => {
          if (el) el.scrollLeft = el.scrollWidth;
        }}
      >
        <div className="gridyear">
          <div className="week">
            <small />
            {["Mon", "", "Wed", "", "Fri", "", "Sun"].map((l, i) => (
              <small key={i}>{l}</small>
            ))}
          </div>
          {Array.from({ length: 52 }, (_, w) => {
            const first = shift(start, 7 * w);
            return (
              <div key={w} className="week">
                <small>
                  {+first.slice(-2) <= 7 && w < 50
                    ? nice(first, { month: "short" })
                    : ""}
                </small>
                {Array.from({ length: 7 }, (_, i) => {
                  const d = shift(first, i),
                    n = list(d).length;
                  return (
                    <button
                      key={d}
                      aria-label={d + " • " + n + " quests"}
                      title={nice(d) + " • " + n + " quests"}
                      disabled={d > today}
                      className={
                        "cell c" +
                        Math.min(n, 4) +
                        (d === today ? " current" : "")
                      }
                      onClick={() => select(d)}
                    />
                  );
                })}
              </div>
            );
          })}
        </div>
      </div>
      <div className="row legend">
        <small>Last 52 weeks</small>
        <small className="right">Less</small>
        {[0, 1, 2, 3, 4].map((n) => (
          <i key={n} className={"cell c" + n} />
        ))}
        <small>More</small>
      </div>
      {day && (
        <Modal
          title={nice(day, { dateStyle: "long" })}
          close={() => select(null)}
        >
          {list(day).length ? (
            list(day).map((q) => (
              <div className="row" key={q.id}>
                <Check />
                {q.title}
                <strong className="right">+{q.xp} XP</strong>
              </div>
            ))
          ) : (
            <p>No matching quests completed.</p>
          )}
        </Modal>
      )}
    </section>
  );
}
export function Tracker() {
  const { today, st } = useApp();
  return (
    <>
      <Banner
        index={0}
        title="Habit Tracker"
        sub={`Level ${st.level}  ·  ${st.xp} total XP  ·  ${st.streak} day streak`}
      />
      <section className="panel bonus">
        <div className="row title">
          <Zap />
          <h2>Daily challenge</h2>
          <small className="right">Optional bonus</small>
        </div>
        <Task q={challenge(today)} />
      </section>
      <div className="split">
        <Quests />
        <Radar />
      </div>
      <Heatmap />
    </>
  );
}
export function Analytics() {
  const { st, data } = useApp();
  return (
    <>
      <div className="numbers">
        {[
          [st.xp, "Total XP"],
          [st.streak, "Day streak"],
          [st.count, "Quests cleared"],
          [data.sessions.reduce((s, x) => s + x.minutes, 0), "Focus minutes"],
        ].map(([n, label]) => (
          <section className="panel" key={label}>
            <h1>{n}</h1>
            {label}
          </section>
        ))}
      </div>
      <div className="split">
        <section className="panel stack">
          <h2>Attribute progress</h2>
          {attributes.map((a, i) => (
            <div key={a}>
              <div className="row">
                {a}
                <small className="right">
                  Lv. {1 + Math.floor(st.totals[i] / 100)} ·{" "}
                  {st.totals[i] % 100}/100 XP
                </small>
              </div>
              <Bar pct={st.totals[i] % 100} />
            </div>
          ))}
        </section>
        <Radar />
      </div>
      <Heatmap />
      <section className="panel stack">
        <h2>Rank progression</h2>
        <p>
          One level takes 500 XP. Earn XP from daily quests, first lesson passes
          and Mind Lab quizzes. A streak counts consecutive local days with at
          least one quest completed. Today stays open until midnight.
        </p>
        <div className="row wrap">
          {[..."EDCBAS"].map((r, i) => (
            <span key={r} className={st.rank === r ? "pill" : "muted"}>
              {r}-Rank · Lv. {1 + i * 5}
            </span>
          ))}
        </div>
      </section>
    </>
  );
}
