import React, { useState, useEffect } from "react";
import {
  ArrowRight,
  ChevronLeft,
  Check,
  RotateCcw,
  Mic,
  Pause,
  Play,
  Clock3,
} from "lucide-react";
import { Bar } from "../ui";
import { mix, units } from "./course";
import {
  labs,
  people,
  mapping,
  agreement,
  calibration,
  compare,
  crisis,
  workshop,
  story,
  followup,
} from "./training";

function Choices({ options, selected, onChange, locked = false }) {
  return (
    <div className="dtChoices">
      {options.map((label, i) => (
        <button
          key={i}
          disabled={locked}
          aria-pressed={selected === i}
          onClick={() => onChange(i)}
        >
          <b>{String.fromCharCode(65 + i)}</b>
          {label}
        </button>
      ))}
    </div>
  );
}
function MapLab({ finish }) {
  const [step, move] = useState(0),
    [choice, choose] = useState(null);
  const [question, correct, kind, why] = mapping[step];
  const hit = choice === correct;
  return (
    <>
      <p>
        A radio club and a theater group want to swap rooms for a live event.
        Match each decision to the person best placed to help.
      </p>
      <strong>
        Question {step + 1} of 4 · {question}
      </strong>
      <div className="dtPair">
        {people.map(([name, role, fact], i) => (
          <button
            className="dtPerson"
            key={name}
            aria-pressed={choice === i}
            disabled={hit}
            onClick={() => {
              choose(i);
              if (i === correct && step === mapping.length - 1) finish();
            }}
          >
            <strong>{name}</strong> · {role}
            <p>{fact}</p>
          </button>
        ))}
      </div>
      {choice !== null && (
        <div role="status" className="dtNote">
          {hit ? (
            <>
              <strong>{kind}.</strong> {why}
            </>
          ) : (
            "That person has influence in a different area. Look at what the decision requires and try again."
          )}
        </div>
      )}
      {hit && step < 3 && (
        <button
          className="btn dtGold"
          onClick={() => {
            choose(null);
            move(step + 1);
          }}
        >
          Next decision <ArrowRight />
        </button>
      )}
    </>
  );
}
function Deal({ finish }) {
  const [time, setTime] = useState(20),
    [first, order] = useState("Theater"),
    [setup, assign] = useState("Unassigned"),
    [tested, test] = useState(false);
  const { theater, success, needs } = agreement(time, first, setup);
  return (
    <>
      <p>
        Two groups have one 60-minute studio booking. Choir could rehearse
        elsewhere for 20 minutes. Theater could get 25 minutes. Each wants at
        least five minutes more than that alternative to justify sharing. The
        pianist must leave after 30 minutes.
      </p>
      <p>
        Both groups want a definite plan for setup and cleanup outside rehearsal
        time. Each has a crew available for one job. Design a deal both would
        accept.
      </p>
      <div className="dtNote stack">
        <div className="row">
          <strong>Choir · {time} min</strong>
          <strong className="right">Theater · {theater} min</strong>
        </div>
        <div className="dtSplit">
          <i style={{ width: (time / 60) * 100 + "%" }} />
        </div>
        <input
          type="range"
          min="5"
          max="55"
          step="5"
          value={time}
          aria-label="Choir minutes"
          onChange={(e) => {
            test(false);
            setTime(+e.target.value);
          }}
        />
        <label className="stack">
          Who rehearses first?
          <select
            value={first}
            onChange={(e) => {
              test(false);
              order(e.target.value);
            }}
          >
            <option>Choir</option>
            <option>Theater</option>
          </select>
        </label>
        <label className="stack">
          Who handles the equipment?
          <select
            value={setup}
            onChange={(e) => {
              test(false);
              assign(e.target.value);
            }}
          >
            <option value="Unassigned">Decide later</option>
            <option value="Separate teams">
              Choir sets up, theater packs up
            </option>
            <option value="One team">Choir does both jobs</option>
          </select>
        </label>
      </div>
      <button
        className="btn dtGold"
        onClick={() => {
          test(true);
          if (success) finish();
        }}
      >
        Test the deal
      </button>
      {tested && (
        <div role="status" className="stack">
          {needs.map(([met, need]) => (
            <div key={need} className={met ? "dtGood" : "dtCaution"}>
              {met ? "✓ Met" : "○ Unmet"} · {need}
            </div>
          ))}
          <p>
            {success
              ? "Both groups improve on their fallback plans. The uneven timing constraint mattered as much as the number of minutes."
              : "Change one term and test again. Consider when each person is needed as well as how much time they get."}
          </p>
        </div>
      )}
    </>
  );
}
function Forecast({ finish }) {
  const [results, set] = useState([]),
    [confidence, rate] = useState(70),
    [picked, choose] = useState(null);
  const [order] = useState(() => calibration.map(() => mix([0, 1])));
  const i = results.length;
  if (i === calibration.length) {
    const { accuracy, certainty, gap } = compare(results);
    return (
      <div className="stack">
        <h2>Your estimates</h2>
        {[
          ["Average confidence", certainty],
          ["Accuracy", accuracy],
        ].map(([name, n]) => (
          <div key={name}>
            <strong>
              {name} · {n}%
            </strong>
            <Bar pct={n} />
          </div>
        ))}
        <p>
          Your average confidence was{" "}
          {gap === 0
            ? "equal to your accuracy"
            : Math.abs(gap) +
              " percentage points " +
              (gap > 0 ? "above" : "below") +
              " your accuracy"}
          . This short round is a snapshot. Six answers cannot establish a
          personality trait or a stable pattern.
        </p>
        <div className="dtNote">
          For your next prediction, name one piece of evidence that would lower
          your confidence. Revisit the forecast after you learn what happened.
        </div>
      </div>
    );
  }
  const [prompt, answers, explanation] = calibration[i];
  const last = picked !== null,
    correct = order[i][picked] === 0;
  return (
    <>
      <p>
        Estimate how likely you are to get each answer right. The six questions
        mix evidence, leadership and simple probabilities.
      </p>
      <div>
        <small>Prediction {i + 1} of 6</small>
        <Bar pct={(100 * i) / 6} />
      </div>
      <h3>{prompt}</h3>
      <label className="stack">
        Confidence · {confidence}%
        <input
          type="range"
          min="50"
          max="100"
          step="5"
          disabled={last}
          value={confidence}
          onChange={(e) => rate(+e.target.value)}
        />
      </label>
      <Choices
        options={order[i].map((n) => answers[n])}
        selected={picked}
        onChange={choose}
        locked={last}
      />
      {last && (
        <>
          <div className="dtNote" role="status">
            <strong>{correct ? "Correct." : "Take another look."}</strong>{" "}
            {explanation}
          </div>
          <button
            className="btn dtGold"
            onClick={() => {
              set([...results, { ok: correct, confidence }]);
              choose(null);
              rate(70);
              if (i === 5) finish();
            }}
          >
            {i === 5 ? "Compare estimates" : "Next prediction"} <ArrowRight />
          </button>
        </>
      )}
    </>
  );
}
function Pressure({ finish }) {
  const [seen, inspect] = useState([]),
    [response, choose] = useState(null);
  const ready = seen.includes(0) && seen.includes(2);
  const pass = ready && response === 1;
  return (
    <>
      <p>
        Your film club has a premiere in two minutes. A teammate says an
        interview may need to be removed. You can check two sources before you
        decide what to do.
      </p>
      <strong>Inspect two sources · {seen.length} / 2</strong>
      <div className="dtPair">
        {crisis.map(([name, desc], i) => (
          <button
            key={name}
            className="dtPerson"
            aria-pressed={seen.includes(i)}
            disabled={seen.length === 2 || seen.includes(i)}
            onClick={() => inspect([...seen, i])}
          >
            <strong>{name}</strong>
            {seen.includes(i) && <p>{desc}</p>}
          </button>
        ))}
      </div>
      {seen.length === 2 && (
        <>
          <h3>What comes next?</h3>
          <Choices
            selected={response}
            onChange={(i) => {
              choose(i);
              if (i === 1 && ready) finish();
            }}
            locked={pass}
            options={[
              "Go live with the file marked FINAL.",
              "Pause, match the actual cut to permission records and play only a verified version.",
              "Cancel the entire showcase before checking whether a replacement is ready.",
            ]}
          />
          {response !== null && (
            <p role="status" className="dtNote">
              {
                [
                  "A filename and an audience cannot confirm consent. The cost of a delay is smaller than the cost of a privacy breach.",
                  ready
                    ? "You checked two independent requirements. Keeping calm gave you room to protect someone else and still make the premiere possible."
                    : "A pause is a good choice. Try again and pick both sources that can show which footage is authorized.",
                  "You prevented an immediate mistake, but a short pause could preserve a safe way to show the film.",
                ][response]
              }
            </p>
          )}
          {!pass && (
            <button
              className="btn"
              onClick={() => {
                choose(null);
                inspect([]);
              }}
            >
              Choose different sources
            </button>
          )}
        </>
      )}
    </>
  );
}
const prompts = [
  "Open with one concrete moment",
  "Acknowledge a concern",
  "Propose one specific change",
  "Invite a response or a refusal",
];
function Speech({ finish }) {
  const [topic, setTopic] = useState(0),
    [lines, edit] = useState(["", "", "", ""]),
    [seconds, count] = useState(60),
    [active, run] = useState(false),
    [checked, check] = useState([]);
  useEffect(() => {
    if (!active) return;
    const interval = setInterval(() => count((t) => Math.max(0, t - 1)), 1000);
    return () => clearInterval(interval);
  }, [active]);
  useEffect(() => {
    if (seconds === 0) run(false);
  }, [seconds]);
  const text = lines.join(" ").trim();
  const words = text ? text.split(/\s+/).length : 0;
  const ready = lines.every((x) => x.trim().length > 0);
  const sample = workshop[topic];
  function reset() {
    run(false);
    count(60);
    check([]);
  }
  return (
    <>
      <p>
        Build a short pitch, then practice saying it aloud. Your draft stays on
        this screen. No microphone or recording is used.
      </p>
      <label className="stack">
        Practice brief
        <select
          onChange={(e) => {
            setTopic(+e.target.value);
            edit(["", "", "", ""]);
            reset();
          }}
          value={topic}
        >
          {workshop.map((w, i) => (
            <option key={i} value={i}>
              {w.name}
            </option>
          ))}
        </select>
      </label>
      <div className="dtNote">{sample.situation}</div>
      <button
        className="btn"
        onClick={() => {
          edit([...sample.lines]);
          reset();
        }}
      >
        {text ? "Replace with example" : "Use example pitch"}
      </button>
      {prompts.map((label, i) => (
        <label key={label} className="stack">
          {i + 1}. {label}
          <textarea
            rows="2"
            maxLength={350}
            placeholder={sample.lines[i]}
            value={lines[i]}
            onChange={(e) => {
              edit(lines.map((x, n) => (i === n ? e.target.value : x)));
              reset();
            }}
          />
        </label>
      ))}
      <div className="stack dtNote">
        <div className="row wrap">
          <strong className="row">
            <Mic size={17} /> Rehearsal · {words} words
          </strong>
          <b className="row right">
            <Clock3 size={16} />
            {seconds}s
          </b>
        </div>
        <p>{text || "Your pitch will appear here."}</p>
        <Bar pct={(100 * (60 - seconds)) / 60} />
        <p>
          Take a breath after your opening. Slow down for the request, then
          leave room for a reply.
        </p>
        <div className="row wrap">
          <button
            className="btn dtGold"
            disabled={!ready || seconds === 0}
            onClick={() => run(!active)}
          >
            {active ? <Pause /> : <Play />}
            {active ? "Pause" : seconds === 60 ? "Start rehearsal" : "Resume"}
          </button>
          <button className="btn" onClick={reset}>
            <RotateCcw />
            Reset
          </button>
        </div>
      </div>
      {ready && (
        <>
          <h3>After rehearsing, check your pitch</h3>
          {[
            "I used a true or clearly fictional example.",
            "I named a concern fairly, then paused.",
            "I made a specific request people could decline.",
          ].map((label, i) => (
            <label key={i} className="row dtTick">
              <input
                type="checkbox"
                checked={checked.includes(i)}
                onChange={(e) =>
                  check(
                    e.target.checked
                      ? [...checked, i]
                      : checked.filter((n) => n !== i),
                  )
                }
              />
              {label}
            </label>
          ))}
          <button
            className="btn dtGold"
            disabled={checked.length !== 3 || seconds === 60}
            onClick={() => {
              run(false);
              finish();
            }}
          >
            Finish rehearsal
          </button>
        </>
      )}
    </>
  );
}
function Meeting({ finish }) {
  const [answers, decide] = useState([]),
    [step, move] = useState(0);
  if (step === story.length) {
    const outcomes = followup(answers);
    return (
      <>
        <h2>One week later</h2>
        <p>
          In this fictional team, each decision affects what happens next.
          Change one choice to compare possible outcomes.
        </p>
        {outcomes.map((text, i) => (
          <label key={i} className="dtNote stack">
            Decision {i + 1}
            <select
              value={answers[i]}
              onChange={(e) =>
                decide(answers.map((a, k) => (k === i ? +e.target.value : a)))
              }
            >
              {story[i].choices.map(([label], n) => (
                <option key={label} value={n}>
                  {label}
                </option>
              ))}
            </select>
            <strong>{story[i].choices[answers[i]][0]}</strong>
            <p>{text}</p>
          </label>
        ))}
        <p>
          Whose information would you miss if you only measured how quickly the
          meeting ended?
        </p>
      </>
    );
  }
  const { choices, prompt } = story[step],
    picked = answers[step];
  return (
    <>
      <small>Decision {step + 1} of 3</small>
      <h3>{prompt}</h3>
      <Choices
        options={choices.map((c) => c[0])}
        selected={picked}
        onChange={(i) => decide([...answers, i])}
        locked={picked !== undefined}
      />
      {picked !== undefined && (
        <>
          <div role="status" className="dtNote">
            {choices[picked][1]}
          </div>
          <button
            className="btn dtGold"
            onClick={() => {
              move(step + 1);
              if (step === 2) finish();
            }}
          >
            {step === 2 ? "See next week" : "Next decision"}
            <ArrowRight />
          </button>
        </>
      )}
    </>
  );
}
export function Lab({ index, back, complete, done, open }) {
  const [run, restart] = useState(0),
    [finished, end] = useState(false);
  const Activity = [MapLab, Deal, Forecast, Pressure, Speech, Meeting][index];
  return (
    <div className="reading stack">
      <div className="row wrap">
        <button className="link" onClick={back}>
          <ChevronLeft size={16} />
          All labs
        </button>
        <small className="right">
          {done ? "Completed" : "40 XP on first completion"}
        </small>
      </div>
      <section className="panel stack">
        <span className="dtLabel">
          Lab 0{index + 1} · {units[index].topic}
        </span>
        <h1>{labs[index][0]}</h1>
        <Activity
          key={run}
          finish={() => {
            if (!finished) complete();
            end(true);
          }}
        />
        {finished && (
          <div className="row dtGood" role="status">
            <Check size={19} />
            Lab complete
          </div>
        )}
        {finished && units[index + 1] && (
          <button
            className="btn dtGold"
            onClick={() => open(units[index + 1].lessons[0])}
          >
            Next unit · {units[index + 1].topic} <ArrowRight />
          </button>
        )}
        <div className="row wrap dtFoot">
          <button
            className="link"
            onClick={() => {
              restart(run + 1);
              end(false);
              window.scrollTo(0, 0);
            }}
          >
            <RotateCcw size={16} />
            Restart lab
          </button>
          <button
            className="link right"
            onClick={() => open(units[index].lessons[0])}
          >
            Related lessons <ArrowRight size={16} />
          </button>
        </div>
      </section>
    </div>
  );
}
