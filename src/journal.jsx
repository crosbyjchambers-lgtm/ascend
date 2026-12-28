import React, { useState, useEffect, useRef } from "react";
import {
  LockKeyhole,
  ShieldCheck,
  Plus,
  Trash2,
  Save,
  ArrowLeft,
} from "lucide-react";
import { Banner, useApp } from "./ui";
import { nice } from "./model";
import { unlock, seal } from "./vault";
export function Journal() {
  const { data, update, toast, today } = useApp();
  const [session, set] = useState(null),
    [error, warn] = useState(""),
    [busy, wait] = useState(false),
    [entry, edit] = useState(null),
    [search, filter] = useState("");
  const generation = useRef(0);
  function lock() {
    generation.current++;
    set(null);
    warn("");
    edit(null);
    filter("");
  }
  useEffect(() => {
    if (!session) return;
    let id;
    function reset() {
      clearTimeout(id);
      id = setTimeout(lock, 300000);
    }
    reset();
    for (const ev of ["pointerdown", "keydown", "scroll"])
      window.addEventListener(ev, reset);
    window.addEventListener("pagehide", lock);
    return () => {
      clearTimeout(id);
      window.removeEventListener("pagehide", lock);
      for (const ev of ["pointerdown", "keydown", "scroll"])
        window.removeEventListener(ev, reset);
    };
  }, [session]);
  async function persist(next) {
    const gen = generation.current;
    const vault = await seal(next);
    if (gen !== generation.current) return;
    try {
      localStorage.setItem("ascend:v1", JSON.stringify({ ...data, vault }));
    } catch {
      throw Error("storage");
    }
    update({ vault });
    set(next);
    edit(null);
    toast("Journal encrypted and saved");
  }
  async function open(e) {
    e.preventDefault();
    warn("");
    const fields = new FormData(e.target);
    if (!data.vault && fields.get("pass") !== fields.get("confirm"))
      return warn("The two passphrases don’t match.");
    wait(true);
    try {
      const result = await unlock(fields.get("pass"), data.vault);
      if (data.vault) set(result);
      else await persist(result);
    } catch {
      warn(
        data.vault
          ? "Unable to unlock. Check your passphrase and backup."
          : "Could not create the journal. Check browser storage.",
      );
    } finally {
      wait(false);
    }
  }
  async function save(remove = false) {
    warn("");
    wait(true);
    const rest = session.entries.filter((x) => x.id !== entry.id);
    try {
      await persist({ ...session, entries: remove ? rest : [entry, ...rest] });
      filter("");
    } catch {
      warn("Unable to save. Check your browser storage space.");
    } finally {
      wait(false);
    }
  }
  if (!session)
    return (
      <>
        <Banner
          index={3}
          title="Private Journal"
          sub="A quiet place for your thoughts."
        />
        <form className="panel center stack" onSubmit={open}>
          <LockKeyhole size={32} color="#b58bff" />
          <h2>
            {data.vault ? "Unlock your journal" : "Create your private journal"}
          </h2>
          {!crypto.subtle ? (
            <p role="alert">
              Encryption requires a secure browser context. Open the downloaded
              app locally, use localhost or use HTTPS.
            </p>
          ) : (
            <>
              <p>
                {data.vault
                  ? "Enter your passphrase to read and write on this device."
                  : "Choose a unique passphrase of at least 12 characters. Save it somewhere safe. Lost passphrases cannot be recovered."}
              </p>
              <input
                name="pass"
                type="password"
                placeholder="Journal passphrase"
                aria-label="Journal passphrase"
                required
                minLength={12}
                autoComplete={data.vault ? "current-password" : "new-password"}
              />
              {!data.vault && (
                <input
                  name="confirm"
                  type="password"
                  placeholder="Repeat passphrase"
                  required
                  autoComplete="new-password"
                />
              )}
              {error && <p role="alert">{error}</p>}
              <button disabled={busy} className="btn primary">
                {busy
                  ? "Please wait…"
                  : data.vault
                    ? "Unlock journal"
                    : "Create journal"}
              </button>
            </>
          )}
          <small>
            Encrypted on this device. Export a backup in Settings before
            changing browsers or clearing site data.
          </small>
        </form>
      </>
    );
  const rows = session.entries.filter((x) =>
    (x.title + " " + x.text).toLowerCase().includes(search.toLowerCase()),
  );
  return (
    <div className="reading stack">
      <div className="row">
        <ShieldCheck color="#74ddb6" />
        <h2>Private Journal</h2>
        <button className="btn right" onClick={lock}>
          <LockKeyhole />
          Lock
        </button>
      </div>
      <small>
        Save before leaving. This journal locks when you leave this section or
        after 5 minutes of inactivity. Unsaved edits will be lost.
      </small>
      {error && <p role="alert">{error}</p>}
      {entry ? (
        <section className="panel stack">
          <div className="row">
            <button className="link" onClick={() => edit(null)}>
              Discard edits
            </button>
            <small className="right">{entry.day}</small>
          </div>
          <input
            placeholder="Entry title"
            autoFocus
            value={entry.title}
            onChange={(e) => edit({ ...entry, title: e.target.value })}
          />
          <textarea
            rows={14}
            placeholder="What’s on your mind?"
            value={entry.text}
            onChange={(e) => edit({ ...entry, text: e.target.value })}
          />
          <div className="row">
            {session.entries.some((x) => x.id === entry.id) && (
              <button
                className="link danger"
                disabled={busy}
                onClick={() =>
                  confirm("Permanently delete this entry?") && save(true)
                }
              >
                <Trash2 size={16} />
                Delete
              </button>
            )}
            <button
              disabled={busy || !entry.text.trim()}
              className="btn primary right"
              onClick={() => save()}
            >
              <Save />
              Save & encrypt
            </button>
          </div>
        </section>
      ) : (
        <>
          <button
            className="btn primary"
            onClick={() =>
              edit({ id: crypto.randomUUID(), day: today, title: "", text: "" })
            }
          >
            <Plus />
            New entry
          </button>
          <input
            placeholder="Search journal"
            value={search}
            onChange={(e) => filter(e.target.value)}
          />
          {rows.map((x) => (
            <button
              key={x.id}
              className="panel stack"
              style={{ textAlign: "left" }}
              onClick={() => edit(x)}
            >
              <small>{nice(x.day, { dateStyle: "long" })}</small>
              <h3>{x.title || "Untitled reflection"}</h3>
              <p>{x.text.slice(0, 100)}</p>
            </button>
          ))}
          {!rows.length && (
            <p>
              {search
                ? "No matching entries."
                : "Start with one thing you want to remember about today."}
            </p>
          )}
        </>
      )}
    </div>
  );
}
