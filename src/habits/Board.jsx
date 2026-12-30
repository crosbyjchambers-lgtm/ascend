import React, { useState, useEffect } from "react";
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
  Zap,
  ChevronRight,
  Info,
  Shield,
  Pause,
  Play,
  Focus,
  BookOpen,
  Swords,
  LockKeyhole,
  Hourglass,
  CheckCheck,
  ChartNoAxesCombined,
  X,
  RotateCcw,
  Clock3,
} from "lucide-react";
import { useApp, Bar, Modal } from "../ui";
import { nice, challenge } from "../model";
import {
  areas,
  groupOf,
  matches,
  target,
  when,
  frequency,
  amount,
  timeText,
  secondsToMidnight,
} from "./engine";

export const icons = [Footprints, Dumbbell, Brain, Sparkles, Droplets, Users];
const pct = (n, total) => (total ? Math.round((100 * n) / total) : 0);
function Clock() {
  const [seconds, set] = useState(() => secondsToMidnight(Date.now()));
  useEffect(() => {
    const id = setInterval(() => set(secondsToMidnight(Date.now())), 1000);
    return () => clearInterval(id);
  }, []);
  return (
    <span className="hqClock row">
      <Hourglass size={15} />
      {timeText(seconds)}
    </span>
  );
}
function Ring({ value, size = 42 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 44 44"
      className="hqRing"
      aria-hidden="true"
    >
      <circle
        cx="22"
        cy="22"
        r="18.5"
        fill="none"
        stroke="#ffffff18"
        strokeWidth="4"
      />
      <circle
        cx="22"
        cy="22"
        r="18.5"
        fill="none"
        pathLength="100"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="4"
        strokeDasharray={value + " 100"}
        transform="rotate(-90 22 22)"
      />
    </svg>
  );
}
export function Hunter({ home, view, focus, rules }) {
  const { st, data, go } = useApp();
  const cleared = view.planned && view.done === view.planned;
  return (
    <section className="hero hqHero">
      <div className="row rank">
        <span>
          <Shield size={15} fill="#ad85ff33" />
          {st.rank}-RANK
        </span>
        <b /> LEVEL {String(st.level).padStart(2, "0")}
      </div>
      <h1>
        {home ? (
          <>
            Welcome back, <em>{data.name}.</em>
          </>
        ) : (
          <>
            Habit <em>Tracker</em>
          </>
        )}
      </h1>
      <div className="xp">
        <div className="row">
          <Zap size={15} fill="currentColor" />
          <strong>{st.xp % 500}</strong> / 500 XP
          <small className="right">Level {st.level + 1}</small>
        </div>
        <Bar pct={(st.xp % 500) / 5} />
      </div>
      <div className="row wrap hqHeroBtns">
        {home ? (
          <button className="btn primary" onClick={() => go(1)}>
            <ScrollText />
            View daily quests
          </button>
        ) : (
          <button className="btn primary" onClick={() => go(5)}>
            <ChartNoAxesCombined />
            View analytics
          </button>
        )}
        {view.done < view.planned ? (
          <button className="btn hqFocusBtn" onClick={focus}>
            <Focus />
            Focus mode
          </button>
        ) : (
          <button className="btn hqFocusBtn" onClick={rules}>
            {cleared ? (
              <>
                <CheckCheck />
                Day cleared
              </>
            ) : (
              <>
                <Info />
                Quest rules
              </>
            )}
          </button>
        )}
      </div>
    </section>
  );
}
export function Areas({ view, area, choose }) {
  return (
    <div className="hqAreas" role="group" aria-label="Filter by life area">
      {areas.map(({ color, title }, i) => {
        const quests = view.quests.filter((q) => matches(q, i));
        const count = quests.filter((q) => view.completed.has(q.id)).length;
        return (
          <button
            className={"hqArea ha" + i}
            key={i}
            aria-pressed={area === i}
            onClick={() => choose(area === i ? -1 : i)}
            style={{ "--tone": color }}
          >
            <span className="hqArt" />
            <span className="hqName">{title}</span>
            <span className="hqCount">
              <strong>{count}</strong> / {quests.length} <span>quests</span>
            </span>
            <span className="hqSegments">
              {Array.from(
                { length: Math.min(quests.length, 12) || 1 },
                (_, n) => (
                  <i
                    key={n}
                    style={{
                      "--p":
                        quests.length > 12
                          ? pct(count, quests.length) + "%"
                          : n < count
                            ? "100%"
                            : "0%",
                    }}
                  />
                ),
              )}
            </span>
            <span className="hqXP">
              +{view.byArea[i]} XP <span>today</span>
            </span>
          </button>
        );
      })}
    </div>
  );
}
export function Recovery({ due, show }) {
  return (
    <section className="hqAlert panel row">
      <span className="hqSeal">
        <LockKeyhole size={22} />
      </span>
      <div>
        <b className="hqLabel">Recovery trial</b>
        <h2>Reopen the bonus gate</h2>
        <p>
          {due.missed} {due.missed === 1 ? "quest was" : "quests were"} left on{" "}
          {nice(due.day, { month: "short", day: "numeric" })}. Clear three rune
          sequences to unlock the daily bonus.
        </p>
      </div>
      <button className="btn right" onClick={show}>
        Start trial <ArrowRight />
      </button>
    </section>
  );
}
export function Rules({ close, preview }) {
  return (
    <Modal close={close} title="Daily quest rules">
      <div className="stack hqRules">
        <div>
          <strong>Reset at local midnight</strong>
          <p>
            Today’s scheduled quests are your daily plan. The clock shows how
            much time remains. A day with no scheduled quests is a rest day.
          </p>
        </div>
        <div>
          <strong>Missed a quest?</strong>
          <p>
            Starting from your first day on this version, an unfinished daily
            plan locks the next bonus until you clear a three-round rune trial.
            Missed days never stack up. Your saved XP, regular quests and study
            tools remain available.
          </p>
        </div>
        <div>
          <strong>XP and streaks</strong>
          <p>
            Finishing a quest awards its XP once. Partial progress counts toward
            the target. The optional bonus earns 50 XP and never affects your
            plan’s completion rate. Any finished quest keeps the daily streak
            going.
          </p>
        </div>
        <button className="btn" onClick={preview}>
          <Swords />
          Practice the rune trial
        </button>
      </div>
    </Modal>
  );
}
function QuestRow({ q, view, onChange, focus, edit, locked }) {
  const { data, today } = useApp();
  const Icon = icons[q.cat],
    a = areas[groupOf(q)],
    complete = view.completed.has(q.id),
    n = amount(data, today, q);
  const total = target(q);
  return (
    <div
      className={"hqTask row" + (complete ? " isDone" : "")}
      style={{ "--tone": a.color }}
    >
      <button
        className="hqCheck"
        role="checkbox"
        aria-label={q.title}
        aria-checked={complete}
        onClick={() => onChange(q, complete ? 0 : total)}
      >
        {complete && <Check size={15} strokeWidth={3} />}
      </button>
      <button
        className="hqTaskMain row"
        onClick={() => focus(q)}
        title="Open quest details"
      >
        <span className="hqSymbol">
          <Icon size={19} />
        </span>
        <span className="hqTaskText">
          <strong>{q.title}</strong>
          <small>
            {when(q)}
            {q.unit && q.unit !== "check"
              ? " · " + n + " / " + total + " " + q.unit
              : ""}
          </small>
          {total > 1 && <Bar pct={(100 * n) / total} />}
        </span>
      </button>
      {total > 1 && !complete && (
        <button
          className="hqPlus"
          aria-label={"Add one to " + q.title}
          onClick={() => onChange(q, n + 1)}
        >
          <Plus size={14} />
        </button>
      )}
      <b>+{q.xp} XP</b>
      {edit && !locked ? (
        <button
          className="icon"
          aria-label={"Edit " + q.title}
          onClick={() => edit(q)}
        >
          <Pencil size={15} />
        </button>
      ) : (
        <button
          className="icon"
          aria-label={"Details for " + q.title}
          onClick={() => focus(q)}
        >
          <ChevronRight size={17} />
        </button>
      )}
    </div>
  );
}
export function Bonus({ view, onChange, locked, show }) {
  const { today } = useApp();
  const q = view.completed.get("bonus") || challenge(today);
  const complete = view.completed.has("bonus");
  return (
    <section className="panel hqBonus">
      <div className="row">
        <span className="hqLabel row">
          <Swords size={17} /> Daily challenge
        </span>
        <strong className="right">+50 XP</strong>
      </div>
      <h3>{q.title}</h3>
      <p>{q.tip || areas[groupOf(q)].title}</p>
      <button
        className="btn"
        onClick={() => (locked ? show() : onChange(q, complete ? 0 : 1))}
      >
        {locked ? (
          <>
            <LockKeyhole />
            Unlock with rune trial
          </>
        ) : complete ? (
          <>
            <Check />
            Bonus claimed · Undo
          </>
        ) : (
          <>
            Complete challenge <ArrowRight />
          </>
        )}
      </button>
    </section>
  );
}
export function Board({
  view,
  area,
  clear,
  onChange,
  focus,
  edit,
  add,
  library,
  rules,
}) {
  const [remaining, limit] = useState(false);
  const { data } = useApp();
  const active = view.quests.filter(
    (q) => !remaining || !view.completed.has(q.id),
  );
  const later = data.habits.filter(
    (q) => matches(q, area) && !view.quests.some((a) => q.id === a.id),
  );
  return (
    <section className="hqBoard panel">
      <div className="row hqBoardTitle">
        <div className="hqMeter">
          <Ring value={pct(view.done, view.planned)} size={46} />
          <ScrollText size={19} />
        </div>
        <div>
          <h2>Daily quests</h2>
          <small>
            {view.done} of {view.planned} complete
          </small>
        </div>
        <button className="btn right" onClick={add}>
          <Plus />
          Add quest
        </button>
      </div>
      <div className="row hqTools wrap">
        <button className="link" onClick={library}>
          <BookOpen size={16} />
          Quest library
        </button>
        <button
          className="hqOpen right"
          aria-pressed={remaining}
          onClick={() => limit(!remaining)}
        >
          {remaining ? "Show all" : "Unfinished"}
        </button>
      </div>
      {area !== -1 && (
        <button className="row hqFilter" onClick={clear}>
          {areas[area].title} <X size={14} />
        </button>
      )}
      {active.map((q) => (
        <QuestRow
          key={q.id}
          {...{ q, view, onChange, focus, edit }}
          locked={!data.habits.some((h) => h.id === q.id)}
        />
      ))}
      {!active.length && (
        <div className="stack hqEmpty">
          {view.planned ? (
            <>
              <CheckCheck />
              <strong>All scheduled quests complete</strong>
              <button className="link" onClick={() => limit(false)}>
                Review completed quests
              </button>
            </>
          ) : (
            <>
              <strong>Nothing scheduled here today.</strong>
              <button className="link" onClick={library}>
                Browse the quest library
              </button>
            </>
          )}
        </div>
      )}
      {!!later.length && (
        <details className="hqLater">
          <summary>Scheduled for other days ({later.length})</summary>
          {later.map((q) => (
            <button className="row" key={q.id} onClick={() => edit(q)}>
              {q.title}
              <small className="right">{frequency(q)}</small>
              <Pencil size={15} />
            </button>
          ))}
        </details>
      )}
      <div className="hqBottom row wrap">
        <button className="link" onClick={rules}>
          <Info size={15} />
          Quest rules
        </button>
        <span className="right row">
          <Zap size={14} />
          {view.xp} XP today
        </span>
      </div>
    </section>
  );
}
export function QuestDialog({ quest: q, next, close, edit, change }) {
  const { data, today } = useApp();
  const n = amount(data, today, q),
    total = target(q),
    done = n >= total;
  const [value, set] = useState(String(n)),
    [started, run] = useState(null),
    [elapsed, elapsedSet] = useState(0);
  const [now, tick] = useState(Date.now);
  const seconds = Math.floor((elapsed + (started ? now - started : 0)) / 1000);
  useEffect(() => {
    if (!started) return;
    const id = setInterval(() => tick(Date.now()), 250);
    return () => clearInterval(id);
  }, [started]);
  const a = areas[groupOf(q)];
  function pause() {
    if (started) {
      elapsedSet(elapsed + Date.now() - started);
      run(null);
    } else {
      const t = Date.now();
      tick(t);
      run(t);
    }
  }
  function log(x) {
    change(q, x);
    set(String(x));
    run(null);
    elapsedSet(0);
  }
  const timeQuest = q.unit === "min";
  return (
    <Modal title="Focus mode" close={close}>
      <div className="stack hqDialog" style={{ "--tone": a.color }}>
        <div className={"hqFocusArt ha" + groupOf(q)}>
          <span className="hqArt" />
          <b className="hqLabel">{a.title}</b>
          <h2>{q.title}</h2>
        </div>
        <div className="row wrap">
          <small>
            {frequency(q)} · {when(q)}
          </small>
          <strong className="right">+{q.xp} XP</strong>
        </div>
        {q.tip && <p>{q.tip}</p>}
        {done ? (
          <div className="row hqSuccess">
            <CheckCheck />
            Quest complete
          </div>
        ) : (
          <>
            {total > 1 && (
              <div className="stack">
                <div>
                  <strong>
                    {n} of {total} {q.unit}
                  </strong>
                  <Bar pct={(100 * n) / total} />
                </div>
                <form
                  className="row"
                  onSubmit={(e) => {
                    e.preventDefault();
                    log(+value);
                  }}
                >
                  <input
                    type="number"
                    aria-label="Progress amount"
                    required
                    min="0"
                    max={total}
                    value={value}
                    onChange={(e) => set(e.target.value)}
                  />
                  <button className="btn" disabled={+value === n}>
                    Save progress
                  </button>
                </form>
              </div>
            )}
            <div className="hqStopwatch stack">
              <div className="row">
                <Clock3 size={17} />
                <strong>{timeText(seconds)}</strong>
                <button className="btn right" onClick={pause}>
                  {started ? <Pause /> : <Play />}
                  {started ? "Pause" : seconds ? "Resume" : "Start timer"}
                </button>
              </div>
              {timeQuest && seconds >= 60 ? (
                <button
                  className="link"
                  onClick={() =>
                    log(Math.min(total, n + Math.floor(seconds / 60)))
                  }
                >
                  Log {Math.min(total - n, Math.floor(seconds / 60))} min
                </button>
              ) : (
                <small>
                  Optional timer ·{" "}
                  {timeQuest
                    ? "Log full minutes before closing."
                    : "Closing this view resets the timer."}
                </small>
              )}
            </div>
          </>
        )}
        <button
          className="btn primary"
          onClick={() => (done ? (next ? next() : close()) : log(total))}
        >
          {done ? (next ? "Next quest" : "Done") : "Complete quest"}
          {done ? <ArrowRight /> : <Check />}
        </button>
        <div className="row">
          {edit && (
            <button className="link" onClick={() => edit(q)}>
              <Pencil size={15} />
              Edit quest
            </button>
          )}
          {done && (
            <button className="link right" onClick={() => log(0)}>
              <RotateCcw size={15} />
              Undo completion
            </button>
          )}
        </div>
      </div>
    </Modal>
  );
}
export function Control({ area, clear, rules, analytics }) {
  const { go } = useApp();
  return (
    <div className="row wrap hqControl">
      <h2>{analytics ? "Quest analytics" : "Today’s plan"}</h2>
      {area !== -1 && (
        <button className="link" onClick={clear}>
          Clear filter <X size={15} />
        </button>
      )}
      {analytics ? (
        <button className="link right" onClick={() => go(1)}>
          Daily quests <ArrowRight size={16} />
        </button>
      ) : (
        <button className="hqDeadline row right" onClick={rules}>
          <span>Resets in</span>
          <Clock />
          <Info size={15} />
        </button>
      )}
    </div>
  );
}
