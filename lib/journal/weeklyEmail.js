import { avg, mealAvg, summarize } from "./metrics.js";

const LINK = "https://troykarnes.com/journal/dashboard";

export function shiftDate(date, days) {
  const d = new Date(`${date}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

const label = (date, opts) =>
  new Date(`${date}T12:00:00Z`).toLocaleDateString("en-US", {
    timeZone: "UTC",
    ...opts,
  });

// 2027 goals. They get their own section at the top of the email.
const GOAL_WEIGHT = 150;
const GOALS = ["snacks", "weight"];

const METRICS = [
  { key: "mood", name: "Mood", digits: 1, unit: " / 4", goodWhenUp: true },
  { key: "sleep", name: "Sleep", digits: 1, unit: " / 4", goodWhenUp: true },
  { key: "eating", name: "Eating on plan", digits: 1, unit: " / 4", goodWhenUp: true },
  { key: "snacks", name: "Snacks on plan", digits: 1, unit: " / 4", goodWhenUp: true },
  { key: "workout", name: "Workout / day", digits: 0, unit: " min", goodWhenUp: true },
  { key: "goalRate", name: "Goals hit", digits: 0, unit: "%", goodWhenUp: true },
  { key: "weight", name: "Weight", digits: 1, unit: " lbs", goodWhenUp: false },
];

const show = (v, m) => (v == null ? "—" : `${v.toFixed(m.digits)}${m.unit}`);

function change(now, prev, m) {
  if (now == null || prev == null) return { text: "", color: "#6b6b6b" };
  const d = Number((now - prev).toFixed(m.digits));
  if (d === 0) return { text: "steady", color: "#6b6b6b" };
  return {
    text: `${d > 0 ? "▲" : "▼"} ${Math.abs(d).toFixed(m.digits)}`,
    color: d > 0 === m.goodWhenUp ? "#4a7340" : "#b8481b",
  };
}

// Background and text color for a 1-4 rating.
const SHADES = {
  1: ["#f3c3ad", "#000000"],
  2: ["#f5e6c8", "#000000"],
  3: ["#c4dbbd", "#000000"],
  4: ["#4a7340", "#ffffff"],
};

// Numbers only. Journal text, meals and goals never go in this email.
// Covers the seven days ending yesterday, so a check-in you haven't done yet
// this morning doesn't count as a missed one.
export function buildWeeklyEmail(entries, today) {
  const end = shiftDate(today, -1);
  const start = shiftDate(today, -7);
  const prevStart = shiftDate(today, -14);
  const week = entries.filter((e) => e.entry_date >= start && e.entry_date <= end);
  const before = entries.filter(
    (e) => e.entry_date >= prevStart && e.entry_date < start
  );
  const now = summarize(week);
  const prev = summarize(before);

  const days = Array.from({ length: 7 }, (_, i) => {
    const date = shiftDate(start, i);
    const rows = week.filter((e) => e.entry_date === date);
    return {
      date,
      logged: rows.length > 0,
      mood: avg(rows.map((e) => e.mood)),
      sleep: avg(rows.map((e) => e.sleep)),
      eating: avg(rows.map(mealAvg)),
      snacks: avg(rows.map((e) => e.snacks_plan)),
    };
  });
  const logged = days.filter((d) => d.logged).length;
  const range = `${label(start, { month: "short", day: "numeric" })} to ${label(end, { month: "short", day: "numeric" })}`;

  const subject = logged
    ? `Your week in review: ${logged} of 7 check-ins`
    : "Your week in review: no check-ins";
  const nudge =
    logged === 7
      ? "You checked in every day."
      : logged === 0
        ? "You didn't check in this week. Start again today. No need to catch up."
        : `You checked in ${logged} of 7 days.`;

  const stats = METRICS.map((m) => {
    const c = change(now[m.key], prev[m.key], m);
    return { key: m.key, name: m.name, value: show(now[m.key], m), change: c };
  });
  const goals = stats.filter((s) => GOALS.includes(s.key));
  const others = stats.filter((s) => !GOALS.includes(s.key));
  const over = now.weight == null ? null : Number((now.weight - GOAL_WEIGHT).toFixed(1));
  const weightNote =
    over == null
      ? ""
      : over > 0
        ? `${over.toFixed(1)} lbs above ${GOAL_WEIGHT}`
        : `At or under ${GOAL_WEIGHT}`;

  const td = "padding:8px 4px;border-bottom:1px solid #e3dfcd;font-size:15px";
  const rowsFor = (list) => list
    .map(
      (s) =>
        `<tr><td style="${td}">${s.name}${s.key === "weight" && weightNote ? `<br><span style="font-size:12px;color:#6b6b6b">${weightNote}</span>` : ""}</td><td align="right" style="${td};font-weight:bold">${s.value}</td><td align="right" style="${td};color:${s.change.color}">${s.change.text}</td></tr>`
    )
    .join("");

  const cell = (v) => {
    const [bg, fg] = v == null ? ["#ffffff", "#6b6b6b"] : SHADES[Math.round(v)];
    const text = v == null ? "–" : Number.isInteger(v) ? v : v.toFixed(1);
    return `<td width="12%" align="center" bgcolor="${bg}" style="background:${bg};color:${fg};padding:8px 0;font-size:13px;border:2px solid #ffffff">${text}</td>`;
  };
  const head = days
    .map(
      (d) =>
        `<th width="12%" style="font-size:12px;font-weight:normal;color:#6b6b6b;padding:4px 0">${label(d.date, { weekday: "short" })}</th>`
    )
    .join("");
  const gridRows = ["mood", "sleep", "eating", "snacks"]
    .map(
      (k) =>
        `<tr><td style="font-size:13px;padding-right:8px">${k[0].toUpperCase()}${k.slice(1)}</td>${days.map((d) => cell(d[k])).join("")}</tr>`
    )
    .join("");

  const html = `<div style="max-width:520px;margin:0 auto;font-family:Arial,Helvetica,sans-serif;color:#000000;line-height:1.5">
<h1 style="font-size:22px;margin:0 0 4px">Your week, ${range}</h1>
<p style="margin:0 0 20px;font-size:15px">${nudge}</p>
<h2 style="font-size:16px;margin:0">2027 goals</h2>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;margin-bottom:20px">${rowsFor(goals)}</table>
<h2 style="font-size:16px;margin:0">Everything else</h2>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;margin-bottom:6px">${rowsFor(others)}</table>
<p style="margin:0 0 20px;font-size:12px;color:#6b6b6b">Arrows compare with the week before.</p>
<table width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;margin-bottom:6px"><tr><th></th>${head}</tr>${gridRows}</table>
<p style="margin:0 0 24px;font-size:12px;color:#6b6b6b">By check-in date. Mood and meals are for the day before.</p>
<p><a href="${LINK}" style="display:inline-block;background:#4a7340;color:#ffffff;text-decoration:none;font-weight:bold;padding:12px 20px;border-radius:8px">Open the dashboard</a></p>
</div>`;

  const line = (s) =>
    `${s.name}: ${s.value}${s.change.text ? ` (${s.change.text})` : ""}${s.key === "weight" && weightNote ? `. ${weightNote}` : ""}`;
  const text = [
    `Your week, ${range}`,
    nudge,
    "",
    "2027 goals",
    ...goals.map(line),
    "",
    "Everything else",
    ...others.map(line),
    "",
    LINK,
  ].join("\n");

  return { subject, html, text };
}
