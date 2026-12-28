import React, { useState, useRef } from "react";
import {
  Play,
  Pause,
  RotateCcw,
  Download,
  Upload,
  Plus,
  Pencil,
  Trash2,
  Check,
  Target,
  BookOpen,
} from "lucide-react";
import { Modal, Tabs, useApp, download, External } from "./ui";
import { initial } from "./model";
export const clock = (s) =>
  [Math.floor(s / 60), s % 60].map((n) => String(n).padStart(2, "0")).join(":");
export function Focus() {
  const { timer, setTimer, remaining, setNow, data, today } = useApp();
  function reset(minutes) {
    setTimer({ minutes, end: null, seconds: minutes * 60 });
  }
  return (
    <section className="panel center stack">
      <h2>Focus timer</h2>
      <Tabs
        items={["5 min", "15 min", "25 min", "50 min"]}
        value={timer.minutes + " min"}
        set={(s) => reset(parseInt(s))}
      />
      <div
        className="dial"
        style={{
          background:
            "conic-gradient(#a273ff " +
            (remaining / (timer.minutes * 60)) * 360 +
            "deg,#272433 0deg)",
        }}
      >
        <div>{clock(remaining)}</div>
      </div>
      <div className="row">
        <button
          className="btn primary"
          onClick={() => {
            const t = Date.now();
            setNow(t);
            setTimer(
              timer.end
                ? { ...timer, end: null, seconds: remaining }
                : { ...timer, end: t + remaining * 1000 },
            );
          }}
        >
          {timer.end ? (
            <>
              <Pause />
              Pause
            </>
          ) : (
            <>
              <Play />
              Start
            </>
          )}
        </button>
        <button className="btn" onClick={() => reset(timer.minutes)}>
          <RotateCcw />
          Reset
        </button>
      </div>
      <p>
        {data.sessions
          .filter((x) => x.day === today)
          .reduce((s, x) => s + x.minutes, 0)}{" "}
        minutes focused today
      </p>
      <small>
        Switch sections freely. Keep the app open until your session finishes.
      </small>
    </section>
  );
}
export function Planner({ library = false }) {
  const { data, update, today } = useApp();
  const key = library ? "library" : "goals",
    items = data[key],
    name = library ? "resource" : "goal";
  const [item, edit] = useState(null),
    [filter, set] = useState("All");
  function save(next) {
    update({
      [key]: items.some((x) => x.id === next.id)
        ? items.map((x) => (x.id === next.id ? next : x))
        : [next, ...items],
    });
    edit(null);
  }
  const rows = items.filter(
    (x) => filter === "All" || (filter === "Completed") === x.done,
  );
  return (
    <>
      <div className="row wrap">
        <h2>{library ? "Reading list" : "Personal goals"}</h2>
        <button
          className="btn primary right"
          onClick={() =>
            edit({
              id: crypto.randomUUID(),
              title: "",
              notes: "",
              detail: "",
              done: false,
            })
          }
        >
          <Plus />
          Add {name}
        </button>
      </div>
      <Tabs
        items={["All", "In progress", "Completed"]}
        value={filter}
        set={set}
      />
      {!rows.length && (
        <section className="panel center stack">
          {library ? <BookOpen /> : <Target />}
          <h3>
            {items.length
              ? "No items in this view"
              : library
                ? "Build your library"
                : "Choose your first goal"}
          </h3>
          <p>
            {library
              ? "Organize books, links and reading notes."
              : "Set a target date and write down your next action."}
          </p>
        </section>
      )}
      {rows.map((x) => (
        <section key={x.id} className="panel stack">
          <div className="row">
            <button
              aria-label="Mark complete"
              aria-pressed={x.done}
              className={"box " + (x.done ? "on" : "")}
              onClick={() => save({ ...x, done: !x.done })}
            >
              {x.done && <Check size={14} />}
            </button>
            <h3 style={{ textDecoration: x.done ? "line-through" : "" }}>
              {x.title}
            </h3>
            <button
              aria-label="Edit item"
              className="icon right"
              onClick={() => edit(x)}
            >
              <Pencil size={17} />
            </button>
          </div>
          {x.detail &&
            (library ? (
              /^https?:\/\//i.test(x.detail) && (
                <External href={x.detail}>Open resource</External>
              )
            ) : (
              <small className={!x.done && x.detail < today ? "danger" : ""}>
                Due {x.detail}
              </small>
            ))}
          {x.notes && <p style={{ whiteSpace: "pre-line" }}>{x.notes}</p>}
        </section>
      ))}
      {item && (
        <Modal title={"Your " + name} close={() => edit(null)}>
          <form
            className="stack"
            onSubmit={(e) => {
              e.preventDefault();
              if (item.title.trim()) save(item);
              set("All");
            }}
          >
            <label>
              Title
              <input
                autoFocus
                required
                value={item.title}
                onChange={(e) => edit({ ...item, title: e.target.value })}
              />
            </label>
            <label>
              {library ? "URL (optional)" : "Target date"}
              <input
                type={library ? "url" : "date"}
                pattern={library ? "https?://.+" : undefined}
                placeholder={library ? "https://…" : ""}
                value={item.detail}
                onChange={(e) => edit({ ...item, detail: e.target.value })}
              />
            </label>
            <label>
              {library ? "Notes" : "Next steps"}
              <textarea
                rows="5"
                value={item.notes}
                onChange={(e) => edit({ ...item, notes: e.target.value })}
              />
            </label>
            <div className="row">
              {items.some((x) => x.id === item.id) && (
                <button
                  type="button"
                  className="link danger"
                  onClick={() => {
                    if (confirm("Remove this " + name + "?")) {
                      update({ [key]: items.filter((x) => x.id !== item.id) });
                      edit(null);
                    }
                  }}
                >
                  <Trash2 size={16} />
                  Remove
                </button>
              )}
              <button
                className="btn primary right"
                disabled={!item.title.trim()}
              >
                Save
              </button>
            </div>
          </form>
        </Modal>
      )}
    </>
  );
}
export function Preferences() {
  const { data, update, today, toast } = useApp();
  const [name, set] = useState(data.name),
    [error, warn] = useState(""),
    input = useRef();
  async function restore(file) {
    if (!file) return;
    try {
      const next = JSON.parse(await file.text()),
        schema = initial();
      if (
        next.version !== 1 ||
        Object.keys(schema).some(
          (k) =>
            typeof next[k] !== typeof schema[k] ||
            Array.isArray(next[k]) !== Array.isArray(schema[k]),
        ) ||
        !next.logs ||
        !next.lessons ||
        !next.cards ||
        !Object.values(next.logs).every(Array.isArray) ||
        (next.vault && (!next.vault.body || !next.vault.salt || !next.vault.iv))
      )
        throw Error();
      if (
        confirm(
          "Replace all current progress and journal data with this backup? Export a copy of your current data first.",
        )
      ) {
        localStorage.setItem("ascend:v1", JSON.stringify(next));
        location.reload();
      }
    } catch {
      warn(
        "Could not restore this backup. Check the file and available browser space.",
      );
    }
  }
  return (
    <div className="reading stack">
      <form
        className="panel stack"
        onSubmit={(e) => {
          e.preventDefault();
          update({ name: name.trim() });
          toast("Profile saved");
        }}
      >
        <h2>Player profile</h2>
        <label>
          Display name
          <input
            maxLength="20"
            value={name}
            onChange={(e) => set(e.target.value)}
          />
        </label>
        <button className="btn primary right" disabled={!name.trim()}>
          Save profile
        </button>
      </form>
      <section className="panel stack">
        <h2>Data & privacy</h2>
        <p>
          Ascend saves data in this browser, on this device, for this address.
          Use one tab at a time. Clearing browser data or switching addresses
          can remove access. Export regularly and keep backups private.
        </p>
        <p>
          Only journal entries are encrypted. Your name, habits, study data,
          goals, course notebooks and research notes are readable in browser
          storage and backup files. Use your own device and restore only files
          you created.
        </p>
        <div className="row wrap">
          <button
            className="btn"
            onClick={() =>
              download("ascend-" + today + ".json", JSON.stringify(data))
            }
          >
            <Download />
            Export backup
          </button>
          <button className="btn" onClick={() => input.current.click()}>
            <Upload />
            Restore backup
          </button>
        </div>
        <input
          hidden
          type="file"
          accept=".json"
          ref={input}
          onChange={(e) => {
            restore(e.target.files[0]);
            e.target.value = "";
          }}
        />
        {error && <p role="alert">{error}</p>}
      </section>
      <section className="panel stack">
        <h2>Credits</h2>
        <External href="https://skulpt.org/">
          Python practice powered by Skulpt
        </External>
        <p>
          Kanji readings and meanings adapted from KANJIDIC, © Electronic
          Dictionary Research and Development Group, via David Luz Gouveia’s
          kanji-data. Filtered and abridged for study.
        </p>
        <External href="https://www.edrdg.org/edrdg/licence.html">
          EDRDG licence
        </External>
        <External href="https://creativecommons.org/licenses/by-sa/4.0/">
          Kanji dataset · CC BY-SA 4.0
        </External>
        <small>
          Interface fonts by the Inter and Space Grotesk projects. Icons by
          Lucide.
        </small>
      </section>
    </div>
  );
}
