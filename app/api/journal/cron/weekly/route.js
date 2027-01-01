import { NextResponse } from "next/server";
import { db, todayInTz } from "@/lib/journal/db";
import { buildWeeklyEmail, shiftDate } from "@/lib/journal/weeklyEmail";

export const maxDuration = 60;

const FIELDS =
  "entry_date, sleep, mood, goal_accomplished, workout_minutes, breakfast_plan, lunch_plan, dinner_plan, snacks_plan, weight";

// Fired by Vercel cron on Wednesdays at 15:00 and 16:00 UTC.
// Emails the week's dashboard once, at 9am Mountain Time. One of the two UTC
// slots matches depending on daylight saving; the handler skips the other.
// ?test=1 (still needs the cron secret) sends right away and doesn't count as
// the week's email.
export async function GET(request) {
  const secret = process.env.CRON_SECRET;
  if (!secret || request.headers.get("authorization") !== `Bearer ${secret}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.JOURNAL_EMAIL_TO;
  if (!apiKey || !to) {
    return NextResponse.json({ skipped: true, reason: "email not configured" });
  }

  const test = new URL(request.url).searchParams.get("test") === "1";
  const hourDenver = Number(
    new Intl.DateTimeFormat("en-US", {
      timeZone: "America/Denver",
      hour: "numeric",
      hourCycle: "h23",
    }).format(new Date())
  );
  if (!test && hourDenver !== 9) {
    return NextResponse.json({ skipped: true, hourDenver });
  }

  const today = todayInTz("America/Denver");
  const supabase = db();

  if (!test) {
    const { data: kv, error } = await supabase
      .from("journal_kv")
      .select("value")
      .eq("key", "last_weekly_email_date")
      .maybeSingle();
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    if (kv?.value === today) {
      return NextResponse.json({ skipped: true, reason: "already sent" });
    }
  }

  const { data: entries, error } = await supabase
    .from("journal_entries")
    .select(FIELDS)
    .gte("entry_date", shiftDate(today, -14))
    .lt("entry_date", today)
    .order("entry_date", { ascending: true });
  // Without this, a database error would go out as "no check-ins".
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: process.env.JOURNAL_EMAIL_FROM || "HALT Journal <onboarding@resend.dev>",
      to,
      ...buildWeeklyEmail(entries, today),
    }),
  });
  if (!res.ok) {
    return NextResponse.json(
      { error: "send failed", detail: await res.text() },
      { status: 502 }
    );
  }

  if (!test) {
    await supabase
      .from("journal_kv")
      .upsert({ key: "last_weekly_email_date", value: today });
  }
  return NextResponse.json({ sent: true, test });
}
