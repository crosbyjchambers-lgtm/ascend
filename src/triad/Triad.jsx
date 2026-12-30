import React, { useState } from "react";
import {
  ArrowRight,
  ArrowLeft,
  AudioLines,
  BookOpen,
  Bookmark,
  Check,
  ChevronDown,
  ChevronRight,
  ChessKnight,
  Crown,
  Drama,
  FlaskConical,
  Handshake,
  Layers,
  Play,
  RotateCcw,
  ShieldHalf,
  Shuffle,
  Search,
  Target,
} from "lucide-react";
import { Bar, External, useApp } from "../ui";
import { schedule } from "../model";
import {
  lessons,
  topics,
  units,
  deck,
  award,
  next,
  dueCards,
  mix,
  grade,
} from "./course";
import { labs } from "./training";
import { Lab } from "./Labs";
import "./triad.css";

const icons = [Crown, ChessKnight, Drama, ShieldHalf, AudioLines, Handshake];
const tabs = [
  ["Lessons", BookOpen],
  ["Labs", FlaskConical],
  ["Flashcards", Layers],
];
const count = (obj) => Object.values(obj || {}).filter(Boolean).length;
const top = () => window.scrollTo(0, 0);
function Select({ group, set }) {
  return (
    <select
      value={group}
      onChange={(e) => set(e.target.value)}
      aria-label="Topic"
    >
      <option value="all">All topics</option>
      {topics.map((t, i) => (
        <option key={t} value={i}>
          {t}
        </option>
      ))}
    </select>
  );
}
function Sources({ lesson }) {
  const list = units[lesson.index].sources;
  return (
    <details className="dtSources">
      <summary>Research &amp; limitations ({lesson.refs.length})</summary>
      {lesson.refs.map((i) => (
        <div key={i}>
          <External href={list[i].url}>{list[i].name}</External>
          <p>{list[i].note}</p>
        </div>
      ))}
    </details>
  );
}
function Lesson({ lesson, state, save, back, open, lab, practice, pass }) {
  const [show, reveal] = useState(false),
    [picked, pick] = useState(null);
  const [choices] = useState(() => mix([0, 1, 2]));
  const unit = units[lesson.index],
    id = lesson.id;
  const done = state.passed?.[id],
    saved = state.saved?.[id];
  const following = lessons[lessons.indexOf(lesson) + 1];
  return (
    <>
      <div className="row wrap">
        <button className="link" onClick={back}>
          <ArrowLeft size={16} /> All lessons
        </button>
        <button
          className="link right"
          aria-pressed={!!saved}
          onClick={() => save({ saved: { ...state.saved, [id]: !saved } })}
        >
          <Bookmark size={16} fill={saved ? "currentColor" : "none"} />
          {saved ? "Saved" : "Save lesson"}
        </button>
      </div>
      <div className="dtReading">
        <section className="panel stack reading dtText">
          <div className="row wrap">
            <b className="dtLabel">
              Lesson {id} · {unit.topic}
            </b>
            <small className="right">
              {done ? "Passed · XP earned" : "25 XP on first pass"}
            </small>
          </div>
          <h1>{lesson.title}</h1>
          <div className="dtNote stack">
            <strong>Predict the outcome</strong>
            <p>{lesson.hook}</p>
            {!show && (
              <button className="btn dtGold" onClick={() => reveal(true)}>
                Compare your thinking <ArrowRight />
              </button>
            )}
          </div>
          {show && (
            <>
              {lesson.body.split(/\n+/).map((p) => (
                <p key={p}>{p}</p>
              ))}
              <div className="dtPair">
                <div className="dtNote">
                  <strong>Possible advantage</strong>
                  <p>{lesson.appeal}</p>
                </div>
                <div className="dtNote">
                  <strong>The trade-off</strong>
                  <p>{lesson.cost}</p>
                </div>
              </div>
              <Sources lesson={lesson} />
              <div className="stack dtFoot">
                <b className="dtLabel">Make a decision</b>
                <h3>{lesson.scene}</h3>
                <div className="dtChoices">
                  {choices.map((n, i) => (
                    <button
                      key={n}
                      aria-pressed={n === picked}
                      className={
                        picked === n ? (n === 0 ? "dtHit" : "dtMiss") : ""
                      }
                      disabled={picked === 0}
                      onClick={() => {
                        pick(n);
                        if (n === 0) pass();
                      }}
                    >
                      <b>{String.fromCharCode(65 + i)}</b>
                      {lesson.options[n][0]}
                    </button>
                  ))}
                </div>
                {picked !== null && (
                  <div role="status" className="dtNote">
                    <strong>
                      {picked === 0
                        ? "Well reasoned."
                        : "Try another approach."}
                    </strong>{" "}
                    {lesson.options[picked][1]}
                  </div>
                )}
              </div>
              {picked === 0 && (
                <article className="dtTransfer">
                  <h3 className="row">
                    <Target size={18} />
                    Put it into practice
                  </h3>
                  <p>{lesson.skill}</p>
                </article>
              )}
              <div className="row wrap">
                <button className="btn" onClick={() => practice(unit.index)}>
                  <Layers />
                  Review cards
                </button>
                {lesson.position === 3 ? (
                  <button
                    className="btn dtGold right"
                    onClick={() => lab(unit.index)}
                  >
                    Open lab <FlaskConical />
                  </button>
                ) : (
                  <button
                    className="btn dtGold right"
                    onClick={() => open(following)}
                  >
                    Next lesson <ArrowRight />
                  </button>
                )}
              </div>
            </>
          )}
        </section>
        <div className="dtSidebar panel stack">
          <div>
            <span className="dtLabel">Unit 0{unit.index + 1}</span>
            <h3>{unit.title}</h3>
          </div>
          {unit.lessons.map((item) => (
            <button
              key={item.id}
              className="row"
              aria-current={lesson === item ? "step" : undefined}
              onClick={() => open(item)}
            >
              <span>
                {state.passed?.[item.id] ? <Check size={16} /> : item.id}
              </span>
              {item.title}
            </button>
          ))}
          <button className="row" onClick={() => lab(lesson.index)}>
            <FlaskConical size={16} />
            {labs[unit.index][0]}
          </button>
        </div>
      </div>
    </>
  );
}
function Cards({ group, set, state, save, today }) {
  const [queue, start] = useState(null),
    [face, flip] = useState(false),
    [total, size] = useState(0),
    [again, miss] = useState(0);
  const pool = deck.filter((c) => group === "all" || c.lesson.index === +group);
  const { due, fresh, ready } = dueCards(pool, state.cards, today);
  function begin(list) {
    size(list.length);
    start(list);
    miss(0);
    flip(false);
    top();
  }
  function mark(ok) {
    save({ cards: grade(state.cards, queue[0], ok, today) });
    if (!ok) miss(again + 1);
    start(queue.slice(1));
    flip(false);
  }
  const card = queue?.[0];
  if (card)
    return (
      <section className="panel stack reading dtCard" key={card.id}>
        <div className="row">
          <button className="link" onClick={() => start(null)}>
            End review
          </button>
          <small className="right">
            Card {total - queue.length + 1} of {total}
          </small>
        </div>
        <Bar pct={((total - queue.length) * 100) / total} />
        <b className="dtLabel">
          Lesson {card.lesson.id} · {units[card.lesson.index].topic}
        </b>
        <small>{card.lesson.title}</small>
        <h2>{card.q}</h2>
        {face ? (
          <>
            <p className="dtNote">{card.a}</p>
            <div className="row wrap">
              <button className="btn" onClick={() => mark(false)}>
                <RotateCcw />
                Again today
              </button>
              <button className="btn dtGold" onClick={() => mark(true)}>
                <Check />
                Got it · {schedule(state.cards?.[card.id], true, today).due}
              </button>
            </div>
          </>
        ) : (
          <button className="btn dtGold" onClick={() => flip(true)}>
            Reveal answer
          </button>
        )}
      </section>
    );
  return (
    <section className="reading stack panel">
      <h2>{queue ? "Round complete" : "Spaced practice"}</h2>
      {queue && (
        <p className="dtNote" role="status">
          You recalled {total - again} of {total}.{" "}
          {again
            ? again + " left for another try today."
            : "All cards in this round are scheduled."}
        </p>
      )}
      <p>
        Answer from memory before flipping. Cards you miss stay due today.
        Recall intervals grow from one day to 120 days.
      </p>
      <Select
        group={group}
        set={(g) => {
          start(null);
          set(g);
        }}
      />
      <div className="dtStats">
        {[
          [due.length, "Due now"],
          [fresh.length, "New"],
          [pool.length - due.length - fresh.length, "Scheduled"],
        ].map(([n, t]) => (
          <div key={t}>
            <h2>{n}</h2>
            {t}
          </div>
        ))}
      </div>
      <button
        className="btn dtGold"
        disabled={!ready.length}
        onClick={() => begin(ready)}
      >
        <Layers />
        {ready.length ? "Study next " + ready.length : "All caught up"}
      </button>
      <button className="btn" onClick={() => begin(mix(pool).slice(0, 12))}>
        <Shuffle />
        Shuffle this deck
      </button>
    </section>
  );
}
function Directory({ state, open, lab, search, find, mode, setMode }) {
  const [expanded, expand] = useState(
    () => lessons.find((l) => l.id === state.last)?.index ?? null,
  );
  const q = search.toLowerCase().trim(),
    filtered = q || mode !== "all";
  const results = units
    .map((u) => ({
      ...u,
      lessons: u.lessons.filter(
        (l) =>
          (mode === "all" ||
            (mode === "saved" ? state.saved?.[l.id] : !state.passed?.[l.id])) &&
          [u.topic, u.title, l.title, l.body, l.hook, l.skill]
            .join(" ")
            .toLowerCase()
            .includes(q),
      ),
    }))
    .filter((u) => u.lessons.length);
  return (
    <>
      <div className="row wrap dtTools">
        <h2>Learning path</h2>
        <div className="dtSearch row">
          <Search size={16} />
          <input
            type="search"
            value={search}
            onChange={(e) => find(e.target.value)}
            aria-label="Search lessons"
            placeholder="Search"
          />
        </div>
        <select
          value={mode}
          aria-label="Filter progress"
          onChange={(e) => setMode(e.target.value)}
        >
          <option value="all">All progress</option>
          <option value="open">Unfinished</option>
          <option value="saved">Saved</option>
        </select>
      </div>
      <div className="dtGrid">
        {results.map((u) => {
          const i = u.index,
            Icon = icons[i],
            n = units[i].lessons.filter((l) => state.passed?.[l.id]).length;
          const show = !!filtered || expanded === i;
          return (
            <section
              className={"panel dtUnit" + (show ? " dtExpanded" : "")}
              key={i}
            >
              <button
                className="stack"
                aria-expanded={show}
                disabled={!!filtered}
                onClick={() => expand(show ? null : i)}
              >
                <div className="row">
                  <span className="dtIcon">
                    <Icon />
                  </span>
                  <span className="dtLabel">Unit 0{i + 1}</span>
                  <small className="right">{n} / 4</small>
                  {!filtered && <ChevronDown size={17} />}
                </div>
                <h3>{u.topic}</h3>
                <p>{u.intro}</p>
                <Bar pct={n * 25} />
              </button>
              {show && (
                <div className="dtList">
                  {u.lessons.map((l) => (
                    <button className="row" key={l.id} onClick={() => open(l)}>
                      <span>
                        {state.passed?.[l.id] ? <Check size={16} /> : l.id}
                      </span>
                      {l.title}
                      {state.saved?.[l.id] && <Bookmark size={14} />}
                    </button>
                  ))}
                  <button className="row" onClick={() => lab(i)}>
                    <FlaskConical size={15} />
                    {labs[i][0]}
                  </button>
                </div>
              )}
            </section>
          );
        })}
      </div>
      {!results.length && (
        <div className="panel stack">
          <p>No lessons match these filters.</p>
          <button
            className="btn"
            onClick={() => {
              find("");
              setMode("all");
            }}
          >
            Clear filters
          </button>
        </div>
      )}
      <p className="dtScope">
        The Dark Triad describes three overlapping personality traits studied in
        research. These exercises test decisions in fictional situations. They
        can’t diagnose you or anyone else.
      </p>
    </>
  );
}
export function Triad() {
  const { data, update, toast, today } = useApp();
  const state = data.triad || {};
  const [tab, choose] = useState(0),
    [item, setItem] = useState(null),
    [group, set] = useState("all"),
    [search, find] = useState(""),
    [mode, setMode] = useState("all");
  const resume = next(state),
    n = count(state.passed),
    m = count(state.labs);
  function save(patch) {
    update((d) => ({ triad: { ...d.triad, ...patch } }));
  }
  function credit(kind, id) {
    if (state[kind]?.[id]) return;
    update((d) => ({ triad: award(d.triad || {}, kind, id, today) }));
    toast(kind === "labs" ? "Lab complete  +40 XP" : "Lesson passed  +25 XP");
  }
  function show(t, id = null) {
    choose(t);
    setItem(id);
    top();
  }
  function open(lesson) {
    save({ last: lesson.id });
    show(0, lesson);
  }
  const lab = (i) => show(1, i);
  const practice = (i) => {
    set(String(i));
    show(2);
  };
  const { due } = dueCards(deck, state.cards, today);
  const isHome = tab === 0 && item === null;
  return (
    <div className="triad stack">
      {isHome && (
        <section className="dtHero stack">
          <b className="row dtLabel">
            <Crown size={18} />
            Power &amp; charisma
          </b>
          <h1>Dark Triad</h1>
          <p>
            Study the psychology of power. Practice strategic thinking,
            composure and persuasive speaking.
          </p>
          <div className="row wrap dtActions">
            <button className="btn dtGold" onClick={() => open(resume)}>
              <Play />
              {n === lessons.length
                ? "Review course"
                : state.last
                  ? "Resume lesson"
                  : "Start learning"}
            </button>
            <button className="btn" onClick={() => lab(4)}>
              <AudioLines />
              Charisma lab
            </button>
          </div>
        </section>
      )}
      <div className="dtTabs row wrap">
        {tabs.map(([label, Icon], i) => (
          <button
            className="row"
            key={label}
            aria-label={label}
            aria-pressed={tab === i}
            onClick={() => show(i)}
          >
            <Icon size={17} />
            {label}
            {i === 2 && due.length > 0 && <span>{due.length}</span>}
          </button>
        ))}
        <small className="right">
          {n} / {lessons.length} lessons · {m} / 6 labs · {deck.length} cards
        </small>
      </div>
      {isHome ? (
        <Directory {...{ state, open, lab, search, find, mode, setMode }} />
      ) : tab === 0 ? (
        <Lesson
          key={item.id}
          {...{ state, save, open, lab, practice }}
          lesson={item}
          back={() => show(0)}
          pass={() => credit("passed", item.id)}
        />
      ) : tab === 2 ? (
        <Cards {...{ group, set, state, save, today }} />
      ) : item !== null ? (
        <Lab
          key={item}
          index={item}
          back={() => show(1)}
          complete={() => credit("labs", item)}
          done={state.labs?.[item]}
          open={open}
        />
      ) : (
        <>
          <h2>Practice labs</h2>
          <div className="dtGrid">
            {labs.map(([title, blurb], i) => {
              const Icon = icons[i];
              return (
                <button
                  className="panel stack dtLab"
                  key={i}
                  onClick={() => lab(i)}
                >
                  <div className="row">
                    <span className="dtIcon">
                      <Icon />
                    </span>
                    <span className="dtLabel">Lab 0{i + 1}</span>
                    <small className="right">
                      {state.labs?.[i] ? "Complete" : "+40 XP"}
                    </small>
                  </div>
                  <h3>{title}</h3>
                  <p>{blurb}</p>
                  <span className="link">
                    Open lab <ChevronRight size={16} />
                  </span>
                </button>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}
