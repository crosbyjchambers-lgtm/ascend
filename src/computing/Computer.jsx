import React, { useState } from "react";
import {
  Cpu,
  Check,
  ChevronDown,
  BookOpen,
  Layers,
  FlaskConical,
  GraduationCap,
  Folder,
  Download,
  Play,
  Lightbulb,
} from "lucide-react";
import { Bar, useApp, External, download } from "../ui";
import { schedule } from "../model";
import { studio } from "./studio";
import { Labs, Python } from "./Labs";
import { parseCourse, tracks, deck } from "./engine";
import raw from "./path.txt?raw";
import links from "./links.json";
import "./computer.css";
const units = parseCourse(raw, links);
const lessons = units.flatMap((u) => u.lessons);
const cards = deck(lessons);
const tabs = [
  ["Course", BookOpen],
  ["Flashcards", Layers],
  ["Labs", FlaskConical],
  ["Projects", Folder],
  ["Sources", GraduationCap],
];
const number = (n) => String(n).padStart(2, "0");
function useTraining() {
  const { data, update, today, toast } = useApp();
  const {
    done = {},
    reviews = {},
    notes = {},
    projects = {},
    last,
  } = data.computing || {};
  function patch(section, id, value) {
    update((d) => ({
      computing: {
        ...d.computing,
        [section]: { ...d.computing?.[section], [id]: value },
      },
    }));
  }
  return { today, toast, done, reviews, notes, projects, last, patch };
}
function Notes({ id }) {
  const { notes, patch } = useTraining();
  return (
    <label>
      Notebook
      <textarea
        value={notes[id] || ""}
        rows={4}
        maxLength={5000}
        placeholder="Explain what you learned, paste code, or record a result…"
        onChange={(e) => patch("notes", id, e.target.value)}
      />
      <small>
        Saved automatically in this browser, without encryption. Included in
        Settings backups.
      </small>
    </label>
  );
}
function Reference({ unit }) {
  return <External href={unit.url}>{unit.teacher}</External>;
}
function Lesson({ l, go, open, project }) {
  const { done, patch, toast, today } = useTraining();
  const [answers] = useState(() =>
    [l.right, l.wrong, l.other]
      .map((x) => [Math.random(), x])
      .sort((a, b) => a[0] - b[0])
      .map((x) => x[1]),
  );
  const [answer, set] = useState(null);
  const unit = units[l.unit - 1],
    next = lessons[lessons.indexOf(l) + 1];
  const lab =
    l.unit === 2
      ? "Binary"
      : [8, 9, 10].includes(l.unit)
        ? "Circuit"
        : l.unit >= 17
          ? "Quantum"
          : null;
  return (
    <div className="reading stack">
      <div className="row wrap">
        <button className="link" onClick={() => go("Course")}>
          Course outline
        </button>
        <small className="right">
          Lesson {l.id} · {unit.title}
        </small>
      </div>
      <section className="panel stack">
        <div className="row">
          <h2>{l.name}</h2>
          {done[l.id] && (
            <span className="pill right">
              <Check size={15} />
              Passed
            </span>
          )}
        </div>
        <p>{l.body}</p>
        <article className="stack">
          <h3>Worked example</h3>
          <p>{l.example}</p>
        </article>
        {l.code && <Python starter={l.code} />}
        {lab && (
          <button className="btn" onClick={() => go("Labs", lab)}>
            <FlaskConical />
            Open {lab} lab
          </button>
        )}
        <div className="quiz stack">
          <small>
            Knowledge check · {done[l.id] ? "XP earned" : "30 XP on first pass"}
          </small>
          <h3>{l.question}</h3>
          {answers.map((a) => (
            <button
              key={a}
              className={
                "btn " +
                (answer === a ? (a === l.right ? "correct" : "wrong") : "")
              }
              onClick={() => {
                set(a);
                if (a === l.right && !done[l.id]) {
                  patch("done", l.id, today);
                  toast("Lesson passed  +30 XP");
                }
              }}
            >
              {a}
            </button>
          ))}
          {answer && (
            <p role="status">
              {answer === l.right ? "Correct. " : "Try again. "}
              {l.explain}
            </p>
          )}
        </div>
        <Notes id={l.id} />
        <Reference unit={unit} />
        {done[l.id] && (
          <button
            className="btn mint"
            onClick={() =>
              next?.unit === l.unit ? open(next) : project(unit.id)
            }
          >
            {next?.unit === l.unit
              ? "Next lesson · " + next.name
              : "Start unit project"}
          </button>
        )}
      </section>
    </div>
  );
}
function Unit({ u, expanded, toggle, open, project, match }) {
  const { done, projects } = useTraining();
  const count = u.lessons.filter((l) => done[l.id]).length;
  return (
    <section className={"panel unit " + (expanded ? "expanded" : "")}>
      <button
        className="row unithead"
        aria-expanded={expanded}
        onClick={toggle}
      >
        <span className="unitno">{count === 6 ? <Check /> : number(u.id)}</span>
        <div>
          <small>{u.track}</small>
          <h3>{u.title}</h3>
        </div>
        <span className="right">
          <small>{count}/6</small>
          <Bar pct={(count / 6) * 100} />
        </span>
        <ChevronDown size={18} />
      </button>
      {expanded && (
        <div className="unitlist">
          <p>{u.aim}</p>
          {u.lessons.filter(match).map((l) => (
            <button className="row result" key={l.id} onClick={() => open(l)}>
              {done[l.id] ? <Check /> : <span>{l.id}</span>}
              {l.name}
              {l.code && <small className="right">Python</small>}
            </button>
          ))}
          <button className="row result build" onClick={() => project(u.id)}>
            {projects[u.id] ? <Check /> : <Folder />}Project · {u.project}
          </button>
        </div>
      )}
    </section>
  );
}
function Studio() {
  const { notes } = useTraining();
  const [index, choose] = useState(0);
  const build = studio[index],
    id = "studio" + build.end;
  return (
    <section className="panel reading stack">
      <select
        aria-label="Capstone"
        value={index}
        onChange={(e) => choose(+e.target.value)}
      >
        {studio.map((v, i) => (
          <option key={v.end} value={i}>
            {i + 1} · {v.name}
          </option>
        ))}
      </select>
      <small>Independent capstone · After unit {build.end}</small>
      <h2>{build.name}</h2>
      <article className="stack">
        <h3>Historical connection · {build.person}</h3>
        <p>{build.idea}</p>
      </article>
      <p>{build.spec}</p>
      <details>
        <summary>Check your design</summary>
        <p>{build.check}</p>
      </details>
      <Notes id={id} />
      <button
        className="btn"
        onClick={() =>
          download(
            "Ascend-capstone-" + (index + 1) + ".md",
            [
              "# " + build.name,
              build.spec,
              "## My report",
              notes[id] || "",
              "## Checks",
              build.check,
            ].join("\n\n"),
          )
        }
      >
        <Download />
        Export report
      </button>
    </section>
  );
}
function Project({ unit, choose, open, go }) {
  const [mode, set] = useState("Unit projects");
  const { notes, projects, patch, today } = useTraining();
  const id = "p" + unit.id;
  return (
    <>
      <div className="tabs reading">
        {["Unit projects", "Capstones"].map((x) => (
          <button
            className={mode === x ? "active" : ""}
            key={x}
            onClick={() => set(x)}
          >
            {x}
          </button>
        ))}
      </div>
      {mode === "Capstones" ? (
        <Studio />
      ) : (
        <section className="reading panel stack">
          <select
            aria-label="Select project"
            value={unit.id}
            onChange={(e) => choose(Number(e.target.value))}
          >
            {units.map((u) => (
              <option key={u.id} value={u.id}>
                {projects[u.id] ? "✓ " : ""}
                {number(u.id)} · {u.project}
              </option>
            ))}
          </select>
          <small>Project {unit.id} of 18 · Self-assessment</small>
          <h2>{unit.project}</h2>
          {unit.tasks.map((x, i) => (
            <div className="row" key={i}>
              <span className="unitno">{i + 1}</span>
              <p>{x}</p>
            </div>
          ))}
          <Notes id={id} />
          <div className="row wrap">
            <button
              className="btn mint"
              onClick={() =>
                patch("projects", unit.id, projects[unit.id] ? false : today)
              }
            >
              {projects[unit.id] ? "Reopen project" : "Mark project complete"}
            </button>
            <button
              className="btn"
              onClick={() =>
                download(
                  "Ascend-project-" + unit.id + ".md",
                  [
                    "# " + unit.project,
                    ...unit.tasks,
                    "## Work",
                    notes[id] || "",
                    unit.url,
                  ].join("\n\n"),
                )
              }
            >
              <Download />
              Export report
            </button>
          </div>
          <Reference unit={unit} />
          {projects[unit.id] && (
            <button
              className="link"
              onClick={() =>
                unit.id < 18 ? open(units[unit.id].lessons[0]) : go("Course")
              }
            >
              {unit.id < 18
                ? "Continue to " + units[unit.id].title
                : "Return to the course"}
            </button>
          )}
        </section>
      )}
    </>
  );
}
function Review() {
  const { reviews, patch, today } = useTraining();
  const [filter, choose] = useState("all"),
    [queue, set] = useState(null),
    [face, flip] = useState(false);
  const pool = cards.filter((c) => filter === "all" || c.unit === +filter);
  const due = pool
    .filter((c) => reviews[c.id]?.due <= today)
    .sort((a, b) => reviews[a.id].due.localeCompare(reviews[b.id].due));
  const fresh = pool.filter((c) => !reviews[c.id]);
  const card = queue?.[0];
  function grade(ok) {
    patch("reviews", card.id, schedule(reviews[card.id], ok, today));
    flip(false);
    set(queue.slice(1));
  }
  if (card)
    return (
      <section className="panel stack reading recall">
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
        <small>
          Unit {card.unit} · {units[card.unit - 1].title}
        </small>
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
              <button className="btn mint" onClick={() => grade(true)}>
                Got it · {schedule(reviews[card.id], true, today).due}
              </button>
            </div>
          </>
        ) : (
          <>
            <details>
              <summary>Show context</summary>
              <p>{card.hint}</p>
              {card.code && <pre>{card.code}</pre>}
            </details>
            <button className="btn mint" onClick={() => flip(true)}>
              Reveal answer
            </button>
          </>
        )}
      </section>
    );
  return (
    <section className="panel stack reading">
      <h2>{queue ? "Review complete" : "Flashcards"}</h2>
      <p>
        Recall the idea aloud before revealing the answer. Correct cards return
        after 1, 3, 7, 14, 30, 60 and 120 days. Missed cards stay due today.
      </p>
      <select
        aria-label="Deck"
        value={filter}
        onChange={(e) => choose(e.target.value)}
      >
        <option value="all">All units · {cards.length} cards</option>
        {units.map((u) => (
          <option key={u.id} value={u.id}>
            {number(u.id)} · {u.title}
          </option>
        ))}
      </select>
      <div className="outputs">
        {[
          ["Due", due.length],
          ["New", fresh.length],
          ["Scheduled", pool.length - due.length - fresh.length],
        ].map(([label, n]) => (
          <div key={label}>
            <small>{label}</small>
            <h2>{n}</h2>
          </div>
        ))}
      </div>
      <button
        className="btn mint"
        disabled={!due.length && !fresh.length}
        onClick={() => set([...due, ...fresh].slice(0, 12))}
      >
        {due.length + fresh.length
          ? "Study next " + Math.min(due.length + fresh.length, 12)
          : "All caught up"}
      </button>
      <button
        className="btn"
        onClick={() =>
          set(
            pool
              .map((c) => [Math.random(), c])
              .sort((a, b) => a[0] - b[0])
              .slice(0, 12)
              .map((x) => x[1]),
          )
        }
      >
        Shuffle 12 cards
      </button>
    </section>
  );
}
export function Computer() {
  const { done, projects, reviews, last, today } = useTraining();
  const { update } = useApp();
  const next = lessons.find((l) => !done[l.id]);
  const resume =
    lessons.find((l) => l.id === last && !done[l.id]) || next || lessons[0];
  const [tab, select] = useState("Course"),
    [unit, choose] = useState(resume.unit),
    [track, filter] = useState("All tracks"),
    [query, search] = useState(""),
    [lesson, show] = useState(null),
    [lab, tool] = useState("Python");
  const count = lessons.filter((l) => done[l.id]).length;
  const due = cards.filter((c) => reviews[c.id]?.due <= today).length;
  function go(name, activity) {
    select(name);
    show(null);
    if (activity) tool(activity);
    window.scrollTo(0, 0);
  }
  function open(l) {
    go("Course");
    choose(l.unit);
    filter("All tracks");
    search("");
    show(l);
    update((d) => ({ computing: { ...d.computing, last: l.id } }));
  }
  function project(id) {
    choose(id);
    go("Projects");
  }
  const term = query.trim().toLowerCase();
  const match = (l) =>
    [l.name, l.body, l.example].join(" ").toLowerCase().includes(term);
  const includes = (u) =>
    [u.title, u.project].join(" ").toLowerCase().includes(term);
  const visible = units.filter(
    (u) =>
      (track === "All tracks" || u.track === track) &&
      (includes(u) || u.lessons.some(match)),
  );
  return (
    <div className="computer stack">
      {!lesson && (
        <section className="trainingHero stack">
          <div className="row">
            <Cpu size={18} />
            COMPUTER TRAINING
          </div>
          <h1>
            {tab === "Course"
              ? count === lessons.length
                ? "Course complete"
                : resume.name
              : tab}
          </h1>
          <div className="trainingStats">
            <span>
              {count} / {lessons.length} lessons
            </span>
            <span>
              {units.filter((u) => projects[u.id]).length} / 18 projects
            </span>
          </div>
          <Bar pct={(count / lessons.length) * 100} />
          <button className="btn mint" onClick={() => open(resume)}>
            <Play />
            {count === lessons.length
              ? "Review course"
              : last || count
                ? "Resume lesson"
                : "Start learning"}
          </button>
        </section>
      )}
      <div className="tabs">
        {tabs.map(([name, I]) => (
          <button
            key={name}
            onClick={() => {
              if (!unit) choose(resume.unit);
              go(name);
            }}
            className={"row " + (name === tab ? "active" : "")}
          >
            <I size={16} />
            {name}
            {name === "Flashcards" && due > 0 && <small>{due}</small>}
          </button>
        ))}
      </div>
      {lesson ? (
        <Lesson
          key={lesson.id}
          l={lesson}
          go={go}
          open={open}
          project={project}
        />
      ) : tab === "Course" ? (
        <>
          <div className="row wrap filters">
            <h2>Learning path</h2>
            <input
              aria-label="Search lessons"
              placeholder="Search lessons"
              value={query}
              onChange={(e) => search(e.target.value)}
            />
            <select
              aria-label="Learning track"
              value={track}
              onChange={(e) => {
                filter(e.target.value);
                choose(
                  units.find((u) => u.track === e.target.value)?.id ||
                    resume.unit,
                );
              }}
            >
              {["All tracks", ...tracks].map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </div>
          <div className="curriculum">
            {visible.map((u) => (
              <Unit
                key={u.id}
                u={u}
                expanded={!!term || unit === u.id}
                toggle={() => {
                  if (term) search("");
                  choose(unit === u.id || term ? 0 : u.id);
                }}
                open={open}
                project={project}
                match={(l) => includes(u) || match(l)}
              />
            ))}
            {!visible.length && (
              <p>No lessons match. Try another track or search term.</p>
            )}
          </div>
        </>
      ) : tab === "Labs" ? (
        <Labs initial={lab} />
      ) : tab === "Flashcards" ? (
        <Review />
      ) : tab === "Projects" ? (
        <Project
          unit={units[(unit || 1) - 1]}
          choose={choose}
          open={open}
          go={go}
        />
      ) : (
        <section className="panel stack reading">
          <h2>Go deeper</h2>
          <p>
            These original lessons introduce the ideas. Use the linked courses
            and books for longer explanations, proofs and problem sets. The
            authors and institutions have no affiliation with Ascend.
          </p>
          <article className="stack">
            <h3>How to study</h3>
            <p>
              Predict the result before running an example. Trace each step on
              paper. Change one input and explain the difference. The next day,
              solve it without notes and review the cards you missed.
            </p>
          </article>
          {units.map((u) => (
            <div className="stack" key={u.id}>
              <strong>
                {number(u.id)} · {u.title}
              </strong>
              <Reference unit={u} />
            </div>
          ))}
        </section>
      )}
    </div>
  );
}
