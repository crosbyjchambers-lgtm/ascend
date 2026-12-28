import React, { useContext, useEffect, useState, useRef } from "react";
import { X, Check, ArrowUpRight } from "lucide-react";
export const Context = React.createContext();
export const useApp = () => useContext(Context);
export function Modal({ title, close, children }) {
  const ref = useRef();
  useEffect(() => {
    const el = ref.current;
    el.showModal();
    return () => el.close();
  }, []);
  return (
    <dialog
      ref={ref}
      onCancel={close}
      aria-label={title}
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <div className="pad stack">
        <div className="row">
          <h2>{title}</h2>
          <button className="icon right" aria-label="Close" onClick={close}>
            <X />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  );
}
export function Tabs({ items, value, set }) {
  return (
    <div className="tabs">
      {items.map((a) => (
        <button
          key={a}
          onClick={() => set(a)}
          className={value === a ? "active" : ""}
        >
          {a}
        </button>
      ))}
    </div>
  );
}
export function Banner({ index, title, sub, children }) {
  return (
    <section className={"banner skin" + index}>
      <div className="art" />
      <div>
        <h1>{title}</h1>
        <p>{sub}</p>
        {children}
      </div>
    </section>
  );
}
export function Bar({ pct }) {
  return (
    <div className="bar">
      <i style={{ width: Math.min(100, pct) + "%" }} />
    </div>
  );
}
export function External({ href, children }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="link">
      {children}
    </a>
  );
}
export function Quiz({ question, right, wrong, explain, done, onPass }) {
  const [choice, set] = useState(null);
  const [flip] = useState(() => Math.random() < 0.5);
  return (
    <div className="quiz stack">
      <h3>{question}</h3>
      {(flip ? [right, wrong] : [wrong, right]).map((a) => (
        <button
          key={a}
          className={
            "btn " + (choice === a ? (a === right ? "correct" : "wrong") : "")
          }
          onClick={() => {
            set(a);
            if (a === right && !done) onPass();
          }}
        >
          {a}
          {choice === a && a === right && <Check />}
        </button>
      ))}
      {choice && (
        <div role="status">
          {choice === right ? "Correct! " : "Try again. "}
          {explain}
        </div>
      )}
    </div>
  );
}
export function download(file, text) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(
    new Blob([text], { type: "text/plain;charset=utf-8" }),
  );
  a.download = file;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 10000);
}
