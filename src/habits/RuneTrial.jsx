import React, { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  Check,
  Eye,
  LockKeyholeOpen,
  RotateCcw,
  X,
} from "lucide-react";
import { Modal } from "../ui";
import "./trial.css";

const runes = [
  {
    name: "Flame",
    color: "#ff92b5",
    path: "M16 2 26 15 25 23 16 30 7 23 5 12 12 16ZM16 16 12 23 16 30 20 23Z",
  },
  {
    name: "Moon",
    color: "#c29aff",
    path: "M17 3 8 7 3 16 8 25 17 29 26 24 29 17 21 21 14 18 11 11ZM23 3 24 7 28 9 24 10 23 14 22 10 18 9 22 7Z",
  },
  {
    name: "Leaf",
    color: "#6ee7d2",
    path: "M6 26 4 16 10 8 27 4 26 19 17 26ZM4 29 21 11M14 18 13 12M14 18 21 19",
  },
  {
    name: "Bolt",
    color: "#ffcf87",
    path: "M17 3 5 19H15L10 30 28 12H18L24 3ZM5 8H8M24 24H27",
  },
];

function Rune({ index }) {
  const { name, color, path } = runes[index];
  return (
    <>
      <svg
        className="rt-glyph"
        viewBox="0 0 32 32"
        style={{ color }}
        aria-hidden="true"
      >
        <path d={path} />
      </svg>
      {name}
    </>
  );
}

function Seal() {
  return (
    <svg
      className="rt-seal"
      aria-hidden="true"
      viewBox="-160 -90 320 180"
      fill="none"
      stroke="currentColor"
    >
      <circle r="122" />
      <circle r="109" strokeWidth="6" strokeDasharray="1 6.13" />
      <circle r="101" />
      <path d="M0-78 78 0 0 78-78 0Z M-55-55H55V55H-55Z" />
      {[0, 90, 180, 270].map((angle) => (
        <g key={angle} transform={`rotate(${angle})`}>
          <path d="M115 0 78 14 53 0 78-14ZM77 0 90-5 104 0 90 5Z" />
          <path
            d="M133 0 123-2 121-10 119-2 109 0 119 2 121 10 123 2Z"
            fill="currentColor"
          />
        </g>
      ))}
    </svg>
  );
}

function pattern(length) {
  const sequence = [];
  for (let i = 0; i < length; i++) {
    const options = runes.map((_, j) => j).filter((j) => j !== sequence.at(-1));
    sequence.push(options[Math.floor(Math.random() * options.length)]);
  }
  return sequence;
}

function instructions({
  studying,
  wrong,
  complete,
  passed,
  practice,
  nextLength,
}) {
  if (studying)
    return {
      heading: "Remember the order",
      help: practice
        ? "Practice matching three sequences at your own pace."
        : "Match all three sequences to unlock your bonus.",
      button: "Start recall",
      Icon: ArrowRight,
    };
  if (wrong)
    return {
      heading: "That rune doesn’t match",
      help: "Review the sequence and try again as often as you like.",
      button: "Try again",
      Icon: RotateCcw,
    };
  if (complete)
    return {
      heading: practice ? "Practice complete" : "Trial complete",
      help: practice
        ? "You matched all three sequences."
        : "All three sequences matched. Your bonus is ready.",
      button: practice ? "Finish practice" : "Unlock bonus",
      Icon: practice ? Check : LockKeyholeOpen,
    };
  if (passed)
    return {
      heading: "Round cleared",
      help: `Next up, a sequence of ${nextLength} runes.`,
      button: "Next round",
      Icon: ArrowRight,
    };
  return {
    heading: "Repeat the sequence",
    help: "Select the runes in order or use keys 1–4.",
    button: "Review sequence",
    Icon: RotateCcw,
  };
}

export function RuneTrial({ close, onClear, practice = false }) {
  const [rounds] = useState(() => [3, 4, 5].map(pattern));
  const [round, setRound] = useState(0);
  const [guided, setGuided] = useState(false);
  const [attempt, setAttempt] = useState(null);
  const sequence = rounds[round];
  const studying = attempt === null;
  const last = attempt?.at(-1);
  const wrong = last !== undefined && last !== sequence[attempt.length - 1];
  const matched = (attempt?.length ?? 0) - Number(wrong);
  const passed = matched === sequence.length;
  const playing = !studying && !passed && !wrong;
  const complete = passed && round === rounds.length - 1;
  const { heading, help, button, Icon } = instructions({
    studying,
    wrong,
    complete,
    passed,
    practice,
    nextLength: rounds[round + 1]?.length,
  });
  const action = useRef(null);
  const firstChoice = useRef(null);

  useEffect(() => {
    (playing ? firstChoice : action).current?.focus();
  }, [playing, studying]);

  function pick(index) {
    if (playing) setAttempt([...attempt, index]);
  }

  function advance() {
    if (complete) return onClear();
    if (passed) setRound(round + 1);
    setAttempt(studying ? [] : null);
  }

  function shortcut(event) {
    if (
      !playing ||
      event.repeat ||
      event.metaKey ||
      event.ctrlKey ||
      event.altKey
    )
      return;
    if (/^[1-4]$/.test(event.key)) {
      event.preventDefault();
      pick(Number(event.key) - 1);
    }
  }

  return (
    <Modal title={practice ? "Rune practice" : "Rune trial"} close={close}>
      <div className="rune-trial" onKeyDown={shortcut}>
        <div className="rt-progress">
          <span>
            Round {round + 1} of {rounds.length}
          </span>
          <div aria-hidden="true">
            {rounds.map((_, i) => (
              <i
                key={i}
                className={
                  i < round || (i === round && passed)
                    ? "rt-done"
                    : i === round
                      ? "rt-current"
                      : ""
                }
              />
            ))}
          </div>
          <span>
            {studying
              ? `${sequence.length} runes`
              : `${matched} of ${sequence.length} matched`}
          </span>
        </div>
        <div className="rt-board">
          <Seal />
          <h3
            className={wrong ? "rt-miss" : ""}
            aria-live="polite"
            aria-atomic="true"
          >
            {heading}
            <span className="rt-access">
              . Round {round + 1}. {matched} of {sequence.length} matched.
              {studying &&
                sequence.map((index) => runes[index].name).join(", ")}
              {playing &&
                guided &&
                ` Next rune is ${runes[sequence[matched]].name}.`}
            </span>
          </h3>
          <ol className="rt-sequence" aria-label="Rune sequence">
            {sequence.map((index, i) => {
              const hit = i < matched;
              const current = !studying && i === matched;
              const miss = wrong && current;
              const shown = hit || studying || guided;
              return (
                <li
                  key={i}
                  className={
                    hit ? "rt-hit" : miss ? "rt-miss" : current ? "rt-next" : ""
                  }
                >
                  {shown ? (
                    <Rune index={index} />
                  ) : (
                    <span className="rt-unknown">{i + 1}</span>
                  )}
                  {hit && <Check className="rt-tag" aria-label="Matched" />}
                  {miss && <X className="rt-tag" aria-label="Missed" />}
                </li>
              );
            })}
          </ol>
        </div>
        <p>{help}</p>
        {studying ? (
          <label className="rt-guide">
            <Eye aria-hidden="true" size={19} />
            <span>
              Guided mode<small>Keep the sequence visible.</small>
            </span>
            <input
              type="checkbox"
              aria-label="Guided mode"
              checked={guided}
              onChange={(e) => setGuided(e.target.checked)}
            />
          </label>
        ) : (
          <div className="rt-keys" role="group" aria-label="Rune choices">
            {runes.map(({ name, color }, i) => (
              <button
                key={name}
                ref={i === 0 ? firstChoice : null}
                aria-label={name}
                aria-keyshortcuts={String(i + 1)}
                style={{ "--rt-color": color }}
                className={last === i ? "rt-lit" : ""}
                disabled={!playing}
                onClick={() => pick(i)}
              >
                <Rune index={i} />
                <kbd aria-hidden="true">{i + 1}</kbd>
              </button>
            ))}
          </div>
        )}
        <button
          ref={action}
          className={playing ? "btn rt-review" : "btn primary"}
          onClick={advance}
        >
          <Icon size={16} aria-hidden="true" />
          {button}
        </button>
      </div>
    </Modal>
  );
}
