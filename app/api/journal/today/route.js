import { NextResponse } from "next/server";
import { db, todayInTz, hashString } from "@/lib/journal/db";

// Map of saved prompt string -> last date it was answered, before `date`.
// Excluding `date` itself keeps the pick stable after today's check-in is saved.
async function promptHistory(supabase, date) {
  const seen = new Map();
  const PAGE = 1000; // Supabase's per-request row cap
  for (let from = 0; ; from += PAGE) {
    const { data, error } = await supabase
      .from("journal_entries")
      .select("entry_date, prompt")
      .not("prompt", "is", null)
      .lt("entry_date", date)
      .order("entry_date")
      .order("id")
      .range(from, from + PAGE - 1);
    if (error) break;
    for (const row of data) seen.set(row.prompt, row.entry_date);
    if (data.length < PAGE) break;
  }
  return seen;
}

// A prompt never answered before, if any are left; otherwise the one answered
// longest ago.
function pickPrompt(prompts, seen, date) {
  const lastSeen = (p) => seen.get(`${p.theme}: ${p.prompt}`);
  const unseen = prompts.filter((p) => !lastSeen(p));
  if (unseen.length) return unseen[hashString(date) % unseen.length];
  return prompts.reduce((a, b) => (lastSeen(b) < lastSeen(a) ? b : a));
}

// GET /api/journal/today?date=YYYY-MM-DD
// Returns yesterday's goal + sober count, today's prompt, and whether an
// entry already exists for the given date.
export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const date = searchParams.get("date") || todayInTz();

  const supabase = db();

  const [{ data: last }, { data: existing }] = await Promise.all([
    supabase
      .from("journal_entries")
      .select("entry_date, days_sober, goal")
      .lt("entry_date", date)
      .order("entry_date", { ascending: false })
      .order("created_at", { ascending: false })
      .limit(1),
    supabase
      .from("journal_entries")
      .select("id")
      .eq("entry_date", date)
      .limit(1),
  ]);

  // Day of week for the requested date (1=Mon..7=Sun)
  const d = new Date(`${date}T12:00:00Z`);
  const dow = ((d.getUTCDay() + 6) % 7) + 1;

  const { data: prompts } = await supabase
    .from("journal_prompts")
    .select("theme, prompt")
    .eq("day_of_week", dow)
    .eq("active", true)
    .order("id");

  let prompt = null;
  if (prompts && prompts.length) {
    prompt = pickPrompt(prompts, await promptHistory(supabase, date), date);
  }

  return NextResponse.json({
    date,
    yesterday: last?.[0] || null,
    alreadyLogged: Boolean(existing?.length),
    prompt,
  });
}
