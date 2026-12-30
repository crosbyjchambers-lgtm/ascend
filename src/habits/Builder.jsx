import React, { useId, useState } from "react";
import {
  BookOpen,
  Brain,
  Check,
  ChevronRight,
  Droplets,
  Dumbbell,
  Footprints,
  PenLine,
  Search,
  SearchX,
  Sparkles,
  Trash2,
  Users,
} from "lucide-react";
import { Modal, useApp } from "../ui";
import { catalog } from "./catalog.js";
import { areas, groupOf } from "./engine.js";
import "./builder.css";

const categories = [
  "Movement",
  "Strength & skill",
  "Mentality",
  "Grooming",
  "Hygiene",
  "Relationships",
];
const catsByArea = areas.map((_, i) =>
  [...categories.keys()].filter((cat) => groupOf({ cat }) === i),
);
const icons = [Footprints, Dumbbell, Brain, Sparkles, Droplets, Users];
const units = {
  check: "Check-off",
  min: "Minutes",
  pages: "Pages",
  times: "Times",
  steps: "Steps",
};
const week = [1, 2, 3, 4, 5, 6, 0];
const dayNames = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];
const presets = { Daily: week, Weekdays: week.slice(0, 5) };
const normalize = (text) => text.trim().replace(/\s+/g, " ").toLowerCase();

function draftFor(quest, area) {
  return {
    title: quest?.title ?? "",
    cat: quest?.cat ?? catsByArea[area]?.[0] ?? 0,
    xp: quest?.xp ?? 25,
    target: quest?.target ?? 1,
    unit: quest?.unit ?? "check",
    when: quest?.when ?? "Anytime",
    days: quest?.days ?? week,
    tip: quest?.tip ?? "",
  };
}

function AreaOptions() {
  return areas.map(({ title }, i) => (
    <option key={title} value={i}>
      {title}
    </option>
  ));
}

function Library({ names, area, filter, pick }) {
  const [search, setSearch] = useState("");
  const query = normalize(search);
  const added = (q) => names.has(normalize(q.title));
  const matches = catalog
    .filter(({ cat, title, tip }) => {
      const index = groupOf({ cat });
      return (
        (area === -1 || area === index) &&
        normalize(
          [title, tip, areas[index].title, categories[cat]].join(" "),
        ).includes(query)
      );
    })
    .sort((a, b) => Number(added(a)) - Number(added(b)));

  return (
    <>
      <div className="qb-pair qb-filters">
        <div className="qb-search">
          <Search size={17} aria-hidden="true" />
          <input
            type="search"
            aria-label="Search quests"
            placeholder="Search quests"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <select
          aria-label="Filter by area"
          value={area}
          onChange={(e) => filter(+e.target.value)}
        >
          <option value={-1}>All areas</option>
          <AreaOptions />
        </select>
      </div>
      <div className="qb-between qb-summary">
        <span role="status">
          {matches.length} {matches.length === 1 ? "quest" : "quests"}
        </span>
        {matches.length > 0 && <small>Choose one to customize</small>}
      </div>
      <div className="qb-results" key={area + ":" + query}>
        {matches.map((q) => {
          const Icon = icons[q.cat];
          return (
            <button key={q.title} className="qb-card" onClick={() => pick(q)}>
              <span
                className="qb-symbol"
                style={{ "--qb-color": areas[groupOf(q)].color }}
                title={categories[q.cat]}
              >
                <Icon size={18} aria-hidden="true" />
              </span>
              <strong>{q.title}</strong>
              <span className="qb-reward">+{q.xp} XP</span>
              <small>{q.tip}</small>
              {added(q) ? (
                <Check
                  className="qb-added"
                  size={16}
                  role="img"
                  aria-label="Already added"
                />
              ) : (
                <ChevronRight size={16} aria-hidden="true" />
              )}
            </button>
          );
        })}
        {!matches.length && (
          <div className="qb-empty">
            <SearchX size={28} aria-hidden="true" />
            <strong>No matching quests</strong>
            <button
              className="link"
              onClick={() => {
                setSearch("");
                filter(-1);
              }}
            >
              Show all quests
            </button>
          </div>
        )}
      </div>
    </>
  );
}

function Repeat({ days, change }) {
  return (
    <div className="qb-repeat" role="group" aria-label="Repeat on">
      <div className="qb-between">
        Repeat on
        <div>
          {Object.entries(presets).map(([label, values]) => (
            <button
              key={label}
              type="button"
              aria-pressed={
                days.length === values.length &&
                values.every((day) => days.includes(day))
              }
              onClick={() => change(values)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
      <div className="qb-days">
        {week.map((day) => (
          <button
            type="button"
            key={day}
            aria-label={dayNames[day]}
            aria-pressed={days.includes(day)}
            onClick={() =>
              change(
                week.filter((d) =>
                  d === day ? !days.includes(d) : days.includes(d),
                ),
              )
            }
          >
            {dayNames[day].slice(0, 3)}
          </button>
        ))}
      </div>
    </div>
  );
}

function QuestForm({ draft, setDraft, names, reset, onSave, onRemove }) {
  const { title, cat, xp, unit, target, when, days, tip } = draft;
  const area = groupOf(draft);
  const cats = catsByArea[area];
  const change = (patch) => setDraft({ ...draft, ...patch });
  const duplicate = names.has(normalize(title));
  const badTarget =
    unit !== "check" && (!Number.isSafeInteger(+target) || +target <= 0);
  let error = "";
  if (duplicate) error = "You already have a quest with this name.";
  else if (badTarget) error = "Enter a whole number greater than zero.";
  else if (!days.length) error = "Choose at least one day.";
  function submit(e) {
    e.preventDefault();
    if (error || !title.trim()) return;
    onSave({
      ...draft,
      title: title.trim(),
      target: unit === "check" ? 1 : +target,
      tip: tip.trim(),
    });
  }
  return (
    <form className="qb-form" onSubmit={submit}>
      <div className="qb-fields">
        <div>
          <div className="qb-between">
            <label htmlFor="qb-name">Quest name</label>
            {reset && (
              <button type="button" className="link" onClick={reset}>
                Start blank
              </button>
            )}
          </div>
          <input
            id="qb-name"
            required
            maxLength={100}
            placeholder="e.g. Practice Japanese for 10 minutes"
            value={title}
            aria-invalid={duplicate}
            onChange={(e) => change({ title: e.target.value })}
          />
        </div>
        <div className="qb-pair qb-area">
          <label>
            Area
            <select
              value={area}
              onChange={(e) => change({ cat: catsByArea[e.target.value][0] })}
            >
              <AreaOptions />
            </select>
          </label>
          {cats.length > 1 && (
            <label>
              Subcategory
              <select
                value={cat}
                onChange={(e) => change({ cat: +e.target.value })}
              >
                {cats.map((c) => (
                  <option key={c} value={c}>
                    {categories[c]}
                  </option>
                ))}
              </select>
            </label>
          )}
        </div>
        <div className="qb-pair">
          <label>
            Time block
            <select
              value={when}
              onChange={(e) => change({ when: e.target.value })}
            >
              {["Anytime", "Morning", "Afternoon", "Evening"].map((time) => (
                <option key={time}>{time}</option>
              ))}
            </select>
          </label>
          <label>
            Reward
            <select
              value={xp}
              onChange={(e) => change({ xp: +e.target.value })}
            >
              {Array.from({ length: 10 }, (_, i) => (i + 1) * 5).map(
                (points) => (
                  <option key={points} value={points}>
                    {points} XP
                  </option>
                ),
              )}
            </select>
          </label>
        </div>
        <div className="qb-pair">
          <label>
            Track by
            <select
              value={unit}
              onChange={(e) => change({ unit: e.target.value })}
            >
              {Object.entries(units).map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </label>
          {unit !== "check" && (
            <label>
              Target
              <input
                type="number"
                inputMode="numeric"
                min={1}
                step={1}
                required
                value={target}
                aria-invalid={badTarget}
                onChange={(e) => change({ target: e.target.value })}
              />
            </label>
          )}
        </div>
        <Repeat days={days} change={(days) => change({ days })} />
        <label>
          <span className="qb-between">
            <span>
              Tip <small>(optional)</small>
            </span>
            <small>{tip.length}/140</small>
          </span>
          <textarea
            rows={2}
            maxLength={140}
            placeholder="What will help you get started?"
            value={tip}
            onChange={(e) => change({ tip: e.target.value })}
          />
        </label>
      </div>
      <div className="qb-footer">
        {error && <div role="alert">{error}</div>}
        <div className="qb-between">
          {onRemove && (
            <button
              className="link danger"
              type="button"
              onClick={() => {
                if (
                  window.confirm(
                    "Remove this quest? Past completions and XP will stay in your history.",
                  )
                )
                  onRemove();
              }}
            >
              <Trash2 size={16} aria-hidden="true" />
              Remove
            </button>
          )}
          <button
            type="submit"
            className="btn primary"
            disabled={!title.trim() || !!error}
          >
            <Check size={17} aria-hidden="true" />
            Save quest
          </button>
        </div>
      </div>
    </form>
  );
}

export function Builder({
  quest,
  area = -1,
  initialTab = "library",
  close,
  onSave,
  onRemove,
}) {
  const { data } = useApp();
  const id = useId();
  const [tab, setTab] = useState(quest ? "custom" : initialTab);
  const [filter, setFilter] = useState(area);
  const [draft, setDraft] = useState(quest ? draftFor(quest) : null);
  const [fromLibrary, setFromLibrary] = useState(false);
  const names = new Set(
    data.habits
      .filter((h) => !quest || h.id !== quest.id)
      .map((h) => normalize(h.title)),
  );
  function show(next) {
    setTab(next);
    document.getElementById(id + next).focus();
  }
  function pick(preset) {
    setFromLibrary(true);
    setDraft(draftFor(preset));
    show("custom");
  }
  return (
    <Modal title={quest ? "Edit quest" : "Add quest"} close={close}>
      <div className="quest-builder">
        {!quest && (
          <div
            className="qb-tabs"
            role="tablist"
            aria-label="Quest source"
            onKeyDown={(e) => {
              if (["ArrowLeft", "ArrowRight", "Home", "End"].includes(e.key)) {
                e.preventDefault();
                if (e.key === "Home") show("library");
                else if (e.key === "End") show("custom");
                else show(tab === "library" ? "custom" : "library");
              }
            }}
          >
            {["library", "custom"].map((name) => (
              <button
                key={name}
                id={id + name}
                role="tab"
                aria-controls={id + name + "-panel"}
                aria-selected={tab === name}
                tabIndex={tab === name ? 0 : -1}
                onClick={() => setTab(name)}
              >
                {name === "library" ? (
                  <>
                    <BookOpen size={16} />
                    Quest library
                  </>
                ) : (
                  <>
                    <PenLine size={16} />
                    Custom quest
                  </>
                )}
              </button>
            ))}
          </div>
        )}
        {!quest && (
          <div
            className="qb-panel"
            role="tabpanel"
            id={id + "library-panel"}
            aria-labelledby={id + "library"}
            hidden={tab !== "library"}
          >
            <Library
              names={names}
              area={filter}
              filter={setFilter}
              pick={pick}
            />
          </div>
        )}
        <div
          className="qb-panel"
          role={quest ? undefined : "tabpanel"}
          id={id + "custom-panel"}
          aria-labelledby={quest ? undefined : id + "custom"}
          hidden={tab !== "custom"}
        >
          <QuestForm
            draft={draft ?? draftFor(null, filter)}
            setDraft={setDraft}
            names={names}
            reset={
              fromLibrary
                ? () => {
                    setDraft(null);
                    setFromLibrary(false);
                  }
                : null
            }
            onSave={onSave}
            onRemove={quest ? onRemove : null}
          />
        </div>
      </div>
    </Modal>
  );
}
