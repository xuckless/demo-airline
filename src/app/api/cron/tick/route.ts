import { NextResponse } from "next/server";
import { getDb } from "@/db/client";
import { tick } from "@/db/seed/tick";
import { nowMs, today } from "@/lib/clock";

export const maxDuration = 300;

/**
 * Daily Vercel cron (see vercel.json): rolls the demo world forward to today.
 * Also keeps the Supabase free-tier project from pausing after a week without traffic.
 * Idempotent per day, so extra calls are harmless. If CRON_SECRET is set, Vercel sends it as a bearer token.
 */
export async function GET(req: Request) {
  const secret = process.env.CRON_SECRET;
  if (secret && req.headers.get("authorization") !== `Bearer ${secret}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { pg } = await getDb();
  const result = await tick(pg, today(), nowMs(), (m) => console.log(`[cron] ${m}`));
  return NextResponse.json({ day: today(), ...result });
}
