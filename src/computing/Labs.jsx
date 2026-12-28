import React, { useEffect, useRef, useState } from "react";
import { Play, RotateCcw, Undo2 } from "lucide-react";
import { Tabs } from "../ui";
import library from "skulpt/dist/skulpt-stdlib.js?raw";
import runtime from "skulpt/dist/skulpt.min.js?raw";
import { adder, bits, sample, simulate } from "./engine";

const examples = [
  [
    "Daily XP",
    "points = [10, 20, 15]\ntotal = 0\nfor value in points:\n    total = total + value\nprint(total)",
  ],
  [
    "Binary search",
    'items = [2, 4, 6, 8, 10]\ntarget = 8\nlo, hi = 0, len(items) - 1\nwhile lo <= hi:\n    mid = (lo + hi) // 2\n    print("Checking", items[mid])\n    if items[mid] == target:\n        print("Found at index", mid)\n        break\n    if items[mid] < target:\n        lo = mid + 1\n    else:\n        hi = mid - 1',
  ],
  [
    "Stack",
    'history = []\nhistory.append("red")\nhistory.append("blue")\nprint(history.pop())\nprint(history)',
  ],
  [
    "Fibonacci",
    "def fib(n):\n    a, b = 0, 1\n    for i in range(n):\n        a, b = b, a + b\n    return a\nprint(fib(10))",
  ],
];
// Each run gets a disposable interpreter in a worker. Only plain text is rendered.
const runner =
  runtime +
  "\n" +
  library +
  "\n" +
  `
self.onmessage=({data})=>{
 let output=''
 const finish=err=>self.postMessage((output+ (err?String(err):'')).slice(0,5000)||'Finished with no output. Try print().')
 try{
 Sk.configure({__future__:Sk.python3,execLimit:1200,output(s){output+=s;if(output.length>4800)throw Error('Output limit reached')},read(name){if(name==='src/builtin/sys.js')return Sk.builtinFiles.files[name];throw Error('Imports are unavailable in this lab.')},inputfun(){throw Error('Use a variable instead of input().')}})
 Sk.misceval.asyncToPromise(()=>Sk.importMainWithBody('<lab>',false,data,true)).then(()=>finish(),finish)
 }catch(e){finish(e)}
}
`;
export function Python({ starter }) {
  const [source, set] = useState(starter || examples[0][1]),
    [out, print] = useState(""),
    [busy, setBusy] = useState(false);
  const cancel = useRef(() => {});
  useEffect(() => () => cancel.current(), []);
  function run() {
    cancel.current();
    let url = URL.createObjectURL(
      new Blob([runner], { type: "text/javascript" }),
    );
    try {
      const worker = new Worker(url);
      const stop = (s) => {
        cancel.current();
        setBusy(false);
        print(s);
      };
      const timeout = setTimeout(
        () => stop("Time limit reached. Check the stopping condition."),
        3000,
      );
      cancel.current = () => {
        clearTimeout(timeout);
        worker.terminate();
      };
      worker.onmessage = (e) => stop(String(e.data));
      worker.onerror = () =>
        stop("The interpreter could not start in this browser.");
      print("");
      setBusy(true);
      worker.postMessage(source);
    } catch {
      setBusy(false);
      print("This browser blocked the Python worker. Try the offline copy.");
    } finally {
      URL.revokeObjectURL(url);
    }
  }
  return (
    <div className="stack playground">
      <div className="row wrap">
        <h3>Python lab</h3>
        {!starter && (
          <select
            aria-label="Load a Python example"
            defaultValue=""
            onChange={(e) => {
              if (e.target.value) {
                set(examples[+e.target.value][1]);
                print("");
                e.target.value = "";
              }
            }}
          >
            <option value="">Load example</option>
            {examples.map(([x], i) => (
              <option value={i} key={i}>
                {x}
              </option>
            ))}
          </select>
        )}
      </div>
      <textarea
        aria-label="Python code"
        spellCheck="false"
        value={source}
        onChange={(e) => set(e.target.value)}
        rows={Math.min(20, Math.max(5, source.split("\n").length + 1))}
      />
      <div className="row wrap">
        <button
          className="btn mint"
          disabled={busy || !source.trim()}
          onClick={run}
        >
          <Play />
          {busy ? "Running…" : "Run code"}
        </button>
        <button
          className="link"
          disabled={busy}
          onClick={() => {
            set(starter || examples[0][1]);
            print("");
          }}
        >
          <RotateCcw size={15} />
          Reset
        </button>
      </div>
      <pre role="status">{out || "Output appears here."}</pre>
      <small>
        Skulpt · Python 3 subset. Use variables instead of input or imports.
        Copy edits into notes to keep them.
      </small>
    </div>
  );
}

function Binary() {
  const [n, set] = useState(13);
  const values = bits(n);
  return (
    <div className="stack">
      <h2>Eight switches, one byte</h2>
      <p>
        Each switch adds its weight when on. Build 42, then turn on 128. Compare
        the signed and unsigned readings.
      </p>
      <div className="switches">
        {[128, 64, 32, 16, 8, 4, 2, 1].map((w, i) => (
          <button key={w} aria-pressed={!!(n & w)} onClick={() => set(n ^ w)}>
            <small>{w}</small>
            {values.binary[i]}
          </button>
        ))}
      </div>
      <div className="outputs">
        {[
          ["Unsigned", n],
          ["Signed", values.signed],
          ["Hex", "0x" + values.hex],
        ].map(([label, v]) => (
          <div key={label}>
            <small>{label}</small>
            <h2>{v}</h2>
          </div>
        ))}
      </div>
      <p>
        {n
          ? Array.from({ length: 8 }, (_, i) => 128 >> i)
              .filter((w) => n & w)
              .join(" + ")
          : "All off"}{" "}
        = {n}
      </p>
      <button className="btn" onClick={() => set(0)}>
        Clear bits
      </button>
    </div>
  );
}
function Circuit() {
  const [n, set] = useState(6);
  const a = n >> 2,
    b = (n >> 1) & 1,
    c = n & 1;
  const g = adder(a, b, c);
  return (
    <div className="stack">
      <h2>Full adder</h2>
      <p>
        Toggle each input. The first half adder combines A and B. The second
        adds the incoming carry.
      </p>
      <div className="switches">
        {["A", "B", "Carry in"].map((x, i) => (
          <button
            key={x}
            aria-pressed={!!(n & (4 >> i))}
            onClick={() => set(n ^ (4 >> i))}
          >
            <small>{x}</small>
            {[a, b, c][i]}
          </button>
        ))}
      </div>
      <div className="outputs">
        <div>
          <small>A XOR B</small>
          <h2>{g.first}</h2>
        </div>
        <div>
          <small>A AND B</small>
          <h2>{g.carry1}</h2>
        </div>
        <div>
          <small>
            {g.first} AND {c}
          </small>
          <h2>{g.carry2}</h2>
        </div>
      </div>
      <pre>
        {g.first} XOR {c} = {g.sum} (sum){"\n"}
        {g.carry1} OR {g.carry2} = {g.carry} (carry out)
      </pre>
      <h3>
        {a} + {b} + {c} = {a + b + c} in decimal · {g.carry}
        {g.sum} in binary
      </h3>
      <details>
        <summary>Check all eight combinations</summary>
        {Array.from({ length: 8 }, (_, i) => {
          const [x, y, z] = [i >> 2, (i >> 1) & 1, i & 1],
            r = adder(x, y, z);
          return (
            <button className="row result" key={i} onClick={() => set(i)}>
              {x} + {y} + {z} gives {r.carry}
              {r.sum} in binary
            </button>
          );
        })}
      </details>
    </div>
  );
}
function Quantum() {
  const [gates, change] = useState([]),
    [counts, record] = useState([]);
  const v = simulate(gates);
  function set(next) {
    change(next);
    record([]);
  }
  return (
    <div className="stack">
      <h2>Two-qubit simulator</h2>
      <p>
        Read the bits as AB. Start at 00. X flips a bit, H mixes amplitudes and
        Z flips the sign on the one component. CX flips B when A is one.
      </p>
      <div className="row wrap">
        {[
          ["Bell pair", ["HA", "CX"]],
          ["Interference", ["HA", "ZA", "HA"]],
          ["Equal chances", ["HA", "HB"]],
        ].map(([label, seq]) => (
          <button className="link" key={label} onClick={() => set(seq)}>
            {label}
          </button>
        ))}
      </div>
      <div className="gatepath">
        ∣00⟩{" "}
        {gates.map((g, i) => (
          <span key={i}>{g}</span>
        ))}
      </div>
      {["A", "B"].map((q) => (
        <div className="row" key={q}>
          <strong>Qubit {q}</strong>
          {["H", "X", "Z"].map((g) => (
            <button
              className="btn"
              key={g}
              aria-label={g + " on " + q}
              disabled={gates.length >= 40}
              onClick={() => set([...gates, g + q])}
            >
              {g}
            </button>
          ))}
        </div>
      ))}
      <div className="row wrap">
        <button
          className="btn"
          disabled={gates.length >= 40}
          onClick={() => set([...gates, "CX"])}
        >
          CX · A controls B
        </button>
        <button
          className="link"
          disabled={!gates.length}
          onClick={() => set(gates.slice(0, -1))}
        >
          <Undo2 size={16} />
          Undo
        </button>
        <button className="link" onClick={() => set([])}>
          Reset
        </button>
      </div>
      <small>State · Signed amplitude · Probability</small>
      {v.map((a, i) => (
        <div className="row probability" key={i}>
          <b>{i.toString(2).padStart(2, "0")}</b>
          <code>{Math.abs(a) < 1e-8 ? "0.000" : a.toFixed(3)}</code>
          <div className="bar">
            <i style={{ width: 100 * a * a + "%" }} />
          </div>
          <strong>{+(100 * a * a).toFixed(2)}%</strong>
        </div>
      ))}
      <button
        className="btn mint"
        onClick={() => record([sample(v, 256), ...counts].slice(0, 3))}
      >
        Sample 256 shots
      </button>
      <div role="status">
        {counts.map((r, i) => (
          <p key={i}>
            Batch {counts.length - i} ·{" "}
            {r
              .map((n, j) => j.toString(2).padStart(2, "0") + " = " + n)
              .join(" / ")}
          </p>
        ))}
      </div>
      <small>
        Ideal simulation with real amplitudes. Each shot repeats the circuit
        from the start. Shows the last three batches. Editing the circuit clears
        them.
      </small>
    </div>
  );
}
export function Labs({ initial = "Python" }) {
  const [lab, set] = useState(initial);
  const labs = { Python, Binary, Circuit, Quantum };
  const View = labs[lab];
  return (
    <section className="panel reading stack">
      <Tabs items={Object.keys(labs)} value={lab} set={set} />
      <View />
    </section>
  );
}
