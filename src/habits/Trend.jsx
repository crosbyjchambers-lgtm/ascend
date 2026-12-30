import React, { useId, useState } from "react";
import {
  ArrowUpRight,
  CalendarDays,
  ChartSpline,
  CircleCheck,
  Target,
  Zap,
} from "lucide-react";
import { nice } from "../model.js";
import "./trend.css";

const format = (number) => number.toLocaleString("en-US");
const metrics = [
  {
    name: "Quest XP",
    detail: "XP earned from planned and bonus quests",
    icon: Zap,
    color: "#ac8aff",
    value: ({ xp }) => xp,
    describe: (n) => format(n) + " XP",
  },
  {
    name: "Quests done",
    detail: "Completed quests, including bonuses",
    icon: CircleCheck,
    color: "#54dfbc",
    value: ({ done, bonus }) => done + bonus,
    describe: (n) => format(n) + (n === 1 ? " quest" : " quests"),
  },
  {
    name: "Completion",
    detail: "Share of planned quests completed, excluding bonuses",
    percent: true,
    icon: Target,
    color: "#65c5ff",
    value: ({ done, planned }) => (planned ? (100 * done) / planned : null),
    describe: (n) => (n === null ? "No plan" : Math.round(n) + "%"),
  },
];

function scale(values, metric) {
  if (metric.percent) return [0, 25, 50, 75, 100];
  const peak = Math.max(...values, 0) || (metric === metrics[0] ? 100 : 4);
  const unit = 10 ** Math.floor(Math.log10(peak / 4));
  const step = Math.max(
    1,
    [1, 2, 2.5, 5, 10]
      .map((n) => n * unit)
      .find((n) => n * 4 >= peak && Number.isInteger(n)) || Math.ceil(peak / 4),
  );
  return Array.from(
    { length: Math.max(2, Math.ceil(peak / step)) + 1 },
    (_, i) => i * step,
  );
}

// Keep each curve within its two recorded values, with breaks for unscheduled days.
function areaPaths(points) {
  let line = "",
    area = "";
  for (let i = 0; i < points.length; i++) {
    const { x, y } = points[i];
    if (y === null) continue;
    const prev = points[i - 1];
    if (prev?.y == null) {
      line += `M${x},${y}`;
      area += `M${x},100V${y}`;
    } else {
      const dx = (x - prev.x) * 0.4;
      const curve = `C${prev.x + dx},${prev.y} ${x - dx},${y} ${x},${y}`;
      line += curve;
      area += curve;
    }
    if (points[i + 1]?.y == null) area += "V100Z";
  }
  return { line, area };
}

function Plot({ rows, metric, onDay, total }) {
  const id = useId();
  const [cursor, setCursor] = useState(rows.length - 1);
  const [hover, setHover] = useState(null);
  const [focused, setFocused] = useState(false);
  const values = rows.map(metric.value);
  const ticks = scale(values, metric);
  const points = values.map((v, i) => ({
    x: (100 * i) / (rows.length - 1),
    y: v === null ? null : 100 - (100 * v) / ticks.at(-1),
  }));
  const { line, area } = areaPaths(points);
  const index = hover ?? cursor;
  const { x, y } = points[index];
  const { day } = rows[index];
  const selectedDay = rows[cursor].day;
  const date = nice(day, { weekday: "short", month: "short", day: "numeric" });
  const readout = metric.describe(values[index]);
  const inspecting = focused || hover !== null;
  let emptyMessage;
  if (!total.active) emptyMessage = "No quests completed yet";
  if (metric.percent && !total.done)
    emptyMessage = total.planned
      ? "No planned quests completed"
      : "No quests planned";

  function preview(e) {
    if (e.pointerType !== "mouse") return;
    const bounds = e.currentTarget.parentElement.getBoundingClientRect();
    const position = Math.max(
      0,
      Math.min((e.clientX - bounds.left) / bounds.width, 1),
    );
    setHover(Math.round(position * (rows.length - 1)));
  }

  return (
    <>
      <div className={"trend-plot" + (rows.length > 7 ? " trend-long" : "")}>
        <div aria-hidden="true">
          {ticks.map((tick) => (
            <div
              key={tick}
              className="trend-grid"
              style={{ bottom: (100 * tick) / ticks.at(-1) + "%" }}
            >
              <span>
                {format(tick)}
                {metric.percent && "%"}
              </span>
            </div>
          ))}
          <svg viewBox="0 0 100 100" preserveAspectRatio="none">
            <defs>
              <linearGradient id={id} x1="0" x2="0" y1="0" y2="1">
                <stop stopColor={metric.color} stopOpacity=".38" />
                <stop offset="1" stopColor={metric.color} stopOpacity=".01" />
              </linearGradient>
            </defs>
            <path d={area} fill={`url(#${id})`} />
            <path
              d={line}
              stroke={metric.color}
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
              fill="none"
            />
          </svg>
          {points.map((p, i) => {
            const isolated =
              points[i - 1]?.y == null && points[i + 1]?.y == null;
            if (p.y === null || i === index || (points.length > 7 && !isolated))
              return null;
            return (
              <i
                key={i}
                className="trend-dot"
                style={{ left: p.x + "%", top: p.y + "%" }}
              />
            );
          })}
          {inspecting && (
            <div className="trend-guide" style={{ left: x + "%" }} />
          )}
          {y !== null && (
            <i
              className="trend-dot trend-selected"
              style={{ left: x + "%", top: y + "%" }}
            />
          )}
          {Array.from({ length: 7 }, (_, i) => {
            const tick = Math.round((i * (rows.length - 1)) / 6);
            const tickDay = rows[tick].day;
            return (
              <span
                className="trend-date"
                key={tickDay}
                data-skip={i % 2 === 1 || undefined}
                style={{ left: points[tick].x + "%" }}
              >
                {rows.length === 7
                  ? nice(tickDay, { weekday: "short" })
                  : nice(tickDay)}
              </span>
            );
          })}
          {emptyMessage && !inspecting && (
            <div className="trend-empty">{emptyMessage}</div>
          )}
          {inspecting && (
            <div
              className="trend-tip"
              style={{
                left: `clamp(48px, ${x}%, 100% - 48px)`,
                [y !== null && y < 50 ? "bottom" : "top"]: 0,
              }}
            >
              {date}
              <strong>{readout}</strong>
            </div>
          )}
        </div>
        <input
          type="range"
          min={0}
          max={rows.length - 1}
          value={cursor}
          aria-label={metric.name + " by day"}
          aria-valuetext={
            nice(selectedDay) + ", " + metric.describe(values[cursor])
          }
          aria-description="Use the arrow keys to review days. Press Enter for details."
          onChange={(e) => setCursor(+e.target.value)}
          onPointerDown={(e) => e.currentTarget.focus()}
          onPointerMove={preview}
          onPointerLeave={() => setHover(null)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          onKeyDown={(e) => {
            setHover(null);
            if (e.key === "Enter") {
              e.preventDefault();
              onDay(selectedDay);
            }
          }}
        />
      </div>
      <div className="trend-footer">
        <span>
          <CalendarDays size={14} />
          {total.active} active {total.active === 1 ? "day" : "days"}
        </span>
        <span>
          {total.planned ? `${total.done}/${total.planned} planned` : "No plan"}
        </span>
        <button
          type="button"
          onClick={() => onDay(selectedDay)}
          aria-label={"View details for " + nice(selectedDay)}
        >
          {cursor === rows.length - 1 ? "Today" : nice(selectedDay)}
          <ArrowUpRight size={14} />
        </button>
      </div>
    </>
  );
}

export function Trend({ rows, range, setRange, onDay, compact = false }) {
  const [metric, setMetric] = useState(metrics[0]);
  const total = { xp: 0, done: 0, planned: 0, bonus: 0, active: 0 };
  for (const row of rows) {
    total.xp += row.xp;
    total.done += row.done;
    total.planned += row.planned;
    total.bonus += row.bonus;
    if (row.done || row.bonus) total.active++;
  }

  return (
    <section
      className={"panel trend" + (compact ? " trend-compact" : "")}
      style={{ "--trend-color": metric.color }}
    >
      <div className="row title">
        <ChartSpline aria-hidden="true" />
        <h2>Performance</h2>
        <div className="trend-range" role="group" aria-label="Date range">
          {[7, 30, 90].map((days) => (
            <button
              key={days}
              type="button"
              aria-pressed={days === range}
              aria-label={`Last ${days} days`}
              onClick={() => setRange(days)}
            >
              {days}D
            </button>
          ))}
        </div>
      </div>
      <div className="trend-metrics" role="group" aria-label="Chart metric">
        {metrics.map((item) => {
          const value = item.value(total);
          const label =
            value === null
              ? "—"
              : format(Math.round(value)) + (item.percent ? "%" : "");
          return (
            <button
              type="button"
              key={item.name}
              aria-pressed={item === metric}
              title={item.detail}
              onClick={() => setMetric(item)}
              style={{ "--trend-color": item.color }}
            >
              <span>
                <item.icon size={14} />
                {item.name}
              </span>
              <strong>{label}</strong>
            </button>
          );
        })}
      </div>
      <Plot
        key={range}
        rows={rows}
        metric={metric}
        total={total}
        onDay={onDay}
      />
    </section>
  );
}
