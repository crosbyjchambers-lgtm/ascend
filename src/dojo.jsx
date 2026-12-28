import React, { useState, useRef } from "react";
import {
  Check,
  ChevronRight,
  ArrowLeft,
  Volume2,
  ArrowRight,
  RotateCcw,
  BookOpen,
} from "lucide-react";
import { Banner, useApp, Bar, Quiz, Tabs, External } from "./ui";
import { schedule } from "./model";
import { lessons, levels } from "./course";
import { decks } from "./decks";
function Speak({ text }) {
  const { toast } = useApp();
  function say() {
    if (!window.speechSynthesis)
      return toast("Speech is unavailable in this browser.");
    const engine = window.speechSynthesis;
    engine.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "ja-JP";
    utterance.rate = 0.82;
    const voice = engine.getVoices().find((v) => v.lang.startsWith("ja"));
    if (voice) utterance.voice = voice;
    utterance.onerror = (e) => {
      if (!["interrupted", "canceled"].includes(e.error))
        toast("Install a Japanese speech voice on this device for audio.");
    };
    engine.speak(utterance);
  }
  return (
    <button className="link" onClick={say}>
      <Volume2 size={18} />
      Listen
    </button>
  );
}
function Writing({ sample }) {
  const canvas = useRef();
  function draw(e) {
    const c = canvas.current,
      ctx = c.getContext("2d"),
      r = c.getBoundingClientRect();
    const x = ((e.clientX - r.left) * c.width) / r.width,
      y = ((e.clientY - r.top) * c.height) / r.height;
    if (e.type === "pointerdown") {
      c.setPointerCapture(e.pointerId);
      ctx.beginPath();
      ctx.moveTo(x, y);
    } else if (c.hasPointerCapture(e.pointerId)) {
      ctx.lineWidth = 6;
      ctx.lineCap = "round";
      ctx.strokeStyle = "#bd99ff";
      ctx.lineTo(x, y);
      ctx.stroke();
    }
  }
  return (
    <div className="stack center">
      <div className="trace" lang="ja">
        {sample[0]}
        <canvas
          aria-label="Writing practice"
          ref={canvas}
          width="400"
          height="400"
          onPointerDown={draw}
          onPointerMove={draw}
        />
      </div>
      <button
        className="link"
        onClick={() =>
          canvas.current.getContext("2d").clearRect(0, 0, 400, 400)
        }
      >
        <RotateCcw size={15} />
        Clear practice pad
      </button>
    </div>
  );
}
function Flashcards() {
  const { data, today, update } = useApp();
  const [deck, choose] = useState("Hiragana"),
    [query, querySet] = useState(""),
    [limit, more] = useState(40),
    [queue, start] = useState([]),
    [answer, show] = useState(false),
    [writing, write] = useState(false);
  const rows = decks[deck],
    id = (i) => deck + "-" + i,
    review = (i) => data.cards[id(i)];
  const due = rows.map((_, i) => i).filter((i) => review(i)?.due <= today);
  const unseen = rows.map((_, i) => i).filter((i) => !review(i));
  const filtered = rows
    .map((_, i) => i)
    .filter((i) =>
      rows[i].join(" ").toLowerCase().includes(query.trim().toLowerCase()),
    );
  const [i] = queue;
  function grade(ok) {
    const card = schedule(review(i), ok, today);
    update({ cards: { ...data.cards, [id(i)]: card } });
    start(queue.slice(1));
    show(false);
    write(false);
  }
  if (queue.length) {
    const [front, back, hint, sound] = rows[i];
    return (
      <section className="panel stack reading">
        <div className="row">
          <button
            className="link"
            onClick={() => {
              start([]);
              show(false);
              write(false);
            }}
          >
            {deck}
          </button>
          <small className="right">{queue.length} remaining</small>
        </div>
        <div className="stack center">
          <h1 lang="ja" style={{ fontSize: front.length > 3 ? 44 : 80 }}>
            {front}
          </h1>
          <Speak text={sound || hint || front} />
          {answer ? (
            <>
              <h2>{back}</h2>
              {hint && <p lang="ja">{hint}</p>}
              {front.endsWith("を") && (
                <small>Pronounced o as a particle.</small>
              )}
              <div className="row wrap">
                <button className="btn" onClick={() => grade(false)}>
                  Review again
                </button>
                <button className="btn primary" onClick={() => grade(true)}>
                  Got it <Check />
                </button>
              </div>
              <small>
                Missed cards stay due. Correct cards return at increasing
                intervals.
              </small>
            </>
          ) : (
            <button className="btn primary" onClick={() => show(true)}>
              Reveal answer
            </button>
          )}
          <button className="link" onClick={() => write(!writing)}>
            {writing ? "Hide writing pad" : "Practice handwriting"}
          </button>
          {writing && <Writing sample={front} />}
        </div>
      </section>
    );
  }
  return (
    <section className="panel stack">
      <Tabs
        items={Object.keys(decks)}
        value={deck}
        set={(v) => {
          choose(v);
          more(40);
          querySet("");
        }}
      />
      <div className="row wrap">
        <h2>{rows.length.toLocaleString()} cards</h2>
        <small>
          {due.length} due · {unseen.length} new
        </small>
        <button
          disabled={!due.length && !unseen.length}
          className="btn primary right"
          onClick={() => start([...due, ...unseen].slice(0, 10))}
        >
          Study next {Math.min(10, due.length + unseen.length)}
        </button>
      </div>
      {deck === "Kanji" && (
        <small>
          Jōyō study set · On = Sino-Japanese readings, Kun = native readings.
          Dots separate written kana endings. Audio models one sample reading.
          Source and licence in Settings.
        </small>
      )}
      <input
        placeholder="Search characters, readings or meanings"
        value={query}
        onChange={(e) => {
          querySet(e.target.value);
          more(40);
        }}
      />
      <div className="cards">
        {filtered.slice(0, limit).map((i) => (
          <button key={i} onClick={() => start([i])}>
            <b lang="ja">{rows[i][0]}</b>
            <small>
              {review(i)
                ? review(i).due <= today
                  ? "Due"
                  : review(i).due
                : rows[i][1]}
            </small>
          </button>
        ))}
      </div>
      {!filtered.length && <p>No cards found.</p>}
      {filtered.length > limit && (
        <button className="btn" onClick={() => more(limit + 60)}>
          Show more
        </button>
      )}
    </section>
  );
}
function Path() {
  const { data, today, update, toast } = useApp();
  const next = lessons.find((x) => !data.lessons[x.id]);
  const [level, set] = useState(next?.level || "Zero"),
    [lesson, open] = useState(null);
  const rows = lessons.filter((l) => level === l.level);
  const done = rows.filter((x) => data.lessons[x.id]).length;
  if (lesson) {
    const l = lesson;
    return (
      <section className="panel reading stack" key={l.id}>
        <div className="row">
          <button className="link" onClick={() => open(null)}>
            Learning path
          </button>
          <span className="pill right">
            {l.level} · Lesson {l.id + 1}
          </span>
        </div>
        <h2>{l.title}</h2>
        <p>{l.body}</p>
        <article className="stack">
          <h2 lang="ja">{l.ja}</h2>
          <Speak text={l.ja} />
          <p>{l.en}</p>
        </article>
        <h3>Try it yourself</h3>
        <p>{l.practice}</p>
        <Quiz
          {...l}
          done={!!data.lessons[l.id]}
          onPass={() => {
            update({ lessons: { ...data.lessons, [l.id]: today } });
            toast("Lesson cleared  +30 XP");
          }}
        />
        {data.lessons[l.id] && (
          <button
            className="btn primary"
            onClick={() => {
              const n = lessons[l.id + 1];
              if (n) set(n.level);
              open(n || null);
              window.scrollTo(0, 0);
            }}
          >
            {lessons[l.id + 1] ? "Next lesson" : "Back to learning path"}
          </button>
        )}
      </section>
    );
  }
  return (
    <section className="panel stack">
      <Tabs items={levels} value={level} set={set} />
      <div className="row">
        <h2>
          {
            [
              "First steps",
              "Everyday essentials",
              "Building sentences",
              "Connected speech",
              "Formal language",
              "Advanced interpretation",
              "Independent study",
            ][levels.indexOf(level)]
          }
        </h2>
        <small className="right">
          {done}/{rows.length} complete
        </small>
      </div>
      <Bar pct={(done / rows.length) * 100} />
      {rows.map((l) => (
        <button className="row result" key={l.id} onClick={() => open(l)}>
          <span className="pill">
            {data.lessons[l.id] ? (
              <Check size={16} />
            ) : (
              String(l.id + 1).padStart(2, "0")
            )}
          </span>
          {l.title}
          <ChevronRight className="right" />
        </button>
      ))}
      <small>
        Levels are study guides. Use the practice decks alongside lessons and
        the resource list for extended practice and exam preparation.
      </small>
    </section>
  );
}
export function Dojo() {
  const [tab, set] = useState("Learning path");
  const { data } = useApp();
  return (
    <>
      <Banner
        index={1}
        title="Japanese Training Facility"
        sub={`日本語 · ${Object.keys(data.lessons).length} of ${lessons.length} lessons complete`}
      />
      <Tabs
        items={["Learning path", "Flashcards", "Resources"]}
        value={tab}
        set={set}
      />
      {tab === "Learning path" ? (
        <Path />
      ) : tab === "Flashcards" ? (
        <Flashcards />
      ) : (
        <section className="panel stack">
          <h2>Continue your training</h2>
          <p>
            For listening and speaking, shadow a short recording. Read a
            transcript, repeat each line and compare your timing with the
            speaker. Lesson audio uses your browser’s Japanese voice when
            installed.
          </p>
          {[
            [
              "Japan Foundation · Irodori lessons and recordings",
              "https://www.irodori.jpf.go.jp/en/",
            ],
            [
              "Tae Kim · Grammar guide",
              "https://guidetojapanese.org/learn/grammar",
            ],
            [
              "Tadoku · Graded readers",
              "https://tadoku.org/japanese/en/free-books-en/",
            ],
            ["Jisho · Dictionary and kanji lookup", "https://jisho.org/"],
            [
              "OJAD · Pitch accent dictionary",
              "https://www.gavo.t.u-tokyo.ac.jp/ojad/eng/pages/home",
            ],
            [
              "JLPT · Official sample questions N5–N1",
              "https://www.jlpt.jp/e/samples/forlearners.html",
            ],
            ["J-STAGE · Read academic papers", "https://www.jstage.jst.go.jp/"],
          ].map(([title, url]) => (
            <External href={url} key={url}>
              {title}
            </External>
          ))}
        </section>
      )}
    </>
  );
}
