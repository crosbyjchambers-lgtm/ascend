import React, { useState } from "react";
import {
  Bookmark,
  BookOpen,
  Brain,
  Check,
  ChevronDown,
  CircleCheck,
  Layers,
  LibraryBig,
  MessagesSquare,
  Play,
  Search,
  ShieldCheck,
  UsersRound,
  ClipboardCheck,
} from "lucide-react";
import { Bar, External, useApp } from "../ui";
import { schedule } from "../model";
import {
  deck,
  lessons,
  makeRound,
  methods,
  nextLesson,
  pad,
  recordAnswer,
  reviews,
  shuffle,
  sources,
  tracks,
  units,
} from "./course";
import "./study.css";

const tabs = [
  ["Lessons", BookOpen],
  ["Flashcards", Layers],
  ["Scenario cards", MessagesSquare],
  ["Methods", Brain],
  ["Checkpoint", ClipboardCheck],
  ["Sources", LibraryBig],
];
const names = [
  "Inner voice",
  "Other perspective",
  "Wider context",
  "Supervision",
];
const count = (obj) => Object.values(obj || {}).filter(Boolean).length;
const top = () => window.scrollTo(0, 0);
function useStudy() {
  const { data, update, toast, today } = useApp();
  const state = data.psych || {};
  function save(change) {
    update((d) => {
      const old = d.psych || {};
      return {
        psych: {
          ...old,
          ...(typeof change === "function" ? change(old) : change),
        },
      };
    });
  }
  function mark(section, id, correct) {
    save((s) => recordAnswer(s, section, id, correct, today));
    if (correct && !state[section]?.[id])
      toast(
        section === "cases"
          ? "Scenario passed  +10 XP"
          : "Knowledge check passed  +25 XP",
      );
  }
  return { state, save, mark, today };
}
function Source({ item }) {
  return (
    <div className="psSource">
      <External href={item.url}>{item.name}</External>
      <p>{item.note}</p>
    </div>
  );
}
function Citations({ items }) {
  return (
    <details className="psMore">
      <summary>Evidence & further reading ({items.length})</summary>
      {items.map((s) => (
        <Source key={s.url} item={s} />
      ))}
    </details>
  );
}
function Answer({ check, scenario, onAnswer, locked = false }) {
  const [order] = useState(() => shuffle([0, 1, 2]));
  const [picked, pick] = useState(null);
  const answers = scenario
    ? scenario.options.map((o) => o[0])
    : check.slice(1, 4);
  const freeze = picked !== null && (locked || picked === 0);
  return (
    <div className="psAnswer stack">
      {!scenario && <h3>{check[0]}</h3>}
      {order.map((index, i) => (
        <button
          key={index}
          disabled={freeze}
          className={
            "psOption " +
            (picked === index
              ? index === 0
                ? "hit"
                : "miss"
              : freeze && index === 0
                ? "hit"
                : "")
          }
          onClick={() => {
            pick(index);
            onAnswer(index === 0);
          }}
        >
          <span>{String.fromCharCode(65 + i)}</span>
          {answers[index]}
        </button>
      ))}
      {picked !== null && (
        <div className="psFeedback" role="status">
          <strong>
            {picked === 0
              ? "Good choice."
              : locked
                ? "Review this choice."
                : "Consider another response."}
          </strong>{" "}
          {scenario ? scenario.options[picked][1] : check[4]}
        </div>
      )}
    </div>
  );
}
function Perspectives({ scenario }) {
  const [index, see] = useState(0);
  return (
    <div className="psLens stack">
      <div className="row">
        <UsersRound size={18} />
        <h3>Four perspectives</h3>
      </div>
      <p>
        These imagined possibilities add details beyond the case. Check them
        with the person before drawing conclusions.
      </p>
      <div className="row wrap psChoices">
        {names.map((name, i) => (
          <button key={name} aria-pressed={index === i} onClick={() => see(i)}>
            {name}
          </button>
        ))}
      </div>
      <div className={"psVoice " + (!index ? "quoted" : "")} aria-live="polite">
        {index === 0 ? "“" + scenario.lenses[0] + "”" : scenario.lenses[index]}
      </div>
    </div>
  );
}
function Debrief({ scenario }) {
  return (
    <article className="psDebrief">
      <h3>Case debrief</h3>
      <p>{scenario.debrief}</p>
      <details>
        <summary>Compare all three responses</summary>
        {scenario.options.map(([answer, why], i) => (
          <div key={answer}>
            <strong>
              {!i ? "Best supported · " : ""}
              {answer}
            </strong>
            <p>{why}</p>
          </div>
        ))}
      </details>
    </article>
  );
}
function Lesson({ item, caseMode, open, back }) {
  const { state, save, mark } = useStudy();
  const { id, title, body, scenario, practice, unit, quiz } = item;
  const [passed, set] = useState(false);
  const section = caseMode ? "cases" : "passed";
  const done = state[section]?.[id];
  const saved = state.saved?.[id];
  const next = lessons[lessons.indexOf(item) + 1];
  return (
    <div className="stack reading psRead">
      <div className="row wrap">
        <button className="link" onClick={back}>
          {caseMode ? "All scenario cards" : "Learning path"}
        </button>
        <button
          className="link right"
          aria-pressed={!!saved}
          onClick={() => save((s) => ({ saved: { ...s.saved, [id]: !saved } }))}
        >
          <Bookmark fill={saved ? "currentColor" : "none"} size={16} />
          {saved ? "Saved" : "Save lesson"}
        </button>
      </div>
      <section className="panel stack">
        <small className="psLabel">
          {caseMode ? "Fictional case" : "Lesson"} {id} ·{" "}
          {units[unit - 1].title}
        </small>
        <h1>{caseMode ? scenario.title : title}</h1>
        {caseMode ? (
          <>
            <p>{scenario.scene}</p>
            <Perspectives scenario={scenario} />
          </>
        ) : (
          <>
            <p>{body}</p>
            <article className="psDebrief">
              <h3>Try it yourself</h3>
              <p>{practice}</p>
            </article>
          </>
        )}
        <div className="row wrap">
          <strong>{caseMode ? "Choose a response" : "Knowledge check"}</strong>
          <small className="right">
            {done
              ? "Passed · XP earned"
              : (caseMode ? "10" : "25") + " XP on first pass"}
          </small>
        </div>
        <Answer
          check={quiz}
          scenario={caseMode ? scenario : null}
          onAnswer={(correct) => {
            mark(section, id, correct);
            set(correct);
          }}
        />
        {caseMode && passed && <Debrief scenario={scenario} />}
        <Citations items={item.sources} />
        <div className="row wrap">
          <button
            className={"btn " + (!caseMode && done ? "psPrimary" : "")}
            onClick={() => open(item, !caseMode)}
          >
            {caseMode ? <BookOpen /> : <MessagesSquare />}
            {caseMode ? "Read lesson" : "Practice this case"}
          </button>
          {next ? (
            <button
              className={"btn right " + (caseMode && done ? "psPrimary" : "")}
              onClick={() => open(next, caseMode)}
            >
              {caseMode ? "Next case" : "Next lesson"}
            </button>
          ) : (
            <button className="link right" onClick={back}>
              Back to list
            </button>
          )}
        </div>
      </section>
    </div>
  );
}
function TopicSelect({ value, set }) {
  return (
    <select
      aria-label="Filter by topic"
      value={value}
      onChange={(e) => set(e.target.value)}
    >
      {["All topics", ...tracks].map((t) => (
        <option key={t}>{t}</option>
      ))}
    </select>
  );
}
function Path({
  caseMode,
  open,
  tab,
  topic,
  setTopic,
  search,
  find,
  expanded,
  expand,
  mode,
  setMode,
}) {
  const { state, today } = useStudy();
  const section = caseMode ? "cases" : "passed";
  const completed = state[section] || {};
  const { due, fresh } = reviews(deck, state.reviews || {}, today);
  const term = search.trim().toLowerCase();
  const filter = mode !== "All" || term;
  const inScope = (u) => topic === "All topics" || u.track === topic;
  const filtered = units
    .filter(inScope)
    .map((u) => ({
      ...u,
      lessons: u.lessons.filter((l) => {
        const status =
          mode === "All" ||
          (mode === "Saved" && state.saved?.[l.id]) ||
          (mode === "Open" && !completed[l.id]) ||
          (mode === "Retry" && state.missed?.[section + "-" + l.id]);
        return (
          status &&
          [
            u.title,
            l.title,
            l.scenario.title,
            caseMode ? l.scenario.scene : l.body,
            ...l.sources.map((s) => s.name),
          ]
            .join(" ")
            .toLowerCase()
            .includes(term)
        );
      }),
    }))
    .filter((u) => u.lessons.length);
  const available = filtered.flatMap((u) => u.lessons);
  const pick =
    available.find((l) => l.id === state.lastCase && !state.cases?.[l.id]) ||
    available.find((l) => !state.cases?.[l.id]) ||
    available[0];
  return (
    <>
      <div className="psFilters row wrap">
        <h2>{caseMode ? "Scenario cards" : "Learning path"}</h2>
        <div className="row psSearch">
          <Search size={16} />
          <input
            aria-label="Search course"
            type="search"
            placeholder={caseMode ? "Search scenarios" : "Search lessons"}
            value={search}
            onChange={(e) => find(e.target.value)}
          />
        </div>
        <TopicSelect value={topic} set={setTopic} />
        <select
          aria-label="Filter by progress"
          value={mode}
          onChange={(e) => setMode(e.target.value)}
        >
          {Object.entries({
            All: "All progress",
            Open: "Unfinished",
            Saved: "Saved lessons",
            Retry: "Try again",
          }).map(([k, v]) => (
            <option key={k} value={k}>
              {v}
            </option>
          ))}
        </select>
      </div>
      <div className="psGrid">
        <div className="psUnits stack">
          {filtered.map((u) => {
            const isOpen = !!filter || expanded === u.id;
            const n = units[u.id - 1].lessons.filter(
              (l) => completed[l.id],
            ).length;
            return (
              <section
                className={"psUnit panel " + (isOpen ? "expanded" : "")}
                key={u.id}
              >
                <button
                  className="psUnitHead row"
                  aria-expanded={isOpen}
                  disabled={!!filter}
                  onClick={() => {
                    expand(isOpen ? 0 : u.id);
                  }}
                >
                  <span className="psNumber">
                    {n === 4 ? <Check /> : pad(u.id)}
                  </span>
                  <div>
                    <small>{u.track}</small>
                    <h3>{u.title}</h3>
                  </div>
                  <small className="right">{n}/4</small>
                  {!filter && <ChevronDown size={17} />}
                </button>
                {isOpen && (
                  <div className="psList">
                    <p>{u.aim}</p>
                    {u.lessons.map((l) => (
                      <button
                        className="row"
                        key={l.id}
                        onClick={() => open(l, caseMode)}
                      >
                        <span>
                          {completed[l.id] ? <CircleCheck size={18} /> : l.id}
                        </span>
                        {caseMode ? l.scenario.title : l.title}
                        {state.saved?.[l.id] && <Bookmark size={14} />}
                        <small className="right">
                          {completed[l.id]
                            ? "Review"
                            : caseMode
                              ? "Case"
                              : "+25 XP"}
                        </small>
                      </button>
                    ))}
                  </div>
                )}
              </section>
            );
          })}
          {!filtered.length && (
            <section className="panel stack">
              <h3>No matches yet</h3>
              <p>Try a different topic, search or progress filter.</p>
              <button
                className="btn"
                onClick={() => {
                  find("");
                  setMode("All");
                  setTopic("All topics");
                }}
              >
                Clear filters
              </button>
            </section>
          )}
        </div>
        <div className="stack psSide">
          <section className="panel stack">
            <h3>Study session</h3>
            <button onClick={() => tab("Flashcards")} className="row">
              <Layers />
              <div>
                Flashcards
                <small>
                  {due.length} due · {fresh.length} new
                </small>
              </div>
            </button>
            {pick && (
              <button onClick={() => open(pick, true)} className="row">
                <MessagesSquare />
                <div>
                  Practice a case<small>{pick.scenario.title}</small>
                </div>
              </button>
            )}
            <button onClick={() => tab("Methods")} className="row">
              <Brain />
              <div>
                Worked examples
                <small>
                  {count(state.methods)} of {methods.length} methods passed
                </small>
              </div>
            </button>
          </section>
          <article className="panel stack">
            <h3 className="row">
              <ShieldCheck size={18} />
              Study boundaries
            </h3>
            <p>
              “Dark psychology” is a broad popular term. The course examines
              evidence about influence, coercion and harm. It cannot diagnose
              anyone.
            </p>
            <p>
              All scenarios are fictional. For real care, follow a qualified
              supervisor’s guidance and local safeguarding procedures. Keep
              patient details out of Ascend.
            </p>
          </article>
        </div>
      </div>
    </>
  );
}
function Cards() {
  const { state, save, today } = useStudy();
  const [group, choose] = useState("All units"),
    [queue, set] = useState(null),
    [face, flip] = useState(false);
  const pool = deck.filter(
    (c) => group === "All units" || c.lesson.unit === +group,
  );
  const records = state.reviews || {};
  const { due, fresh, queue: upcoming } = reviews(pool, records, today);
  const card = queue?.[0];
  function grade(ok) {
    save((s) => ({
      reviews: {
        ...s.reviews,
        [card.id]: schedule(s.reviews?.[card.id], ok, today),
      },
    }));
    set(queue.slice(1));
    flip(false);
  }
  if (card)
    return (
      <section className="reading panel psFlash stack">
        <div className="row">
          <button
            className="link"
            onClick={() => {
              set(null);
              flip(false);
            }}
          >
            End review
          </button>
          <small className="right">{queue.length} remaining</small>
        </div>
        <small>{card.lesson.title}</small>
        <h2>{card.front}</h2>
        {face ? (
          <>
            <article>
              <p>{card.back}</p>
            </article>
            <div className="row wrap">
              <button className="btn" onClick={() => grade(false)}>
                Review again today
              </button>
              <button className="btn psPrimary" onClick={() => grade(true)}>
                Got it · {schedule(records[card.id], true, today).due}
              </button>
            </div>
          </>
        ) : (
          <button className="btn psPrimary" onClick={() => flip(true)}>
            Reveal answer
          </button>
        )}
      </section>
    );
  return (
    <section className="reading panel stack">
      <h2>{queue ? "Round complete" : "Spaced practice"}</h2>
      <p>
        Answer from memory before revealing each card. Missed cards stay due
        today. Correct answers return after 1, 3, 7, 14, 30, 60 and 120 days.
      </p>
      <select
        value={group}
        aria-label="Flashcard deck"
        onChange={(e) => choose(e.target.value)}
      >
        <option>All units</option>
        {units.map((u) => (
          <option key={u.id} value={u.id}>
            {pad(u.id)} · {u.title}
          </option>
        ))}
      </select>
      <div className="psTotals">
        {[
          ["Due", due.length],
          ["New", fresh.length],
          ["Scheduled", pool.length - fresh.length - due.length],
        ].map(([label, n]) => (
          <div key={label}>
            <h2>{n}</h2>
            <small>{label}</small>
          </div>
        ))}
      </div>
      <button
        className="btn psPrimary"
        disabled={!upcoming.length}
        onClick={() => set(upcoming)}
      >
        {upcoming.length ? "Study next " + upcoming.length : "All caught up"}
      </button>
      <button className="btn" onClick={() => set(shuffle(pool).slice(0, 10))}>
        Shuffle this deck
      </button>
    </section>
  );
}
function MethodList() {
  const { mark, state } = useStudy();
  const [idx, select] = useState(null);
  const m = methods[idx];
  if (!m)
    return (
      <div className="stack">
        <h2>Methods in practice</h2>
        <p>
          These frameworks help organize questions and compare explanations.
          They cannot reveal a person’s hidden motives or guarantee change. Work
          through fictional cases before checking the suggested reasoning.
        </p>
        <div className="psMethods">
          {methods.map((item, i) => (
            <button
              className="panel stack"
              key={item.title}
              onClick={() => {
                select(i);
                top();
              }}
            >
              <span className="psLabel">
                {state.methods?.[i] ? "Passed" : item.steps.length + " steps"}
              </span>
              <h2>{item.title}</h2>
              <p>{item.concept}</p>
              <span className="link">Open example</span>
            </button>
          ))}
        </div>
      </div>
    );
  return (
    <section className="reading stack panel">
      <button className="link" onClick={() => select(null)}>
        All methods
      </button>
      <h2>{m.title}</h2>
      <p>{m.concept}</p>
      <article className="psDebrief">
        <h3>Fictional case</h3>
        <p>{m.situation}</p>
      </article>
      <strong>Predict each step before opening it.</strong>
      {m.steps.map(([q, a], i) => (
        <details key={q} className="psMore">
          <summary>
            {i + 1}. {q}
          </summary>
          <p>{a}</p>
        </details>
      ))}
      <h3>Where the method stops</h3>
      <p>{m.limits}</p>
      <Answer check={m.check} onAnswer={(ok) => mark("methods", idx, ok)} />
      <Source item={m.source} />
      <button
        className="btn"
        onClick={() => {
          select(null);
          top();
        }}
      >
        All methods
      </button>
    </section>
  );
}
function Checkpoint({ open }) {
  const { state, save, today } = useStudy();
  const [round, start] = useState([]),
    [results, record] = useState([]),
    [show, set] = useState(false);
  const current = round[results.length],
    missed = results.filter((q) => !q.ok);
  const begin = (q) => {
    start(q);
    record([]);
    set(false);
    top();
  };
  if (!round.length)
    return (
      <section className="panel stack reading">
        <h2>Mixed checkpoint</h2>
        <p>
          Try four concept questions and four scenarios without hints. Answers
          lock on the first choice. Review the reasoning after each one and
          revisit the cases you missed.
        </p>
        <p>
          Scores reflect practice on these examples only. They do not assess
          clinical competence.
        </p>
        {state.score && (
          <strong>
            Last full round · {state.score.n}/8 on {state.score.day}
          </strong>
        )}
        <button className="btn psPrimary" onClick={() => begin(makeRound())}>
          Start checkpoint
        </button>
      </section>
    );
  if (!current)
    return (
      <section className="panel stack reading">
        <h2>
          {results.length - missed.length} of {results.length} correct
        </h2>
        <p>
          {missed.length
            ? "Revisit the material, then try the missed items again."
            : "All correct in this round."}
        </p>
        {missed.map(({ lesson, caseMode }) => (
          <button
            className="btn"
            key={lesson.id}
            onClick={() => open(lesson, caseMode)}
          >
            Review · {caseMode ? lesson.scenario.title : lesson.title}
          </button>
        ))}
        {!!missed.length && (
          <button className="btn psPrimary" onClick={() => begin(missed)}>
            Retry missed items
          </button>
        )}
        <button className="btn" onClick={() => begin(makeRound())}>
          Start a new round
        </button>
      </section>
    );
  const { lesson, caseMode } = current;
  return (
    <section className="panel stack reading">
      <small className="psLabel">
        {caseMode ? "Fictional case" : "Concept"} · {results.length + 1} of{" "}
        {round.length}
      </small>
      {caseMode && <p>{lesson.scenario.scene}</p>}
      <Answer
        key={results.length}
        check={lesson.quiz}
        scenario={caseMode ? lesson.scenario : null}
        locked
        onAnswer={(ok) => set({ ok })}
      />
      {show && (
        <>
          {caseMode && <Debrief scenario={lesson.scenario} />}
          <button
            className="btn psPrimary"
            onClick={() => {
              const next = [...results, { ...current, ok: show.ok }];
              if (next.length === 8)
                save({
                  score: { n: next.filter((x) => x.ok).length, day: today },
                });
              record(next);
              set(false);
              top();
            }}
          >
            {results.length === round.length - 1
              ? "View results"
              : "Next question"}
          </button>
        </>
      )}
    </section>
  );
}
function Bibliography() {
  const [term, find] = useState("");
  const items = sources.filter((s) =>
    (s.name + " " + s.note).toLowerCase().includes(term.toLowerCase()),
  );
  return (
    <section className="panel stack reading">
      <h2>Research & guidance</h2>
      <p>
        {sources.length} sources, including research papers, reviews, patient
        advocacy resources and clinical guidance. Follow the source for its
        population and limitations. Some articles require a subscription.
      </p>
      <input
        type="search"
        aria-label="Find source"
        value={term}
        placeholder="Search authors or topics"
        onChange={(e) => find(e.target.value)}
      />
      {items.map((s) => (
        <Source key={s.url} item={s} />
      ))}
      {!items.length && <p>No sources match.</p>}
    </section>
  );
}
export function Study() {
  const { go } = useApp(),
    { state, save } = useStudy();
  const next = nextLesson(state);
  const [tab, select] = useState("Lessons"),
    [item, show] = useState(null),
    [expanded, expand] = useState(next.unit),
    [topic, filter] = useState("All topics"),
    [search, find] = useState(""),
    [mode, setMode] = useState("All");
  function setTab(t) {
    show(null);
    select(t);
    top();
    filter("All topics");
    find("");
    setMode("All");
  }
  function setTopic(t) {
    filter(t);
    expand(units.find((u) => u.track === t)?.id || next.unit);
  }
  function patientCases() {
    setTab("Scenario cards");
    setTopic("Patient perspectives");
  }
  function open(lesson, caseMode = false) {
    const target = caseMode ? "Scenario cards" : "Lessons";
    if (tab !== target) {
      select(target);
      find("");
      setMode("All");
    }
    if (topic !== units[lesson.unit - 1].track) filter("All topics");
    show(lesson);
    top();
    expand(lesson.unit);
    save({ [caseMode ? "lastCase" : "last"]: lesson.id });
  }
  const n = count(state.passed);
  const caseMode = tab === "Scenario cards";
  return (
    <div className="psych stack">
      {!item && tab === "Lessons" ? (
        <section className="psHero stack">
          <div className="row psLabel">
            <button onClick={() => go(3)}>Mind Lab</button>
            <span>/</span>Dark psychology
          </div>
          <h1>Psychology Study</h1>
          <p>
            Recognize pressure, explore different perspectives and practice
            responding with care.
          </p>
          <div className="psProgress">
            <div className="row">
              <small>
                {n} / {lessons.length} lessons
              </small>
              <small className="right">
                {count(state.cases)} / {lessons.length} cases
              </small>
            </div>
            <Bar pct={(n * 100) / lessons.length} />
          </div>
          <div className="row wrap psActions">
            <button className="btn psPrimary" onClick={() => open(next)}>
              <Play />
              {n === lessons.length
                ? "Review course"
                : state.last || n
                  ? "Resume lesson"
                  : "Start learning"}
            </button>
            <button className="btn" onClick={patientCases}>
              <UsersRound />
              Patient cases
            </button>
          </div>
        </section>
      ) : (
        <div className="row psLabel">
          <button onClick={() => go(3)}>Mind Lab</button>
          <span>/</span>
          <button onClick={() => setTab("Lessons")}>Psychology Study</button>
        </div>
      )}
      <div className="psTabs row wrap">
        {tabs.map(([label, I]) => (
          <button
            className="row"
            key={label}
            aria-pressed={tab === label}
            onClick={() => setTab(label)}
          >
            <I size={16} />
            {label}
          </button>
        ))}
      </div>
      {item ? (
        <Lesson
          key={tab + item.id}
          item={item}
          caseMode={caseMode}
          open={open}
          back={() => {
            show(null);
            top();
          }}
        />
      ) : tab === "Flashcards" ? (
        <Cards />
      ) : tab === "Sources" ? (
        <Bibliography />
      ) : tab === "Methods" ? (
        <MethodList />
      ) : tab === "Checkpoint" ? (
        <Checkpoint open={open} />
      ) : (
        <Path
          caseMode={caseMode}
          open={open}
          tab={setTab}
          topic={topic}
          setTopic={setTopic}
          search={search}
          find={find}
          expanded={expanded}
          expand={expand}
          mode={mode}
          setMode={setMode}
        />
      )}
    </div>
  );
}
