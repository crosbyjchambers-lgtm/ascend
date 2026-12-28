import React, { useState } from "react";
import {
  Bookmark,
  Check,
  Plus,
  Trash2,
  Download,
  ArrowLeft,
  BookOpen,
  FlaskConical,
} from "lucide-react";
import { Banner, Quiz, Tabs, External, useApp, download } from "./ui";
import { articles } from "./articles";
const fields = [
  "Hypothesis",
  "Prediction and measurement",
  "Evidence and sources",
  "Alternative explanations",
  "What would change my mind?",
  "Findings and limitations",
];
const hints = [
  "I think … because …",
  "State the comparison, outcome and timeframe.",
  "Record observations and citations separately from your interpretation.",
  "What other factors might explain the pattern?",
  "Describe a result that would challenge the prediction.",
  "What can you conclude? What remains uncertain?",
];
function Papers({ draft, edit }) {
  const { data, update, today, toast } = useApp();
  const create = () =>
    edit({
      id: crypto.randomUUID(),
      title: "",
      stage: "Idea",
      notes: fields.map(() => ""),
      day: today,
    });
  const exists = draft && data.papers.some((p) => p.id === draft.id);
  function save() {
    if (!draft.title.trim()) return;
    update({
      papers: [
        { ...draft, day: today },
        ...data.papers.filter((p) => p.id !== draft.id),
      ],
    });
    edit(null);
    toast("Hypothesis saved locally");
  }
  function exportPaper() {
    download(
      "hypothesis-" + today + ".md",
      "# " +
        draft.title +
        "\n\n" +
        draft.stage +
        " · " +
        today +
        "\n\n" +
        fields.map((f, i) => "## " + f + "\n\n" + draft.notes[i]).join("\n\n"),
    );
  }
  if (draft)
    return (
      <section className="panel stack reading">
        <div className="row">
          <button className="link" onClick={() => edit(null)}>
            Discard edits
          </button>
          <button
            className="btn primary right"
            disabled={!draft.title.trim()}
            onClick={save}
          >
            Save draft
          </button>
        </div>
        <label>
          Title
          <input
            autoFocus
            placeholder="Give this hypothesis a short name"
            value={draft.title}
            onChange={(e) => edit({ ...draft, title: e.target.value })}
          />
        </label>
        <label>
          Status
          <select
            value={draft.stage}
            onChange={(e) => edit({ ...draft, stage: e.target.value })}
          >
            {[
              "Idea",
              "Reviewing evidence",
              "Revising",
              "Ready for review",
              "Archived",
            ].map((a) => (
              <option key={a}>{a}</option>
            ))}
          </select>
        </label>
        {fields.map((f, i) => (
          <label key={f}>
            {f}
            <textarea
              rows={3}
              placeholder={hints[i]}
              value={draft.notes[i]}
              onChange={(e) =>
                edit({
                  ...draft,
                  notes: draft.notes.map((n, j) =>
                    i === j ? e.target.value : n,
                  ),
                })
              }
            />
          </label>
        ))}
        <small>
          Stored locally without encryption. Export a Markdown file to review
          before publishing. Nothing is posted automatically.
        </small>
        <div className="row wrap">
          {exists && (
            <button
              className="link danger"
              onClick={() => {
                if (confirm("Delete this hypothesis?")) {
                  update({
                    papers: data.papers.filter((p) => p.id !== draft.id),
                  });
                  edit(null);
                }
              }}
            >
              <Trash2 size={15} />
              Delete
            </button>
          )}
          <button
            className="btn"
            onClick={exportPaper}
            disabled={!draft.title.trim()}
          >
            <Download />
            Markdown
          </button>
          <button
            className="btn primary right"
            disabled={!draft.title.trim()}
            onClick={save}
          >
            Save
          </button>
        </div>
      </section>
    );
  return (
    <>
      <div className="row wrap">
        <h2>Hypotheses</h2>
        <button className="btn primary right" onClick={create}>
          <Plus />
          New hypothesis
        </button>
      </div>
      {!data.papers.length && (
        <section className="center panel stack">
          <FlaskConical />
          <h3>Start with a question</h3>
          <p>
            Does recalling new vocabulary before rereading it improve how much
            you remember a day later? Record a prediction, the evidence and what
            might prove you wrong.
          </p>
        </section>
      )}
      {data.papers.map((p) => (
        <button
          key={p.id}
          className="panel row"
          style={{ textAlign: "left" }}
          onClick={() => edit(p)}
        >
          <h3>{p.title}</h3>
          <span className="pill right">{p.stage}</span>
          <small>{p.day}</small>
        </button>
      ))}
    </>
  );
}
export function Lab() {
  const { data, update, toast, go } = useApp();
  const [tab, set] = useState("Training"),
    [filter, choose] = useState("All topics"),
    [selected, open] = useState(null),
    [draft, edit] = useState(null);
  const list = articles
    .map((a, i) => ({ a, i }))
    .filter(
      ({ a, i }) =>
        filter === "All topics" ||
        filter === a[0] ||
        (filter === "Saved" && data.bookmarks.includes(i)),
    );
  function bookmark(i) {
    const saved = data.bookmarks.includes(i);
    return (
      <button
        className="icon right"
        onClick={() =>
          update({
            bookmarks: saved
              ? data.bookmarks.filter((n) => n !== i)
              : [...data.bookmarks, i],
          })
        }
        aria-label={saved ? "Remove bookmark" : "Save article"}
      >
        <Bookmark size={18} fill={saved ? "#b08bff" : "none"} />
      </button>
    );
  }
  if (selected !== null) {
    const [
      topic,
      title,
      body,
      more,
      question,
      right,
      wrong,
      explain,
      source,
      url,
    ] = articles[selected];
    return (
      <section className="panel stack reading">
        <div className="row">
          <button className="link" onClick={() => open(null)}>
            All lessons
          </button>
          {bookmark(selected)}
        </div>
        <em>{topic}</em>
        <h2>{title}</h2>
        <p>{body}</p>
        <p>{more}</p>
        <External href={url}>{source}</External>
        <Quiz
          {...{ question, right, wrong, explain }}
          done={data.read.includes(selected)}
          onPass={() => {
            update({ read: [...data.read, selected] });
            toast("Knowledge check passed  +25 XP");
          }}
        />
        <button
          className="btn"
          onClick={() => {
            edit({
              title: "",
              id: crypto.randomUUID(),
              stage: "Idea",
              notes: ["", "", source + " — " + url, "", "", ""],
            });
            open(null);
            set("Hypotheses");
            window.scrollTo(0, 0);
          }}
        >
          <FlaskConical />
          Start a hypothesis with this source
        </button>
      </section>
    );
  }
  return (
    <>
      <Banner
        index={2}
        title="Mind Lab"
        sub={`Neuroscience & psychology · ${data.read.length} of ${articles.length} lessons complete`}
      />
      <Tabs
        items={["Training", "Psychology Study", "Discoveries", "Hypotheses"]}
        value={tab}
        set={(v) => (v === "Psychology Study" ? go(11) : set(v))}
      />
      {tab === "Training" ? (
        <>
          <button
            className="psEntry"
            onClick={() => go(11)}
            aria-label="Open dark psychology course"
          >
            <span className="psLabel">Dark psychology · 60 lessons</span>
            <h2>Psychology Study</h2>
            <span>
              Explore manipulation, patient perspectives and safer responses.
            </span>
          </button>
          <div className="row">
            <h2>Reading room</h2>
            <select
              className="right"
              aria-label="Topic"
              value={filter}
              onChange={(e) => choose(e.target.value)}
            >
              {[
                "All topics",
                "Neuroscience",
                "Psychology",
                "Research methods",
                "Saved",
              ].map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </div>
          <div className="sectiongrid">
            {list.map(({ a, i }) => (
              <section className="panel stack" key={i}>
                <div className="row">
                  <em>{a[0]}</em>
                  {bookmark(i)}
                </div>
                <h2>{a[1]}</h2>
                <p>{a[2].split(". ")[0]}.</p>
                <button
                  className="link"
                  style={{ marginTop: "auto" }}
                  onClick={() => {
                    open(i);
                    window.scrollTo(0, 0);
                  }}
                >
                  {data.read.includes(i) ? (
                    <>
                      <Check size={16} />
                      Review lesson
                    </>
                  ) : (
                    <>
                      <BookOpen size={16} />
                      Read lesson · 25 XP
                    </>
                  )}
                </button>
              </section>
            ))}
          </div>
          {!list.length && <p>Bookmark a lesson to keep it here.</p>}
        </>
      ) : tab === "Hypotheses" ? (
        <Papers draft={draft} edit={edit} />
      ) : (
        <section className="panel stack">
          <h2>Explore current research</h2>
          <p>
            Open a publication or a date-sorted research search. Check the
            methods and sample size before drawing a conclusion. Some journals
            require subscriptions.
          </p>
          {[
            [
              "PubMed · Latest memory and learning reviews",
              "https://pubmed.ncbi.nlm.nih.gov/?term=memory+learning+neuroscience+review&sort=date",
            ],
            [
              "PubMed · Recent cognitive psychology papers",
              "https://pubmed.ncbi.nlm.nih.gov/?term=cognitive+psychology&sort=date",
            ],
            [
              "NIH · Research Matters",
              "https://www.nih.gov/news-events/nih-research-matters",
            ],
            [
              "BrainFacts · Brain science explained",
              "https://www.brainfacts.org/",
            ],
            [
              "Association for Psychological Science · Research news",
              "https://www.psychologicalscience.org/news",
            ],
            [
              "eLife · Neuroscience",
              "https://elifesciences.org/subjects/neuroscience",
            ],
            [
              "OpenStax · Psychology 2e textbook",
              "https://openstax.org/details/books/psychology-2e",
            ],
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
