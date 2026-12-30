import React, { useState, useEffect, useRef } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource-variable/inter/index.css";
import "@fontsource-variable/space-grotesk/index.css";
import {
  ScanEye,
  Crown,
  Cpu,
  LayoutDashboard,
  Swords,
  Brain,
  BookLock,
  ChartNoAxesCombined,
  Target,
  LibraryBig,
  Timer,
  Settings,
  Search,
  Bell,
  CalendarDays,
  Flame,
  PanelLeft,
  ChevronRight,
  X,
  Plus,
  BookOpen,
  ArrowUpRight,
  ArrowRight,
  Shield,
  Zap,
  Check,
  ChevronsUp,
  Menu,
  LockKeyhole,
  NotebookPen,
  ScrollText,
  ChevronsUpDown,
} from "lucide-react";
import { Context, useApp, Modal, Bar } from "./ui";
import { dateKey, nice, stats, initial } from "./model";
import { Tracker, Quests, Radar, Heatmap, Analytics } from "./tracker";
import { Dojo } from "./dojo";
import { Lab } from "./lab";
import { Journal } from "./journal";
import { Planner, Preferences, Focus, clock } from "./tools";
import "./style.css";
import { Study } from "./psych/Study";
import { Computer } from "./computing/Computer";
import { Triad } from "./triad/Triad";

function Gate() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M2 4Q12 6 22 4L20 7H4ZM3 11H21M7 7L5 21M17 7L19 21M12 7V11M4 21H7M17 21H20" />
    </svg>
  );
}
const pages = [
  ["Dashboard", LayoutDashboard],
  ["Habit Tracker", Swords],
  ["Japanese Dojo", Gate],
  ["Mind Lab", Brain],
  ["Private Journal", BookLock],
  ["Analytics", ChartNoAxesCombined],
  ["Goals", Target],
  ["Library", LibraryBig],
  ["Focus Timer", Timer],
  ["Settings", Settings],
  ["Computer Training", Cpu],
  ["Psychology Study", ScanEye],
  ["Dark Triad", Crown],
];
const routes = [
  "home",
  "habits",
  "japanese",
  "mind",
  "journal",
  "analytics",
  "goals",
  "library",
  "focus",
  "settings",
  "computer",
  "psychology",
  "triad",
];
const route = () => Math.max(0, routes.indexOf(location.hash.slice(1)));
function Logo() {
  return (
    <div className="brand">
      <svg viewBox="0 0 42 40" width="38" fill="none">
        <defs>
          <linearGradient id="mark" x2=".8" y2="1">
            <stop stopColor="#ddcfff" />
            <stop offset=".55" stopColor="#a579ff" />
            <stop offset="1" stopColor="#673bfd" />
          </linearGradient>
        </defs>
        <path
          d="M21 0 41 36 31 31 21 13 11 31 1 36Z M21 20 32 40 21 33 10 40Z"
          fill="url(#mark)"
        />
      </svg>
      ASCEND
    </div>
  );
}
const rooms = [1, 2, 3, 4, 10, 12];
function Home() {
  const { data, st, go, today } = useApp();
  const done = data.logs[today]?.filter((x) => x.id !== "bonus").length || 0;
  const next =
    data.habits.length === done ? "View habit tracker" : "View daily quests";
  return (
    <>
      <section className="hero">
        <div className="row rank">
          <span>
            <Shield size={15} fill="#ad85ff33" />
            {st.rank}-RANK
          </span>
          <b /> LEVEL {String(st.level).padStart(2, "0")}
        </div>
        <h1>
          Welcome back, <em>{data.name}.</em>
        </h1>
        <div className="xp">
          <div className="row">
            <Zap size={15} fill="currentColor" />
            <strong>{st.xp % 500}</strong> / 500 XP{" "}
            <small className="right">Level {st.level + 1}</small>
          </div>
          <Bar pct={(st.xp % 500) / 5} />
        </div>
        <button className="btn primary" onClick={() => go(1)}>
          <ScrollText size={17} />
          {next}
        </button>
      </section>
      <div className="rooms">
        {rooms.map((n, i) => {
          const [name, I] = pages[n];
          return (
            <button
              key={name}
              className={"room skin" + i}
              onClick={() => go(n)}
            >
              <div className="art" />
              <div className="row">
                <span className="tile">
                  <I />
                </span>
              </div>
              <div>
                <h2>{name}</h2>
                <span>
                  {
                    [
                      "Daily quests & stats",
                      "Japanese training facility",
                      "Neuroscience & psychology",
                      "Personal reflections",
                      "Code, hardware & quantum",
                      "Power & charisma",
                    ][i]
                  }
                </span>
              </div>
            </button>
          );
        })}
      </div>
      <div className="split">
        <Quests home />
        <Radar />
      </div>
      <Heatmap />
    </>
  );
}
function App() {
  const [page, setPage] = useState(route),
    [drawer, setDrawer] = useState(false),
    [small, setSmall] = useState(false),
    [modal, setModal] = useState(""),
    [search, setSearch] = useState(""),
    [today, setDay] = useState(dateKey);
  const [message, toast] = useState(""),
    [error, setError] = useState("");
  const [data, setData] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("ascend:v1")) || initial();
    } catch {
      return initial();
    }
  });
  const [timer, setTimer] = useState({ seconds: 1500, minutes: 25, end: null });
  const [now, setNow] = useState(Date.now);
  const st = stats(data, today);
  function update(patch) {
    setData((d) => ({
      ...d,
      ...(typeof patch === "function" ? patch(d) : patch),
    }));
  }
  function go(n) {
    setDrawer(false);
    setModal("");
    location.hash = routes[n];
    setPage(n);
    window.scrollTo(0, 0);
  }
  useEffect(() => {
    try {
      localStorage.setItem("ascend:v1", JSON.stringify(data));
      setError("");
    } catch {
      setError(
        "Storage unavailable. Changes may be lost. Export a backup in Settings.",
      );
    }
  }, [data]);
  useEffect(() => {
    const change = () => {
      setModal("");
      setDrawer(false);
      setPage(route());
      window.scrollTo(0, 0);
    };
    const key = (e) => {
      if (e.key === "Escape") setDrawer(false);
      if (
        (e.ctrlKey || e.metaKey) &&
        e.key === "k" &&
        !document.querySelector("dialog")
      ) {
        e.preventDefault();
        setSearch("");
        setModal("Search");
      }
    };
    window.addEventListener("hashchange", change);
    window.addEventListener("keydown", key);
    const id = setInterval(() => setDay(dateKey()), 5000);
    return () => {
      clearInterval(id);
      window.removeEventListener("hashchange", change);
      window.removeEventListener("keydown", key);
    };
  }, []);
  useEffect(() => {
    document.title = "Ascend • " + pages[page][0];
  }, [page]);
  useEffect(() => {
    const id = setTimeout(() => toast(""), 2800);
    return () => clearTimeout(id);
  }, [message]);
  useEffect(() => {
    if (!timer.end) return;
    const id = setInterval(() => {
      const t = Date.now();
      setNow(t);
      if (t >= timer.end) {
        clearInterval(id);
        update((d) => ({
          sessions: [{ day: dateKey(), minutes: timer.minutes }, ...d.sessions],
        }));
        setTimer({ ...timer, end: null, seconds: timer.minutes * 60 });
        toast("Focus session complete!");
      }
    }, 500);
    return () => clearInterval(id);
  }, [timer]);
  const remaining = timer.end
    ? Math.max(0, Math.ceil((timer.end - now) / 1000))
    : timer.seconds;
  const close = () => setModal("");
  const left =
    data.habits.length -
    (data.logs[today]?.filter((q) => q.id !== "bonus").length || 0);
  const triadDue = Object.values(data.triad?.cards || {}).filter(
    (c) => c.due <= today,
  ).length;
  const psychDue = Object.values(data.psych?.reviews || {}).filter(
    (c) => c.due <= today,
  ).length;
  const computingDue = Object.values(data.computing?.reviews || {}).filter(
    (c) => c.due <= today,
  ).length;
  const due = Object.values(data.cards).filter((c) => c.due <= today).length;
  const nav = (n) => {
    const [name, I] = pages[n];
    return (
      <button
        key={name}
        title={name}
        aria-current={
          n === page || (page === 11 && n === 3) ? "page" : undefined
        }
        onClick={() => go(n)}
      >
        <I />
        <span>{name}</span>
        {n === 4 && <LockKeyhole size={13} className="right" />}
      </button>
    );
  };
  return (
    <Context.Provider
      value={{
        data,
        update,
        toast,
        go,
        st,
        today,
        timer,
        setTimer,
        remaining,
        setNow,
      }}
    >
      <div
        className={
          "layout " + (small ? "small " : "") + (drawer ? "opened" : "")
        }
      >
        {drawer && <div className="scrim" onClick={() => setDrawer(false)} />}
        <aside>
          <Logo />
          <nav>
            <label>Overview</label>
            {nav(0)}
            {nav(5)}
            <label>Training</label>
            {rooms.map(nav)}
            <label>Tools</label>
            {[6, 7, 8].map(nav)}
          </nav>
          <div className="bottom">
            {typeof window.lockAscend === "function" && (
              <button
                aria-label="Lock Ascend"
                title="Lock Ascend"
                onClick={() => window.lockAscend()}
              >
                <LockKeyhole />
                <span>Lock Ascend</span>
              </button>
            )}
            {nav(9)}
            <button
              className="profile"
              onClick={() => go(9)}
              title="Player settings"
            >
              <i className="avatar" />
              <span>
                <strong>{data.name}</strong>
                <small>
                  Level {st.level} · {st.rank}-Rank
                </small>
              </span>
              <ChevronsUpDown size={16} className="right" />
            </button>
          </div>
        </aside>
        <main>
          <header>
            <div className="head row">
              <button
                aria-label="Toggle navigation"
                className="icon"
                onClick={() =>
                  matchMedia("(max-width:900px)").matches
                    ? setDrawer(!drawer)
                    : setSmall(!small)
                }
              >
                <PanelLeft size={19} />
              </button>
              <b className="divider" />
              <h3>{pages[page][0]}</h3>
              <div className="right row">
                {timer.end && (
                  <button className="link" onClick={() => go(8)}>
                    <Timer size={16} />
                    {clock(remaining)}
                  </button>
                )}
                <span className="date">
                  <CalendarDays size={16} />
                  {nice(today, {
                    weekday: "long",
                    month: "short",
                    day: "numeric",
                  })}
                </span>
                <button className="streak" onClick={() => go(5)}>
                  <Flame size={17} fill="#ff8d3f55" />
                  {st.streak} <span>day streak</span>
                </button>
                <b className="divider" />
                <button
                  className="icon"
                  aria-label="Search"
                  title="Search (Ctrl + K)"
                  onClick={() => {
                    setSearch("");
                    setModal("Search");
                  }}
                >
                  <Search size={20} />
                </button>
                <button
                  className="icon bell"
                  aria-label="Notifications"
                  onClick={() => setModal("Notifications")}
                >
                  <Bell size={19} />
                  {(left > 0 ||
                    due > 0 ||
                    computingDue > 0 ||
                    psychDue > 0 ||
                    triadDue > 0) && <i />}
                </button>
              </div>
            </div>
          </header>
          <div className="content" key={page}>
            {error && <p role="alert">{error}</p>}
            {
              [
                <Home />,
                <Tracker />,
                <Dojo />,
                <Lab />,
                <Journal />,
                <Analytics />,
                <Planner />,
                <Planner library />,
                <Focus />,
                <Preferences />,
                <Computer />,
                <Study />,
                <Triad />,
              ][page]
            }
          </div>
        </main>
        {modal && (
          <Modal title={modal} close={close}>
            {modal === "Search" ? (
              <>
                <input
                  autoFocus
                  placeholder="Search pages, goals, books and hypotheses"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
                {(() => {
                  const rows = [
                    ...pages.map(([name, I], n) => [name, I, n]),
                    ...data.goals.map((g) => [g.title, Target, 6]),
                    ...data.library.map((g) => [g.title, BookOpen, 7]),
                    ...data.papers.map((p) => [p.title, Brain, 3]),
                  ].filter(([name]) =>
                    (name === "Psychology Study"
                      ? name + " dark psychology manipulation"
                      : name === "Dark Triad"
                        ? name +
                          " power charisma Machiavellianism narcissism psychopathy leadership"
                        : name
                    )
                      .toLowerCase()
                      .includes(search.toLowerCase()),
                  );
                  return rows.length ? (
                    rows.map(([name, I, n], i) => (
                      <button
                        key={i}
                        className="row result"
                        onClick={() => go(n)}
                      >
                        <I />
                        {name}
                        <ChevronRight className="right" />
                      </button>
                    ))
                  ) : (
                    <p>No matches found.</p>
                  );
                })()}
              </>
            ) : (
              <>
                <button className="row result" onClick={() => go(1)}>
                  <ScrollText />
                  {left
                    ? left + " daily quests remaining"
                    : "Daily quests cleared"}
                  <ChevronRight className="right" />
                </button>
                <button className="row result" onClick={() => go(2)}>
                  <Gate />
                  {due
                    ? due + " Japanese cards due"
                    : "No reviews due. Learn a new card."}
                  <ChevronRight className="right" />
                </button>
                {triadDue > 0 && (
                  <button className="row result" onClick={() => go(12)}>
                    <Crown />
                    {triadDue} Dark Triad cards due
                  </button>
                )}
                {psychDue > 0 && (
                  <button className="row result" onClick={() => go(11)}>
                    <ScanEye />
                    {psychDue} psychology cards due
                  </button>
                )}
                <button className="row result" onClick={() => go(10)}>
                  <Cpu />
                  {computingDue
                    ? computingDue + " computer cards due"
                    : "Computer Training · Continue learning"}
                  <ChevronRight className="right" />
                </button>
              </>
            )}
          </Modal>
        )}
        {message && (
          <div role="status" className="toast">
            {message}
          </div>
        )}
      </div>
    </Context.Provider>
  );
}
createRoot(document.getElementById("root")).render(<App />);
import "./style2.css";
