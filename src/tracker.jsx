import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  CalendarDays,
  Check,
  Flame,
  ChartNoAxesCombined,
  ArrowRight,
  Download,
  Target,
  Trophy,
  Hexagon,
  CalendarCheck,
  Zap,
} from "lucide-react";
import { useApp, Bar, Modal, download } from "./ui";
import { dateKey, nice, shift, attributes } from "./model";
import {
  amount,
  groupOf,
  areas,
  dayView,
  rangeRows,
  habitSummary,
  breakdown,
  csv,
  planChange,
  record,
  bestStreak,
  recoveryDue,
  matches,
  target,
} from "./habits/engine";
import { Trend } from "./habits/Trend";
import {
  Board,
  Hunter,
  Bonus,
  QuestDialog,
  Areas,
  Recovery,
  Control,
  Rules,
  icons,
} from "./habits/Board";
import { Builder } from "./habits/Builder";
import { RuneTrial } from "./habits/RuneTrial";

const percent = (n, t) => (t ? Math.round((n * 100) / t) : 0);
const stamp = (d) => nice(d, { month: "short", day: "numeric" });
function Details({ day, area, close }) {
  const { data } = useApp();
  const r = dayView(data, day, area);
  const bonus = r.completed.get("bonus");
  const items = bonus ? [...r.quests, bonus] : r.quests;
  return (
    <Modal close={close} title={nice(day, { dateStyle: "long" })}>
      <div className="row wrap">
        <b>{area < 0 ? "All areas" : areas[area].title}</b>
        <small className="right">
          {r.done} / {r.planned} scheduled
        </small>
        <span className="pill">{r.xp} XP</span>
      </div>
      {items.map((q) => {
        const a = areas[groupOf(q)],
          log = r.completed.get(q.id),
          Icon = icons[q.cat];
        return (
          <div
            key={q.id}
            className="row hqDetail"
            style={{ "--tone": a.color }}
          >
            <span className="hqSymbol">
              <Icon size={18} />
            </span>
            <div>
              <strong>{q.title}</strong>
              <small>
                {q.id === "bonus" ? "Bonus · " : ""}
                {a.title}
                {target(q) > 1
                  ? " · " +
                    amount(data, day, q) +
                    " / " +
                    target(q) +
                    " " +
                    q.unit
                  : ""}
                {log?.finished ? " · " + log.finished : ""}
              </small>
            </div>
            {log ? (
              <b className="row right">
                <Check size={14} />+{log.xp} XP
              </b>
            ) : (
              <small className="right">
                {amount(data, day, q) > 0 ? "Partial" : "Open"}
              </small>
            )}
          </div>
        );
      })}
      {!items.length && <p>No matching quests on this day.</p>}
    </Modal>
  );
}
function Heatmap({ area, setArea, onDay }) {
  const { today, data } = useApp();
  const ref = useRef();
  useEffect(() => {
    ref.current.scrollLeft = ref.current.scrollWidth;
  }, [today]);
  const offset = (new Date(today + "T12:00").getDay() + 6) % 7;
  const start = shift(today, -51 * 7 - offset);
  const list = (d) => (data.logs[d] || []).filter((q) => matches(q, area));
  return (
    <section
      className="panel heat hqHeat"
      style={{ "--tone": areas[area]?.color || "#b28aff" }}
    >
      <div className="row title wrap">
        <CalendarDays />
        <h2>Activity heatmap</h2>
        <select
          className="right"
          aria-label="Filter activity"
          value={area}
          onChange={(e) => setArea(+e.target.value)}
        >
          <option value="-1">All areas</option>
          {areas.map((a, i) => (
            <option key={i} value={i}>
              {a.title}
            </option>
          ))}
        </select>
      </div>
      <div className="scrollheat" ref={ref}>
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
              <div className="week" key={first}>
                <small>
                  {+first.slice(-2) <= 7 && w < 50
                    ? nice(first, { month: "short" })
                    : ""}
                </small>
                {Array.from({ length: 7 }, (_, i) => {
                  const day = shift(first, i),
                    logs = list(day),
                    n = logs.length,
                    xp = logs.reduce((s, q) => s + q.xp, 0);
                  const label = day + " · " + n + " quests · " + xp + " XP";
                  return (
                    <button
                      key={day}
                      aria-label={label}
                      title={label}
                      disabled={day > today}
                      className={
                        "cell c" +
                        Math.min(n, 4) +
                        (day === today ? " current" : "")
                      }
                      onClick={() => onDay(day)}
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
    </section>
  );
}
function Week({ rows, onDay }) {
  return (
    <div className="hqWeek">
      {rows.map((r) => {
        const pct = percent(r.done, r.planned),
          label = nice(r.day, { weekday: "short" });
        return (
          <button
            className={pct === 100 ? "cleared" : ""}
            key={r.day}
            onClick={() => onDay(r.day)}
            title={stamp(r.day) + " · " + r.done + " / " + r.planned}
          >
            <span>
              {label} {+r.day.slice(-2)}
            </span>
            <span className="hqDateRing" style={{ "--value": pct + "%" }}>
              <i>
                {pct === 100 ? (
                  <Check size={16} />
                ) : r.planned ? (
                  r.done + "/" + r.planned
                ) : (
                  "–"
                )}
              </i>
            </span>
          </button>
        );
      })}
    </div>
  );
}
function Balance({ rows, title, choose }) {
  const total = rows.reduce((s, r) => s + r.done, 0),
    goals = rows.reduce((s, r) => s + r.planned, 0);
  const parts = breakdown(rows);
  return (
    <section className="panel hqBalance">
      <div className="row title">
        <Target />
        <h2>{title}</h2>
      </div>
      <div className="hqWheelWrap">
        <div className="hqWheel">
          <svg
            viewBox="0 0 160 160"
            role="img"
            aria-label="Scheduled quest completion by area"
          >
            {parts.map(({ done, planned, color }, i) => (
              <g
                key={i}
                transform="rotate(-90 80 80)"
                fill="none"
                strokeWidth="7"
              >
                <circle
                  cx={80}
                  cy={80}
                  r={74 - i * 11}
                  stroke={color}
                  opacity=".15"
                />
                {done > 0 && (
                  <circle
                    cx={80}
                    cy={80}
                    r={74 - i * 11}
                    stroke={color}
                    pathLength={100}
                    strokeDasharray={percent(done, planned) + " 100"}
                    strokeLinecap="round"
                  />
                )}
              </g>
            ))}
          </svg>
          <div>
            <b>{goals ? percent(total, goals) + "%" : "–"}</b>
            <small>
              {total} / {goals}
            </small>
          </div>
        </div>
        <div className="hqKeys">
          {parts.map((a, i) => (
            <button
              className="row"
              key={i}
              onClick={() => choose(i)}
              style={{ "--tone": a.color }}
            >
              <i />
              {a.short}
              <b className="right">
                {a.done}/{a.planned}
              </b>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
function History({ rows, range, onDay }) {
  const { data } = useApp();
  const results = habitSummary(rows),
    days = rows.slice(-14);
  return (
    <section className="panel hqHistory">
      <div className="row title wrap">
        <CalendarCheck />
        <h2>Quest consistency</h2>
        <button
          className="link right"
          onClick={() =>
            download(
              "ascend-quests-" + rows[0].day + "-" + rows.at(-1).day + ".csv",
              csv(data, rows),
            )
          }
        >
          <Download size={16} />
          Export CSV
        </button>
      </div>
      <p>
        Last {range} days · Runs count consecutive scheduled completions in this
        period. Rest days keep a run intact.
      </p>
      {results.length ? (
        <div className="hqTableScroll">
          <table>
            <thead>
              <tr>
                <th>Quest</th>
                <th>Last {days.length} days</th>
                <th>Clear rate</th>
                <th>Run</th>
                <th>XP</th>
              </tr>
            </thead>
            <tbody>
              {results.map(({ quest: q, done, planned, xp, streak }) => (
                <tr key={q.id} style={{ "--tone": areas[groupOf(q)].color }}>
                  <th>{q.title}</th>
                  <td>
                    <div className="hqMarks">
                      {days.map((d) => {
                        const snapshot = d.quests.find((x) => x.id === q.id);
                        const state = d.completed.has(q.id)
                          ? "Complete"
                          : snapshot
                            ? amount(data, d.day, snapshot)
                              ? "Partial"
                              : "Open"
                            : "No plan";
                        const name = stamp(d.day) + " · " + state;
                        return (
                          <button
                            key={d.day}
                            title={name}
                            aria-label={name}
                            data-state={state}
                            onClick={() => onDay(d.day)}
                          />
                        );
                      })}
                    </div>
                  </td>
                  <td>
                    <b>{percent(done, planned)}%</b>{" "}
                    <small>
                      ({done}/{planned})
                    </small>
                  </td>
                  <td>{streak}</td>
                  <td>{xp}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p>No planned quests in this range.</p>
      )}
    </section>
  );
}
function Records({ rows, range, area }) {
  const { data } = useApp();
  const run = useMemo(() => bestStreak(data, area), [data.logs, area]);
  const cleared = rows.filter((r) => r.planned && r.done === r.planned).length;
  const active = rows.filter((r) => r.logs.length).length;
  const points = rows.reduce((s, r) => s + r.xp, 0);
  return (
    <div className="hqStats">
      {[
        [Zap, points, "Quest XP", range + " days"],
        [Flame, active, "Active days", range + " days"],
        [Check, cleared, "Perfect days", range + " days"],
        [Trophy, run, "Best streak", "All time"],
      ].map(([Icon, value, label, time]) => (
        <div className="panel" key={label}>
          <div className="row">
            <Icon size={17} />
            {label}
          </div>
          <strong>{value.toLocaleString()}</strong>
          <small>{time}</small>
        </div>
      ))}
    </div>
  );
}
function LevelChart() {
  const { st } = useApp();
  const values = st.totals.map((n) => 1 + Math.floor(n / 100)),
    max = Math.max(...values, 2);
  const point = (i, r) => [
    160 + r * Math.sin((Math.PI * i) / 3),
    133 - r * Math.cos((Math.PI * i) / 3),
  ];
  const shape = (vs) => vs.map((v, i) => point(i, v).join(",")).join(" ");
  return (
    <section className="panel hqLevels">
      <div className="row title">
        <Hexagon />
        <h2>Attribute levels</h2>
      </div>
      <div className="hqLevelGrid">
        <svg
          viewBox="0 0 320 266"
          role="img"
          aria-label={attributes
            .map((a, i) => a + " level " + values[i])
            .join(", ")}
        >
          <defs>
            <linearGradient id="rFill" x2=".6" y2="1">
              <stop stopColor="#b28dff" stopOpacity=".67" />
              <stop offset="1" stopColor="#7e4fff" stopOpacity=".16" />
            </linearGradient>
          </defs>
          {[1, 2, 3, 4, 5].map((n) => (
            <polygon
              points={shape(values.map(() => n * 20))}
              fill="#9974ff06"
              stroke="#3e3952"
              key={n}
            />
          ))}
          {attributes.map((name, i) => {
            const [x, y] = point(i, 100),
              [a, b] = point(i, 119);
            return (
              <g key={i}>
                <path d={"M160 133 L" + x + " " + y} stroke="#45415c" />
                <text
                  x={a}
                  y={b + 4}
                  textAnchor="middle"
                  fill="#c8c5e2"
                  fontSize="12"
                >
                  {name}
                </text>
              </g>
            );
          })}
          <polygon
            points={shape(values.map((n) => (n / max) * 100))}
            stroke="#ba93ff"
            fill="url(#rFill)"
            strokeWidth={2}
          />
          {values.map((n, i) => {
            const [x, y] = point(i, (100 * n) / max);
            return (
              <circle
                key={i}
                cx={x}
                cy={y}
                r={4}
                fill={areas[groupOf({ cat: i })].color}
                stroke="#fff"
              />
            );
          })}
        </svg>
        <div className="stack">
          {attributes.map((a, i) => (
            <div key={a} style={{ "--tone": areas[groupOf({ cat: i })].color }}>
              <div className="row">
                {a}
                <small className="right">
                  Lv. {values[i]} · {st.totals[i] % 100}/100 XP
                </small>
              </div>
              <Bar pct={st.totals[i] % 100} />
            </div>
          ))}
        </div>
      </div>
      <p>
        Every 100 quest XP raises an attribute level. These levels reflect your
        logged routines.
      </p>
    </section>
  );
}
function Rank() {
  const { st, data } = useApp();
  return (
    <section className="panel stack">
      <div className="row">
        <Trophy size={18} />
        <h2>Rank progression</h2>
      </div>
      <p>
        Level {st.level} · {st.xp.toLocaleString()} total XP · {st.count} quests
        cleared · {data.sessions.reduce((s, x) => s + x.minutes, 0)} focus
        minutes
      </p>
      <div>
        <div className="row">
          <strong>
            {500 - (st.xp % 500)} XP to level {st.level + 1}
          </strong>
        </div>
        <Bar pct={(st.xp % 500) / 5} />
      </div>
      <div className="row wrap">
        {[..."EDCBAS"].map((r, i) => (
          <span key={r} className={st.rank === r ? "pill" : "muted"}>
            {r}-Rank · Lv. {1 + i * 5}
          </span>
        ))}
      </div>
      <small>
        All-time totals include quest XP and study rewards. Earn a level every
        500 XP.
      </small>
    </section>
  );
}
function Hub({ home = false, analytics = false, children }) {
  const { data, today, update, toast, st, go } = useApp();
  const [area, setArea] = useState(-1),
    [range, setRange] = useState(analytics ? 30 : 7),
    [dialog, show] = useState(null);
  const close = () => show(null),
    rules = () => show({ mode: "rules" }),
    trial = () => show({ mode: "trial" }),
    onDay = (day) => show({ mode: "day", day });
  const current = useMemo(() => dayView(data, today), [data, today]);
  const view = area < 0 ? current : dayView(data, today, area);
  const rows = useMemo(
    () => rangeRows(data, today, range, area),
    [data, today, area, range],
  );
  const due = useMemo(() => recoveryDue(data, today), [data, today]);
  const choose = (i) => setArea(area === i ? -1 : i),
    clear = () => setArea(-1);
  function change(q, value) {
    if (dateKey() !== today) return;
    if (q.id === "bonus" && due) return trial();
    const finished = value >= target(q);
    const time = new Date().toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
    });
    update((d) => record(d, today, q, value, time));
    if (finished && !current.completed.has(q.id))
      toast(
        ((st.xp % 500) + q.xp >= 500
          ? "Level up!"
          : q.id === "bonus"
            ? "Challenge cleared"
            : current.done + 1 === current.planned
              ? "Daily plan cleared"
              : "Quest complete") +
          "   +" +
          q.xp +
          " XP",
      );
  }
  function edit(q) {
    if (current.completed.has(q.id)) {
      toast("Undo completion before editing today’s quest.");
      return;
    }
    if (
      amount(data, today, q) > 0 &&
      !confirm(
        "Changing the goal or schedule may reset today’s partial progress. Continue?",
      )
    )
      return;
    show({ mode: "build", quest: q });
  }
  function save(habits, msg) {
    update((d) => planChange(d, habits, today));
    close();
    clear();
    toast(msg);
  }
  const focus = (q) => show({ mode: "focus", quest: q });
  const open =
    view.quests.find((q) => !view.completed.has(q.id)) ||
    current.quests.find((q) => !current.completed.has(q.id));
  const selected = dialog?.quest;
  const controls = { area, clear, rules, analytics };
  const graph = (
    <Trend
      rows={rows}
      range={range}
      setRange={setRange}
      onDay={onDay}
      compact={!analytics}
    />
  );
  return (
    <>
      {!analytics && (
        <Hunter
          home={home}
          view={current}
          rules={rules}
          focus={() => focus(open)}
        />
      )}
      {due && !analytics && <Recovery due={due} show={trial} />}
      <div className="hqHub stack">
        <Control {...controls} />
        <Areas view={current} area={area} choose={setArea} />
        {analytics ? (
          <>
            <Records {...{ rows, range, area }} />
            {graph}
            <History {...{ rows, range, onDay }} />
          </>
        ) : (
          <>
            {!home && <Week rows={rows.slice(-7)} onDay={onDay} />}
            <div className="hqColumns">
              <Board
                {...{ view, area, clear, focus, edit, rules }}
                add={() => show({ mode: "build", tab: "custom" })}
                library={() => show({ mode: "build", tab: "library" })}
                onChange={change}
              />
              <div className="stack hqRail">
                {graph}
                <Bonus
                  view={current}
                  onChange={change}
                  locked={!!due}
                  show={trial}
                />
                <Balance
                  rows={[current]}
                  title="Daily balance"
                  choose={choose}
                />
                <button className="link hqMore" onClick={() => go(5)}>
                  <ChartNoAxesCombined size={16} />
                  Open analytics
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
          </>
        )}
      </div>
      {children}
      <Heatmap area={area} setArea={setArea} onDay={onDay} />
      {analytics && (
        <>
          <LevelChart />
          <Rank />
        </>
      )}
      {dialog?.mode === "build" && (
        <Builder
          area={area}
          initialTab={dialog.tab}
          quest={selected || null}
          close={close}
          onSave={(spec) => {
            const q = {
              ...spec,
              id: selected?.id || crypto.randomUUID(),
              start: selected?.start || today,
            };
            save(
              selected
                ? data.habits.map((h) => (h.id === q.id ? q : h))
                : [...data.habits, q],
              selected ? "Quest updated" : "Quest added",
            );
          }}
          onRemove={() =>
            save(
              data.habits.filter((q) => q.id !== selected.id),
              "Quest removed · History kept",
            )
          }
        />
      )}
      {dialog?.mode === "focus" && (
        <QuestDialog
          key={selected.id}
          quest={selected}
          next={open && open.id !== selected.id ? () => focus(open) : null}
          close={close}
          change={change}
          edit={edit}
        />
      )}
      {dialog?.mode === "rules" && (
        <Rules close={close} preview={() => show({ mode: "practice" })} />
      )}
      {["trial", "practice"].includes(dialog?.mode) && (
        <RuneTrial
          close={close}
          practice={dialog.mode === "practice"}
          onClear={() => {
            if (dialog.mode === "trial") {
              update({ trialCleared: today });
              toast("Trial cleared · Bonus unlocked");
            } else toast("Practice complete");
            close();
          }}
        />
      )}
      {dialog?.mode === "day" && (
        <Details day={dialog.day} area={area} close={close} />
      )}
    </>
  );
}
export function Tracker({ home, children }) {
  const { today } = useApp();
  return (
    <Hub home={home} key={today}>
      {children}
    </Hub>
  );
}
export function Analytics() {
  return <Hub analytics />;
}
